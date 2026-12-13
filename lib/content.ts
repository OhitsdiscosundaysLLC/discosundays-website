import fs from 'node:fs';
import path from 'node:path';
import routes from '@/content/routes.json';
import { optimizeHtml } from './media';
import { DEFAULT_BOOKING, fixSquareLinks, type BookingConfig } from './square';
import { bindBooking, dedupeBuilderCss } from './builder/render';

export type PageContent = {
  path: string;
  status: number;
  lang: string;
  title: string;
  description: string;
  canonical: string | null;
  og: Record<string, string>;
  twitter: Record<string, string>;
  jsonld: string[];
  bodyClass: string;
  bodyStyle: string;
  htmlClass: string;
  html: string;
};

export type Lang = 'en' | 'es';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://discosundays.com').replace(/\/$/, '');

const ROUTES = routes as Record<string, string>;

/** Shopify path (as crawled) -> URL slug segments used by Next.js (query pages become /__page-N). */
export function slugFor(shopifyPath: string, lang: Lang): string[] | null {
  let p = shopifyPath;
  if (lang === 'es') {
    if (p !== '/es' && !p.startsWith('/es/')) return null;
    p = p.slice(3) || '/';
  } else if (p === '/es' || p.startsWith('/es/')) return null;
  p = p.replace(/\?page=(\d+)$/, '/__page-$1');
  if (p.includes('?')) return null;
  return p.split('/').filter(Boolean).map((s) => decodeURIComponent(s));
}

export function allSlugs(lang: Lang): { slug: string[] }[] {
  const out: { slug: string[] }[] = [];
  for (const p of Object.keys(ROUTES)) {
    if (/404-test-page$/.test(p)) continue;
    const s = slugFor(p, lang);
    if (s) out.push({ slug: s });
  }
  return out;
}

function shopifyPathFor(slug: string[] | undefined, lang: Lang): string {
  const segs = (slug || []).map((s) => encodeURIComponent(decodeURIComponent(s)));
  let p = '/' + segs.join('/');
  p = p.replace(/\/__page-(\d+)$/, '?page=$1');
  if (lang === 'es') p = p === '/' ? '/es' : '/es' + p;
  return p;
}

// Fixes for defects that are also on the live Shopify theme (found by scripts/site-audit.mjs):
// - predictive-search.js extends SearchForm, but the theme never loaded search-form.js ("SearchForm is not defined")
// - the "Text Us" booking contact links to a relative URL "833-559-7876" instead of the number
// - pagination "page 1" links and the cart's Shopify sign-in link point at URLs that only exist on Shopify
function fixThemeDefects(html: string): string {
  // search-form.js goes once, before the first script that extends SearchForm (main-search.js or predictive-search.js).
  const first = html.search(/<script src="\/theme\/(main-search|predictive-search)\.js"/);
  if (first >= 0 && !html.includes('/theme/search-form.js')) html = html.slice(0, first) + '<script src="/theme/search-form.js" defer="defer"></script>' + html.slice(first);
  return html
    .replace(/href="833-559-7876"/g, 'href="sms:+18335597876"')
    .replace(/href="\/customer_authentication\/redirect[^"]*"/g, 'href="/account/login"')
    .replace(/href="((?:\/es)?\/blogs\/news)\?page=1"/g, 'href="$1"')
    // Booking-step lists on the "buy now" product template contain blank <li> items (stray bullets on discosundays.com)
    .replace(/<div class="product-info">[\s\S]*?<\/ul>/g, (block) => block.replace(/<li>\s*<\/li>/g, '').replace(/<li>(\s*[^<]{1,60}:\s*)<\/li>/g, '<li class="ds-step">$1</li>'));
}

// The theme's "Choose options" pop-up (quick-add.js) reads the product page's section[id^="MainProduct-"]. Products on
// the custom "buy now" template have no such section, so on discosundays.com their pop-up fails ("Cannot read
// properties of null") and the button does nothing. Those buttons open the product page instead.
const quickAddOk = new Map<string, boolean>();
function hasMainProduct(url: string): boolean {
  const handle = url.replace(/^\/es(?=\/)/, '').replace(/^\/products\//, '').replace(/[?#].*$/, '');
  if (!quickAddOk.has(handle)) {
    let ok = true;
    try { ok = fs.readFileSync(path.join(process.cwd(), 'content', 'pages', 'products', `${handle}.json`), 'utf8').includes('id=\\"MainProduct-'); } catch { /* unknown page: leave as is */ }
    quickAddOk.set(handle, ok);
  }
  return quickAddOk.get(handle)!;
}
function fixQuickAddOpeners(html: string): string {
  return html.replace(/<button\b([^>]*\bdata-product-url="([^"]+)"[^>]*)>/g, (m, attrs: string, url: string) =>
    hasMainProduct(url) || attrs.includes('data-ds-open-page') ? m : `<button${attrs} data-ds-open-page="${url}">`);
}

