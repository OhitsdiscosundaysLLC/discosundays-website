import 'server-only';
import { revalidatePath } from 'next/cache';
import { listPaths, rawFilePage } from '@/lib/content';
import type { AdminUser } from './auth';
import { bad, HttpError } from './api';
import { json, one, q } from './db';
import { invalidateSnapshot, type PageDoc } from './public';
import { BLOCKS, newSectionId } from './blocks';
import { footerOf, headerOf, segment, type Seg } from './segments';
import { cleanTree, renderSection } from '../builder/render';

/**
 * Page rows (table `pages`):
 *   status  live        the public site shows `published` (or, if null, the stored page captured from Shopify)
 *           unpublished hidden from the public site (404), content kept
 *           deleted     in the bin, recoverable (404)
 *           moved       its URL changed; a redirect sends visitors to the new URL
 *           new         created in the admin and never published (404 until published)
 *   draft   unpublished edits (null = no pending changes)
 *   origin  file (a page from the original site) | cms (created in the admin)
 */
export type PageRow = { path: string; lang: string; status: string; draft: PageDoc | null; published: PageDoc | null; origin: string; updated_at: string; published_at: string | null; updated_by: number | null };

export const langOf = (p: string) => (p === '/es' || p.startsWith('/es/') ? 'es' : 'en');
export const counterpart = (p: string) => (langOf(p) === 'es' ? p.replace(/^\/es(?=\/|$)/, '') || '/' : p === '/' ? '/es' : '/es' + p);

const RESERVED = /^\/(es\/)?(admin|api|_next|shop|theme|vendor|opt|elfsight|cart\/add|recommendations|sitemap\.xml|robots\.txt|favicon)(\/|$)/;
export function validatePath(p: string, lang?: string): string {
  const path = ('/' + p.trim().replace(/^\/+/, '')).replace(/\/+$/, '') || '/';
  if (!/^\/[a-z0-9\-_/%.]*$/i.test(path) || path.includes('//') || /\.\./.test(path)) throw bad('Use letters, numbers, hyphens and slashes in the URL, e.g. /pages/new-page.');
  if (RESERVED.test(path)) throw bad('That URL is reserved by the website.');
  if (lang && langOf(path) !== lang) throw bad(lang === 'es' ? 'Spanish pages start with /es/.' : 'English pages must not start with /es/.');
  return path.toLowerCase() === path ? path : path;
}

/** Next.js route path for a page path (blog pagination "?page=2" is served at /blogs/news/__page-2). */
const routeOf = (p: string) => p.replace(/\?page=(\d+)$/, '/__page-$1');
export function revalidate(paths: string[], everything = false) {
  invalidateSnapshot();
  try {
    if (everything) revalidatePath('/', 'layout');
    for (const p of paths) revalidatePath(routeOf(p));
    revalidatePath('/sitemap.xml');
  } catch (e) { console.error('[cms] revalidate', (e as Error).message); }
}

export function fileDoc(path: string): PageDoc | null {
  const raw = rawFilePage(path);
  if (!raw) return null;
  const { html, ...meta } = raw;
  return { ...meta, path, v: 1, segments: segment(html) };
}

export async function getRow(path: string) {
  return one<PageRow>(`select * from pages where path = $1`, [path]);
}

export async function listPages() {
  const rows = await q<Omit<PageRow, 'draft' | 'published'> & { has_draft: boolean; has_pub: boolean; title: string | null }>(
    `select path, lang, status, origin, updated_at, published_at, updated_by, (draft is not null) as has_draft, (published is not null) as has_pub,
            coalesce(draft->>'title', published->>'title') as title from pages`);
  const byPath = new Map(rows.map((r) => [r.path, r]));
  const out = [] as { path: string; lang: string; title: string; status: string; origin: string; hasDraft: boolean; updatedAt: string | null; publishedAt: string | null; kind: string }[];
  const kindOf = (p: string) => p.replace(/^\/es/, '').split('/')[1] || 'home';
  for (const p of listPaths()) {
    const r = byPath.get(p);
    out.push({ path: p, lang: langOf(p), title: r?.title || rawFilePage(p)?.title || p, status: r?.status || 'live', origin: 'file', hasDraft: !!r?.has_draft, updatedAt: r?.updated_at || null, publishedAt: r?.published_at || null, kind: kindOf(p) });
    byPath.delete(p);
  }
  for (const r of byPath.values()) out.push({ path: r.path, lang: r.lang, title: r.title || r.path, status: r.status, origin: r.origin, hasDraft: r.has_draft, updatedAt: r.updated_at, publishedAt: r.published_at, kind: kindOf(r.path) });
  return out.sort((a, b) => a.path.localeCompare(b.path));
}

