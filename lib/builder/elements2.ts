/**
 * Visual builder — element registry, increment 2: interactive (tabs, carousels, lightbox, pop-up, video facade),
 * forms (sent through the existing /api/contact pipeline), data-bound service blocks, more galleries/cards, audio.
 * Interactive behaviour comes from one small visitor-side script (components/islands/builder.ts); without it the
 * content stays readable (tabs show all panels, carousels scroll, lightbox links open the image).
 */
import type { ElementDef } from './elements';
import { aAttrs, BTN_STYLE, btnCls, F, icon, img, list, s, t, type P } from './kit';
import { esc, safeEmbed, safeHref, safeMedia, sanitizeRich, type Field } from './schema';

const uid = (id: string, k: string) => `dsb-${k}-${id}`;
const imgs = (max = 48): Field => ({ key: 'images', label: 'Images', type: 'list', maxItems: max, fields: [F.img(), F.alt(), F.text('caption', 'Caption', 160)] });
/** Service name / price / booking link are filled in from the booking settings whenever the page is served. */
const svcName = (key: string, fallback = '') => `<span data-ds-svc="${esc(key)}" data-f="name">${t(fallback)}</span>`;
const svcPrice = (key: string) => `<span data-ds-svc="${esc(key)}" data-f="price"></span>`;
const bookA = (key: string, label: string, cls = 'button button--primary') => `<a class="${cls}" data-ds-booking="${esc(key)}" href="#book" target="_blank" rel="noopener noreferrer">${t(label)}</a>`;
const BOOK = (l: string) => (l === 'es' ? 'Reservar' : 'Book now');

