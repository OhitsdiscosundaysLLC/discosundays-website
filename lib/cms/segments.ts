import { parseDocument } from 'htmlparser2';
import type { ChildNode, Element } from 'domhandler';

/**
 * A page is the Shopify theme's HTML, split into an ordered list of segments without changing a single character:
 * joining every segment's html gives back the original page exactly (checked by scripts/cms-test.mjs for all pages).
 *
 *   head       theme styles, scripts, settings that precede the header
 *   header     the shared site header (navigation)            -> managed in Navigation, one per language
 *   top        page sections placed before <main> (e.g. the home hero slider)
 *   main-open  the <main ...> tag
 *   main       the page's own sections inside <main>            -> edited in the page editor
 *   main-close </main>
 *   after      page sections and theme markup after <main>
 *   footer     the shared footer sections (reviews, footer...)  -> managed in Navigation, one per language
 *   tail       anything after the footer
 *
 * "section" segments are editable / movable / hideable; "raw" segments are kept verbatim.
 */
export type Region = 'head' | 'header' | 'top' | 'main-open' | 'main' | 'main-close' | 'after' | 'footer' | 'tail';
import type { BNode } from '../builder/schema';
export type Seg = { id: string; kind: 'section' | 'raw'; region: Region; html: string; hidden?: boolean; label?: string; /** visual-builder section: html is rendered from this tree on the server */ tree?: BNode };

const isEl = (n: ChildNode): n is Element => n.type === 'tag' || n.type === 'script' || n.type === 'style';

function tagEnd(html: string, start: number): number {
  let quote = '';
  for (let i = start; i < html.length; i++) {
    const c = html[i];
    if (quote) { if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '>') return i;
  }
  return html.length - 1;
}

export function sectionLabel(id: string, html: string): string {
  const type = id.replace(/^shopify-section-/, '').replace(/^.*__/, '').replace(/_[A-Za-z0-9]{4,6}$/, '').replace(/^[0-9a-f-]{20,}$/, 'custom').replace(/[_-]+/g, ' ').trim() || 'section';
  const heading = (html.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i)?.[1] || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  const pretty = type.charAt(0).toUpperCase() + type.slice(1);
  return heading ? `${pretty} — ${heading.slice(0, 60)}` : pretty;
}

export function segment(html: string): Seg[] {
  const doc = parseDocument(html, { withStartIndices: true, withEndIndices: true, decodeEntities: false });
  const out: Seg[] = [];
  let raw = 0;
  const slice = (a: number, b: number) => html.slice(a, b + 1);
  const pushRaw = (region: Region, text: string) => {
    if (!text) return;
    const last = out[out.length - 1];
    if (last && last.kind === 'raw' && last.region === region) last.html += text;
    else out.push({ id: `raw-${raw++}`, kind: 'raw', region, html: text });
  };
  let seenHeader = false, seenMain = false, seenFooter = false;
  let cursor = 0;
  for (const n of doc.children) {
    const s = n.startIndex ?? cursor, e = n.endIndex ?? s;
    if (s > cursor) pushRaw(!seenHeader ? 'head' : seenFooter ? 'tail' : seenMain ? 'after' : 'top', html.slice(cursor, s));
    cursor = e + 1;
    const text = slice(s, e);
    if (isEl(n) && (n.attribs.id || '').startsWith('shopify-section-')) {
      const cls = n.attribs.class || '';
      const id = n.attribs.id;
      let region: Region;
      if (cls.includes('shopify-section-group-header-group')) { region = id.endsWith('__header') ? 'header' : 'top'; seenHeader = true; }
      else if (cls.includes('shopify-section-group-footer-group')) { region = 'footer'; seenFooter = true; }
      else region = seenMain ? 'after' : 'top';
      out.push({ id, kind: 'section', region, html: text, label: region === 'header' ? 'Site header' : sectionLabel(id, text) });
      continue;
    }
    if (isEl(n) && n.name === 'main') {
      seenMain = true;
      const openEnd = tagEnd(html, s);
      out.push({ id: 'main-open', kind: 'raw', region: 'main-open', html: html.slice(s, openEnd + 1) });
      let c = openEnd + 1;
      const kids = n.children;
      for (const k of kids) {
        const ks = k.startIndex ?? c, ke = k.endIndex ?? ks;
        if (ks > c) pushRaw('main', html.slice(c, ks));
        const kt = slice(ks, ke);
        if (isEl(k) && (k.attribs.id || '').startsWith('shopify-section-')) out.push({ id: k.attribs.id, kind: 'section', region: 'main', html: kt, label: sectionLabel(k.attribs.id, kt) });
        else pushRaw('main', kt);
        c = ke + 1;
      }
      out.push({ id: 'main-close', kind: 'raw', region: 'main-close', html: html.slice(c, e + 1) });
      continue;
    }
    pushRaw(!seenHeader ? 'head' : seenFooter ? 'tail' : seenMain ? 'after' : 'top', text);
  }
  if (cursor < html.length) pushRaw(seenFooter ? 'tail' : 'after', html.slice(cursor));
  return out;
}

/** Marks the menu item for `path` as active, as the theme does per page. Unchanged if no item matches. */
export function applyActiveNav(headerHtml: string, path: string): string {
  const want = (path.split('?')[0] || '/').replace(/\/$/, '') || '/';
  let matched = false;
  const re = /<li class="([^"]*)">(\s*<a href="([^"]*)")/g;
  for (const m of headerHtml.matchAll(re)) if ((m[3].replace(/\/$/, '') || '/') === want) matched = true;
  if (!matched) return headerHtml;
  return headerHtml.replace(re, (_m, cls: string, rest: string, href: string) => {
    const base = cls.split(/\s+/).filter((c) => c && c !== 'active');
    if ((href.replace(/\/$/, '') || '/') === want) base.push('active');
    return `<li class="${base.length ? ` ${base.join(' ')} ` : ''}">${rest}`;
  });
}

export type Globals = { header?: string | null; footer?: string | null };

/** Joins segments back into page HTML: hidden sections are left out; the shared header/footer replace the page's own. */
export function renderSegments(segs: Seg[], path: string, g: Globals = {}): string {
  let out = '';
  let footerDone = false;
  for (const s of segs) {
    if (s.hidden) continue;
    if (s.region === 'header' && s.kind === 'section' && g.header) { out += applyActiveNav(g.header, path); continue; }
    if (s.region === 'footer' && s.kind === 'section' && g.footer) {
      if (!footerDone) { out += g.footer; footerDone = true; }
      continue;
    }
    out += s.html;
  }
  return out;
}

export const footerOf = (segs: Seg[]) => segs.filter((s) => s.region === 'footer' && s.kind === 'section').map((s) => s.html).join('\n');
export const headerOf = (segs: Seg[]) => segs.find((s) => s.region === 'header' && s.kind === 'section')?.html || null;