/** The document the editor works on: pending draft, else the published version, else the stored page. */
export async function getEditable(path: string) {
  const row = await getRow(path);
  const fromFile = fileDoc(path);
  const doc = row?.draft ?? row?.published ?? fromFile;
  if (!doc) throw new HttpError(404, 'Page not found.');
  return { path, lang: langOf(path), status: row?.status || 'live', origin: row?.origin || 'file', hasDraft: !!row?.draft, hasFile: !!fromFile, publishedAt: row?.published_at || null, updatedAt: row?.updated_at || null, doc };
}

function checkDoc(doc: PageDoc, path: string): PageDoc {
  if (!doc || !Array.isArray(doc.segments) || !doc.segments.every((s: Seg) => (typeof s.html === 'string' || s.tree) && typeof s.id === 'string')) throw bad('The page content is not valid.');
  if (JSON.stringify(doc).length > 4_000_000) throw bad('The page is too large (over 4 MB).');
  const lang = langOf(path) as 'en' | 'es';
  // Visual-builder sections: the tree is cleaned and the HTML is always rendered here, never taken from the browser.
  const segments = doc.segments.map((s: Seg) => {
    if (!s.tree) { const { tree: _t, ...rest } = s; return rest as Seg; }
    if (!/^shopify-section-b_[a-z0-9]{6,16}$/.test(s.id)) throw bad('A builder section has an invalid id.');
    if (!['top', 'main', 'after'].includes(s.region)) throw bad('Builder sections can only be placed in the page body.');
    const { tree } = cleanTree(s.tree);
    if (!tree) throw bad(`The builder section “${s.label || s.id}” is not valid.`);
    return { id: s.id, kind: 'section' as const, region: s.region, label: (s.label || 'Builder section').slice(0, 120), ...(s.hidden ? { hidden: true } : {}), tree, html: renderSection(s.id, tree, lang) };
  });
  return { ...doc, segments, path, v: 1, lang };
}

async function upsert(path: string, patch: { draft?: PageDoc | null; published?: PageDoc | null; status?: string; origin?: string }, user: AdminUser) {
  const exists = await getRow(path);
  if (!exists) {
    await q(`insert into pages(path, lang, status, draft, published, origin, updated_by) values ($1,$2,$3,$4::jsonb,$5::jsonb,$6,$7)`,
      [path, langOf(path), patch.status || (fileDoc(path) ? 'live' : 'new'), json(patch.draft ?? null), json(patch.published ?? null), patch.origin || (fileDoc(path) ? 'file' : 'cms'), user.id]);
    return;
  }
  const sets: string[] = []; const vals: unknown[] = [path];
  const add = (col: string, v: unknown, cast = '') => { vals.push(v); sets.push(`${col} = $${vals.length}${cast}`); };
  if ('draft' in patch) add('draft', json(patch.draft), '::jsonb');
  if ('published' in patch) add('published', json(patch.published), '::jsonb');
  if (patch.status) add('status', patch.status);
  if (patch.origin) add('origin', patch.origin);
  add('updated_by', user.id);
  await q(`update pages set ${sets.join(', ')}, updated_at = now() where path = $1`, vals);
}

export async function saveDraft(path: string, doc: PageDoc, user: AdminUser) {
  await upsert(path, { draft: checkDoc(doc, path) }, user);
}

export async function discardDraft(path: string, user: AdminUser) {
  await upsert(path, { draft: null }, user);
}

export async function addVersion(path: string, doc: PageDoc, user: AdminUser, note: string) {
  await q(`insert into page_versions(path, doc, note, created_by) values ($1, $2::jsonb, $3, $4)`, [path, json(doc), note, user.id]);
}

export async function publish(path: string, user: AdminUser, note = 'Published') {
  const cur = await getEditable(path);
  const doc = checkDoc(cur.doc, path);
  if (cur.status === 'live' && cur.publishedAt == null && cur.hasFile) await addVersion(path, fileDoc(path)!, user, 'Original page (before first edit)');
  await upsert(path, { published: doc, draft: null, status: 'live' }, user);
  await q(`update pages set published_at = now(), published_by = $2 where path = $1`, [path, user.id]);
  await addVersion(path, doc, user, note);
  revalidate([path]);
}

export async function setStatus(path: string, status: 'live' | 'unpublished' | 'deleted', user: AdminUser) {
  const row = await getRow(path);
  if (status === 'live' && !row?.published && !fileDoc(path)) throw bad('Publish the page first: it has no published version yet.');
  if (!row) await upsert(path, { status }, user);
  else await upsert(path, { status }, user);
  revalidate([path]);
}

