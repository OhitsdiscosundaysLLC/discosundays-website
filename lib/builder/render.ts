/**
 * Visual builder — tree validation/cleaning and server-side rendering. Shared code (no server-only imports) so the
 * editor can show the same validation messages; only the server's output is ever saved (lib/cms/pages.ts checkDoc).
 */
import { EL, ICON_OPTIONS, type Ctx, type ElementDef } from './elements';
import { CSS2 } from './elements2';
import { CSS3 } from './elements3';
import { cleanStyles, esc, nodeCss, safeColor, safeEmbed, safeHref, safeMedia, sanitizeRich, TOKENS_CSS, type BNode, type Field, type StyleMap } from './schema';

export const MAX_NODES = 1500, MAX_DEPTH = 12;
export type Issue = { id: string; level: 'error' | 'warning'; message: string };

/* ---------- cleaning ---------- */
function cleanValue(f: Field, v: unknown): unknown {
  switch (f.type) {
    case 'text': case 'textarea': return typeof v === 'string' ? v.slice(0, f.max ?? 500).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '') : '';
    case 'richtext': return sanitizeRich(v);
    case 'number': { const n = Number(v); return Number.isFinite(n) ? Math.min(f.max ?? 1e6, Math.max(f.min ?? -1e6, Math.round(n))) : (f.default ?? f.min ?? 0); }
    case 'select': return f.options?.some(([k]) => k === v) ? v : f.options?.[0]?.[0] ?? '';
    case 'bool': return v === true;
    case 'link': { const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>; return { href: safeHref(o.href) || '', newTab: o.newTab === true }; }
    case 'media': case 'video': case 'audio': return safeMedia(v) || '';
    case 'booking': return typeof v === 'string' && /^[a-z0-9_-]{0,80}$/i.test(v) ? v : '';
    case 'color': return safeColor(v) ? String(v) : '';
    case 'icon': return ICON_OPTIONS.some(([k]) => k === v) ? v : 'check';
    case 'embed': return typeof v === 'string' && safeEmbed(v) ? v.slice(0, 2000) : '';
    case 'list': return (Array.isArray(v) ? v : []).slice(0, f.maxItems ?? 50).map((item) => {
      const o: Record<string, unknown> = {}; const src = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      for (const sf of f.fields || []) o[sf.key] = cleanValue(sf, src[sf.key]);
      return o;
    });
  }
}

