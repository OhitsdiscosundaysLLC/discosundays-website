/**
 * Visual builder — element registry (increment 1 of Phase 2). Each entry is one catalogue record
 * (docs/builder/ELEMENT_CATALOGUE.md, same id) with its fields, defaults and a server-side renderer.
 * Renderers return static HTML that uses the theme's own classes (page-width, button--primary, h1…, rte), so
 * builder content looks like the rest of the site. No element here needs visitor-side JavaScript.
 */
import { esc, safeColor, safeEmbed, safeHref, safeMedia, sanitizeRich, type BNode, type Field, type StyleMap } from './schema';

export type Ctx = { lang: 'en' | 'es' };
export type ElementDef = {
  id: string; label: string; cat: string; desc: string;
  fields: Field[];
  defaults: Record<string, unknown>;
  styles?: StyleMap;
  /** container layout; children render inside */
  container?: 'block' | 'flex' | 'grid';
  /** layout of a non-container element whose items are laid out by Style settings (e.g. galleries) */
  display?: 'flex' | 'grid';
  /** element ids allowed as children ('*' = any except section) */
  accepts?: string[] | '*';
  render: (n: BNode, a: string, kids: string, c: Ctx) => string;
};
export const CATS: [string, string][] = [
  ['structure', 'Structure and layout'], ['text', 'Text'], ['buttons', 'Buttons'], ['images', 'Images'], ['video', 'Video and embeds'],
  ['cards', 'Cards'], ['services', 'Services and booking'], ['interactive', 'Accordions'], ['data', 'Information'], ['marketing', 'Marketing'],
  ['gallery', 'Galleries'], ['social', 'Social and contact'],
];

