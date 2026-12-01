/**
 * Starter sections for the "Add section" menu. They use the theme's own section markup and stylesheets (the same
 * structure as the site's existing rich-text, image and video sections), so new content matches the design.
 * Any section from any page can also be copied (section library), which keeps every existing design available.
 */
export type Block = { key: string; label: string; description: string; html: (id: string, lang: 'en' | 'es') => string };

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const pad = (id: string) => `<style data-shopify="">.section-${id}-padding{padding-top:27px;padding-bottom:27px}@media screen and (min-width:750px){.section-${id}-padding{padding-top:36px;padding-bottom:36px}}</style>`;
const wrap = (id: string, inner: string, css = 'section-rich-text.css') =>
  `<section class="shopify-section section" id="shopify-section-${id}"><link href="/theme/${css}" media="all" rel="stylesheet" type="text/css">${pad(id)}<div class="isolate">${inner}</div></section>`;
const t = (lang: 'en' | 'es', en: string, es: string) => esc(lang === 'es' ? es : en);

export const BLOCKS: Block[] = [
  {
    key: 'rich_text', label: 'Heading and text', description: 'A centred heading, paragraph and button, like the text sections on the home page.',
    html: (id, l) => wrap(id, `<div class="rich-text content-container color-background-1 gradient rich-text--full-width content-container--full-width section-${id}-padding"><div class="rich-text__wrapper rich-text__wrapper--center page-width"><div class="rich-text__blocks center"><h2 class="rich-text__heading rte h1">${t(l, 'New heading', 'Nuevo título')}</h2><div class="rich-text__text rte"><p>${t(l, 'Write your text here.', 'Escribe tu texto aquí.')}</p></div><div class="rich-text__buttons"><a class="button button--primary" href="/pages/services">${t(l, 'Learn more', 'Más información')}</a></div></div></div></div>`),
  },
  {
    key: 'text', label: 'Text only', description: 'A paragraph block with no heading or button.',
    html: (id, l) => wrap(id, `<div class="rich-text content-container color-background-1 gradient rich-text--full-width content-container--full-width section-${id}-padding"><div class="rich-text__wrapper rich-text__wrapper--center page-width"><div class="rich-text__blocks center"><div class="rich-text__text rte"><p>${t(l, 'Write your text here.', 'Escribe tu texto aquí.')}</p></div></div></div></div>`),
  },
  {
    key: 'cta', label: 'Call to action', description: 'A bold heading with a booking button (link it to a Square service in the editor).',
    html: (id, l) => wrap(id, `<div class="rich-text content-container color-background-1 gradient rich-text--full-width content-container--full-width section-${id}-padding"><div class="rich-text__wrapper rich-text__wrapper--center page-width"><div class="rich-text__blocks center"><h2 class="rich-text__heading rte h1">${t(l, 'Ready to record?', '¿Listo para grabar?')}</h2><div class="rich-text__buttons"><a class="button button--primary" href="https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services" target="_blank" rel="noopener noreferrer">${t(l, 'Book now', 'Reservar ahora')}</a></div></div></div></div>`),
  },
  {
    key: 'image_text', label: 'Image with text', description: 'An image beside a heading and paragraph (stacks on mobile).',
    html: (id, l) => wrap(id, `<div class="page-width section-${id}-padding"><div style="display:flex;flex-wrap:wrap;gap:32px;align-items:center"><div style="flex:1 1 320px"><img src="/shop/files/NEWSTUFFDESIGN.png" alt="${t(l, 'Describe the image', 'Describe la imagen')}" style="width:100%;height:auto;border-radius:10px;object-fit:cover;object-position:center"></div><div class="rte" style="flex:1 1 320px"><h2 class="h1">${t(l, 'Heading', 'Título')}</h2><p>${t(l, 'Tell visitors about this.', 'Cuéntales a los visitantes sobre esto.')}</p><a class="button button--primary" href="/pages/contact">${t(l, 'Contact us', 'Contáctanos')}</a></div></div></div>`),
  },
  {
    key: 'video', label: 'Video (YouTube)', description: 'A responsive YouTube embed; change the video in the editor.',
    html: (id, l) => wrap(id, `<div class="page-width section-${id}-padding"><h2 class="title inline-richtext h2" style="text-align:center">${t(l, 'Watch', 'Mira')}</h2><div style="position:relative;padding-top:56.25%;margin-top:16px"><iframe src="https://www.youtube-nocookie.com/embed/M6iH7-yZbWc" title="YouTube video" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div></div>`),
  },
  {
    key: 'video_file', label: 'Video (uploaded file)', description: 'Plays an MP4/WebM from the Media Library; click it in the editor and choose Replace video.',
    html: (id, l) => wrap(id, `<div class="page-width section-${id}-padding"><h2 class="title inline-richtext h2" style="text-align:center">${t(l, 'Watch', 'Mira')}</h2><video controls playsinline preload="metadata" style="display:block;width:100%;max-width:960px;margin:16px auto 0;border-radius:8px" src="/opt/shop/articles/Untitled_video_-_Made_with_Clipchamp_7.mp4"></video></div>`),
  },
  {
    key: 'banner', label: 'Banner', description: 'A full-width background image with a heading and button.',
    html: (id, l) => wrap(id, `<div class="section-${id}-padding" style="position:relative;min-height:360px;display:flex;align-items:center;justify-content:center;background-image:url('/shop/files/text-block-video-bg.png');background-size:cover;background-position:center"><div style="text-align:center;color:#fff;padding:24px;background:rgba(0,0,0,.45);border-radius:10px"><h2 class="h1" style="color:#fff">${t(l, 'Banner heading', 'Título del banner')}</h2><a class="button button--primary" href="/pages/services">${t(l, 'See services', 'Ver servicios')}</a></div></div>`),
  },
  {
    key: 'spacer', label: 'Spacer', description: 'Empty space between sections.',
    html: (id) => `<section class="shopify-section section" id="shopify-section-${id}"><div style="height:48px"></div></section>`,
  },
];

export const newSectionId = (key: string) => `cms__${key}_${Math.random().toString(36).slice(2, 8)}`;
