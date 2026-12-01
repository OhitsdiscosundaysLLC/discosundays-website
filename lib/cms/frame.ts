import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { transformPage } from '@/lib/content';
import { DEFAULT_BOOKING, type BookingConfig } from '@/lib/square';
import type { PageDoc } from './public';
import { applyActiveNav, type Seg } from './segments';
import { EDITOR_CSS, EDITOR_SCRIPT } from './frameScript';

/**
 * The editing view of a page: the theme's styles and markup exactly as on the site, with the theme's scripts kept
 * but made inert (type="text/ds-inert", restored when a section is saved) so they cannot rearrange the markup being
 * edited. Every page section carries data-ds-seg; the shared header/footer carry data-ds-global and are edited in
 * Navigation. Hidden sections are shown dimmed so they can be found and shown again.
 */
const markRoot = (html: string, attr: string) => html.replace(/^(\s*<[a-zA-Z][a-zA-Z0-9-]*)/, `$1 ${attr}`);
const inertScripts = (html: string) => html.replace(/<script\b([^>]*)>/gi, (m, attrs: string) => {
  if (/\bdata-ds-orig-type=/.test(attrs) || /type="text\/ds-inert"/.test(attrs)) return m;
  const t = attrs.match(/\btype="([^"]*)"/i)?.[1];
  if (t && /json/i.test(t)) return m;
  const rest = attrs.replace(/\s*\btype="[^"]*"/i, '');
  return `<script type="text/ds-inert" data-ds-orig-type="${t ?? ''}"${rest}>`;
});

let islandsCss: string | null = null;
const readIslandsCss = () => (islandsCss ??= (() => { try { return fs.readFileSync(path.join(process.cwd(), 'app', 'islands.css'), 'utf8').replace(/^@(import|source)[^;]*;\s*$/gm, ''); } catch { return ''; } })());

export function buildFrame(doc: PageDoc, opts: { header?: string | null; footer?: string | null; booking?: BookingConfig; mode: 'page' | 'header' | 'footer' }): string {
  const parts: string[] = [];
  let footerDone = false;
  for (const s of doc.segments as Seg[]) {
    if (s.kind === 'raw') { parts.push(s.html); continue; }
    if (s.region === 'header') {
      const own = opts.header || s.html;
      const h = opts.mode === 'header' ? own : applyActiveNav(own, doc.path);
      parts.push(markRoot(h, `data-ds-global="header" data-ds-seg="${opts.mode === 'header' ? '__header' : ''}"`));
      continue;
    }
    if (s.region === 'footer') {
      if (opts.footer) { if (!footerDone) { parts.push(`<div data-ds-global="footer" data-ds-seg="${opts.mode === 'footer' ? '__footer' : ''}" style="display:contents">${opts.footer}</div>`); footerDone = true; } continue; }
      parts.push(markRoot(s.html, `data-ds-global="footer" data-ds-seg="${opts.mode === 'footer' ? `__footer:${s.id}` : ''}"`));
      continue;
    }
    const attr = opts.mode === 'page' ? `data-ds-seg="${s.id}"${s.hidden ? ' data-ds-hidden="1"' : ''}` : 'data-ds-dim="1"';
    parts.push(attr ? markRoot(s.html, attr) : s.html);
  }
  const page = transformPage({ ...(doc as unknown as Parameters<typeof transformPage>[0]), html: parts.join('') }, opts.booking || DEFAULT_BOOKING);
  const body = inertScripts(page.html);
  return `<!doctype html><html class="${page.htmlClass || 'js'}" lang="${doc.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><base target="_self"><style>${readIslandsCss()}</style><style>${EDITOR_CSS}</style></head><body class="${page.bodyClass || ''}" style="${(page.bodyStyle || '').replace(/"/g, '&quot;')}">${body}<script>${EDITOR_SCRIPT}</script></body></html>`;
}