/** Returns a cleaned copy of the tree (unknown props dropped, values clamped) plus every problem found. */
export function cleanTree(tree: unknown, opts: { services?: Set<string> } = {}): { tree: BNode | null; issues: Issue[] } {
  const issues: Issue[] = [];
  const ids = new Set<string>();
  let count = 0;
  const walk = (raw: unknown, depth: number, parent: ElementDef | null): BNode | null => {
    if (!raw || typeof raw !== 'object') return null;
    const r = raw as Record<string, unknown>;
    const def = EL[String(r.type)];
    let id = typeof r.id === 'string' && /^[a-z0-9]{1,24}$/i.test(r.id) ? r.id : '';
    if (!def) { issues.push({ id, level: 'error', message: `Unknown element “${String(r.type)}” was removed.` }); return null; }
    if (++count > MAX_NODES) { issues.push({ id, level: 'error', message: `A section can hold at most ${MAX_NODES} elements.` }); return null; }
    if (depth > MAX_DEPTH) { issues.push({ id, level: 'error', message: 'Elements are nested too deeply.' }); return null; }
    if (!id || ids.has(id)) id = 'n' + Math.random().toString(36).slice(2, 10);
    ids.add(id);
    if (depth === 0 && def.id !== 'section') { issues.push({ id, level: 'error', message: 'A builder section must start with a Section.' }); return null; }
    if (depth > 0 && def.id === 'section') { issues.push({ id, level: 'error', message: 'A Section cannot be placed inside another element.' }); return null; }
    if (parent && parent.accepts !== '*' && !(parent.accepts || []).includes(def.id)) { issues.push({ id, level: 'error', message: `${def.label} cannot go inside ${parent.label}.` }); return null; }
    if (def.parents && (!parent || !def.parents.includes(parent.id))) { issues.push({ id, level: 'error', message: `${def.label} must be placed inside a ${def.parents.map((p) => EL[p]?.label || p).join(' or ')}.` }); return null; }
    const src = (r.props && typeof r.props === 'object' ? r.props : {}) as Record<string, unknown>;
    const props: Record<string, unknown> = {};
    for (const f of def.fields) props[f.key] = f.key in src ? cleanValue(f, src[f.key]) : cleanValue(f, def.defaults[f.key]);
    const node: BNode = { id, type: def.id, props };
    if (typeof r.name === 'string' && r.name.trim()) node.name = r.name.trim().slice(0, 80);
    const st = cleanStyles(r.styles); if (st) node.styles = st;
    if (def.container) node.children = (Array.isArray(r.children) ? r.children : []).map((c) => walk(c, depth + 1, def)).filter(Boolean) as BNode[];
    // content checks (warnings: saving is allowed, the publish checklist lists them)
    for (const f of def.fields) {
      const v = props[f.key];
      if (f.required && (v === '' || v == null || (f.type === 'link' && !(v as { href: string }).href))) issues.push({ id, level: 'warning', message: `${def.label}: “${f.label}” is empty.` });
      if (f.type === 'booking' && v && opts.services && !opts.services.has(String(v))) issues.push({ id, level: 'warning', message: `${def.label}: the booking service “${v}” no longer exists — the button will open the general booking page.` });
      if (f.type === 'embed' && src[f.key] && !v) issues.push({ id, level: 'warning', message: `${def.label}: that link is not from an approved site and was removed.` });
    }
    if ('alt' in props && props.src && !props.alt && def.id !== 'background-image') issues.push({ id, level: 'warning', message: `${def.label}: add alt text describing the image (or it will be treated as decorative).` });
    for (const f of def.fields) if (f.type === 'list') for (const it of props[f.key] as Record<string, unknown>[]) if ('alt' in it && it.src && !it.alt) { issues.push({ id, level: 'warning', message: `${def.label}: an image has no alt text.` }); break; }
    if (def.id === 'contact-form' && !(node.children || []).some((c) => c.type === 'email-field')) issues.push({ id, level: 'warning', message: 'Form: add an Email field — submissions need the visitor’s email address.' });
    return node;
  };
  const out = walk(tree, 0, null);
  if (!out) issues.push({ id: '', level: 'error', message: 'The builder section is empty or invalid.' });
  return { tree: out, issues };
}

/* ---------- rendering ---------- */
const mergeStyles = (a?: StyleMap, b?: StyleMap): StyleMap | undefined => {
  if (!a) return b; if (!b) return a;
  const out: StyleMap = { ...a };
  for (const k of Object.keys(b) as (keyof StyleMap)[]) out[k] = { ...(a[k] || {}), ...b[k] };
  return out;
};

export function renderTree(root: BNode, ctx: Ctx): { html: string; css: string } {
  let css = '';
  const r = (n: BNode): string => {
    const def = EL[n.type]; if (!def) return '';
    const kids = def.container ? (n.children || []).map(r).join('') : '';
    const disp = def.container === 'flex' || def.display === 'flex' ? 'flex' : def.container === 'grid' || def.display === 'grid' ? 'grid' : undefined;
    css += nodeCss(n.id, mergeStyles(def.styles, n.styles), disp);
    const fam = def.container === 'flex' ? ' dsb-flex' : def.container === 'grid' ? ' dsb-grid' : '';
    const attrs = `class="b-${n.id} dsb-${def.id}${fam}" data-b-id="${n.id}"`;
    try { return def.render(n, attrs, kids, ctx); } catch (e) { console.error('[builder] render', n.type, (e as Error).message); return ''; }
  };
  return { html: r(root), css };
}

