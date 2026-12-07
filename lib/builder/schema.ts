/**
 * Visual builder — data model, value checks and style compilation (shared by server and editor; no server-only imports).
 * Spec: docs/builder/ELEMENT_PROPERTY_SCHEMA.md. A builder section is a normal page segment that also carries `tree`;
 * its `html` is always re-rendered on the server from the tree (lib/builder/render.ts), never taken from the browser.
 *
 * Deviation from the spec, by design: pages in this CMS are already one language each (/es/... pages are separate
 * documents), so text props are plain strings rather than { en, es } pairs; the page's language decides.
 */
export type BP = 'base' | 'l' | 't' | 'm' | 's';
export const BREAKPOINTS: { key: BP; label: string; max: number | null; preview: number }[] = [
  { key: 'base', label: 'Desktop', max: null, preview: 1440 },
  { key: 'l', label: 'Laptop', max: 1279, preview: 1024 },
  { key: 't', label: 'Tablet', max: 1023, preview: 768 },
  { key: 'm', label: 'Mobile', max: 749, preview: 390 },
  { key: 's', label: 'Small', max: 389, preview: 360 },
];

export type StyleProps = Partial<{
  pt: number; pr: number; pb: number; pl: number; mt: number; mb: number; gap: number;
  maxWidth: number; minHeight: number; width: 'auto' | 'full' | 'half' | 'third';
  textAlign: 'left' | 'center' | 'right'; align: 'start' | 'center' | 'end' | 'stretch'; justify: 'start' | 'center' | 'end' | 'between';
  direction: 'row' | 'column'; wrap: boolean; columns: number;
  color: string; bg: string; radius: number; border: number; borderColor: string; shadow: 'none' | 'sm' | 'md' | 'lg';
  fontSize: number; weight: 400 | 500 | 600 | 700 | 800; opacity: number; hide: boolean;
}>;
export type StyleMap = Partial<Record<BP, StyleProps>>;

export type BNode = { id: string; type: string; name?: string; props: Record<string, unknown>; styles?: StyleMap; children?: BNode[] };

export type FieldType = 'text' | 'textarea' | 'richtext' | 'number' | 'select' | 'bool' | 'link' | 'media' | 'video' | 'audio' | 'booking' | 'color' | 'icon' | 'list' | 'embed';
export type Field = {
  key: string; label: string; type: FieldType; required?: boolean; max?: number; min?: number; options?: [string, string][];
  help?: string; fields?: Field[]; maxItems?: number; default?: unknown;
};

/* ---------- design tokens (initial values read from the live theme; DESIGN_SYSTEM_SPEC.md) ---------- */
export const COLOR_TOKENS: [string, string, string][] = [
  ['text', 'Text', 'rgb(0 0 0)'], ['bg', 'Background', 'rgb(255 255 255)'], ['accent', 'Accent blue', 'rgb(35 70 182)'], ['ink', 'Ink', 'rgb(18 18 18)'],
  ['muted', 'Muted text', 'rgb(0 0 0 / .7)'], ['soft', 'Soft background', 'rgb(243 243 243)'], ['white', 'White', 'rgb(255 255 255)'],
  ['success', 'Success', '#1f7a3d'], ['warning', 'Warning', '#8a5a00'], ['danger', 'Danger', '#b3261e'],
];
export const TOKENS_CSS = `.dsb{--ds-text:rgb(0 0 0);--ds-bg:rgb(255 255 255);--ds-accent:rgb(35 70 182);--ds-ink:rgb(18 18 18);--ds-muted:rgb(0 0 0 / .7);--ds-soft:rgb(243 243 243);--ds-white:rgb(255 255 255);--ds-success:#1f7a3d;--ds-warning:#8a5a00;--ds-danger:#b3261e;--ds-r-media:10px;--ds-r-btn:6px;--ds-r-card:10px;--ds-shadow-sm:0 4px 5px rgb(0 0 0/.1);--ds-shadow-md:0 8px 24px rgb(0 0 0/.12);--ds-shadow-lg:0 18px 40px rgb(0 0 0/.16)}`;

