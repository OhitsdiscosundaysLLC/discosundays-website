import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { listPaths } from '@/lib/content';
import { DEFAULT_BOOKING, type BookingConfig } from '@/lib/square';
import type { AdminUser } from './auth';
import { q } from './db';
import { defaultGlobal, revalidate, getEditable, getRow, publish, saveDraft } from './pages';
import type { PageDoc } from './public';
import { getSetting, globalKey, setSetting, type GlobalBlock } from './settings';

export type LinkUse = { path: string; section: string; text: string; where: 'page' | 'header' | 'footer'; lang: string };
export type LinkIssue = { level: 'error' | 'warning'; message: string };
export type LinkRow = { url: string; category: string; uses: LinkUse[]; issues: LinkIssue[]; disabled?: boolean };

const SOCIAL = /(facebook|instagram|twitter|x\.com|linkedin|youtube|youtu\.be|tiktok|spotify|soundcloud|apple\.com\/music|threads\.net)/i;
export function categorize(u: string): string {
  if (/^https:\/\/book\.squareup\.com\//.test(u)) return 'Square booking';
  if (/^https:\/\/(checkout\.square\.site|square\.link)\//.test(u)) return 'Square checkout (membership)';
  if (/myshopify\.com|^\/(es\/)?(cart|products\/unisex)/.test(u)) return 'Shopify / merchandise';
  if (/goo\.gl\/maps|google\.[a-z.]+\/maps|maps\.app\.goo\.gl/.test(u)) return 'Google Maps';
  if (SOCIAL.test(u)) return 'Social media';
  if (/^mailto:/.test(u)) return 'Email';
  if (/^(tel|sms):/.test(u)) return 'Phone / text';
  if (/^#|^$/.test(u)) return 'Anchor / empty';
  if (/^\/(shop|opt|elfsight|api\/media-local)\//.test(u) || /\.(png|jpe?g|gif|webp|pdf|mp4)$/i.test(u)) return 'File';
  if (/^\/|^https?:\/\/(www\.)?discosundays\.com/.test(u)) return 'Internal page';
  return 'External';
}

const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const A_RE = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
function linksIn(html: string): { href: string; text: string; disabled: boolean; title: string }[] {
  const out: { href: string; text: string; disabled: boolean; title: string }[] = [];
  for (const m of html.matchAll(A_RE)) {
    const href = /\bhref="([^"]*)"/.exec(m[1])?.[1];
    const dis = /\bdata-ds-disabled-href="([^"]*)"/.exec(m[1])?.[1];
    const title = /\btitle="([^"]*)"/.exec(m[1])?.[1] || '';
    if (href != null) out.push({ href, text: strip(m[2]), disabled: false, title });
    else if (dis != null) out.push({ href: dis, text: strip(m[2]), disabled: true, title });
  }
  return out;
}

let catalog: { id: string; name: string; site: string }[] | null = null;
function squareCatalog() {
  if (catalog) return catalog;
  try { catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'square-catalog.json'), 'utf8')).services; } catch { catalog = []; }
  return catalog!;
}

async function knownPaths(): Promise<Set<string>> {
  const rows = await q<{ path: string; status: string }>(`select path, status from pages`);
  const s = new Set(listPaths());
  for (const r of rows) { if (r.status === 'live') s.add(r.path); else s.delete(r.path); }
  for (const p of ['/cart', '/es/cart', '/search', '/es/search', '/account/login']) s.add(p);
  const red = await q<{ source: string }>(`select source from redirects`);
  for (const r of red) s.add(r.source);
  return s;
}

export function issuesFor(url: string, uses: LinkUse[], paths: Set<string>, booking: BookingConfig): LinkIssue[] {
  const out: LinkIssue[] = [];
  const cat = categorize(url);
  if (cat === 'Anchor / empty' && !url.startsWith('#')) out.push({ level: 'error', message: 'Empty link destination.' });
  if (/^http:\/\//.test(url)) out.push({ level: 'warning', message: 'Uses http:// (not secure). Use https:// if the site supports it.' });
  if (cat === 'Internal page') {
    const p = url.replace(/^https?:\/\/(www\.)?discosundays\.com/, '').split('#')[0] || '/';
    const base = p.split('?')[0];
    const ok = paths.has(p) || paths.has(base) || paths.has(decodeURIComponent(base)) || /^\/(es\/)?(collections\/[^/]+|blogs\/news(\?page=\d+)?|products\/[^/?]+|pages\/[^/?]+)$/.test(base) && paths.has(base);
    if (!ok) out.push({ level: 'error', message: `No page at ${base} — this link leads to “page not found”.` });
  }
  if (cat === 'Square booking') {
    const m = /^https:\/\/book\.squareup\.com\/appointments\/([a-z0-9]+)\/location\/([A-Z0-9]+)\/services(?:\/([A-Z0-9]{24}))?\/?$/.exec(url);
    if (!m) out.push({ level: 'error', message: 'Not a recognised Square booking address.' });
    else if (m[3]) {
      const inCfg = Object.values(booking.services).some((s) => s.id === m[3]);
      const inCat = squareCatalog().some((s) => s.id === m[3] && s.site === m[1]);
      if (!inCfg && !inCat) out.push({ level: 'warning', message: `Square service ${m[3]} is not in the verified Square service list for booking site ${m[1]}.` });
    } else if (uses.some((u) => /book|reserv/i.test(u.text) && !/appointment|cita|servic/i.test(u.text))) out.push({ level: 'warning', message: 'Opens the general services list; consider linking the specific service.' });
  }
  if (cat === 'File' && uses.some((u) => SOCIAL.test(u.text) || /facebook|instagram|twitter|linkedin/i.test(u.text))) out.push({ level: 'error', message: 'A social media icon links to an image file instead of a profile.' });
  if (/^tel:/.test(url) && uses.some((u) => /@/.test(u.text))) out.push({ level: 'error', message: 'The link text is an email address but the link dials a phone number. Use mailto:.' });
  if (/^mailto:/.test(url) && !/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}/i.test(url)) out.push({ level: 'error', message: 'The email address looks invalid.' });
  return out;
}