/** Complete HTML for a builder segment (the page segment's `html`). */
export function renderSection(segId: string, tree: BNode, lang: 'en' | 'es'): string {
  const { html, css } = renderTree(tree, { lang });
  return `<section class="shopify-section section dsb" id="${esc(segId)}" data-ds-builder="1"><style>${TOKENS_CSS}${BASE_CSS}${css}</style>${html}</section>`;
}

/**
 * Booking buttons store a service key; the live Square address is filled in whenever a page is served, from the
 * booking settings (Links › Square booking buttons). Unknown keys fall back to the general booking page.
 */
export function bindBooking(html: string, booking: { base: string; services: Record<string, { url: string; name?: string; price?: string }> }): string {
  if (html.includes('data-ds-svc=')) html = html.replace(/<span data-ds-svc="([^"]*)" data-f="(name|price)">[^<]*<\/span>/g, (_m, key: string, f: 'name' | 'price') => {
    const sv = booking.services[key];
    return `<span data-ds-svc="${esc(key)}" data-f="${f}">${esc(sv ? (f === 'name' ? sv.name : sv.price) || '' : f === 'name' ? 'Service unavailable' : '')}</span>`;
  });
  if (!html.includes('data-ds-booking=')) return html;
  return html.replace(/<a\b[^>]*\bdata-ds-booking="([^"]*)"[^>]*>/g, (tag, key: string) => {
    const url = booking.services[key]?.url || booking.base;
    return tag.replace(/\shref="[^"]*"/, ` href="${esc(url)}"`);
  });
}

/** Every builder section carries the shared styles so it renders on its own (editor, previews); on served pages only the first copy is kept. */
export function dedupeBuilderCss(html: string): string {
  const k = TOKENS_CSS + BASE_CSS; const i = html.indexOf(k);
  if (i < 0) return html;
  const j = i + k.length; return html.slice(0, j) + html.slice(j).split(k).join('');
}