/* ---------- safe values ---------- */
export const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Allowed link targets: site paths, anchors, https/http, mailto, tel. Everything else (javascript:, data:, …) is refused. */
export function safeHref(v: unknown): string | null {
  const s = String(v ?? '').trim();
  if (!s) return null;
  if (/^(\/(?!\/)|#)[^\s"'<>]*$/.test(s)) return s;
  if (/^https?:\/\/[a-z0-9.-]+(?::\d+)?(\/[^\s"'<>]*)?$/i.test(s)) return s.replace(/^http:\/\//i, 'https://');
  if (/^mailto:[^\s"'<>@]+@[^\s"'<>@]+$/i.test(s)) return s;
  if (/^tel:\+?[0-9 ()\-.]{3,20}$/i.test(s)) return s.replace(/\s/g, '');
  return null;
}
/** Images/videos: the site's own files, the Media Library (Vercel Blob) or Shopify's CDN. */
export function safeMedia(v: unknown): string | null {
  const s = String(v ?? '').trim();
  if (/^\/(?!\/)[^\s"'<>()]*$/.test(s)) return s;
  if (/^https:\/\/([a-z0-9-]+\.public\.blob\.vercel-storage\.com|cdn\.shopify\.com)\/[^\s"'<>()]*$/i.test(s)) return s;
  return null;
}
/** Approved embed domains (owner-managed list in a later phase). Returns a normalised embed URL or null. */
export const EMBED_HOSTS = ['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com', 'open.spotify.com', 'w.soundcloud.com', 'embed.music.apple.com', 'www.google.com', 'bandcamp.com'];
export function safeEmbed(v: unknown): string | null {
  let s = String(v ?? '').trim();
  const yt = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/.exec(s);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = /vimeo\.com\/(?:video\/)?(\d{6,})/.exec(s);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  const sp = /open\.spotify\.com\/(?:embed\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]{10,})/.exec(s);
  if (sp) return `https://open.spotify.com/embed/${sp[1]}/${sp[2]}`;
  const src = /src="([^"]+)"/.exec(s); if (src) s = src[1];
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' || !EMBED_HOSTS.includes(u.host)) return null;
    if (u.host === 'www.google.com' && !u.pathname.startsWith('/maps')) return null;
    return u.toString();
  } catch { return null; }
}
export function safeColor(v: unknown): string | null {
  const s = String(v ?? '').trim();
  if (COLOR_TOKENS.some(([k]) => k === s)) return `var(--ds-${s})`;
  if (/^#[0-9a-f]{3}([0-9a-f]{3})?([0-9a-f]{2})?$/i.test(s)) return s;
  return null;
}

/* ---------- rich text: allowlisted tags, attributes and link schemes ---------- */
const RT_TAGS = new Set(['p', 'br', 'strong', 'b', 'em', 'i', 'u', 'a', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'blockquote', 'code', 'span']);
export function sanitizeRich(html: unknown): string {
  const src = String(html ?? '').slice(0, 20000);
  let out = ''; const stack: string[] = [];
  const re = /<\s*(\/)?\s*([a-zA-Z0-9]+)([^>]*)>|<!--[\s\S]*?-->|([^<]+)|</g;
  let m: RegExpExecArray | null;
  let skip = 0; // inside <script>/<style>: drop content
  while ((m = re.exec(src))) {
    if (m[4] !== undefined) { if (!skip) out += m[4].replace(/>/g, '&gt;'); continue; }
    if (!m[2]) { if (m[0] === '<' && !skip) out += '&lt;'; continue; }
    const tag = m[2].toLowerCase(), close = !!m[1];
    if (tag === 'script' || tag === 'style' || tag === 'iframe' || tag === 'object' || tag === 'template') { skip += close ? -1 : 1; if (skip < 0) skip = 0; continue; }
    if (skip || !RT_TAGS.has(tag)) continue;
    if (close) { const i = stack.lastIndexOf(tag); if (i >= 0) { while (stack.length > i) out += `</${stack.pop()}>`; } continue; }
    if (tag === 'br') { out += '<br>'; continue; }
    let attrs = '';
    if (tag === 'a') {
      const h = /\bhref\s*=\s*("([^"]*)"|'([^']*)')/i.exec(m[3]);
      const href = safeHref(h ? (h[2] ?? h[3]) : '');
      if (href) attrs = ` href="${esc(href)}"`;
      if (href && /^https?:/.test(href) && /target\s*=\s*["']?_blank/i.test(m[3])) attrs += ' target="_blank" rel="noopener noreferrer"';
    }
    out += `<${tag}${attrs}>`; stack.push(tag);
  }
  while (stack.length) out += `</${stack.pop()}>`;
  return out;
}

/* ---------- styles → scoped CSS ---------- */
const num = (v: unknown, min: number, max: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : undefined);
const ENUMS: Record<string, string[]> = {
  width: ['auto', 'full', 'half', 'third'], textAlign: ['left', 'center', 'right'], align: ['start', 'center', 'end', 'stretch'],
  justify: ['start', 'center', 'end', 'between'], direction: ['row', 'column'], shadow: ['none', 'sm', 'md', 'lg'],
};
const RANGES: Record<string, [number, number]> = { pt: [0, 400], pr: [0, 400], pb: [0, 400], pl: [0, 400], mt: [-200, 400], mb: [-200, 400], gap: [0, 200], maxWidth: [120, 2400], minHeight: [0, 1600], columns: [1, 6], radius: [0, 200], border: [0, 20], fontSize: [10, 160], opacity: [0, 100] };

/** Keeps only known style keys with values in range; returns null for an empty map. */
export function cleanStyles(sm: unknown): StyleMap | undefined {
  if (!sm || typeof sm !== 'object') return undefined;
  const out: StyleMap = {};
  for (const bp of BREAKPOINTS.map((b) => b.key)) {
    const src = (sm as Record<string, Record<string, unknown>>)[bp];
    if (!src || typeof src !== 'object') continue;
    const o: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(src)) {
      if (k in RANGES) { const n = num(v, ...RANGES[k]); if (n !== undefined) o[k] = n; }
      else if (k in ENUMS) { if (ENUMS[k].includes(String(v))) o[k] = v; }
      else if (k === 'color' || k === 'bg' || k === 'borderColor') { if (safeColor(v)) o[k] = String(v); }
      else if (k === 'weight') { if ([400, 500, 600, 700, 800].includes(Number(v))) o[k] = Number(v); }
      else if (k === 'wrap' || k === 'hide') { if (typeof v === 'boolean') o[k] = v; }
    }
    if (Object.keys(o).length) out[bp] = o as StyleProps;
  }
  return Object.keys(out).length ? out : undefined;
}

function decl(p: StyleProps, display?: 'flex' | 'grid'): string {
  const d: string[] = [];
  const px = (k: string, v?: number) => v !== undefined && d.push(`${k}:${v}px`);
  px('padding-top', p.pt); px('padding-right', p.pr); px('padding-bottom', p.pb); px('padding-left', p.pl);
  px('margin-top', p.mt); px('margin-bottom', p.mb); px('gap', p.gap); px('min-height', p.minHeight); px('border-radius', p.radius);
  if (p.maxWidth !== undefined) d.push(`max-width:${p.maxWidth}px`, 'margin-left:auto', 'margin-right:auto');
  if (p.width) d.push(`width:${{ auto: 'auto', full: '100%', half: 'calc(50% - 12px)', third: 'calc(33.333% - 16px)' }[p.width]}`);
  if (p.textAlign) d.push(`text-align:${p.textAlign}`);
  if (p.align) d.push(`align-items:${{ start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' }[p.align]}`);
  if (p.justify) d.push(`justify-content:${{ start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' }[p.justify]}`);
  if (p.direction && display === 'flex') d.push(`flex-direction:${p.direction}`);
  if (p.wrap !== undefined && display === 'flex') d.push(`flex-wrap:${p.wrap ? 'wrap' : 'nowrap'}`);
  if (p.columns && display === 'grid') d.push(`grid-template-columns:repeat(${p.columns},minmax(0,1fr))`);
  if (p.color) d.push(`color:${safeColor(p.color)}`);
  if (p.bg) d.push(`background-color:${safeColor(p.bg)}`);
  if (p.border !== undefined) d.push(`border:${p.border}px solid ${p.borderColor ? safeColor(p.borderColor) : 'rgb(0 0 0 / .12)'}`);
  if (p.shadow) d.push(`box-shadow:${p.shadow === 'none' ? 'none' : `var(--ds-shadow-${p.shadow})`}`);
  if (p.fontSize !== undefined) d.push(`font-size:${(p.fontSize / 10).toFixed(1)}rem`);
  if (p.weight) d.push(`font-weight:${p.weight}`);
  if (p.opacity !== undefined) d.push(`opacity:${p.opacity / 100}`);
  if (p.hide) d.push('display:none!important');
  return d.join(';');
}
/** CSS for one node: base rules then one media query per smaller breakpoint (desktop-first cascade). */
export function nodeCss(id: string, sm: StyleMap | undefined, display?: 'flex' | 'grid'): string {
  if (!sm) return '';
  let css = '';
  for (const b of BREAKPOINTS) {
    const p = sm[b.key]; if (!p) continue;
    const body = decl(p, display); if (!body) continue;
    // tripled class: element settings always win over the shared family styles (which repeat in every builder section)
    const sel = `.dsb .b-${id}.b-${id}.b-${id}`;
    css += b.max ? `@media (max-width:${b.max}px){${sel}{${body}}}` : `${sel}{${body}}`;
  }
  return css;
}

export const newNodeId = () => 'n' + Math.random().toString(36).slice(2, 10);
export const newBuilderSegId = () => 'shopify-section-b_' + Math.random().toString(36).slice(2, 12);
