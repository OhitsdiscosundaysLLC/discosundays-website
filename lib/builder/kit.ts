/** Shared helpers for builder element renderers. */
import { esc, safeHref, safeMedia, type Field } from './schema';
/* ---------- helpers ---------- */
export type P = Record<string, unknown>;
export const s = (p: P, k: string) => (typeof p[k] === 'string' ? (p[k] as string) : '');
export const list = (p: P, k: string) => (Array.isArray(p[k]) ? (p[k] as P[]) : []);
export const t = (v: unknown) => esc(v);
export const href = (v: unknown) => esc(safeHref(v) || '#');
export const ext = (v: unknown) => /^https?:/.test(safeHref(v) || '');
export const tgt = (p: P, k = 'link') => { const l = (p[k] || {}) as P; const h = safeHref(l.href); return { h: esc(h || '#'), nt: !!l.newTab || (!!h && /^https?:/.test(h)) }; };
export const aAttrs = (p: P, k = 'link') => { const x = tgt(p, k); return `href="${x.h}"${x.nt ? ' target="_blank" rel="noopener noreferrer"' : ''}`; };
export const img = (src: unknown, alt: unknown, cls = '', extra = '') => { const u = safeMedia(src); return u ? `<img src="${esc(u)}" alt="${t(alt)}" loading="lazy" decoding="async" class="${cls}"${extra}>` : `<div class="dsb-ph ${cls}" role="img" aria-label="Image not chosen yet">Choose an image</div>`; };
export const ICONS: Record<string, string> = {
  check: '<path d="M4 12l5 5L20 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', phone: '<path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', headphones: '<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', play: '<path d="M7 4l13 8-13 8z"/>', star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>', link: '<path d="M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
};
export const ICON_OPTIONS = Object.keys(ICONS).map((k) => [k, k[0].toUpperCase() + k.slice(1)] as [string, string]);
export const icon = (name: unknown, size = 20) => { const p = ICONS[String(name)] || ICONS.check; return `<svg class="dsb-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`; };

/* ---------- reusable field sets ---------- */
export const F = {
  text: (key: string, label: string, max = 200, required = false): Field => ({ key, label, type: 'text', max, required }),
  area: (key: string, label: string, max = 2000): Field => ({ key, label, type: 'textarea', max }),
  rich: (key = 'html', label = 'Text'): Field => ({ key, label, type: 'richtext', max: 20000 }),
  link: (key = 'link', label = 'Link'): Field => ({ key, label, type: 'link' }),
  img: (key = 'src', label = 'Image', required = true): Field => ({ key, label, type: 'media', required }),
  alt: (key = 'alt'): Field => ({ key, label: 'Alt text (describe the image; leave empty only if decorative)', type: 'text', max: 250 }),
  sel: (key: string, label: string, options: [string, string][]): Field => ({ key, label, type: 'select', options }),
  bool: (key: string, label: string): Field => ({ key, label, type: 'bool' }),
  icon: (key = 'icon', label = 'Icon'): Field => ({ key, label, type: 'icon' }),
};
export const HEAD_SIZES: [string, string][] = [['h0', 'Display'], ['h1', 'Large'], ['h2', 'Medium'], ['h3', 'Small'], ['h4', 'Extra small']];
export const LEVELS: [string, string][] = [['h1', 'H1 (page title — once per page)'], ['h2', 'H2'], ['h3', 'H3'], ['h4', 'H4']];
export const ALIGN: [string, string][] = [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']];
export const BTN_STYLE: [string, string][] = [['primary', 'Primary (solid)'], ['secondary', 'Secondary'], ['outline', 'Outline'], ['text', 'Text link']];
export const btnCls = (style: string, size?: string) => (style === 'text' ? 'dsb-tlink link underlined-link' : `button ${style === 'secondary' ? 'button--secondary' : style === 'outline' ? 'button--tertiary dsb-outline' : 'button--primary'}${size === 'small' ? ' dsb-btn-s' : size === 'large' ? ' dsb-btn-l' : ''}`);