/* Shared styles for builder families (uses theme classes for type/buttons; the theme's 1rem = 10px). */
export const BASE_CSS_1 = `
.dsb{position:relative}
.dsb .dsb-section,.dsb .dsb-in{text-align:left}
.dsb ul li::before,.dsb ol li::before{content:none!important;display:none!important}
.dsb .dsb-il,.dsb .dsb-social,.dsb .dsb-steps{list-style:none}
.dsb [data-b-id]{box-sizing:border-box;min-width:0}
.dsb .dsb-flex{display:flex;flex-direction:column}
.dsb .dsb-grid{display:grid;grid-template-columns:minmax(0,1fr)}
.dsb .dsb-section{position:relative;background-size:cover;background-position:center}
.dsb .dsb-section[data-scheme=soft]{background-color:var(--ds-soft)}
.dsb .dsb-section[data-scheme=inverse]{background-color:var(--ds-ink);color:#fff}
.dsb .dsb-section[data-scheme=accent]{background-color:var(--ds-accent);color:#fff}
.dsb .dsb-section{color:var(--ds-ink)}
.dsb .dsb-section[data-scheme=inverse],.dsb .dsb-section[data-scheme=accent]{color:#fff}
.dsb :is(h1,h2,h3,h4,h5,.h0,.h1,.h2,.h3,.h4,p,li,dd,dt,address,figcaption,blockquote,summary,caption,th,td,small,b){color:inherit}
.dsb a:not(.button){color:inherit}
.dsb .dsb-in{position:relative;display:flex;flex-direction:column;gap:2rem}
.dsb .dsb-narrow{max-width:76rem}
.dsb .dsb-full{padding:0}
.dsb .dsb-ov{position:absolute;inset:0;background:#000;pointer-events:none;border-radius:inherit}
.dsb .dsb-background-image{position:relative;background-size:cover;overflow:hidden}
.dsb .dsb-over{position:relative;display:flex;flex-direction:column;gap:inherit;align-items:inherit;width:100%}
.dsb .dsb-split-layout{grid-template-columns:1fr 1fr}
.dsb .dsb-split-layout[data-ratio="3-2"]{grid-template-columns:3fr 2fr}.dsb .dsb-split-layout[data-ratio="2-3"]{grid-template-columns:2fr 3fr}
.dsb .dsb-split-layout[data-ratio="2-1"]{grid-template-columns:2fr 1fr}.dsb .dsb-split-layout[data-ratio="1-2"]{grid-template-columns:1fr 2fr}
@media (max-width:749px){.dsb .dsb-split-layout{grid-template-columns:minmax(0,1fr)!important}.dsb .dsb-split-layout[data-rev="1"]>:first-child{order:2}}
@media (min-width:1024px){.dsb [data-vis]:not([data-vis*=d]){display:none!important}}
@media (min-width:750px) and (max-width:1023px){.dsb [data-vis]:not([data-vis*=t]){display:none!important}}
@media (max-width:749px){.dsb [data-vis]:not([data-vis*=m]){display:none!important}}
.dsb h1,.dsb h2,.dsb h3,.dsb h4{margin:0}
.dsb p{margin:0}
.dsb .dsb-sub{font-weight:400;opacity:.85}
.dsb .dsb-eyebrow{font-size:1.3rem;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
.dsb .dsb-lead{font-size:1.8rem;max-width:60rem}
.dsb .dsb-cap{font-size:1.3rem;opacity:.7;margin-top:.6rem}
.dsb .dsb-badge{display:inline-block;align-self:flex-start;padding:.3rem 1rem;border-radius:4rem;background:var(--ds-accent);color:#fff;font-size:1.2rem;letter-spacing:.06em}
.dsb .dsb-quote{margin:0;padding-left:2rem;border-left:3px solid var(--ds-accent)}.dsb .dsb-quote blockquote{margin:0;padding:0;border:0;background:none;color:inherit;font-size:inherit;line-height:1.5;font-style:italic;text-align:inherit}.dsb .dsb-quote{font-size:2rem}.dsb .dsb-quote blockquote::before,.dsb .dsb-quote blockquote::after{display:none}.dsb .dsb-quote figcaption{margin-top:1rem;opacity:.75}
.dsb .dsb-ul,.dsb .dsb-ol{margin:0;padding-left:2rem;line-height:1.8}
.dsb .dsb-il{list-style:none;margin:0;padding:0;display:grid;gap:.8rem}.dsb .dsb-il li{display:flex;gap:1rem;align-items:flex-start}.dsb .dsb-il .dsb-ic{flex:none;margin-top:.3rem;color:var(--ds-accent)}
.dsb .dsb-section[data-scheme=inverse] .dsb-il .dsb-ic,.dsb .dsb-section[data-scheme=accent] .dsb-il .dsb-ic{color:currentColor}
.dsb .dsb-btns{display:flex;flex-wrap:wrap;gap:1.2rem;align-items:center}
.dsb .dsb-btns[data-align=center]{justify-content:center}.dsb .dsb-btns[data-align=right]{justify-content:flex-end}
.dsb .button{display:inline-flex;align-items:center;gap:.8rem;margin:0}
.dsb .dsb-btn-s{min-height:3.8rem;padding:0 2rem;font-size:1.3rem}.dsb .dsb-btn-l{min-height:5.6rem;padding:0 4rem;font-size:1.7rem}
.dsb .dsb-outline{border:1px solid currentColor;border-radius:var(--ds-r-btn);padding:0 2.4rem;min-height:4.5rem;background:transparent;color:inherit;text-decoration:none}
.dsb .dsb-tlink{display:inline-flex;align-items:center;gap:.6rem;font-weight:600}
.dsb .dsb-iconbtn{display:inline-grid;place-items:center;width:4.8rem;height:4.8rem;border-radius:50%;background:var(--ds-accent);color:#fff}
.dsb .dsb-on-dark{background:#fff;color:var(--ds-accent)}
@media (max-width:749px){.dsb .dsb-fullm{width:100%;justify-content:center}}
.dsb .dsb-img{margin:0;overflow:hidden}
.dsb .dsb-img img,.dsb .dsb-tile img,.dsb .dsb-gal img,.dsb .dsb-toi img,.dsb .dsb-card-m img,.dsb .dsb-promo>img{display:block;width:100%;height:100%;object-fit:cover}
.dsb .dsb-img[data-ratio]:not([data-ratio=auto]) :is(img,.dsb-ph){aspect-ratio:var(--ar)}
.dsb [data-ratio="1-1"]{--ar:1/1}.dsb [data-ratio="4-3"]{--ar:4/3}.dsb [data-ratio="3-2"]{--ar:3/2}.dsb [data-ratio="16-9"]{--ar:16/9}.dsb [data-ratio="3-4"]{--ar:3/4}.dsb [data-ratio="2-3"]{--ar:2/3}.dsb [data-ratio="9-16"]{--ar:9/16}
.dsb .dsb-img img{border-radius:inherit}
.dsb .dsb-circle{border-radius:50%!important}.dsb .dsb-circle img{aspect-ratio:1/1;border-radius:50%}
.dsb .dsb-logo img{object-fit:contain;height:auto}
.dsb .dsb-bleed{width:100vw;margin-left:calc(50% - 50vw)}
.dsb .dsb-ph{display:grid;place-items:center;min-height:16rem;background:repeating-linear-gradient(45deg,rgb(0 0 0/.04) 0 10px,rgb(0 0 0/.07) 10px 20px);color:rgb(0 0 0/.55);font-size:1.3rem;border-radius:inherit;text-align:center;padding:1rem}
.dsb .dsb-ph-t{opacity:.55}
.dsb .dsb-tile{position:relative;display:block;overflow:hidden;aspect-ratio:4/5;color:#fff;text-decoration:none}
.dsb .dsb-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgb(0 0 0/.65),transparent 55%)}
.dsb .dsb-tile .h3{position:absolute;left:2rem;bottom:1.6rem;z-index:1;color:#fff;margin:0}
.dsb .dsb-tile img{transition:transform .5s}.dsb .dsb-tile:hover img{transform:scale(1.04)}
.dsb .dsb-toi{position:relative;margin:0;overflow:hidden;color:#fff}.dsb .dsb-toi figcaption{position:absolute;inset:0;display:flex;flex-direction:column;gap:.6rem;justify-content:center;align-items:center;text-align:center;padding:2rem;background:rgb(0 0 0/.4)}
.dsb .dsb-toi[data-pos=bottom] figcaption{justify-content:flex-end;align-items:flex-start;text-align:left;background:linear-gradient(to top,rgb(0 0 0/.65),transparent 60%)}
.dsb .dsb-toi .h2{color:#fff}
.dsb .dsb-embed{position:relative;overflow:hidden;aspect-ratio:var(--ar,16/9)}.dsb .dsb-embed iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.dsb .dsb-video{display:block;width:100%;height:auto;background:#000}
.dsb .dsb-ext{overflow:hidden}.dsb .dsb-ext iframe{display:block;width:100%;border:0}
.dsb .dsb-map{overflow:hidden}.dsb .dsb-map iframe{display:block;width:100%;height:32rem;border:0;border-radius:inherit}.dsb .dsb-map p{display:flex;gap:.8rem;align-items:center;flex-wrap:wrap;margin-top:1rem}
.dsb .dsb-card{display:flex;flex-direction:column;overflow:hidden;background:var(--ds-bg);color:var(--ds-text);border:1px solid rgb(0 0 0/.08)}
.dsb .dsb-card-soft{background:var(--ds-soft);border:0}
.dsb .dsb-card-m{aspect-ratio:4/3;overflow:hidden}
.dsb .dsb-card-b{display:flex;flex-direction:column;gap:1rem;padding:2rem;flex:1}
.dsb .dsb-card-b>div:last-child{margin-top:auto}
.dsb .dsb-card-h{flex-direction:row}.dsb .dsb-card-h .dsb-card-m{flex:0 0 40%;aspect-ratio:auto}
@media (max-width:749px){.dsb .dsb-card-h{flex-direction:column}.dsb .dsb-card-h .dsb-card-m{aspect-ratio:4/3}}
.dsb .dsb-price{font-weight:600}
.dsb .dsb-feat{display:flex;flex-direction:column;gap:1rem}.dsb .dsb-feat-i{display:inline-grid;place-items:center;width:4.8rem;height:4.8rem;border-radius:1.2rem;background:var(--ds-bg);color:var(--ds-accent)}
.dsb .dsb-testi{margin:0;display:flex;flex-direction:column;gap:1.4rem}.dsb .dsb-testi blockquote{margin:0;font-size:1.7rem;line-height:1.6}.dsb .dsb-testi figcaption{display:flex;gap:1.2rem;align-items:center}
.dsb .dsb-stars{color:#f60;letter-spacing:.2em}
.dsb .dsb-av{width:4.8rem;height:4.8rem;border-radius:50%;object-fit:cover}
.dsb .dsb-team{display:flex;flex-direction:column;gap:.8rem;text-align:center;align-items:center}.dsb .dsb-team-p{width:16rem;height:16rem;border-radius:50%;object-fit:cover}
.dsb .dsb-price-card{display:flex;flex-direction:column;gap:1.4rem;background:var(--ds-bg);color:var(--ds-text)}
.dsb .dsb-price-card.is-feat{outline:2px solid var(--ds-accent);outline-offset:-2px}
.dsb .dsb-price-card .button{margin-top:auto;justify-content:center}
.dsb .dsb-amount{display:flex;align-items:baseline;gap:.6rem}
.dsb .dsb-contact{display:flex;flex-direction:column;gap:.8rem}.dsb .dsb-contact p{display:flex;gap:.8rem;align-items:center}
.dsb .dsb-acc details{border-bottom:1px solid rgb(0 0 0/.12)}
.dsb .dsb-acc summary{display:flex;justify-content:space-between;align-items:center;gap:1.6rem;padding:1.8rem 0;cursor:pointer;list-style:none}
.dsb .dsb-acc summary::-webkit-details-marker{display:none}
.dsb .dsb-acc summary:focus-visible{outline:2px solid var(--ds-accent);outline-offset:2px}
.dsb .dsb-acc-i{position:relative;flex:none;width:1.4rem;height:1.4rem}.dsb .dsb-acc-i::before,.dsb .dsb-acc-i::after{content:"";position:absolute;left:0;top:50%;width:100%;height:2px;background:currentColor;transition:transform .2s}
.dsb .dsb-acc-i::after{transform:rotate(90deg)}.dsb .dsb-acc details[open] .dsb-acc-i::after{transform:rotate(0)}
.dsb .dsb-acc .rte{padding:0 0 1.8rem}
.dsb .dsb-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));gap:2.4rem;margin:0}.dsb .dsb-stats div{display:flex;flex-direction:column-reverse}.dsb .dsb-stats dd{margin:0}
.dsb .dsb-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(20rem,1fr));gap:2.4rem;counter-reset:s}
.dsb .dsb-steps li{display:flex;flex-direction:column;gap:.8rem}.dsb .dsb-step-n{display:inline-grid;place-items:center;width:4rem;height:4rem;border-radius:50%;background:var(--ds-accent);color:#fff;font-weight:700}
.dsb .dsb-note{display:flex;gap:1.2rem;padding:1.6rem 2rem;border-radius:var(--ds-r-card);background:rgb(35 70 182/.08);color:var(--ds-text)}
.dsb .dsb-note[data-v=success]{background:rgb(31 122 61/.1)}.dsb .dsb-note[data-v=warning]{background:rgb(138 90 0/.1)}.dsb .dsb-note .dsb-ic{flex:none}
.dsb .dsb-hours{border-collapse:collapse;width:100%}.dsb .dsb-hours th,.dsb .dsb-hours td{text-align:left;padding:.8rem 0;border-bottom:1px solid rgb(0 0 0/.1);font-weight:400}.dsb .dsb-hours td{text-align:right}
.dsb .dsb-addr{font-style:normal;line-height:1.7}
.dsb .dsb-tablewrap{overflow-x:auto}.dsb .dsb-table{border-collapse:collapse;width:100%;min-width:48rem}.dsb .dsb-table caption{text-align:left;padding-bottom:1rem;font-weight:600}
.dsb .dsb-table th,.dsb .dsb-table td{padding:1.2rem;border-bottom:1px solid rgb(0 0 0/.1);text-align:left}.dsb .dsb-table thead th{background:var(--ds-soft)}.dsb .dsb-table td{text-align:center}
.dsb .dsb-table tbody th{position:sticky;left:0;background:var(--ds-bg)}
.dsb .dsb-hero{position:relative;display:flex;align-items:center;background:var(--ds-ink) center/cover no-repeat;color:#fff;overflow:hidden}
.dsb .dsb-hero-in{position:relative;display:flex;flex-direction:column;gap:2rem;padding-top:6rem;padding-bottom:6rem;width:100%}
.dsb .dsb-hero[data-align=center] .dsb-hero-in{align-items:center;text-align:center}.dsb .dsb-hero[data-align=center] .dsb-btns{justify-content:center}
.dsb .dsb-hero .h0{color:#fff;max-width:20ch}
.dsb .dsb-cta{display:flex;flex-direction:column;gap:1.6rem;align-items:center}
.dsb .dsb-cta .h1{color:inherit}
.dsb .dsb-inline-cta{display:flex;gap:.8rem;flex-wrap:wrap;align-items:center}
.dsb .dsb-promo{position:relative;display:grid;overflow:hidden;color:#fff}.dsb .dsb-promo>img,.dsb .dsb-promo>.dsb-ph{grid-area:1/1;min-height:inherit}
.dsb .dsb-promo-c{grid-area:1/1;position:relative;display:flex;flex-direction:column;gap:1.4rem;justify-content:center;padding:4rem;background:linear-gradient(90deg,rgb(0 0 0/.6),transparent)}.dsb .dsb-promo-c .h1{color:#fff;max-width:18ch}
.dsb .dsb-ann{margin:0}.dsb .dsb-ann a{color:inherit;text-decoration:underline}
.dsb .dsb-gal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.dsb .dsb-gal figure,.dsb .dsb-row figure{margin:0;overflow:hidden;border-radius:var(--ds-r-media)}
.dsb .dsb-gal:not([data-ratio=auto]) img{aspect-ratio:var(--ar,1/1)}
.dsb .dsb-row{display:flex;gap:1.2rem;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:.8rem}.dsb .dsb-row figure{flex:0 0 clamp(22rem,30vw,36rem);scroll-snap-align:start}.dsb .dsb-row img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
.dsb .dsb-row:focus-visible{outline:2px solid var(--ds-accent);outline-offset:4px}
.dsb .dsb-social{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:1.2rem}.dsb .dsb-social a{display:inline-flex;align-items:center;gap:.6rem}
.dsb .dsb-varsel{display:flex;flex-direction:column;gap:1rem}
`.replace(/\n/g, '');
export const BASE_CSS = BASE_CSS_1 + CSS2 + CSS3;
