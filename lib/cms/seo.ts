import 'server-only';
import { listPages, getEditable } from './pages';
import type { PageDoc } from './public';

export type SeoRow = { path: string; lang: string; status: string; title: string; description: string; canonical: string | null; noindex: boolean; sitemap: boolean; ogImage: string; h1: number; imagesMissingAlt: { src: string; count: number }[]; warnings: string[] };
const strip = (s: string) => s.replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

export function seoOf(path: string, status: string, doc: PageDoc): SeoRow {
  const html = doc.segments.filter((s) => !s.hidden && s.region !== 'head').map((s) => s.html).join('');
  const missing = new Map<string, number>();
  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    const a = m[1];
    const alt = /\balt="([^"]*)"/.exec(a);
    if (alt && alt[1].trim()) continue;
    if (/\bsrc="data:|loader\.gif|aria-hidden="true"|role="presentation"/.test(a)) continue;
    const src = /\b(?:data-src|src)="([^"]+)"/.exec(a)?.[1] || '';
    if (src) missing.set(src, (missing.get(src) || 0) + 1);
  }
  const h1 = (html.match(/<h1\b/gi) || []).length;
  const w: string[] = [];
  const title = strip(doc.title || ''), desc = strip(doc.description || '');
  if (!title) w.push('Missing page title'); else if (title.length > 65) w.push(`Title is long (${title.length} characters)`);
  if (!desc) w.push('Missing meta description'); else if (desc.length > 165) w.push(`Description is long (${desc.length} characters)`); else if (desc.length < 50) w.push('Description is short');
  if (!doc.og?.image) w.push('No social sharing image');
  if (h1 === 0) w.push('No main heading (H1)'); else if (h1 > 1) w.push(`${h1} main headings (H1)`);
  if (missing.size) w.push(`${[...missing.values()].reduce((a, b) => a + b, 0)} image(s) without alt text`);
  if (doc.seo?.noindex) w.push('Hidden from search engines (noindex)');
  return { path, lang: doc.lang, status, title, description: desc, canonical: doc.canonical, noindex: !!doc.seo?.noindex, sitemap: doc.seo?.sitemap !== false, ogImage: doc.og?.image || '', h1, imagesMissingAlt: [...missing].map(([src, count]) => ({ src, count })), warnings: w };
}

export async function seoReport(): Promise<SeoRow[]> {
  const pages = (await listPages()).filter((p) => !['deleted', 'moved'].includes(p.status) && !/\/(cart|search)$/.test(p.path));
  const out: SeoRow[] = [];
  for (const p of pages) { try { out.push(seoOf(p.path, p.status, (await getEditable(p.path)).doc)); } catch { /* skip */ } }
  const titles = new Map<string, number>(), descs = new Map<string, number>();
  for (const r of out) { titles.set(r.title, (titles.get(r.title) || 0) + 1); if (r.description) descs.set(r.description, (descs.get(r.description) || 0) + 1); }
  for (const r of out) { if ((titles.get(r.title) || 0) > 1) r.warnings.push('Same title as another page'); if (r.description && (descs.get(r.description) || 0) > 1) r.warnings.push('Same description as another page'); }
  return out;
}

/** Sets alt text on every image with this source that has none (in the page's draft). */
export function setAlt(doc: PageDoc, src: string, alt: string): PageDoc {
  const esc = src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<img\\b([^>]*\\b(?:data-src|src)="${esc}"[^>]*)>`, 'gi');
  const a = alt.replace(/"/g, '&quot;');
  return { ...doc, segments: doc.segments.map((s) => ({ ...s, html: s.html.replace(re, (m, attrs: string) => {
    if (/\balt="[^"]+"/.test(attrs)) return m;
    return /\balt=""/.test(attrs) ? `<img${attrs.replace(/\balt=""/, `alt="${a}"`)}>` : `<img alt="${a}"${attrs}>`;
  }) })) };
}