/* ---------- interactive ---------- */
const interactive: ElementDef[] = [
  { id: 'tabs', label: 'Tabs', cat: 'interactive', desc: 'Content in tabs (keyboard: arrow keys move between tabs). Without JavaScript every panel is shown.',
    fields: [{ key: 'items', label: 'Tabs', type: 'list', maxItems: 10, fields: [F.text('title', 'Tab title', 60), F.rich('html', 'Content')] }, F.sel('style', 'Look', [['line', 'Underline'], ['pills', 'Pills']])],
    defaults: { items: [{ title: 'Recording', html: '<p>Describe recording.</p>' }, { title: 'Mixing', html: '<p>Describe mixing.</p>' }], style: 'line' },
    render: (n, a) => { const it = list(n.props, 'items');
      return `<div ${a.replace('class="', 'class="dsb-tabs ')} data-dsb-tabs data-style="${t(n.props.style)}"><div class="dsb-tablist" role="tablist">${it.map((i, k) => `<button type="button" role="tab" id="${uid(n.id, 't' + k)}" aria-controls="${uid(n.id, 'p' + k)}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}">${t(i.title)}</button>`).join('')}</div>${it.map((i, k) => `<div class="dsb-tabpanel rte" role="tabpanel" id="${uid(n.id, 'p' + k)}" aria-labelledby="${uid(n.id, 't' + k)}" tabindex="0">${sanitizeRich(i.html)}</div>`).join('')}</div>`; } },
  { id: 'modal', label: 'Pop-up (button + window)', cat: 'interactive', desc: 'A button that opens a window with text. Closes with Esc, the ✕ button or a click outside.',
    fields: [F.text('label', 'Button label', 60, true), F.sel('style', 'Button style', BTN_STYLE), F.text('title', 'Window title', 120, true), F.rich('html', 'Window text'), F.sel('look', 'Window opens', [['center', 'In the middle'], ['right', 'As a side drawer (right)'], ['left', 'As a side drawer (left)'], ['bottom', 'From the bottom']])],
    defaults: { label: 'More details', style: 'secondary', title: 'Details', html: '<p>Write the details here.</p>' },
    render: (n, a) => `<div ${a}><button type="button" class="${btnCls(s(n.props, 'style') || 'secondary')}" data-dsb-open="${uid(n.id, 'm')}" aria-haspopup="dialog">${t(n.props.label)}</button><dialog class="dsb-dialog dsb-dlg-${t(n.props.look || 'center')}" id="${uid(n.id, 'm')}" aria-labelledby="${uid(n.id, 'mt')}"><div class="dsb-dialog-in"><button type="button" class="dsb-x" data-dsb-close aria-label="Close">✕</button><h2 class="h2" id="${uid(n.id, 'mt')}">${t(n.props.title)}</h2><div class="rte">${sanitizeRich(n.props.html)}</div></div></dialog></div>` },
  { id: 'image-carousel', label: 'Image carousel', cat: 'interactive', desc: 'Images that slide sideways with previous/next buttons (swipe on phones). Optional autoplay always has a pause button.',
    fields: [imgs(30), F.sel('ratio', 'Shape', [['16-9', '16:9'], ['4-3', '4:3'], ['1-1', 'Square'], ['3-4', 'Portrait']]), F.sel('perView', 'Images visible on desktop', [['1', '1'], ['2', '2'], ['3', '3']]), F.bool('autoplay', 'Autoplay (pauses on hover/focus; off with reduced motion)')],
    defaults: { images: [], ratio: '16-9', perView: '1', autoplay: false }, styles: { base: { radius: 10 } },
    render: (n, a) => carousel(n.id, a, list(n.props, 'images'), s(n.props, 'ratio'), s(n.props, 'perView'), !!n.props.autoplay, 'Image carousel') },
  { id: 'carousel-gallery', label: 'Carousel gallery', cat: 'gallery', desc: 'A gallery shown as a sliding row with captions.',
    fields: [imgs(40), F.sel('ratio', 'Shape', [['4-3', '4:3'], ['1-1', 'Square'], ['3-4', 'Portrait'], ['16-9', '16:9']]), F.sel('perView', 'Images visible on desktop', [['2', '2'], ['3', '3'], ['4', '4']])],
    defaults: { images: [], ratio: '4-3', perView: '3' },
    render: (n, a) => carousel(n.id, a, list(n.props, 'images'), s(n.props, 'ratio'), s(n.props, 'perView'), false, 'Gallery') },
  { id: 'lightbox-gallery', label: 'Lightbox gallery', cat: 'gallery', desc: 'A grid of images; clicking one opens it large with previous/next.', display: 'grid',
    fields: [imgs(60), F.sel('ratio', 'Shape', [['1-1', 'Square'], ['4-3', '4:3'], ['3-4', 'Portrait']])],
    defaults: { images: [], ratio: '1-1' }, styles: { base: { columns: 4, gap: 10 }, t: { columns: 3 }, m: { columns: 2, gap: 6 } },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-gal ')} data-ratio="${t(n.props.ratio)}" data-dsb-lightbox>${list(n.props, 'images').map((i) => { const u = safeMedia(i.src); return u ? `<figure><a href="${esc(u)}" data-dsb-lb data-caption="${t(i.caption)}" aria-label="Open image${i.alt ? ': ' + t(i.alt) : ''}">${img(u, i.alt)}</a></figure>` : ''; }).join('') || '<div class="dsb-ph">Add images</div>'}</div>` },
  { id: 'image-lightbox-trigger', label: 'Image that opens large', cat: 'images', desc: 'One image; clicking it opens the full-size version.',
    fields: [F.img(), F.alt(), F.text('caption', 'Caption', 200)], defaults: { src: '', alt: '', caption: '' }, styles: { base: { radius: 10 } },
    render: (n, a) => { const u = safeMedia(n.props.src); return `<figure ${a.replace('class="', 'class="dsb-img ')} data-dsb-lightbox>${u ? `<a href="${esc(u)}" data-dsb-lb data-caption="${t(n.props.caption)}" aria-label="Open image large">${img(u, n.props.alt)}</a>` : img('', '')}${s(n.props, 'caption') ? `<figcaption class="dsb-cap">${t(n.props.caption)}</figcaption>` : ''}</figure>`; } },
  { id: 'video-with-poster', label: 'Video with poster (click to play)', cat: 'video', desc: 'Shows your poster image with a play button; the YouTube/Vimeo player loads only when clicked (faster pages, no tracking before play).',
    fields: [{ key: 'url', label: 'YouTube or Vimeo link', type: 'embed', required: true }, F.img('poster', 'Poster image'), F.text('title', 'Video title', 120, true)],
    defaults: { url: '', poster: '', title: 'Video' }, styles: { base: { radius: 10 } },
    render: (n, a) => { const u = safeEmbed(n.props.url); const po = safeMedia(n.props.poster);
      return `<div ${a.replace('class="', 'class="dsb-embed dsb-facade ')} data-ratio="16-9">${po ? `<img src="${esc(po)}" alt="" loading="lazy">` : ''}${u ? `<button type="button" class="dsb-play" data-dsb-facade="${esc(u + (u.includes('?') ? '&' : '?') + 'autoplay=1')}" data-title="${t(n.props.title)}" aria-label="Play video: ${t(n.props.title)}">${icon('play', 34)}</button><noscript><a href="${esc(u)}">${t(n.props.title)}</a></noscript>` : '<div class="dsb-ph">Paste a YouTube or Vimeo link</div>'}</div>`; } },
  { id: 'video-player', label: 'Video player', cat: 'video', desc: 'Plays an uploaded video or a YouTube/Vimeo link with standard controls and an optional caption.',
    fields: [F.sel('source', 'Source', [['file', 'Uploaded video'], ['link', 'YouTube / Vimeo link']]), { key: 'file', label: 'Video file', type: 'video' }, { key: 'url', label: 'Video link', type: 'embed' }, F.img('poster', 'Poster image', false), F.text('title', 'Video title', 120, true), F.text('caption', 'Caption', 200)],
    defaults: { source: 'file', file: '', url: '', poster: '', title: 'Video', caption: '' }, styles: { base: { radius: 10 } },
    render: (n, a) => { const p = n.props; let inner = '';
      if (p.source === 'link') { const u = safeEmbed(p.url); inner = u ? `<div class="dsb-embed" data-ratio="16-9"><iframe src="${esc(u)}" title="${t(p.title)}" loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '<div class="dsb-ph">Paste a YouTube or Vimeo link</div>'; }
      else { const u = safeMedia(p.file); const po = safeMedia(p.poster); inner = u ? `<video class="dsb-video" src="${esc(u)}"${po ? ` poster="${esc(po)}"` : ''} controls playsinline preload="metadata" aria-label="${t(p.title)}"></video>` : '<div class="dsb-ph">Choose a video</div>'; }
      return `<figure ${a.replace('class="', 'class="dsb-vp ')}>${inner}${s(p, 'caption') ? `<figcaption class="dsb-cap">${t(p.caption)}</figcaption>` : ''}</figure>`; } },
];
function carousel(id: string, a: string, items: P[], ratio: string, per: string, auto: boolean, label: string) {
  if (!items.length) return `<div ${a}><div class="dsb-ph">Add images</div></div>`;
  return `<div ${a.replace('class="', 'class="dsb-car ')} data-dsb-carousel${auto ? ' data-autoplay="1"' : ''} data-per="${t(per)}" role="region" aria-roledescription="carousel" aria-label="${t(label)}">
<div class="dsb-car-track" tabindex="0">${items.map((i, k) => { const u = safeMedia(i.src); return `<figure class="dsb-slide" data-ratio="${t(ratio)}" role="group" aria-roledescription="slide" aria-label="${k + 1} of ${items.length}">${img(u, i.alt)}${s(i, 'caption') ? `<figcaption class="dsb-cap">${t(i.caption)}</figcaption>` : ''}</figure>`; }).join('')}</div>
<div class="dsb-car-nav"><button type="button" class="dsb-car-btn" data-dir="-1" aria-label="Previous slide">${icon('arrow', 18).replace('<svg', '<svg style="transform:rotate(180deg)"')}</button>${auto ? `<button type="button" class="dsb-car-btn" data-pause aria-label="Pause slideshow">❚❚</button>` : ''}<button type="button" class="dsb-car-btn" data-dir="1" aria-label="Next slide">${icon('arrow', 18)}</button></div></div>`.replace(/\n/g, '');
}

/* ---------- forms (submitted by the existing contact-form pipeline) ---------- */
const FIELD_TYPES = ['text-field', 'email-field', 'telephone-field', 'textarea-field', 'select-dropdown', 'checkbox-field', 'radio-buttons', 'consent-checkbox', 'number-field', 'date-field', 'time-field', 'multi-select', 'range-field', 'hidden-field', 'form-heading'];
const fname = (label: unknown) => `contact[${String(label || 'Field').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 60) || 'Field'}]`;
const fieldBase = (id: string, label: string, desc: string, extra: Field[], defaults: P, render: (n: { id: string; props: P }, a: string) => string): ElementDef => ({
  id, label, cat: 'forms', desc, parents: ['contact-form'],
  fields: [F.text('label', 'Label', 80, true), ...extra, F.bool('required', 'Required')], defaults: { required: false, ...defaults }, render,
});
const inputField = (type: string, ac: string, fixedName?: string) => (n: { id: string; props: P }, a: string) => `<div ${a.replace('class="', 'class="dsb-field ')}><label for="${uid(n.id, 'f')}">${t(n.props.label)}${n.props.required ? ' <span aria-hidden="true">*</span>' : ''}</label><input id="${uid(n.id, 'f')}" type="${type}" name="${esc(fixedName || fname(n.props.label))}"${ac ? ` autocomplete="${ac}"` : ''}${type === 'tel' ? ' inputmode="tel"' : ''} placeholder="${t(n.props.placeholder)}"${n.props.required ? ' required aria-required="true"' : ''} maxlength="200"></div>`;
const optList = (p: P) => s(p, 'options').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 40);
const lbl = (n: { id: string; props: P }) => `<label for="${uid(n.id, 'f')}">${t(n.props.label)}${n.props.required ? ' <span aria-hidden="true">*</span>' : ''}</label>`;
const req = (p: P) => (p.required ? ' required aria-required="true"' : '');
const moreFields: ElementDef[] = [
  fieldBase('number-field', 'Number field', 'A number (e.g. how many songs, budget).', [{ key: 'min', label: 'Lowest', type: 'number', min: -1000000, max: 1000000 }, { key: 'max', label: 'Highest', type: 'number', min: -1000000, max: 1000000 }], { label: 'Number of songs', min: 0, max: 100 },
    (n, a) => `<div ${a.replace('class="', 'class="dsb-field ')}>${lbl(n)}<input id="${uid(n.id, 'f')}" type="number" inputmode="numeric" name="${esc(fname(n.props.label))}" min="${Number(n.props.min) || 0}" max="${Number(n.props.max) || 100}"${req(n.props)}></div>`),
  fieldBase('date-field', 'Date picker', 'A date (the phone or browser shows its own calendar).', [], { label: 'Preferred date' },
    (n, a) => `<div ${a.replace('class="', 'class="dsb-field ')}>${lbl(n)}<input id="${uid(n.id, 'f')}" type="date" name="${esc(fname(n.props.label))}"${req(n.props)}></div>`),
  fieldBase('time-field', 'Time picker', 'A time of day.', [], { label: 'Preferred time' },
    (n, a) => `<div ${a.replace('class="', 'class="dsb-field ')}>${lbl(n)}<input id="${uid(n.id, 'f')}" type="time" name="${esc(fname(n.props.label))}"${req(n.props)}></div>`),
  fieldBase('multi-select', 'Multi-select', 'Pick several options from a list (one option per line).', [F.area('options', 'Options (one per line)', 2000)], { label: 'Services you need', options: 'Recording\nMixing\nMastering\nPodcast' },
    (n, a) => `<fieldset ${a.replace('class="', 'class="dsb-field dsb-choice dsb-multi ')}><legend>${t(n.props.label)}</legend>${optList(n.props).map((o, k) => `<label class="dsb-chip"><input type="checkbox" name="${esc(fname(`${n.props.label} ${k + 1}`))}" value="${t(o)}"> <span>${t(o)}</span></label>`).join('')}</fieldset>`),
  fieldBase('range-field', 'Slider', 'Choose a value on a slider (e.g. budget).', [{ key: 'min', label: 'Lowest', type: 'number', min: 0, max: 1000000 }, { key: 'max', label: 'Highest', type: 'number', min: 1, max: 1000000 }, F.text('unit', 'Unit (e.g. $)', 6)], { label: 'Budget', min: 100, max: 5000, unit: '$' },
    (n, a) => { const mn = Number(n.props.min) || 0, mx = Number(n.props.max) || 100; return `<div ${a.replace('class="', 'class="dsb-field ')}>${lbl(n)}<input id="${uid(n.id, 'f')}" type="range" name="${esc(fname(n.props.label))}" min="${mn}" max="${mx}" value="${Math.round((mn + mx) / 2)}" data-dsb-range="${t(n.props.unit)}"><output>${t(n.props.unit)}${Math.round((mn + mx) / 2)}</output></div>`; }),
  { id: 'hidden-field', label: 'Hidden field', cat: 'forms', desc: 'A value sent with the form that visitors don’t see (e.g. which page or campaign the form is on).', parents: ['contact-form'],
    fields: [F.text('label', 'Name', 60, true), F.text('value', 'Value', 200)], defaults: { label: 'Source', value: 'Landing page' },
    render: (n, a) => `<div ${a} hidden><input type="hidden" name="${esc(fname(n.props.label))}" value="${t(n.props.value)}"></div>` },
  { id: 'form-heading', label: 'Form text / step title', cat: 'forms', desc: 'A heading or short note between fields (e.g. “Step 2 — About your project”).', parents: ['contact-form'],
    fields: [F.text('title', 'Heading', 120), F.text('text', 'Note', 300)], defaults: { title: 'About your project', text: '' },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-fhead ')}>${s(n.props, 'title') ? `<p class="h4">${t(n.props.title)}</p>` : ''}${s(n.props, 'text') ? `<p>${t(n.props.text)}</p>` : ''}</div>` },
];
const formFields: ElementDef[] = [
  fieldBase('text-field', 'Text field', 'A one-line answer (e.g. name, artist name).', [F.text('placeholder', 'Hint inside the box', 80), F.sel('auto', 'Browser autofill', [['', 'None'], ['name', 'Full name'], ['given-name', 'First name'], ['family-name', 'Last name'], ['organization', 'Organisation']])], { label: 'Name', placeholder: '', auto: 'name' },
    (n, a) => inputField('text', s(n.props, 'auto'))(n, a)),
  fieldBase('email-field', 'Email field', 'The visitor’s email (needed: replies go to this address).', [F.text('placeholder', 'Hint inside the box', 80)], { label: 'Email', placeholder: '', required: true }, inputField('email', 'email', 'contact[Email]')),
  fieldBase('telephone-field', 'Phone field', 'A phone number.', [F.text('placeholder', 'Hint inside the box', 80)], { label: 'Phone', placeholder: '' }, inputField('tel', 'tel')),
  fieldBase('textarea-field', 'Message box', 'A longer answer.', [F.text('placeholder', 'Hint inside the box', 120), { key: 'rows', label: 'Height (lines)', type: 'number', min: 2, max: 20 }], { label: 'Message', placeholder: '', rows: 5 },
    (n, a) => `<div ${a.replace('class="', 'class="dsb-field ')}><label for="${uid(n.id, 'f')}">${t(n.props.label)}${n.props.required ? ' <span aria-hidden="true">*</span>' : ''}</label><textarea id="${uid(n.id, 'f')}" name="${esc(fname(n.props.label))}" rows="${Math.min(20, Math.max(2, Number(n.props.rows) || 5))}" placeholder="${t(n.props.placeholder)}"${n.props.required ? ' required aria-required="true"' : ''} maxlength="5000"></textarea></div>`),
  fieldBase('select-dropdown', 'Dropdown', 'Pick one option from a list (one option per line).', [F.area('options', 'Options (one per line)', 2000)], { label: 'Service', options: 'Recording\nMixing\nMastering' },
    (n, a) => `<div ${a.replace('class="', 'class="dsb-field ')}><label for="${uid(n.id, 'f')}">${t(n.props.label)}${n.props.required ? ' <span aria-hidden="true">*</span>' : ''}</label><select id="${uid(n.id, 'f')}" name="${esc(fname(n.props.label))}"${n.props.required ? ' required aria-required="true"' : ''}><option value="">—</option>${optList(n.props).map((o) => `<option>${t(o)}</option>`).join('')}</select></div>`),
  fieldBase('checkbox-field', 'Checkboxes', 'Tick any number of options (one per line).', [F.area('options', 'Options (one per line)', 2000)], { label: 'Interested in', options: 'Recording\nMixing' },
    (n, a) => `<fieldset ${a.replace('class="', 'class="dsb-field dsb-choice ')}><legend>${t(n.props.label)}</legend>${optList(n.props).map((o, k) => `<label><input type="checkbox" name="${esc(fname(`${n.props.label} ${k + 1}`))}" value="${t(o)}"> ${t(o)}</label>`).join('')}</fieldset>`),
  fieldBase('radio-buttons', 'Choice (one of)', 'Pick exactly one option (one per line).', [F.area('options', 'Options (one per line)', 2000)], { label: 'Preferred contact', options: 'Email\nPhone' },
    (n, a) => `<fieldset ${a.replace('class="', 'class="dsb-field dsb-choice ')}><legend>${t(n.props.label)}${n.props.required ? ' <span aria-hidden="true">*</span>' : ''}</legend>${optList(n.props).map((o, k) => `<label><input type="radio" name="${esc(fname(n.props.label))}" value="${t(o)}"${n.props.required && k === 0 ? ' required' : ''}> ${t(o)}</label>`).join('')}</fieldset>`),
  fieldBase('consent-checkbox', 'Consent tick box', 'Agreement the visitor must tick (e.g. privacy policy).', [F.link('link', 'Policy page (optional)'), F.text('linkLabel', 'Policy link text', 60)], { label: 'I agree to be contacted about my enquiry.', required: true, link: { href: '/policies/privacy-policy' }, linkLabel: 'Privacy policy' },
    (n, a) => { const l = safeHref((n.props.link as P | undefined)?.href); return `<div ${a.replace('class="', 'class="dsb-field dsb-choice ')}><label><input type="checkbox" name="${esc(fname('Consent'))}" value="${t(n.props.label)}"${n.props.required ? ' required aria-required="true"' : ''}> ${t(n.props.label)}${l ? ` <a href="${esc(l)}" target="_blank" rel="noopener">${t(n.props.linkLabel || 'Privacy policy')}</a>` : ''}</label></div>`; }),
];
const forms: ElementDef[] = [
  { id: 'contact-form', label: 'Form', cat: 'forms', desc: 'A form made of field elements. Submissions are emailed through the site’s existing contact system (spam protection included). Must contain an Email field.',
    container: 'flex', accepts: FIELD_TYPES,
    fields: [F.text('submit', 'Send button label', 40), F.area('ok', 'Message after sending', 300), F.text('formName', 'Form name (shown in the notification email)', 60)],
    defaults: { submit: 'Send', ok: '', formName: '' }, styles: { base: { direction: 'column', gap: 16 } },
    render: (n, a, k) => `<form ${a.replace('class="', 'class="dsb-form ')} data-island-form="contact"${s(n.props, 'ok') ? ` data-ok-message="${t(n.props.ok)}"` : ''} novalidate>${k}<input type="hidden" name="contact[Form]" value="${t(n.props.formName || 'Website form')}"><div class="dsb-hp" aria-hidden="true"><label>Leave empty<input type="text" name="contact[website]" tabindex="-1" autocomplete="off"></label></div><div><button type="submit" class="button button--primary">${t(n.props.submit || 'Send')}</button></div></form>` },
  ...formFields,
  ...moreFields,
];

/* ---------- services bound to the booking settings ---------- */
const svcList: Field = { key: 'services', label: 'Services', type: 'list', maxItems: 24, fields: [{ key: 'service', label: 'Service', type: 'booking' }, F.img('src', 'Image (optional)', false), F.text('text', 'Short line (optional)', 200)] };
const services: ElementDef[] = [
  { id: 'service-grid', label: 'Service grid', cat: 'services', desc: 'Cards for the services you pick; names, prices and Book links come from your booking settings, so they stay up to date.', display: 'grid',
    fields: [svcList, F.bool('price', 'Show price'), F.text('label', 'Button label', 40)], defaults: { services: [], price: true, label: '' }, styles: { base: { columns: 3, gap: 24 }, t: { columns: 2 }, m: { columns: 1 } },
    render: (n, a, _k, c) => `<div ${a.replace('class="', 'class="dsb-svcgrid ')}>${list(n.props, 'services').filter((x) => s(x, 'service')).map((x) => `<article class="dsb-card">${safeMedia(x.src) ? `<div class="dsb-card-m">${img(x.src, '')}</div>` : ''}<div class="dsb-card-b"><h3 class="h4">${svcName(s(x, 'service'))}</h3>${n.props.price ? `<p class="dsb-price">${svcPrice(s(x, 'service'))}</p>` : ''}${s(x, 'text') ? `<p>${t(x.text)}</p>` : ''}<div>${bookA(s(x, 'service'), s(n.props, 'label') || BOOK(c.lang))}</div></div></article>`).join('') || '<div class="dsb-ph">Choose services</div>'}</div>` },
  { id: 'featured-service', label: 'Featured service', cat: 'services', desc: 'One service highlighted: image, name and price from booking settings, your description, features and Book button.',
    fields: [{ key: 'service', label: 'Service', type: 'booking', required: true }, F.img('src', 'Image', false), F.alt(), F.text('eyebrow', 'Small label', 60), F.area('text', 'Description', 800), { key: 'features', label: 'Included', type: 'list', maxItems: 12, fields: [F.text('text', 'Feature', 150)] }, F.text('label', 'Button label', 40)],
    defaults: { service: '', src: '', alt: '', eyebrow: 'Featured', text: '', features: [], label: '' },
    render: (n, a, _k, c) => { const p = n.props; const k = s(p, 'service');
      return `<div ${a.replace('class="', 'class="dsb-feat-svc ')}><div class="dsb-img" data-ratio="4-3">${img(p.src, p.alt)}</div><div class="dsb-fs-b">${s(p, 'eyebrow') ? `<p class="dsb-eyebrow">${t(p.eyebrow)}</p>` : ''}<h2 class="h1">${svcName(k)}</h2><p class="dsb-price h3">${svcPrice(k)}</p>${s(p, 'text') ? `<p>${t(p.text)}</p>` : ''}${list(p, 'features').length ? `<ul class="dsb-il">${list(p, 'features').map((f) => `<li>${icon('check')}<span>${t(f.text)}</span></li>`).join('')}</ul>` : ''}<div>${bookA(k, s(p, 'label') || BOOK(c.lang))}</div></div></div>`; } },
  { id: 'service-pricing', label: 'Service price list', cat: 'services', desc: 'A price list of the services you pick (names and prices from booking settings) with a Book link per row.',
    fields: [F.text('title', 'Heading', 120), { key: 'services', label: 'Services', type: 'list', maxItems: 40, fields: [{ key: 'service', label: 'Service', type: 'booking' }] }], defaults: { title: '', services: [] },
    render: (n, a, _k, c) => `<div ${a}>${s(n.props, 'title') ? `<h3 class="h3">${t(n.props.title)}</h3>` : ''}<table class="dsb-pricelist"><tbody>${list(n.props, 'services').filter((x) => s(x, 'service')).map((x) => `<tr><th scope="row">${svcName(s(x, 'service'))}</th><td>${svcPrice(s(x, 'service'))}</td><td>${bookA(s(x, 'service'), BOOK(c.lang), 'dsb-tlink link underlined-link')}</td></tr>`).join('')}</tbody></table></div>` },
  { id: 'related-services', label: 'Related services', cat: 'services', desc: 'A compact row of other services to book.',
    fields: [F.text('title', 'Heading', 120), { key: 'services', label: 'Services', type: 'list', maxItems: 6, fields: [{ key: 'service', label: 'Service', type: 'booking' }] }], defaults: { title: 'You may also like', services: [] },
    render: (n, a, _k, c) => `<div ${a}>${s(n.props, 'title') ? `<h3 class="h3">${t(n.props.title)}</h3>` : ''}<ul class="dsb-related">${list(n.props, 'services').filter((x) => s(x, 'service')).map((x) => `<li><span>${svcName(s(x, 'service'))}</span><span class="dsb-price">${svcPrice(s(x, 'service'))}</span>${bookA(s(x, 'service'), BOOK(c.lang), 'button button--secondary dsb-btn-s')}</li>`).join('')}</ul></div>` },
  { id: 'service-promotion', label: 'Service promotion', cat: 'marketing', desc: 'A compact band promoting one service with a short pitch, price and Book button.',
    fields: [{ key: 'service', label: 'Service', type: 'booking', required: true }, F.img('src', 'Thumbnail', false), F.text('pitch', 'Pitch', 200), F.text('label', 'Button label', 40)],
    defaults: { service: '', src: '', pitch: '', label: '' }, styles: { base: { pt: 20, pr: 24, pb: 20, pl: 24, bg: 'soft', radius: 10 } },
    render: (n, a, _k, c) => { const k = s(n.props, 'service'); return `<div ${a.replace('class="', 'class="dsb-promo-svc ')}>${safeMedia(n.props.src) ? img(n.props.src, '', 'dsb-thumb') : ''}<div><b class="h4">${svcName(k)}</b> <span class="dsb-price">${svcPrice(k)}</span>${s(n.props, 'pitch') ? `<p>${t(n.props.pitch)}</p>` : ''}</div>${bookA(k, s(n.props, 'label') || BOOK(c.lang))}</div>`; } },
];

/* ---------- more galleries, proof, pricing, audio ---------- */
const more: ElementDef[] = [
  { id: 'masonry-gallery', label: 'Masonry gallery', cat: 'gallery', desc: 'Images of different heights packed into columns (Pinterest-style).',
    fields: [imgs(60), F.sel('cols', 'Columns on desktop', [['2', '2'], ['3', '3'], ['4', '4']]), F.bool('lightbox', 'Open images large when clicked')], defaults: { images: [], cols: '3', lightbox: true },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-masonry ')} data-cols="${t(n.props.cols)}"${n.props.lightbox ? ' data-dsb-lightbox' : ''}>${list(n.props, 'images').map((i) => { const u = safeMedia(i.src); if (!u) return ''; const im = img(u, i.alt); return `<figure>${n.props.lightbox ? `<a href="${esc(u)}" data-dsb-lb data-caption="${t(i.caption)}" aria-label="Open image${i.alt ? ': ' + t(i.alt) : ''}">${im}</a>` : im}${s(i, 'caption') ? `<figcaption class="dsb-cap">${t(i.caption)}</figcaption>` : ''}</figure>`; }).join('') || '<div class="dsb-ph">Add images</div>'}</div>` },
  { id: 'logo-wall', label: 'Logo wall', cat: 'marketing', desc: 'Logos of clients, partners or press (only real ones).', display: 'grid',
    fields: [{ key: 'logos', label: 'Logos', type: 'list', maxItems: 40, fields: [F.img('src', 'Logo'), F.text('name', 'Name', 80), F.link('link', 'Link (optional)')] }, F.bool('grey', 'Show in greyscale (colour on hover)')],
    defaults: { logos: [], grey: true }, styles: { base: { columns: 6, gap: 24, align: 'center' }, t: { columns: 4 }, m: { columns: 3, gap: 16 } },
    render: (n, a) => `<ul ${a.replace('class="', `class="dsb-logos ${n.props.grey ? 'is-grey ' : ''}`)}>${list(n.props, 'logos').map((l) => { const im = img(l.src, l.name ? `${l.name} logo` : 'Logo'); return `<li>${safeHref((l.link as P | undefined)?.href) ? `<a ${aAttrs(l)}>${im}</a>` : im}</li>`; }).join('') || '<li class="dsb-ph">Add logos</li>'}</ul>` },
  { id: 'testimonial-section', label: 'Testimonials', cat: 'marketing', desc: 'Several real client quotes as cards. Only genuine testimonials, with the person’s permission.', display: 'grid',
    fields: [{ key: 'items', label: 'Testimonials', type: 'list', maxItems: 24, fields: [F.area('quote', 'Quote', 800), F.text('name', 'Name', 80), F.text('role', 'Role / project', 120)] }],
    defaults: { items: [] }, styles: { base: { columns: 3, gap: 24 }, t: { columns: 2 }, m: { columns: 1 } },
    render: (n, a) => `<div ${a.replace('class="', 'class="dsb-testis ')}>${list(n.props, 'items').filter((i) => s(i, 'quote')).map((i) => `<figure class="dsb-testi"><blockquote>${t(i.quote)}</blockquote><figcaption><span><b>${t(i.name)}</b>${s(i, 'role') ? `<br><small>${t(i.role)}</small>` : ''}</span></figcaption></figure>`).join('') || '<div class="dsb-ph">Add real testimonials</div>'}</div>` },
  { id: 'pricing-table', label: 'Pricing table', cat: 'data', desc: 'Packages side by side (display prices only — Square is not changed). Each can book a service or link somewhere.', display: 'grid',
    fields: [{ key: 'plans', label: 'Packages', type: 'list', maxItems: 4, fields: [F.text('name', 'Name', 60), F.text('price', 'Price (display text)', 30), F.text('per', 'Per', 30), F.area('features', 'Included (one per line)', 1000), { key: 'service', label: 'Book this service', type: 'booking' }, F.link('link', '…or link to'), F.text('label', 'Button label', 40), F.bool('featured', 'Highlight')] }],
    defaults: { plans: [] }, styles: { base: { columns: 3, gap: 20 }, t: { columns: 2 }, m: { columns: 1 } },
    render: (n, a, _k, c) => `<div ${a.replace('class="', 'class="dsb-ptable ')}>${list(n.props, 'plans').map((p) => { const label = s(p, 'label') || BOOK(c.lang); const act = s(p, 'service') ? bookA(s(p, 'service'), label) : safeHref((p.link as P | undefined)?.href) ? `<a class="button button--primary" ${aAttrs(p)}>${t(label)}</a>` : '';
      return `<article class="dsb-price-card ${p.featured ? 'is-feat' : ''}"><h3 class="h4">${t(p.name)}</h3>${s(p, 'price') ? `<p class="dsb-amount"><span class="h1">${t(p.price)}</span> ${t(p.per)}</p>` : ''}<ul class="dsb-il">${s(p, 'features').split('\n').filter((x) => x.trim()).map((f) => `<li>${icon('check')}<span>${t(f.trim())}</span></li>`).join('')}</ul>${act}</article>`; }).join('') || '<div class="dsb-ph">Add packages</div>'}</div>` },
  { id: 'audio-player', label: 'Audio player', cat: 'audio', desc: 'Plays an uploaded track (MP3/WAV) with title, artist and cover. Never plays automatically.',
    fields: [{ key: 'src', label: 'Audio file (MP3, WAV, AAC)', type: 'audio', required: true }, F.text('title', 'Track title', 120, true), F.text('artist', 'Artist', 120), F.img('cover', 'Cover image', false)],
    defaults: { src: '', title: 'Track title', artist: '', cover: '' }, styles: { base: { pt: 16, pr: 16, pb: 16, pl: 16, radius: 10, bg: 'soft' } },
    render: (n, a) => { const u = safeMedia(n.props.src); return `<figure ${a.replace('class="', 'class="dsb-audio ')}>${safeMedia(n.props.cover) ? img(n.props.cover, '', 'dsb-cover') : ''}<figcaption><b>${t(n.props.title)}</b>${s(n.props, 'artist') ? `<span>${t(n.props.artist)}</span>` : ''}</figcaption>${u ? `<audio controls preload="none" src="${esc(u)}" aria-label="${t(n.props.title)}"></audio>` : '<div class="dsb-ph">Choose an audio file</div>'}</figure>`; } },
  { id: 'audio-embed', label: 'Spotify / SoundCloud / Apple Music player', cat: 'audio', desc: 'Paste a track, album or playlist link from an approved music service.',
    fields: [{ key: 'url', label: 'Link', type: 'embed', required: true }, F.text('title', 'Title (for screen readers)', 120, true), F.sel('size', 'Size', [['152', 'Compact'], ['352', 'Large']])],
    defaults: { url: '', title: 'Music player', size: '152' }, styles: { base: { radius: 12 } },
    render: (n, a) => { const u = safeEmbed(n.props.url); return `<div ${a.replace('class="', 'class="dsb-ext ')}>${u ? `<iframe src="${esc(u)}" title="${t(n.props.title)}" height="${n.props.size === '352' ? 352 : 152}" loading="lazy" allow="encrypted-media; clipboard-write; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>` : '<div class="dsb-ph">Paste a Spotify, SoundCloud or Apple Music link</div>'}</div>`; } },
];

export const ELEMENTS2: ElementDef[] = [...interactive, ...forms, ...services, ...more];
export const CSS2 = `
.dsb .dsb-tablist{display:flex;flex-wrap:wrap;gap:.4rem;border-bottom:1px solid rgb(0 0 0/.12);margin-bottom:2rem}
.dsb .dsb-tablist button{background:none;border:0;border-bottom:2px solid transparent;padding:1.2rem 1.6rem;font:inherit;color:inherit;cursor:pointer;opacity:.7}
.dsb .dsb-tablist button[aria-selected=true]{border-bottom-color:var(--ds-accent);opacity:1;font-weight:600}
.dsb [data-style=pills] .dsb-tablist{border:0}.dsb [data-style=pills] .dsb-tablist button{border:1px solid rgb(0 0 0/.15);border-radius:4rem}.dsb [data-style=pills] .dsb-tablist button[aria-selected=true]{background:var(--ds-accent);color:#fff;border-color:var(--ds-accent)}
.dsb .dsb-tablist button:focus-visible,.dsb .dsb-tabpanel:focus-visible{outline:2px solid var(--ds-accent);outline-offset:2px}
.dsb [data-dsb-tabs].is-js .dsb-tabpanel[hidden]{display:none}
.dsb .dsb-dialog{border:0;border-radius:12px;padding:0;max-width:min(64rem,92vw);width:100%;color:var(--ds-ink)}.dsb .dsb-dialog::backdrop{background:rgb(0 0 0/.6)}
.dsb .dsb-dialog-in{position:relative;padding:3.2rem;display:flex;flex-direction:column;gap:1.4rem}.dsb .dsb-dialog .h2{color:inherit}
.dsb .dsb-x{position:absolute;top:1rem;right:1rem;width:4.4rem;height:4.4rem;border:0;background:none;font-size:2rem;cursor:pointer;color:inherit}
.dsb .dsb-car{position:relative;overflow:hidden}
.dsb .dsb-car-track{display:flex;gap:1.2rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:inherit}.dsb .dsb-car-track::-webkit-scrollbar{display:none}
.dsb .dsb-car-track:focus-visible{outline:2px solid var(--ds-accent);outline-offset:2px}
.dsb .dsb-slide{flex:0 0 100%;margin:0;scroll-snap-align:start;overflow:hidden;border-radius:inherit}
.dsb [data-per="2"] .dsb-slide{flex-basis:calc(50% - .6rem)}.dsb [data-per="3"] .dsb-slide{flex-basis:calc(33.333% - .8rem)}.dsb [data-per="4"] .dsb-slide{flex-basis:calc(25% - .9rem)}
@media (max-width:749px){.dsb .dsb-car .dsb-slide{flex-basis:86%!important}}
.dsb .dsb-slide img{display:block;width:100%;aspect-ratio:var(--ar,16/9);object-fit:cover}
.dsb .dsb-car-nav{display:flex;justify-content:flex-end;gap:.8rem;margin-top:1rem}
.dsb .dsb-car-btn{width:4.4rem;height:4.4rem;border-radius:50%;border:1px solid rgb(0 0 0/.2);background:var(--ds-bg);color:var(--ds-ink);display:grid;place-items:center;cursor:pointer;font-size:1.2rem}
.dsb .dsb-car-btn:focus-visible{outline:2px solid var(--ds-accent);outline-offset:2px}
.dsb [data-dsb-lightbox] a{display:block;cursor:zoom-in}
.dsb-lb{border:0;padding:0;background:transparent;max-width:96vw;max-height:96vh;overflow:visible}.dsb-lb::backdrop{background:rgb(0 0 0/.88)}
.dsb-lb img{display:block;max-width:92vw;max-height:84vh;object-fit:contain;margin:auto;border-radius:6px}
.dsb-lb p{color:#fff;text-align:center;margin:1rem 0 0;font-size:1.4rem}
.dsb-lb button{position:fixed;top:50%;width:4.8rem;height:4.8rem;border-radius:50%;border:0;background:rgb(255 255 255/.15);color:#fff;font-size:2rem;cursor:pointer;transform:translateY(-50%)}
.dsb-lb button:focus-visible{outline:2px solid #fff}.dsb-lb .lb-prev{left:2vw}.dsb-lb .lb-next{right:2vw}.dsb-lb .lb-close{top:3rem;right:2vw;transform:none}
.dsb .dsb-facade{position:relative;background:#000}.dsb .dsb-facade>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dsb .dsb-play{position:absolute;inset:0;margin:auto;width:8rem;height:8rem;border-radius:50%;border:0;background:rgb(0 0 0/.55);color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .2s}
.dsb .dsb-play:hover{transform:scale(1.06)}.dsb .dsb-play:focus-visible{outline:3px solid #fff;outline-offset:3px}
.dsb .dsb-vp{margin:0;overflow:hidden}
.dsb .dsb-form{display:flex;flex-direction:column}
.dsb .dsb-field{display:flex;flex-direction:column;gap:.6rem;border:0;padding:0;margin:0}
.dsb .dsb-field label,.dsb .dsb-field legend{font-size:1.4rem;font-weight:600}
.dsb .dsb-field input:not([type=checkbox]):not([type=radio]),.dsb .dsb-field textarea,.dsb .dsb-field select{width:100%;padding:1.2rem 1.4rem;border:1px solid rgb(0 0 0/.3);border-radius:10px;font:inherit;font-size:1.6rem;background:#fff;color:#111}
.dsb .dsb-field :focus-visible{outline:2px solid var(--ds-accent);outline-offset:1px}
.dsb .dsb-choice label{display:flex;gap:.8rem;align-items:center;font-weight:400;min-height:4.4rem}
.dsb .dsb-choice input{width:2rem;height:2rem;accent-color:var(--ds-accent)}
.dsb .dsb-form [aria-invalid=true]{border-color:#b3261e!important}
.dsb .dsb-hp{position:absolute!important;left:-9999px;width:1px;height:1px;overflow:hidden}
.dsb .dsb-form .form-status{font-size:1.6rem;padding:1.2rem 1.6rem;border-radius:10px;background:rgb(35 70 182/.08)}
.dsb .dsb-feat-svc{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}@media (max-width:749px){.dsb .dsb-feat-svc{grid-template-columns:1fr;gap:2rem}}
.dsb .dsb-fs-b{display:flex;flex-direction:column;gap:1.4rem}
.dsb .dsb-pricelist{width:100%;border-collapse:collapse}.dsb .dsb-pricelist th,.dsb .dsb-pricelist td{padding:1.2rem 0;border-bottom:1px solid rgb(0 0 0/.1);text-align:left;font-weight:400}.dsb .dsb-pricelist td{text-align:right;padding-left:1.6rem;white-space:nowrap}
.dsb .dsb-related{list-style:none;margin:0;padding:0;display:grid;gap:1rem}.dsb .dsb-related li{display:flex;gap:1.6rem;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:1.2rem 1.6rem;border:1px solid rgb(0 0 0/.1);border-radius:10px}
.dsb .dsb-promo-svc{display:flex;gap:2rem;align-items:center;flex-wrap:wrap}.dsb .dsb-promo-svc>div{flex:1;min-width:20rem}.dsb .dsb-thumb{width:7.2rem;height:7.2rem;border-radius:8px;object-fit:cover}
.dsb .dsb-masonry{columns:3;column-gap:1.2rem}.dsb .dsb-masonry[data-cols="2"]{columns:2}.dsb .dsb-masonry[data-cols="4"]{columns:4}
@media (max-width:749px){.dsb .dsb-masonry{columns:2!important}}
.dsb .dsb-masonry figure{break-inside:avoid;margin:0 0 1.2rem;border-radius:var(--ds-r-media);overflow:hidden}.dsb .dsb-masonry img{display:block;width:100%;height:auto}
.dsb .dsb-logos{list-style:none;margin:0;padding:0;display:grid}.dsb .dsb-logos img{display:block;width:100%;max-height:6rem;object-fit:contain}
.dsb .dsb-logos.is-grey img{filter:grayscale(1);opacity:.7;transition:.2s}.dsb .dsb-logos.is-grey li:hover img{filter:none;opacity:1}
.dsb .dsb-testis{display:grid}.dsb .dsb-testis .dsb-testi{padding:2.4rem;border:1px solid rgb(0 0 0/.1);border-radius:10px}
.dsb .dsb-ptable{display:grid}.dsb .dsb-ptable .dsb-price-card{padding:2.8rem 2.4rem;border:1px solid rgb(0 0 0/.12);border-radius:10px}
.dsb .dsb-svcgrid{display:grid}
.dsb .dsb-audio{display:grid;grid-template-columns:auto 1fr;gap:.8rem 1.6rem;align-items:center;margin:0}.dsb .dsb-audio figcaption{display:flex;flex-direction:column}.dsb .dsb-audio audio{grid-column:1/-1;width:100%}
.dsb .dsb-cover{width:6.4rem;height:6.4rem;border-radius:8px;object-fit:cover;grid-row:span 1}
@media (prefers-reduced-motion:reduce){.dsb .dsb-play{transition:none}.dsb .dsb-car-track{scroll-behavior:auto}}
`.replace(/\n/g, '');
