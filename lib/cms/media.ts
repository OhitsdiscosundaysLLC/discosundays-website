import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { listPaths, rawFilePage } from '@/lib/content';
import type { AdminUser } from './auth';
import { q } from './db';
import { getEditable, getRow, publish, saveDraft } from './pages';
import type { PageDoc } from './public';
import { getSetting, globalKey, setSetting, type GlobalBlock } from './settings';

export type MediaItem = { id?: number; url: string; name: string; folder: string; type: 'image' | 'video' | 'audio' | 'other'; size: number; width?: number | null; height?: number | null; alt?: string; source: 'upload' | 'site'; created_at?: string };

export const typeOf = (name: string, ct = ''): MediaItem['type'] =>
  /^image\//.test(ct) || /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(name) ? 'image' : /^video\//.test(ct) || /\.(mp4|webm|mov|m4v)$/i.test(name) ? 'video' : /^audio\//.test(ct) || /\.(mp3|wav|m4a|aac)$/i.test(name) ? 'audio' : 'other';

/** Images and videos that ship with the site (captured from Shopify), read-only. */
let siteCache: MediaItem[] | null = null;
export function siteMedia(): MediaItem[] {
  if (siteCache) return siteCache;
  const root = path.join(process.cwd(), 'public');
  const out: MediaItem[] = [];
  const walk = (dir: string, rel: string) => {
    let ents: fs.Dirent[] = [];
    try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      const r = rel + '/' + e.name;
      if (e.isDirectory()) { if (!/^\/(shop\/files\/_v|opt|vendor|theme)/.test(r)) walk(path.join(dir, e.name), r); continue; }
      const t = typeOf(e.name);
      if (t === 'other') continue;
      let size = 0; try { size = fs.statSync(path.join(dir, e.name)).size; } catch { /* ignore */ }
      out.push({ url: r, name: e.name, folder: 'site' + rel.replace(/^\/shop/, ''), type: t, size, source: 'site' });
    }
  };
  walk(path.join(root, 'shop'), '/shop');
  walk(path.join(root, 'elfsight'), '/elfsight');
  return (siteCache = out);
}

export async function listMedia(): Promise<MediaItem[]> {
  const up = await q<{ id: number; url: string; name: string; folder: string; content_type: string; size: string; width: number | null; height: number | null; alt: string; created_at: string }>(
    `select * from media order by created_at desc`);
  return [...up.map((m) => ({ id: m.id, url: m.url, name: m.name, folder: m.folder, type: typeOf(m.name, m.content_type), size: Number(m.size), width: m.width, height: m.height, alt: m.alt, source: 'upload' as const, created_at: m.created_at })), ...siteMedia()];
}

/** All URLs that mean "this file" in page HTML: the file itself and, for site images, the theme's resized copies. */
export function familyPattern(url: string): RegExp {
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = /^\/shop\/files\/(?:_v\/)?(.+?)\.([a-z0-9]+)$/i.exec(url);
  if (m) return new RegExp(`/shop/files/(?:_v/)?${esc(m[1])}(?:__[^"'\\s,)?]*)?\\.${esc(m[2])}`, 'g');
  return new RegExp(esc(url), 'g');
}

type Use = { path: string; where: 'live' | 'draft' | 'original' | 'header' | 'footer'; count: number };
const docText = (d: PageDoc | null | undefined) => (d ? d.segments.map((s) => s.html).join('') + JSON.stringify(d.og || {}) : '');

export async function usageOf(url: string): Promise<Use[]> {
  const re = familyPattern(url);
  const count = (t: string) => (t.match(re) || []).length;
  const rows = await q<{ path: string; status: string; draft: PageDoc | null; published: PageDoc | null }>(`select path, status, draft, published from pages`);
  const byPath = new Map(rows.map((r) => [r.path, r]));
  const out: Use[] = [];
  for (const p of new Set([...listPaths(), ...rows.map((r) => r.path)])) {
    const r = byPath.get(p);
    if (r && ['deleted', 'moved'].includes(r.status)) continue;
    if (r?.draft) { const n = count(docText(r.draft)); if (n) out.push({ path: p, where: 'draft', count: n }); }
    if (r?.published) { const n = count(docText(r.published)); if (n) out.push({ path: p, where: 'live', count: n }); }
    else { const f = rawFilePage(p); if (f) { const n = count(f.html); if (n) out.push({ path: p, where: 'original', count: n }); } }
  }
  for (const lang of ['en', 'es']) for (const kind of ['header', 'footer'] as const) {
    const g = await getSetting<GlobalBlock>(globalKey(kind, lang));
    const n = count((g?.draft || '') + (g?.published || ''));
    if (n) out.push({ path: `${kind} (${lang})`, where: kind, count: n });
  }
  return out;
}

/** Replace a file everywhere it is used: pages get the change in their draft (or published right away if asked). */
export async function replaceEverywhere(oldUrl: string, newUrl: string, user: AdminUser, publishNow: boolean) {
  const re = familyPattern(oldUrl);
  const uses = await usageOf(oldUrl);
  const pages = [...new Set(uses.filter((u) => !['header', 'footer'].includes(u.where)).map((u) => u.path))];
  for (const p of pages) {
    const { doc } = await getEditable(p);
    const next: PageDoc = { ...doc, segments: doc.segments.map((s) => ({ ...s, html: s.html.replace(re, newUrl) })), og: doc.og?.image && re.test(doc.og.image) ? { ...doc.og, image: newUrl } : doc.og };
    re.lastIndex = 0;
    await saveDraft(p, next, user);
    if (publishNow && (await getRow(p))?.status !== 'new') await publish(p, user, `Replaced ${oldUrl.split('/').pop()} with ${newUrl.split('/').pop()}`);
  }
  for (const lang of ['en', 'es']) for (const kind of ['header', 'footer'] as const) {
    const key = globalKey(kind, lang);
    const g = await getSetting<GlobalBlock>(key);
    if (!g) continue;
    const draft = (g.draft ?? g.published ?? '').replace(re, newUrl);
    if (draft !== (g.draft ?? g.published ?? '')) await setSetting(key, { ...g, draft, ...(publishNow ? { published: draft } : {}) }, user.id);
  }
  return { pages };
}