/** Every link on every page (current content: drafts where they exist), plus the shared header and footer. */
export async function scanLinks(): Promise<{ links: LinkRow[]; booking: BookingConfig }> {
  const rows = await q<{ path: string; status: string }>(`select path, status from pages`);
  const status = new Map(rows.map((r) => [r.path, r.status]));
  const all = [...new Set([...listPaths(), ...rows.map((r) => r.path)])].filter((p) => !['deleted', 'moved'].includes(status.get(p) || 'live'));
  const map = new Map<string, LinkRow>();
  const add = (href: string, use: LinkUse, disabled: boolean) => {
    const r = map.get(href) || { url: href, category: categorize(href), uses: [], issues: [], disabled };
    r.uses.push(use);
    map.set(href, r);
  };
  for (const p of all) {
    let doc: PageDoc;
    try { doc = (await getEditable(p)).doc; } catch { continue; }
    for (const s of doc.segments) {
      if (s.kind !== 'section' || s.region === 'header' || s.region === 'footer') continue;
      for (const l of linksIn(s.html)) add(l.href, { path: p, section: s.label || s.id, text: l.text || l.title, where: 'page', lang: doc.lang }, l.disabled);
    }
  }
  for (const lang of ['en', 'es']) {
    for (const kind of ['header', 'footer'] as const) {
      const g = await getSetting<GlobalBlock>(globalKey(kind, lang));
      const html = g?.draft ?? g?.published ?? defaultGlobal(kind, lang);
      for (const l of linksIn(html)) add(l.href, { path: `${kind} (${lang === 'es' ? 'Spanish' : 'English'})`, section: kind === 'header' ? 'Site header' : 'Footer', text: l.text || l.title, where: kind, lang }, l.disabled);
    }
  }
  const booking = { ...DEFAULT_BOOKING, ...((await getSetting<BookingConfig>('booking.config')) || {}) };
  const paths = await knownPaths();
  const links = [...map.values()].map((r) => ({ ...r, issues: issuesFor(r.url, r.uses, paths, booking) }));
  return { links: links.sort((a, b) => a.category.localeCompare(b.category) || a.url.localeCompare(b.url)), booking };
}

/** Apply an HTML rewrite to every page (into drafts, optionally publishing) and the shared header/footer. */
export async function rewriteSite(fn: (html: string) => string, user: AdminUser, publishNow: boolean, onlyPaths?: string[]) {
  const rows = await q<{ path: string; status: string }>(`select path, status from pages`);
  const status = new Map(rows.map((r) => [r.path, r.status]));
  const all = onlyPaths || [...new Set([...listPaths(), ...rows.map((r) => r.path)])].filter((p) => !['deleted', 'moved'].includes(status.get(p) || 'live'));
  const changed: string[] = [];
  for (const p of all) {
    let doc: PageDoc;
    try { doc = (await getEditable(p)).doc; } catch { continue; }
    let any = false;
    const segs = doc.segments.map((s) => {
      if (s.kind !== 'section' || s.region === 'header' || s.region === 'footer') return s;
      const h = fn(s.html); if (h !== s.html) any = true; return h === s.html ? s : { ...s, html: h };
    });
    if (!any) continue;
    await saveDraft(p, { ...doc, segments: segs }, user);
    if (publishNow && (await getRow(p))?.status !== 'new') await publish(p, user, 'Links updated in the Link Manager');
    changed.push(p);
  }
  for (const lang of ['en', 'es']) {
    for (const kind of ['header', 'footer'] as const) {
      const key = globalKey(kind, lang);
      const g = (await getSetting<GlobalBlock>(key)) || { draft: null, published: null };
      const cur = g.draft ?? g.published ?? defaultGlobal(kind, lang);
      const next = fn(cur);
      if (next === cur) continue;
      await setSetting(key, { ...g, draft: next, ...(publishNow ? { published: next } : {}) }, user.id);
      changed.push(`${kind} (${lang})`);
    }
  }
  if (publishNow && changed.some((c) => c.endsWith(')'))) revalidate([], true);
  return changed;
}

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const replaceHref = (from: string, to: string) => (html: string) => html.replace(new RegExp(`(<a\\b[^>]*\\bhref=")${escRe(from)}(")`, 'gi'), `$1${to.replace(/\$/g, '$$$$')}$2`);
export const disableHref = (url: string) => (html: string) => html.replace(new RegExp(`(<a\\b[^>]*?)\\bhref="${escRe(url)}"`, 'gi'), `$1data-ds-disabled-href="${url}"`);
export const enableHref = (url: string) => (html: string) => html.replace(new RegExp(`(<a\\b[^>]*?)\\bdata-ds-disabled-href="${escRe(url)}"`, 'gi'), `$1href="${url}"`);

/** Server-side check of an external link (status code), with a short timeout. */
export async function testUrl(url: string): Promise<{ status: number | null; finalUrl?: string; error?: string }> {
  if (!/^https?:\/\//.test(url)) return { status: null, error: 'Only web addresses can be tested.' };
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'DiscoSundaysLinkCheck/1.0' } });
    return { status: r.status, finalUrl: r.url };
  } catch (e) { return { status: null, error: (e as Error).name === 'AbortError' ? 'Timed out' : (e as Error).message }; }
  finally { clearTimeout(t); }
}