/* ---------- helpers ---------- */
type P = Record<string, unknown>;
const s = (p: P, k: string) => (typeof p[k] === 'string' ? (p[k] as string) : '');
const list = (p: P, k: string) => (Array.isArray(p[k]) ? (p[k] as P[]) : []);
const t = (v: unknown) => esc(v);
const href = (v: unknown) => esc(safeHref(v) || '#');
const ext = (v: unknown) => /^https?:/.test(safeHref(v) || '');
const tgt = (p: P, k = 'link') => { const l = (p[k] || {}) as P; const h = safeHref(l.href); return { h: esc(h || '#'), nt: !!l.newTab || (!!h && /^https?:/.test(h)) }; };
const aAttrs = (p: P, k = 'link') => { const x = tgt(p, k); return `href="${x.h}"${x.nt ? ' target="_blank" rel="noopener noreferrer"' : ''}`; };
const img = (src: unknown, alt: unknown, cls = '', extra = '') => { const u = safeMedia(src); return u ? `<img src="${esc(u)}" alt="${t(alt)}" loading="lazy" decoding="async" class="${cls}"${extra}>` : `<div class="dsb-ph ${cls}" role="img" aria-label="Image not chosen yet">Choose an image</div>`; };
const ICONS: Record<string, string> = {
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
const F = {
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
const HEAD_SIZES: [string, string][] = [['h0', 'Display'], ['h1', 'Large'], ['h2', 'Medium'], ['h3', 'Small'], ['h4', 'Extra small']];
const LEVELS: [string, string][] = [['h1', 'H1 (page title — once per page)'], ['h2', 'H2'], ['h3', 'H3'], ['h4', 'H4']];
const ALIGN: [string, string][] = [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']];
const BTN_STYLE: [string, string][] = [['primary', 'Primary (solid)'], ['secondary', 'Secondary'], ['outline', 'Outline'], ['text', 'Text link']];
const btnCls = (style: string, size?: string) => (style === 'text' ? 'dsb-tlink link underlined-link' : `button ${style === 'secondary' ? 'button--secondary' : style === 'outline' ? 'button--tertiary dsb-outline' : 'button--primary'}${size === 'small' ? ' dsb-btn-s' : size === 'large' ? ' dsb-btn-l' : ''}`);

/* ---------- families ---------- */
const containers: ElementDef[] = [
  { id: 'section', label: 'Section', cat: 'structure', desc: 'Full-width page band that holds everything else.', container: 'block', accepts: '*',
    fields: [F.sel('width', 'Content width', [['page', 'Page width'], ['narrow', 'Narrow (reading)'], ['full', 'Full width']]), F.sel('scheme', 'Colour scheme', [['light', 'Light'], ['soft', 'Soft grey'], ['inverse', 'Dark'], ['accent', 'Accent blue']]), F.text('anchor', 'Anchor name (for “scroll to” links)', 40), F.img('bgImage', 'Background image (optional)', false), F.sel('overlay', 'Darken background image', [['0', 'None'], ['30', 'Light'], ['50', 'Medium'], ['70', 'Strong']])],
    defaults: { width: 'page', scheme: 'light', anchor: '', bgImage: '', overlay: '50' }, styles: { base: { pt: 48, pb: 48 }, m: { pt: 32, pb: 32 } },
    render: (n, a, k) => { const p = n.props; const bg = safeMedia(p.bgImage); const anchor = s(p, 'anchor').replace(/[^a-z0-9-]/gi, '').toLowerCase();
      return `<div ${a}${anchor ? ` id="${anchor}"` : ''} data-scheme="${t(p.scheme)}"${bg ? ` style="background-image:url('${esc(bg)}')"` : ''}>${bg ? `<span class="dsb-ov" style="opacity:${Number(p.overlay) / 100}"></span>` : ''}<div class="${p.width === 'full' ? 'dsb-full' : p.width === 'narrow' ? 'page-width dsb-narrow' : 'page-width'} dsb-in">${k}</div></div>`; } },
  { id: 'container', label: 'Container', cat: 'structure', desc: 'Groups elements; stacks them vertically.', container: 'flex', accepts: '*', fields: [], defaults: {}, styles: { base: { direction: 'column', gap: 16 } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'box', label: 'Box', cat: 'structure', desc: 'A padded panel with a background and rounded corners.', container: 'flex', accepts: '*', fields: [], defaults: {}, styles: { base: { direction: 'column', gap: 12, pt: 24, pr: 24, pb: 24, pl: 24, bg: 'soft', radius: 10 } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'flex-container', label: 'Flex container', cat: 'structure', desc: 'Lays children in a row or column with alignment controls (Style tab).', container: 'flex', accepts: '*', fields: [], defaults: {}, styles: { base: { direction: 'row', wrap: true, gap: 16, align: 'center' } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'grid-container', label: 'Grid container', cat: 'structure', desc: 'Equal columns; set the number per device in the Style tab.', container: 'grid', accepts: '*', fields: [], defaults: {}, styles: { base: { columns: 3, gap: 24 }, t: { columns: 2 }, m: { columns: 1 } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'horizontal-stack', label: 'Horizontal stack', cat: 'structure', desc: 'Children side by side, wrapping when there is no room.', container: 'flex', accepts: '*', fields: [], defaults: {}, styles: { base: { direction: 'row', wrap: true, gap: 12, align: 'center' } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'vertical-stack', label: 'Vertical stack', cat: 'structure', desc: 'Children one under another.', container: 'flex', accepts: '*', fields: [], defaults: {}, styles: { base: { direction: 'column', gap: 16 } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'columns', label: 'Columns', cat: 'structure', desc: '2–4 columns; each child is one column. Stacks on mobile.', container: 'grid', accepts: '*', fields: [], defaults: {}, styles: { base: { columns: 2, gap: 32 }, m: { columns: 1 } }, render: (_n, a, k) => `<div ${a}>${k}</div>` },
  { id: 'split-layout', label: 'Split layout', cat: 'structure', desc: 'Two halves (media + content) with a chosen ratio; stacks on mobile.', container: 'grid', accepts: '*',
    fields: [F.sel('ratio', 'Ratio', [['1-1', '50 / 50'], ['3-2', '60 / 40'], ['2-3', '40 / 60'], ['2-1', '66 / 33'], ['1-2', '33 / 66']]), F.bool('reverseMobile', 'On mobile, show the second half first')],
    defaults: { ratio: '1-1', reverseMobile: false }, styles: { base: { gap: 40, align: 'center' }, m: { gap: 24 } },
    render: (n, a, k) => `<div ${a} data-ratio="${t(n.props.ratio)}"${n.props.reverseMobile ? ' data-rev="1"' : ''}>${k}</div>` },
  { id: 'background-image', label: 'Background image container', cat: 'images', desc: 'A container with an image behind its content (with a darkening overlay for readable text).', container: 'flex', accepts: '*',
    fields: [F.img('src', 'Background image'), F.sel('overlay', 'Darken', [['0', 'None'], ['30', 'Light'], ['50', 'Medium'], ['70', 'Strong']]), F.sel('focus', 'Image focus', [['center', 'Centre'], ['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right']])],
    defaults: { src: '', overlay: '50', focus: 'center' }, styles: { base: { direction: 'column', justify: 'center', align: 'center', minHeight: 420, pt: 48, pr: 24, pb: 48, pl: 24, radius: 10, textAlign: 'center', color: 'white', gap: 16 } },
    render: (n, a, k) => { const u = safeMedia(n.props.src); return `<div ${a} style="${u ? `background-image:url('${esc(u)}');` : ''}background-position:${t(n.props.focus || 'center')}"><span class="dsb-ov" style="opacity:${Number(n.props.overlay) / 100}"></span><div class="dsb-over">${k}</div></div>`; } },
  { id: 'responsive-visibility-wrapper', label: 'Show only on…', cat: 'structure', desc: 'Shows its content only on the chosen devices.', container: 'flex', accepts: '*',
    fields: [F.bool('desktop', 'Desktop and laptop'), F.bool('tablet', 'Tablet'), F.bool('mobile', 'Mobile')], defaults: { desktop: true, tablet: true, mobile: true }, styles: { base: { direction: 'column', gap: 16 } },
    render: (n, a, k) => `<div ${a} data-vis="${n.props.desktop ? 'd' : ''}${n.props.tablet ? 't' : ''}${n.props.mobile ? 'm' : ''}">${k}</div>` },
];

const layoutBits: ElementDef[] = [
  { id: 'spacer', label: 'Spacer', cat: 'structure', desc: 'Empty vertical space.', fields: [{ key: 'h', label: 'Height (px)', type: 'number', min: 4, max: 400 }], defaults: { h: 48 }, render: (n, a) => `<div ${a} style="height:${Math.min(400, Math.max(4, Number(n.props.h) || 48))}px" aria-hidden="true"></div>` },
  { id: 'divider', label: 'Divider', cat: 'structure', desc: 'A horizontal line between content.', fields: [F.sel('weight', 'Thickness', [['1', 'Thin'], ['2', 'Medium'], ['4', 'Thick']]), F.sel('w', 'Width', [['100', 'Full'], ['50', 'Half'], ['15', 'Short accent']])], defaults: { weight: '1', w: '100' }, styles: { base: { mt: 8, mb: 8 } },
    render: (n, a) => `<hr ${a} style="border:0;border-top:${Number(n.props.weight) || 1}px solid currentColor;opacity:.2;width:${Number(n.props.w) || 100}%">` },
];

const textEls: ElementDef[] = [
  { id: 'heading', label: 'Heading', cat: 'text', desc: 'A title. Choose the outline level (for search engines and screen readers) and the visual size separately.',
    fields: [F.text('text', 'Heading', 200, true), F.sel('level', 'Outline level', LEVELS), F.sel('size', 'Size', HEAD_SIZES)], defaults: { text: 'Your heading', level: 'h2', size: 'h1' },
    render: (n, a) => { const l = ['h1', 'h2', 'h3', 'h4'].includes(s(n.props, 'level')) ? s(n.props, 'level') : 'h2'; const sz = HEAD_SIZES.some(([k]) => k === n.props.size) ? n.props.size : 'h1'; return `<${l} ${a.replace('class="', `class="${sz} dsb-h `)}>${t(n.props.text)}</${l}>`; } },
  { id: 'subheading', label: 'Subheading', cat: 'text', desc: 'A secondary title under a heading.', fields: [F.text('text', 'Subheading', 200, true), F.sel('level', 'Outline level', [['p', 'Not a heading (styled text)'], ['h2', 'H2'], ['h3', 'H3'], ['h4', 'H4']])], defaults: { text: 'A short supporting line', level: 'p' },
    render: (n, a) => { const l = ['h2', 'h3', 'h4'].includes(s(n.props, 'level')) ? s(n.props, 'level') : 'p'; return `<${l} ${a.replace('class="', 'class="h4 dsb-sub ')}>${t(n.props.text)}</${l}>`; } },
  { id: 'eyebrow-text', label: 'Eyebrow text', cat: 'text', desc: 'A small label above a heading.', fields: [F.text('text', 'Text', 80, true)], defaults: { text: 'Studio sessions' }, render: (n, a) => `<p ${a.replace('class="', 'class="dsb-eyebrow ')}>${t(n.props.text)}</p>` },
  { id: 'paragraph', label: 'Paragraph', cat: 'text', desc: 'One plain paragraph.', fields: [F.area('text', 'Text', 3000)], defaults: { text: 'Write a short paragraph here.' }, render: (n, a) => `<p ${a}>${t(n.props.text).replace(/\n/g, '<br>')}</p>` },
  { id: 'rich-text', label: 'Rich text', cat: 'text', desc: 'Formatted text: paragraphs, bold, italic, links, lists, subheadings.', fields: [F.rich()], defaults: { html: '<p>Write your text here. <strong>Bold</strong>, <em>italic</em> and <a href="/pages/contact">links</a> are supported.</p>' },
    render: (n, a) => `<div ${a.replace('class="', 'class="rte ')}>${sanitizeRich(n.props.html)}</div>` },
  { id: 'blockquote', label: 'Quote', cat: 'text', desc: 'A highlighted quotation with its source.', fields: [F.area('quote', 'Quote', 1000), F.text('cite', 'Who said it', 120)], defaults: { quote: 'A quotation goes here.', cite: '' },
    render: (n, a) => `<figure ${a.replace('class="', 'class="dsb-quote ')}><blockquote>${t(n.props.quote)}</blockquote>${s(n.props, 'cite') ? `<figcaption>— ${t(n.props.cite)}</figcaption>` : ''}</figure>` },
  { id: 'caption', label: 'Caption', cat: 'text', desc: 'Small explanatory text.', fields: [F.text('text', 'Caption', 300)], defaults: { text: 'Caption text' }, render: (n, a) => `<p ${a.replace('class="', 'class="dsb-cap ')}>${t(n.props.text)}</p>` },
  { id: 'image-caption', label: 'Image caption', cat: 'text', desc: 'Credit or caption under an image.', fields: [F.text('text', 'Caption', 300)], defaults: { text: 'Photo: …' }, render: (n, a) => `<p ${a.replace('class="', 'class="dsb-cap ')}>${t(n.props.text)}</p>` },
  { id: 'label', label: 'Label / badge', cat: 'text', desc: 'A small pill such as “New” or “Popular”.', fields: [F.text('text', 'Text', 40, true)], defaults: { text: 'New' }, render: (n, a) => `<span ${a.replace('class="', 'class="dsb-badge ')}>${t(n.props.text)}</span>` },
  { id: 'unordered-list', label: 'Bulleted list', cat: 'text', desc: 'A list with bullets.', fields: [{ key: 'items', label: 'Items', type: 'list', maxItems: 50, fields: [F.text('text', 'Item', 300)] }], defaults: { items: [{ text: 'First point' }, { text: 'Second point' }] },
    render: (n, a) => `<ul ${a.replace('class="', 'class="dsb-ul ')}>${list(n.props, 'items').map((i) => `<li>${t(i.text)}</li>`).join('')}</ul>` },
  { id: 'numbered-list', label: 'Numbered list', cat: 'text', desc: 'A list with numbers.', fields: [{ key: 'items', label: 'Items', type: 'list', maxItems: 50, fields: [F.text('text', 'Item', 300)] }], defaults: { items: [{ text: 'First step' }, { text: 'Second step' }] },
    render: (n, a) => `<ol ${a.replace('class="', 'class="dsb-ol ')}>${list(n.props, 'items').map((i) => `<li>${t(i.text)}</li>`).join('')}</ol>` },
  { id: 'icon-list', label: 'Icon list', cat: 'text', desc: 'Points with an icon each (features, what’s included).', fields: [{ key: 'items', label: 'Items', type: 'list', maxItems: 30, fields: [F.icon(), F.text('text', 'Text', 300)] }], defaults: { items: [{ icon: 'check', text: 'Professional engineer' }, { icon: 'check', text: 'Industry-standard gear' }, { icon: 'check', text: 'Files delivered the same day' }] },
    render: (n, a) => `<ul ${a.replace('class="', 'class="dsb-il ')}>${list(n.props, 'items').map((i) => `<li>${icon(i.icon)}<span>${t(i.text)}</span></li>`).join('')}</ul>` },
  { id: 'text-on-image', label: 'Text on image', cat: 'text', desc: 'An image with a heading and line on top.', fields: [F.img(), F.alt(), F.text('title', 'Heading', 120), F.text('text', 'Text', 300), F.sel('pos', 'Text position', [['center', 'Centre'], ['bottom', 'Bottom left']])], defaults: { src: '', alt: '', title: 'Heading', text: '', pos: 'center' }, styles: { base: { radius: 10 } },
    render: (n, a) => `<figure ${a.replace('class="', 'class="dsb-toi ')} data-pos="${t(n.props.pos)}">${img(n.props.src, n.props.alt)}<figcaption><span class="h2">${t(n.props.title)}</span>${s(n.props, 'text') ? `<span>${t(n.props.text)}</span>` : ''}</figcaption></figure>` },
];

const btnFields = (extra: Field[] = []): Field[] => [F.text('label', 'Label', 60, true), ...extra, F.sel('size', 'Size', [['medium', 'Medium'], ['small', 'Small'], ['large', 'Large']]), F.bool('full', 'Full width on mobile')];
const btn = (style: string, a: string, p: P, inner: string, attrs: string) => `<a ${a.replace('class="', `class="${btnCls(style, s(p, 'size'))} ${p.full ? 'dsb-fullm ' : ''}`)} ${attrs}>${inner}</a>`;
const buttons: ElementDef[] = [
  ...(['primary', 'secondary', 'outline'] as const).map((st): ElementDef => ({ id: `${st}-button`, label: `${st[0].toUpperCase()}${st.slice(1)} button`, cat: 'buttons', desc: st === 'primary' ? 'The main action (solid).' : st === 'secondary' ? 'A second action next to a primary one.' : 'A lighter, outlined action.',
    fields: btnFields([F.link()]), defaults: { label: st === 'primary' ? 'Book a session' : 'Learn more', link: { href: '/pages/services' }, size: 'medium', full: false }, render: (n, a) => btn(st, a, n.props, t(n.props.label), aAttrs(n.props)) })),
  { id: 'text-button', label: 'Text link', cat: 'buttons', desc: 'An underlined text link with an arrow.', fields: [F.text('label', 'Label', 80, true), F.link()], defaults: { label: 'See all services', link: { href: '/pages/services' } }, render: (n, a) => `<a ${a.replace('class="', 'class="dsb-tlink link underlined-link ')} ${aAttrs(n.props)}>${t(n.props.label)} ${icon('arrow', 16)}</a>` },
  { id: 'icon-button', label: 'Icon button', cat: 'buttons', desc: 'A round button with only an icon (its name is read out to screen readers).', fields: [F.icon(), F.text('label', 'Accessible name (what it does)', 80, true), F.link()], defaults: { icon: 'play', label: 'Play', link: { href: '#' } },
    render: (n, a) => `<a ${a.replace('class="', 'class="dsb-iconbtn ')} ${aAttrs(n.props)} aria-label="${t(n.props.label)}">${icon(n.props.icon, 22)}</a>` },
  { id: 'icon-and-text-button', label: 'Button with icon', cat: 'buttons', desc: 'A button with an icon before or after the label.', fields: btnFields([F.link(), F.icon(), F.sel('style', 'Style', BTN_STYLE), F.sel('at', 'Icon position', [['after', 'After'], ['before', 'Before']])]), defaults: { label: 'Listen now', icon: 'play', style: 'primary', at: 'before', link: { href: '#' }, size: 'medium' },
    render: (n, a) => { const i = icon(n.props.icon, 18); return btn(s(n.props, 'style') || 'primary', a, n.props, n.props.at === 'after' ? `${t(n.props.label)} ${i}` : `${i} ${t(n.props.label)}`, aAttrs(n.props)); } },
  { id: 'external-link-button', label: 'External link button', cat: 'buttons', desc: 'Opens another website in a new tab (shown with an outward arrow).', fields: btnFields([F.link('link', 'Website address (https://…)'), F.sel('style', 'Style', BTN_STYLE)]), defaults: { label: 'Visit', link: { href: 'https://' , newTab: true }, style: 'outline' },
    render: (n, a) => { const h = safeHref((n.props.link as P | undefined)?.href); return btn(s(n.props, 'style') || 'outline', a, n.props, `${t(n.props.label)} <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span>`, `href="${esc(h && ext(h) ? h : '#')}" target="_blank" rel="noopener noreferrer"`); } },
  { id: 'contact-button', label: 'Contact button', cat: 'buttons', desc: 'Goes to the contact page.', fields: btnFields([F.sel('style', 'Style', BTN_STYLE)]), defaults: { label: 'Contact us', style: 'secondary' }, render: (n, a, _k, c) => btn(s(n.props, 'style') || 'secondary', a, n.props, t(n.props.label), `href="${c.lang === 'es' ? '/es' : ''}/pages/contact"`) },
  { id: 'email-button', label: 'Email button', cat: 'buttons', desc: 'Opens an email to the address you enter.', fields: btnFields([F.text('email', 'Email address', 120, true), F.sel('style', 'Style', BTN_STYLE)]), defaults: { label: 'Email us', email: '', style: 'outline' },
    render: (n, a) => { const h = safeHref(`mailto:${s(n.props, 'email')}`); return btn(s(n.props, 'style') || 'outline', a, n.props, `${icon('mail', 18)} ${t(n.props.label)}`, `href="${esc(h || '#')}"`); } },
  { id: 'phone-button', label: 'Phone button', cat: 'buttons', desc: 'Calls the number you enter (on phones).', fields: btnFields([F.text('phone', 'Phone number', 30, true), F.sel('style', 'Style', BTN_STYLE)]), defaults: { label: 'Call us', phone: '', style: 'outline' },
    render: (n, a) => { const h = safeHref(`tel:${s(n.props, 'phone')}`); return btn(s(n.props, 'style') || 'outline', a, n.props, `${icon('phone', 18)} ${t(n.props.label)}`, `href="${esc(h || '#')}"`); } },
  { id: 'scroll-to-section-button', label: 'Scroll-to-section button', cat: 'buttons', desc: 'Jumps to a section on this page (give that section an anchor name).', fields: btnFields([F.text('anchor', 'Anchor name of the target section', 40, true), F.sel('style', 'Style', BTN_STYLE)]), defaults: { label: 'See prices', anchor: '', style: 'secondary' },
    render: (n, a) => btn(s(n.props, 'style') || 'secondary', a, n.props, t(n.props.label), `href="#${esc(s(n.props, 'anchor').replace(/[^a-z0-9-]/gi, '').toLowerCase())}"`) },
  { id: 'multi-action-button-group', label: 'Button group', cat: 'buttons', desc: 'Two or three buttons side by side (stack on mobile).', fields: [{ key: 'buttons', label: 'Buttons', type: 'list', maxItems: 4, fields: [F.text('label', 'Label', 60), F.link(), F.sel('style', 'Style', BTN_STYLE)] }, F.sel('align', 'Alignment', ALIGN)],
    defaults: { buttons: [{ label: 'Book a session', link: { href: '/pages/services' }, style: 'primary' }, { label: 'Contact us', link: { href: '/pages/contact' }, style: 'secondary' }], align: 'left' },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-btns ')} data-align="${t(n.props.align)}">${list(n.props, 'buttons').map((b) => btn(s(b, 'style') || 'primary', 'class=""', b, t(b.label), aAttrs(b))).join('')}</div>` },
];

const bookingEls: ElementDef[] = [
  { id: 'booking-button', label: 'Booking button', cat: 'services', desc: 'Opens the Square booking page of the service you choose. Uses the destination saved in Links › Square booking buttons, so changing it there updates every button.',
    fields: btnFields([{ key: 'service', label: 'Service', type: 'booking', required: true }, F.sel('style', 'Style', BTN_STYLE)]), defaults: { label: '', service: '', style: 'primary', size: 'medium' },
    render: (n, a, _k, c) => btn(s(n.props, 'style') || 'primary', a, n.props, t(s(n.props, 'label') || (c.lang === 'es' ? 'Reservar ahora' : 'Book now')), `data-ds-booking="${esc(s(n.props, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer"`) },
  { id: 'service-card', label: 'Service card', cat: 'services', desc: 'Image, service name, price line, short text and a Book button bound to the service.',
    fields: [{ key: 'service', label: 'Service (booking destination)', type: 'booking', required: true }, F.img('src', 'Image', false), F.alt(), F.text('title', 'Name', 120, true), F.text('price', 'Price line (display text, e.g. “$75 / hour”)', 80), F.area('text', 'Short description', 400), F.text('label', 'Button label', 40), F.link('more', 'Details page (optional)')],
    defaults: { service: '', src: '', alt: '', title: 'Mixing', price: '', text: '', label: '', more: { href: '' } }, styles: { base: { radius: 10 } },
    render: (n, a, _k, c) => { const p = n.props; const more = safeHref((p.more as P | undefined)?.href);
      return `<article ${a.replace('class="', 'class="dsb-card ')}>${safeMedia(p.src) ? `<div class="dsb-card-m">${img(p.src, p.alt)}</div>` : ''}<div class="dsb-card-b"><h3 class="h3">${t(p.title)}</h3>${s(p, 'price') ? `<p class="dsb-price">${t(p.price)}</p>` : ''}${s(p, 'text') ? `<p>${t(p.text)}</p>` : ''}<div class="dsb-btns"><a class="button button--primary" data-ds-booking="${esc(s(p, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer">${t(s(p, 'label') || (c.lang === 'es' ? 'Reservar ahora' : 'Book now'))}<span class="visually-hidden"> — ${t(p.title)}</span></a>${more ? `<a class="dsb-tlink link underlined-link" href="${esc(more)}">${c.lang === 'es' ? 'Detalles' : 'Details'}</a>` : ''}</div></div></article>`; } },
  { id: 'booking-cta', label: 'Booking call-to-action', cat: 'services', desc: 'A heading, line and Book button for one service.', fields: [F.text('title', 'Heading', 120, true), F.text('text', 'Line', 300), { key: 'service', label: 'Service', type: 'booking', required: true }, F.text('label', 'Button label', 40)],
    defaults: { title: 'Ready to record?', text: 'Pick a time that suits you — booking takes a minute.', service: '', label: '' }, styles: { base: { pt: 40, pr: 24, pb: 40, pl: 24, radius: 10, bg: 'soft', textAlign: 'center' } },
    render: (n, a, _k, c) => `<div ${a.replace('class="', 'class="dsb-cta ')}><h2 class="h1">${t(n.props.title)}</h2>${s(n.props, 'text') ? `<p>${t(n.props.text)}</p>` : ''}<a class="button button--primary" data-ds-booking="${esc(s(n.props, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer">${t(s(n.props, 'label') || (c.lang === 'es' ? 'Reservar ahora' : 'Book now'))}</a></div>` },
  { id: 'service-variation-selector', label: 'Service choice buttons', cat: 'services', desc: 'One booking button per option (e.g. 1, 2 or 3 hours), each opening its own Square page.',
    fields: [F.text('title', 'Heading (optional)', 120), { key: 'options', label: 'Options', type: 'list', maxItems: 8, fields: [F.text('label', 'Label (e.g. “2 hours”)', 40), { key: 'service', label: 'Service', type: 'booking' }] }],
    defaults: { title: '', options: [] }, render: (n, a) => `<div ${a.replace('class="', 'class="dsb-varsel ')}>${s(n.props, 'title') ? `<p class="h4">${t(n.props.title)}</p>` : ''}<div class="dsb-btns">${list(n.props, 'options').map((o) => `<a class="button button--secondary" data-ds-booking="${esc(s(o, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer">${t(o.label)}</a>`).join('')}</div></div>` },
  { id: 'service-feature-list', label: 'Service feature list', cat: 'services', desc: 'What’s included in a service, with ticks.', fields: [F.text('title', 'Heading', 120), { key: 'items', label: 'Features', type: 'list', maxItems: 20, fields: [F.text('text', 'Feature', 200)] }],
    defaults: { title: 'What’s included', items: [{ text: 'Engineer for the whole session' }, { text: 'Stems and rough mix' }] },
    render: (n, a) => `<div ${a}>${s(n.props, 'title') ? `<h3 class="h3">${t(n.props.title)}</h3>` : ''}<ul class="dsb-il">${list(n.props, 'items').map((i) => `<li>${icon('check')}<span>${t(i.text)}</span></li>`).join('')}</ul></div>` },
];

const imgEl = (id: string, label: string, desc: string, cls: string, styles?: StyleMap, extraFields: Field[] = []): ElementDef => ({
  id, label, cat: 'images', desc, fields: [F.img(), F.alt(), F.sel('ratio', 'Shape', [['auto', 'Original'], ['1-1', 'Square'], ['4-3', '4:3'], ['3-2', '3:2'], ['16-9', '16:9'], ['3-4', 'Portrait 3:4'], ['2-3', 'Portrait 2:3']]), F.sel('focus', 'Crop focus', [['center', 'Centre'], ['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right']]), F.link('link', 'Link (optional)'), ...extraFields],
  defaults: { src: '', alt: '', ratio: id === 'circular-image' ? '1-1' : id === 'portrait-image' ? '3-4' : 'auto', focus: 'center', link: { href: '' }, caption: '' }, styles,
  render: (n, a) => { const p = n.props; const l = safeHref((p.link as P | undefined)?.href); const i = img(p.src, p.alt, '', ` style="object-position:${t(p.focus || 'center')}"`); const cap = s(p, 'caption');
    const inner = l ? `<a ${aAttrs(p)}>${i}</a>` : i; return `<figure ${a.replace('class="', `class="dsb-img ${cls} `)} data-ratio="${t(p.ratio)}">${inner}${cap ? `<figcaption class="dsb-cap">${t(cap)}</figcaption>` : ''}</figure>`; },
});
const images: ElementDef[] = [
  imgEl('single-image', 'Image', 'One image with alt text, shape and crop focus.', '', { base: { radius: 10 } }),
  imgEl('image-with-caption', 'Image with caption', 'An image with a caption or credit underneath.', '', { base: { radius: 10 } }, [F.text('caption', 'Caption', 300)]),
  imgEl('rounded-image', 'Rounded image', 'An image with strongly rounded corners.', '', { base: { radius: 24 } }),
  imgEl('circular-image', 'Circular image', 'A round image (portraits, avatars).', 'dsb-circle', { base: { maxWidth: 240 } }),
  imgEl('portrait-image', 'Portrait image', 'A tall 3:4 image for people.', '', { base: { radius: 10 } }),
  imgEl('full-bleed-image', 'Full-bleed image', 'An image that spans the whole screen width.', 'dsb-bleed'),
  imgEl('logo-image', 'Logo', 'A logo kept at its proportions (no crop).', 'dsb-logo', { base: { maxWidth: 200 } }),
  { id: 'responsive-picture', label: 'Responsive picture (desktop + mobile image)', cat: 'images', desc: 'A different crop for phones, e.g. a wide desktop banner and a tall mobile one.',
    fields: [F.img('src', 'Desktop image'), F.img('mobile', 'Mobile image'), F.alt()], defaults: { src: '', mobile: '', alt: '' }, styles: { base: { radius: 10 } },
    render: (n, a) => { const m = safeMedia(n.props.mobile); return `<picture ${a.replace('class="', 'class="dsb-img ')}>${m ? `<source media="(max-width:749px)" srcset="${esc(m)}">` : ''}${img(n.props.src, n.props.alt)}</picture>`; } },
  { id: 'image-with-title-overlay', label: 'Image with title overlay', cat: 'images', desc: 'An image tile with a title on a dark gradient; links somewhere.', fields: [F.img(), F.alt(), F.text('title', 'Title', 100, true), F.link()], defaults: { src: '', alt: '', title: 'Recording', link: { href: '/pages/services' } }, styles: { base: { radius: 10 } },
    render: (n, a) => `<a ${a.replace('class="', 'class="dsb-tile ')} ${aAttrs(n.props)}>${img(n.props.src, n.props.alt)}<span class="h3">${t(n.props.title)}</span></a>` },
];

const videoEls: ElementDef[] = [
  { id: 'embedded-video', label: 'YouTube / Vimeo video', cat: 'video', desc: 'Paste a YouTube or Vimeo link. Loads lazily with the privacy-enhanced player.', fields: [{ key: 'url', label: 'Video link', type: 'embed', required: true }, F.text('title', 'Video title (for screen readers)', 120, true), F.sel('ratio', 'Shape', [['16-9', '16:9'], ['4-3', '4:3'], ['1-1', 'Square'], ['9-16', 'Vertical 9:16']])],
    defaults: { url: '', title: 'Video', ratio: '16-9' }, styles: { base: { radius: 10 } },
    render: (n, a) => { const u = safeEmbed(n.props.url); return `<div ${a.replace('class="', 'class="dsb-embed ')} data-ratio="${t(n.props.ratio)}">${u ? `<iframe src="${esc(u)}" title="${t(n.props.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : '<div class="dsb-ph">Paste a YouTube or Vimeo link</div>'}</div>`; } },
  { id: 'self-hosted-video', label: 'Uploaded video', cat: 'video', desc: 'An MP4/WebM from the Media Library with player controls.', fields: [{ key: 'src', label: 'Video file', type: 'video', required: true }, F.img('poster', 'Poster image (shown before play)', false), F.text('title', 'Video title (for screen readers)', 120, true), F.bool('loop', 'Loop (muted, autoplay — for short clips)')],
    defaults: { src: '', poster: '', title: 'Video', loop: false }, styles: { base: { radius: 10 } },
    render: (n, a) => { const u = safeMedia(n.props.src); const po = safeMedia(n.props.poster); const loop = !!n.props.loop;
      return u ? `<video ${a.replace('class="', 'class="dsb-video ')} src="${esc(u)}"${po ? ` poster="${esc(po)}"` : ''} aria-label="${t(n.props.title)}" playsinline preload="metadata" ${loop ? 'autoplay muted loop' : 'controls'}></video>` : `<div ${a.replace('class="', 'class="dsb-ph ')}>Choose a video</div>`; } },
  { id: 'approved-external-embed', label: 'Embed (Spotify, SoundCloud, Apple Music, Bandcamp, maps)', cat: 'video', desc: 'Embeds a player or widget from an approved site. Other sites are refused for safety.', fields: [{ key: 'url', label: 'Link or embed code', type: 'embed', required: true }, F.text('title', 'Title (for screen readers)', 120, true), { key: 'height', label: 'Height (px)', type: 'number', min: 80, max: 1200 }],
    defaults: { url: '', title: 'Embedded player', height: 352 }, styles: { base: { radius: 10 } },
    render: (n, a) => { const u = safeEmbed(n.props.url); return `<div ${a.replace('class="', 'class="dsb-ext ')}>${u ? `<iframe src="${esc(u)}" title="${t(n.props.title)}" height="${Math.min(1200, Math.max(80, Number(n.props.height) || 352))}" loading="lazy" allow="encrypted-media; fullscreen; clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe>` : '<div class="dsb-ph">Paste a link from an approved site</div>'}</div>`; } },
  { id: 'map', label: 'Map', cat: 'video', desc: 'Shows an address with an “Open in Google Maps” link. The interactive map is optional (it contacts Google when the page loads).', fields: [F.text('address', 'Address', 200, true), F.bool('interactive', 'Show the interactive Google map')],
    defaults: { address: '', interactive: false }, styles: { base: { radius: 10 } },
    render: (n, a, _k, c) => { const ad = s(n.props, 'address'); const q = encodeURIComponent(ad); return `<div ${a.replace('class="', 'class="dsb-map ')}>${n.props.interactive && ad ? `<iframe src="https://www.google.com/maps?q=${q}&amp;output=embed" title="Map: ${t(ad)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>` : ''}<p>${icon('pin')} <span>${t(ad)}</span> <a class="link underlined-link" href="https://www.google.com/maps/search/?api=1&amp;query=${q}" target="_blank" rel="noopener noreferrer">${c.lang === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'}</a></p></div>`; } },
];

const cardBase = (id: string, label: string, desc: string, cls: string): ElementDef => ({
  id, label, cat: 'cards', desc, fields: [F.img('src', 'Image', false), F.alt(), F.text('eyebrow', 'Small label', 60), F.text('title', 'Title', 120, true), F.area('text', 'Text', 600), F.text('label', 'Button / link label', 40), F.link(), F.sel('btn', 'Link style', BTN_STYLE)],
  defaults: { src: '', alt: '', eyebrow: '', title: 'Card title', text: 'A short description.', label: '', link: { href: '' }, btn: 'text' }, styles: { base: { radius: 10 } },
  render: (n, a) => { const p = n.props; const l = safeHref((p.link as P | undefined)?.href);
    return `<article ${a.replace('class="', `class="dsb-card ${cls} `)}>${safeMedia(p.src) ? `<div class="dsb-card-m">${img(p.src, p.alt)}</div>` : ''}<div class="dsb-card-b">${s(p, 'eyebrow') ? `<p class="dsb-eyebrow">${t(p.eyebrow)}</p>` : ''}<h3 class="h3">${t(p.title)}</h3>${s(p, 'text') ? `<p>${t(p.text).replace(/\n/g, '<br>')}</p>` : ''}${l && s(p, 'label') ? `<div>${s(p, 'btn') === 'text' || !s(p, 'btn') ? `<a class="dsb-tlink link underlined-link" ${aAttrs(p)}>${t(p.label)} ${icon('arrow', 16)}</a>` : `<a class="${btnCls(s(p, 'btn'))}" ${aAttrs(p)}>${t(p.label)}</a>`}</div>` : ''}</div></article>`; },
});
const cards: ElementDef[] = [
  cardBase('basic-card', 'Card', 'Title, text and an optional link in a panel.', 'dsb-card-soft'),
  cardBase('image-card', 'Image card', 'Image on top, then title, text and link.', ''),
  cardBase('vertical-card', 'Vertical card', 'Image above content (same as image card, kept for templates).', ''),
  cardBase('horizontal-card', 'Horizontal card', 'Image beside the content; stacks on mobile.', 'dsb-card-h'),
  { id: 'feature-card', label: 'Feature card', cat: 'cards', desc: 'An icon, title and short text — for benefits and features.', fields: [F.icon(), F.text('title', 'Title', 100, true), F.area('text', 'Text', 400)], defaults: { icon: 'mic', title: 'Feature', text: 'Describe the benefit in a sentence.' }, styles: { base: { pt: 24, pr: 24, pb: 24, pl: 24, radius: 10, bg: 'soft' } },
    render: (n, a) => `<article ${a.replace('class="', 'class="dsb-feat ')}><span class="dsb-feat-i">${icon(n.props.icon, 26)}</span><h3 class="h4">${t(n.props.title)}</h3><p>${t(n.props.text)}</p></article>` },
  { id: 'testimonial-card', label: 'Testimonial', cat: 'cards', desc: 'A real client quote with name (and optional photo and role). Only use genuine testimonials.', fields: [F.area('quote', 'Quote', 800), F.text('name', 'Name', 80, true), F.text('role', 'Role / project', 120), F.img('src', 'Photo', false), F.sel('stars', 'Star rating', [['0', 'None'], ['5', '5 stars'], ['4', '4 stars']])],
    defaults: { quote: '', name: '', role: '', src: '', stars: '0' }, styles: { base: { pt: 24, pr: 24, pb: 24, pl: 24, radius: 10, border: 1 } },
    render: (n, a) => { const st = Number(n.props.stars) || 0; return `<figure ${a.replace('class="', 'class="dsb-testi ')}>${st ? `<p class="dsb-stars" aria-label="${st} out of 5 stars">${'★'.repeat(st)}</p>` : ''}<blockquote>${t(n.props.quote) || '<span class="dsb-ph-t">[Add a real testimonial]</span>'}</blockquote><figcaption>${safeMedia(n.props.src) ? img(n.props.src, '', 'dsb-av') : ''}<span><b>${t(n.props.name)}</b>${s(n.props, 'role') ? `<br><small>${t(n.props.role)}</small>` : ''}</span></figcaption></figure>`; } },
  { id: 'team-member-card', label: 'Team member', cat: 'cards', desc: 'Photo, name, role and short bio.', fields: [F.img('src', 'Photo', false), F.text('name', 'Name', 80, true), F.text('role', 'Role', 100), F.area('bio', 'Short bio', 500), F.link('link', 'Profile link (optional)')], defaults: { src: '', name: 'Name', role: 'Engineer', bio: '', link: { href: '' } },
    render: (n, a) => { const l = safeHref((n.props.link as P | undefined)?.href); return `<article ${a.replace('class="', 'class="dsb-team ')}>${img(n.props.src, n.props.name, 'dsb-team-p')}<h3 class="h4">${l ? `<a ${aAttrs(n.props)}>${t(n.props.name)}</a>` : t(n.props.name)}</h3>${s(n.props, 'role') ? `<p class="dsb-eyebrow">${t(n.props.role)}</p>` : ''}${s(n.props, 'bio') ? `<p>${t(n.props.bio)}</p>` : ''}</article>`; } },
  { id: 'pricing-card', label: 'Pricing card', cat: 'cards', desc: 'A plan or package: name, price text, features and a button. Prices are display text — they do not change Square.', fields: [F.text('name', 'Package name', 80, true), F.text('price', 'Price (display text)', 40), F.text('per', 'Per (e.g. “/ hour”)', 30), F.area('text', 'Short description', 300), { key: 'features', label: 'Included', type: 'list', maxItems: 15, fields: [F.text('text', 'Feature', 150)] }, F.text('label', 'Button label', 40), { key: 'service', label: 'Book this service (optional)', type: 'booking' }, F.link('link', '…or link to'), F.bool('featured', 'Highlight as featured')],
    defaults: { name: 'Package', price: '', per: '', text: '', features: [], label: '', service: '', link: { href: '' }, featured: false }, styles: { base: { pt: 28, pr: 24, pb: 28, pl: 24, radius: 10, border: 1 } },
    render: (n, a, _k, c) => { const p = n.props; const label = s(p, 'label') || (c.lang === 'es' ? 'Reservar' : 'Book now');
      const action = s(p, 'service') ? `<a class="button button--primary" data-ds-booking="${esc(s(p, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer">${t(label)}</a>` : safeHref((p.link as P | undefined)?.href) ? `<a class="button button--primary" ${aAttrs(p)}>${t(label)}</a>` : '';
      return `<article ${a.replace('class="', `class="dsb-price-card ${p.featured ? 'is-feat ' : ''}`)}><h3 class="h4">${t(p.name)}</h3>${s(p, 'price') ? `<p class="dsb-amount"><span class="h1">${t(p.price)}</span> ${t(p.per)}</p>` : ''}${s(p, 'text') ? `<p>${t(p.text)}</p>` : ''}${list(p, 'features').length ? `<ul class="dsb-il">${list(p, 'features').map((f) => `<li>${icon('check')}<span>${t(f.text)}</span></li>`).join('')}</ul>` : ''}${action}</article>`; } },
  { id: 'contact-card', label: 'Contact card', cat: 'cards', desc: 'A person or department with email and phone.', fields: [F.text('title', 'Title', 80, true), F.text('email', 'Email', 120), F.text('phone', 'Phone', 30), F.area('text', 'Note', 300)], defaults: { title: 'Bookings', email: '', phone: '', text: '' }, styles: { base: { pt: 24, pr: 24, pb: 24, pl: 24, radius: 10, bg: 'soft' } },
    render: (n, a) => { const e = safeHref(`mailto:${s(n.props, 'email')}`); const ph = safeHref(`tel:${s(n.props, 'phone')}`); return `<article ${a.replace('class="', 'class="dsb-contact ')}><h3 class="h4">${t(n.props.title)}</h3>${s(n.props, 'text') ? `<p>${t(n.props.text)}</p>` : ''}${e ? `<p>${icon('mail', 18)} <a href="${esc(e)}">${t(n.props.email)}</a></p>` : ''}${ph ? `<p>${icon('phone', 18)} <a href="${esc(ph)}">${t(n.props.phone)}</a></p>` : ''}</article>`; } },
];

const accordions: ElementDef[] = (['accordion', 'faq-accordion'] as const).map((id): ElementDef => ({
  id, label: id === 'accordion' ? 'Accordion' : 'FAQ', cat: 'interactive', desc: id === 'accordion' ? 'Collapsible panels (works without JavaScript and with the keyboard).' : 'Questions and answers; also tells search engines this is an FAQ.',
  fields: [{ key: 'items', label: id === 'accordion' ? 'Panels' : 'Questions', type: 'list', maxItems: 40, fields: [F.text('q', id === 'accordion' ? 'Title' : 'Question', 200), F.area('a', id === 'accordion' ? 'Content' : 'Answer', 3000)] }, F.bool('first', 'Open the first one')],
  defaults: { items: [{ q: id === 'accordion' ? 'Panel title' : 'How do I book a session?', a: id === 'accordion' ? 'Panel content.' : 'Choose a service and pick a time on our booking page.' }], first: false },
  render: (n, a) => { const items = list(n.props, 'items');
    const ld = id === 'faq-accordion' && items.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((i) => ({ '@type': 'Question', name: String(i.q || ''), acceptedAnswer: { '@type': 'Answer', text: String(i.a || '') } })) }).replace(/</g, '\\u003c')}</script>` : '';
    return `<div ${a.replace('class="', 'class="dsb-acc ')}>${items.map((i, k) => `<details${k === 0 && n.props.first ? ' open' : ''}><summary><span class="h4">${t(i.q)}</span><span class="dsb-acc-i" aria-hidden="true"></span></summary><div class="rte"><p>${t(i.a).replace(/\n/g, '<br>')}</p></div></details>`).join('')}${ld}</div>`; },
}));

const info: ElementDef[] = [
  { id: 'statistics', label: 'Statistics', cat: 'data', desc: 'Key numbers with labels. Only enter real figures.', fields: [{ key: 'items', label: 'Numbers', type: 'list', maxItems: 6, fields: [F.text('value', 'Number (e.g. 500+)', 20), F.text('label', 'Label', 80)] }], defaults: { items: [] }, styles: { base: { textAlign: 'center' } },
    render: (n, a) => `<dl ${a.replace('class="', 'class="dsb-stats ')}>${list(n.props, 'items').map((i) => `<div><dt>${t(i.label)}</dt><dd class="h0">${t(i.value)}</dd></div>`).join('') || '<div class="dsb-ph">Add your numbers</div>'}</dl>` },
  { id: 'process-steps', label: 'Process steps', cat: 'data', desc: 'Numbered steps (e.g. Book → Record → Mix → Release).', fields: [{ key: 'items', label: 'Steps', type: 'list', maxItems: 8, fields: [F.text('title', 'Step', 80), F.area('text', 'Description', 300)] }],
    defaults: { items: [{ title: 'Book', text: 'Choose a service and a time.' }, { title: 'Record', text: 'Work with our engineer.' }, { title: 'Release', text: 'Get your mixed and mastered files.' }] },
    render: (n, a) => `<ol ${a.replace('class="', 'class="dsb-steps ')}>${list(n.props, 'items').map((i, k) => `<li><span class="dsb-step-n" aria-hidden="true">${k + 1}</span><h3 class="h4">${t(i.title)}</h3><p>${t(i.text)}</p></li>`).join('')}</ol>` },
  { id: 'information-panel', label: 'Notice', cat: 'data', desc: 'A highlighted note (info, success, warning).', fields: [F.sel('variant', 'Type', [['info', 'Information'], ['success', 'Success'], ['warning', 'Warning']]), F.text('title', 'Title', 120), F.area('text', 'Text', 800)], defaults: { variant: 'info', title: '', text: 'Please arrive 10 minutes before your session.' },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-note ')} data-v="${t(n.props.variant)}" role="note">${icon(n.props.variant === 'success' ? 'check' : 'info', 22)}<div>${s(n.props, 'title') ? `<b>${t(n.props.title)}</b><br>` : ''}${t(n.props.text)}</div></div>` },
  { id: 'opening-hours', label: 'Opening hours', cat: 'data', desc: 'Days and hours in a simple table.', fields: [F.text('title', 'Heading', 80), { key: 'rows', label: 'Rows', type: 'list', maxItems: 10, fields: [F.text('days', 'Days', 40), F.text('hours', 'Hours', 60)] }], defaults: { title: 'Studio hours', rows: [] },
    render: (n, a) => `<div ${a}>${s(n.props, 'title') ? `<h3 class="h4">${t(n.props.title)}</h3>` : ''}<table class="dsb-hours"><tbody>${list(n.props, 'rows').map((r) => `<tr><th scope="row">${t(r.days)}</th><td>${t(r.hours)}</td></tr>`).join('')}</tbody></table></div>` },
  { id: 'address-block', label: 'Address', cat: 'data', desc: 'A postal address.', fields: [F.area('address', 'Address', 300)], defaults: { address: '' }, render: (n, a) => `<address ${a.replace('class="', 'class="dsb-addr ')}>${t(n.props.address).replace(/\n/g, '<br>')}</address>` },
  { id: 'comparison-table', label: 'Comparison table', cat: 'data', desc: 'Compare options side by side. Use ✓ and ✕ for yes/no (they are read out as “Included” / “Not included”).', fields: [F.text('caption', 'Table caption', 120), F.text('cols', 'Column headings (separate with |)', 300), { key: 'rows', label: 'Rows', type: 'list', maxItems: 30, fields: [F.text('cells', 'Cells (separate with |)', 400)] }],
    defaults: { caption: '', cols: 'Feature | Basic | Pro', rows: [{ cells: 'Engineer | ✓ | ✓' }, { cells: 'Mixing | ✕ | ✓' }] },
    render: (n, a) => { const cell = (v: string) => (v === '✓' ? '<span aria-label="Included">✓</span>' : v === '✕' ? '<span aria-label="Not included">✕</span>' : t(v)); const cols = s(n.props, 'cols').split('|').map((x) => x.trim());
      return `<div ${a.replace('class="', 'class="dsb-tablewrap ')}><table class="dsb-table">${s(n.props, 'caption') ? `<caption>${t(n.props.caption)}</caption>` : ''}<thead><tr>${cols.map((c) => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead><tbody>${list(n.props, 'rows').map((r) => { const c = s(r, 'cells').split('|').map((x) => x.trim()); return `<tr>${c.map((v, i) => (i === 0 ? `<th scope="row">${t(v)}</th>` : `<td>${cell(v)}</td>`)).join('')}</tr>`; }).join('')}</tbody></table></div>`; } },
];

const marketing: ElementDef[] = [
  { id: 'hero-banner', label: 'Hero banner', cat: 'marketing', desc: 'Big headline, line and buttons over an image — the top of a page.', fields: [F.img('src', 'Background image', false), F.text('eyebrow', 'Small label', 60), F.text('title', 'Headline', 140, true), F.area('text', 'Line', 400), F.text('l1', 'Main button label', 40), F.link('link1', 'Main button link'), F.text('l2', 'Second button label', 40), F.link('link2', 'Second button link'), F.sel('overlay', 'Darken image', [['30', 'Light'], ['50', 'Medium'], ['70', 'Strong']]), F.sel('align', 'Alignment', [['left', 'Left'], ['center', 'Centre']])],
    defaults: { src: '', eyebrow: '', title: 'Record your next release with us', text: 'Professional recording, mixing and mastering.', l1: 'Book a session', link1: { href: '/pages/services' }, l2: '', link2: { href: '' }, overlay: '50', align: 'left' }, styles: { base: { minHeight: 560, radius: 0 }, m: { minHeight: 440 } },
    render: (n, a) => { const p = n.props; const u = safeMedia(p.src);
      return `<div ${a.replace('class="', 'class="dsb-hero ')} data-align="${t(p.align)}"${u ? ` style="background-image:url('${esc(u)}')"` : ''}><span class="dsb-ov" style="opacity:${u ? Number(p.overlay) / 100 : 0.85}"></span><div class="page-width dsb-hero-in">${s(p, 'eyebrow') ? `<p class="dsb-eyebrow">${t(p.eyebrow)}</p>` : ''}<h2 class="h0">${t(p.title)}</h2>${s(p, 'text') ? `<p class="dsb-lead">${t(p.text)}</p>` : ''}<div class="dsb-btns">${s(p, 'l1') ? `<a class="button button--primary" ${aAttrs(p, 'link1')}>${t(p.l1)}</a>` : ''}${s(p, 'l2') && safeHref((p.link2 as P | undefined)?.href) ? `<a class="button button--secondary" ${aAttrs(p, 'link2')}>${t(p.l2)}</a>` : ''}</div></div></div>`; } },
  { id: 'inline-cta', label: 'Inline call-to-action', cat: 'marketing', desc: 'A one-line prompt with a link (“Questions? Contact us →”).', fields: [F.text('text', 'Text', 160), F.text('label', 'Link label', 40), F.link()], defaults: { text: 'Questions about a session?', label: 'Contact us', link: { href: '/pages/contact' } },
    render: (n, a) => `<p ${a.replace('class="', 'class="dsb-inline-cta ')}>${t(n.props.text)} <a class="dsb-tlink link underlined-link" ${aAttrs(n.props)}>${t(n.props.label)} ${icon('arrow', 16)}</a></p>` },
  { id: 'full-width-cta', label: 'Call-to-action band', cat: 'marketing', desc: 'A coloured band with a headline and a button.', fields: [F.text('title', 'Headline', 140, true), F.area('text', 'Line', 300), F.text('label', 'Button label', 40), F.link(), { key: 'service', label: '…or book this service', type: 'booking' }],
    defaults: { title: 'Your sound, finished.', text: '', label: 'Book a session', link: { href: '/pages/services' }, service: '' }, styles: { base: { pt: 56, pr: 24, pb: 56, pl: 24, bg: 'accent', color: 'white', textAlign: 'center', radius: 10 } },
    render: (n, a) => { const p = n.props; const act = s(p, 'service') ? `data-ds-booking="${esc(s(p, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer"` : aAttrs(p);
      return `<div ${a.replace('class="', 'class="dsb-cta ')}><h2 class="h1">${t(p.title)}</h2>${s(p, 'text') ? `<p>${t(p.text)}</p>` : ''}${s(p, 'label') ? `<a class="button button--secondary dsb-on-dark" ${act}>${t(p.label)}</a>` : ''}</div>`; } },
  { id: 'promotional-banner', label: 'Promotional banner', cat: 'marketing', desc: 'An image banner promoting an offer or product, with start/end dates shown in the editor only as a reminder.', fields: [F.img(), F.alt(), F.text('title', 'Headline', 120, true), F.text('text', 'Line', 200), F.text('label', 'Button label', 40), F.link()], defaults: { src: '', alt: '', title: 'New merch is here', text: '', label: 'Shop now', link: { href: '/collections/all' } }, styles: { base: { radius: 10, minHeight: 320 } },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-promo ')}>${img(n.props.src, n.props.alt)}<div class="dsb-promo-c"><h2 class="h1">${t(n.props.title)}</h2>${s(n.props, 'text') ? `<p>${t(n.props.text)}</p>` : ''}${s(n.props, 'label') ? `<a class="button button--primary" ${aAttrs(n.props)}>${t(n.props.label)}</a>` : ''}</div></div>` },
  { id: 'announcement-bar', label: 'Announcement strip', cat: 'marketing', desc: 'A thin strip with a short message and link (place it at the top of a page).', fields: [F.text('text', 'Message', 160, true), F.text('label', 'Link label', 40), F.link()], defaults: { text: 'New: Creator Membership', label: 'Learn more', link: { href: '' } }, styles: { base: { pt: 10, pb: 10, bg: 'ink', color: 'white', textAlign: 'center', fontSize: 14 } },
    render: (n, a) => `<p ${a.replace('class="', 'class="dsb-ann ')}>${t(n.props.text)}${s(n.props, 'label') && safeHref((n.props.link as P | undefined)?.href) ? ` <a ${aAttrs(n.props)}>${t(n.props.label)}</a>` : ''}</p>` },
  { id: 'booking-conversion-block', label: 'Booking block', cat: 'marketing', desc: 'A headline and one booking button per service, at the end of a page.', fields: [F.text('title', 'Headline', 140, true), F.text('text', 'Line', 300), { key: 'options', label: 'Services', type: 'list', maxItems: 6, fields: [F.text('label', 'Button label', 40), { key: 'service', label: 'Service', type: 'booking' }] }],
    defaults: { title: 'Book your session', text: 'Choose a service to see available times.', options: [] }, styles: { base: { pt: 48, pr: 24, pb: 48, pl: 24, bg: 'soft', radius: 10, textAlign: 'center' } },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-cta ')}><h2 class="h1">${t(n.props.title)}</h2>${s(n.props, 'text') ? `<p>${t(n.props.text)}</p>` : ''}<div class="dsb-btns" data-align="center">${list(n.props, 'options').map((o, i) => `<a class="button ${i ? 'button--secondary' : 'button--primary'}" data-ds-booking="${esc(s(o, 'service'))}" href="#book" target="_blank" rel="noopener noreferrer">${t(o.label)}</a>`).join('')}</div></div>` },
];

const galleries: ElementDef[] = [
  { id: 'standard-grid-gallery', label: 'Image grid', cat: 'gallery', display: 'grid', desc: 'Images in an even grid (set columns per device in Style).', fields: [{ key: 'images', label: 'Images', type: 'list', maxItems: 48, fields: [F.img(), F.alt(), F.text('caption', 'Caption', 160)] }, F.sel('ratio', 'Shape', [['1-1', 'Square'], ['4-3', '4:3'], ['3-4', 'Portrait'], ['auto', 'Original']])],
    defaults: { images: [], ratio: '1-1' }, styles: { base: { columns: 3, gap: 12 }, t: { columns: 2 }, m: { columns: 2, gap: 8 } },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-gal ')} data-ratio="${t(n.props.ratio)}">${list(n.props, 'images').map((i) => `<figure>${img(i.src, i.alt)}${s(i, 'caption') ? `<figcaption class="dsb-cap">${t(i.caption)}</figcaption>` : ''}</figure>`).join('') || '<div class="dsb-ph">Add images</div>'}</div>` },
  { id: 'horizontal-scrolling-gallery', label: 'Scrolling image row', cat: 'gallery', desc: 'A row of images that scrolls sideways (swipe on phones).', fields: [{ key: 'images', label: 'Images', type: 'list', maxItems: 30, fields: [F.img(), F.alt()] }], defaults: { images: [] },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-row ')} tabindex="0" role="region" aria-label="Image gallery (scroll sideways)">${list(n.props, 'images').map((i) => `<figure>${img(i.src, i.alt)}</figure>`).join('') || '<div class="dsb-ph">Add images</div>'}</div>` },
];

const social: ElementDef[] = [
  { id: 'social-icon-group', label: 'Social links', cat: 'social', desc: 'Links to your profiles (Instagram, YouTube, Spotify…).', fields: [{ key: 'items', label: 'Profiles', type: 'list', maxItems: 12, fields: [F.text('name', 'Platform name', 30), F.link('link', 'Profile address')] }], defaults: { items: [] },
    render: (n, a) => `<ul ${a.replace('class="', 'class="dsb-social ')}>${list(n.props, 'items').filter((i) => safeHref((i.link as P | undefined)?.href)).map((i) => `<li><a ${aAttrs(i)}>${icon('link', 16)} ${t(i.name)}<span class="visually-hidden"> (opens in a new tab)</span></a></li>`).join('')}</ul>` },
  { id: 'external-platform-link', label: 'Listen-on link', cat: 'social', desc: 'A “Listen on Spotify / Apple Music / YouTube” button.', fields: [F.text('platform', 'Platform', 40, true), F.link('link', 'Link')], defaults: { platform: 'Spotify', link: { href: '' } },
    render: (n, a, _k, c) => `<a ${a.replace('class="', 'class="button button--tertiary dsb-outline ')} ${aAttrs(n.props)}>${icon('headphones', 18)} ${c.lang === 'es' ? 'Escuchar en' : 'Listen on'} ${t(n.props.platform)}</a>` },
  { id: 'contact-information', label: 'Contact details', cat: 'social', desc: 'Phone, email, address and hours as an icon list.', fields: [F.text('phone', 'Phone', 30), F.text('email', 'Email', 120), F.area('address', 'Address', 200), F.text('hours', 'Hours', 120)], defaults: { phone: '', email: '', address: '', hours: '' },
    render: (n, a) => { const p = n.props; const e = safeHref(`mailto:${s(p, 'email')}`); const ph = safeHref(`tel:${s(p, 'phone')}`);
      return `<ul ${a.replace('class="', 'class="dsb-il ')}>${ph ? `<li>${icon('phone')}<a href="${esc(ph)}">${t(p.phone)}</a></li>` : ''}${e ? `<li>${icon('mail')}<a href="${esc(e)}">${t(p.email)}</a></li>` : ''}${s(p, 'address') ? `<li>${icon('pin')}<span>${t(p.address).replace(/\n/g, '<br>')}</span></li>` : ''}${s(p, 'hours') ? `<li>${icon('clock')}<span>${t(p.hours)}</span></li>` : ''}</ul>`; } },
  { id: 'contact-links', label: 'Contact links', cat: 'social', desc: 'Email and phone as large tap-friendly links.', fields: [F.text('email', 'Email', 120), F.text('phone', 'Phone', 30)], defaults: { email: '', phone: '' },
    render: (n, a) => { const e = safeHref(`mailto:${s(n.props, 'email')}`); const ph = safeHref(`tel:${s(n.props, 'phone')}`); return `<div ${a.replace('class="', 'class="dsb-btns ')}>${e ? `<a class="button button--secondary" href="${esc(e)}">${icon('mail', 18)} ${t(n.props.email)}</a>` : ''}${ph ? `<a class="button button--secondary" href="${esc(ph)}">${icon('phone', 18)} ${t(n.props.phone)}</a>` : ''}</div>`; } },
];

export const ELEMENTS: ElementDef[] = [...containers, ...layoutBits, ...textEls, ...buttons, ...bookingEls, ...images, ...videoEls, ...cards, ...accordions, ...info, ...marketing, ...galleries, ...social];
export const EL: Record<string, ElementDef> = Object.fromEntries(ELEMENTS.map((e) => [e.id, e]));
export const colorOk = safeColor;