export async function duplicate(path: string, newPath: string, user: AdminUser, keepTitle = false) {
  if ((await getRow(newPath)) || fileDoc(newPath)) throw bad('A page already exists at that URL.');
  const src = (await getEditable(path)).doc;
  const doc = retarget(src, path, newPath);
  if (!keepTitle) doc.title = `${doc.title} (copy)`;
  await upsert(newPath, { draft: doc, status: 'new', origin: 'cms' }, user);
}

export function retarget(doc: PageDoc, from: string, to: string): PageDoc {
  const d = structuredClone(doc);
  d.path = to;
  d.lang = langOf(to);
  if (!d.canonical || d.canonical === from) d.canonical = to;
  if (d.og?.url) d.og.url = to;
  return d;
}

/** The shared header/footer as on the original site: taken from a page whose menu has no page-specific highlight. */
const DEFAULT_FRAME = { en: '/products/mastering', es: '/es/products/mastering' } as const;
export function defaultGlobal(kind: 'header' | 'footer', lang: string): string {
  const raw = rawFilePage(DEFAULT_FRAME[lang === 'es' ? 'es' : 'en']);
  const segs = raw ? segment(raw.html) : [];
  return (kind === 'header' ? headerOf(segs) : footerOf(segs)) || '';
}

/** Starter for a new page: the theme's page frame (styles, shared header, footer) from an existing page, with one text section. */
export function blankDoc(path: string, title: string, lang: 'en' | 'es'): PageDoc {
  const base = fileDoc(lang === 'es' ? '/es/pages/about' : '/pages/about') || fileDoc(lang === 'es' ? '/es' : '/')!;
  const segs = base.segments.filter((s) => !(s.kind === 'section' && (s.region === 'main' || s.region === 'after'))).map((s) => (s.region === 'header' && s.kind === 'section' ? { ...s, html: defaultGlobal('header', lang) || s.html } : s));
  const at = segs.findIndex((s) => s.region === 'main-close');
  const block = BLOCKS[0];
  const sid = newSectionId(block.key);
  let html = block.html(sid, lang);
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  html = html.replace(lang === 'es' ? 'Nuevo título' : 'New heading', esc(title));
  segs.splice(at, 0, { id: `shopify-section-${sid}`, kind: 'section', region: 'main', label: `Heading and text — ${title}`, html });
  return { ...base, path, lang, title, description: '', canonical: path, og: { ...base.og, title, url: path, description: '' }, twitter: { ...base.twitter, title }, jsonld: [], segments: segs, seo: { sitemap: true } };
}

export async function createPage(path: string, title: string, user: AdminUser, from?: string) {
  const lang = langOf(path) as 'en' | 'es';
  if ((await getRow(path)) || fileDoc(path)) throw bad('A page already exists at that URL.');
  const doc = from ? retarget((await getEditable(from)).doc, from, path) : blankDoc(path, title, lang);
  if (from && title) doc.title = title;
  await upsert(path, { draft: doc, status: 'new', origin: 'cms' }, user);
}

/** Change a page's URL: the content moves, the old URL redirects (301) to the new one. */
export async function movePage(path: string, newPath: string, user: AdminUser) {
  if (path === newPath) return;
  if ((await getRow(newPath)) || fileDoc(newPath)) throw bad('A page already exists at that URL.');
  const row = await getRow(path);
  const cur = await getEditable(path);
  const published = row?.published ?? (cur.status === 'live' ? fileDoc(path) : null);
  await upsert(newPath, { draft: row?.draft ? retarget(row.draft, path, newPath) : null, published: published ? retarget(published, path, newPath) : null, status: cur.status === 'new' ? 'new' : 'live', origin: 'cms' }, user);
  if (published) await q(`update pages set published_at = now(), published_by = $2 where path = $1`, [newPath, user.id]);
  await upsert(path, { status: 'moved' }, user);
  await q(`insert into redirects(source, destination, permanent, created_by, note) values ($1,$2,true,$3,'URL changed in the page editor')
           on conflict (source) do update set destination = excluded.destination`, [path, newPath, user.id]);
  await q(`update redirects set destination = $2 where destination = $1`, [path, newPath]);
  revalidate([path, newPath]);
}

export async function versions(path: string) {
  return q<{ id: number; note: string; created_at: string; created_by: number | null; email: string | null }>(
    `select v.id, v.note, v.created_at, v.created_by, u.email from page_versions v left join users u on u.id = v.created_by where v.path = $1 order by v.created_at desc limit 100`, [path]);
}

export async function restoreVersion(path: string, id: number, user: AdminUser) {
  const v = await one<{ doc: PageDoc }>(`select doc from page_versions where id = $1 and path = $2`, [id, path]);
  if (!v) throw new HttpError(404, 'Version not found.');
  await upsert(path, { draft: { ...v.doc, path } }, user);
}