/**
 * Everything applied to a page's theme HTML before it is served: optimized media, Square booking links, theme
 * fixes and service-page clean-up. Idempotent, so it is applied both to stored pages and to pages edited in the
 * admin (whose sections may already contain transformed markup).
 */

// Styles the owner set for phones in the page editor are stored on the element as data-ds-m="prop:value;…".
// They become one rule per distinct value, keyed on the attribute itself (the markup is not changed). Only listed
// properties and plain values are accepted, so nothing else can reach the stylesheet.
const PHONE_PROPS = new Set(['font-size', 'font-weight', 'color', 'text-align', 'line-height', 'letter-spacing', 'text-transform', 'font-style', 'width', 'max-width', 'height', 'min-height', 'padding-top', 'padding-bottom', 'padding-left', 'padding-right', 'margin-top', 'margin-bottom', 'margin-left', 'margin-right', 'background-color', 'border-radius', 'border', 'box-shadow', 'opacity', 'object-fit', 'aspect-ratio', 'gap', 'display', 'justify-content', 'align-items', 'flex-direction']);
export function phoneStyles(html: string): string {
  const rules = new Map<string, string>();
  for (const m of html.matchAll(/\sdata-ds-m="([^"]{1,600})"/g)) {
    const raw = m[1];
    if (rules.has(raw) || !/^[a-z0-9\-:;#%., ()/]+$/i.test(raw)) continue;
    const body = raw.split(';').map((d) => {
      const i = d.indexOf(':'); if (i < 1) return '';
      const k = d.slice(0, i).trim().toLowerCase(), v = d.slice(i + 1).trim();
      return PHONE_PROPS.has(k) && v && !/url|expression|import/i.test(v) ? `${k}:${v} !important` : '';
    }).filter(Boolean).join(';');
    if (body) rules.set(raw, `[data-ds-m="${raw}"]{${body}}`);
  }
  return rules.size ? `${html}<style data-ds-phone>@media (max-width:749px){${[...rules.values()].join('')}}</style>` : html;
}

export function transformPage(page: PageContent, booking: BookingConfig = DEFAULT_BOOKING): PageContent {
  const out = { ...page };
  out.html = phoneStyles(fixQuickAddOpeners(fixThemeDefects(fixSquareLinks(bindBooking(dedupeBuilderCss(optimizeHtml(page.html)), booking), booking))));
  // Services book on Square: their product pages drop shopping-only details (quantity, Shop Pay instalments,
  // "+ Free Shipping"). Merchandise pages are unchanged.
  const ph = page.path.match(/^(?:\/es)?\/products\/([^/?#]+)/);
  if (ph && booking.rules[decodeURIComponent(ph[1])]) {
    if (!/\bds-square-service\b/.test(out.bodyClass || '')) out.bodyClass = `${out.bodyClass || ''} ds-square-service`.trim();
    out.html = out.html.replace(/<p>\+ Free Shipping<\/p>/g, '');
  }
  return out;
}

/** The page as captured from Shopify (before transforms), for the admin's "start from the original" and seeding. */
export function rawFilePage(p: string): PageContent | null {
  const file = ROUTES[p] ?? ROUTES[decodeURIComponent(p)] ?? findLoose(p);
  if (!file) return null;
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', file.replace(/^content\//, '')), 'utf8')) as PageContent;
}

const cache = new Map<string, PageContent>();
function load(file: string): PageContent {
  if (!cache.has(file)) {
    const page = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', file.replace(/^content\//, '')), 'utf8')) as PageContent;
    cache.set(file, transformPage(page));
  }
  return cache.get(file)!;
}

export function getPage(slug: string[] | undefined, lang: Lang): PageContent | null {
  const p = shopifyPathFor(slug, lang);
  return getFilePage(p);
}

export { shopifyPathFor };

/** The stored (Shopify-captured) page at a path, transformed. */
export function getFilePage(p: string): PageContent | null {
  const file = ROUTES[p] ?? ROUTES[decodeURIComponent(p)] ?? findLoose(p);
  return file ? load(file) : null;
}

function findLoose(p: string): string | undefined {
  const want = decodeURIComponent(p).toLowerCase();
  const hit = Object.keys(ROUTES).find((k) => decodeURIComponent(k).toLowerCase() === want);
  return hit ? ROUTES[hit] : undefined;
}

export function getNotFound(lang: Lang): PageContent | null {
  const f = ROUTES[lang === 'es' ? '/es/404-test-page' : '/404-test-page'];
  return f ? load(f) : null;
}

export function listPaths(): string[] {
  return Object.keys(ROUTES).filter((p) => !/404-test-page$/.test(p));
}
