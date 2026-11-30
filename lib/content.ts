import fs from 'node:fs';
import path from 'node:path';
import routes from '@/content/routes.json';
import { optimizeHtml } from './media';
import { BOOKING_RULES, fixSquareLinks } from './square';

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
    .replace(/href="((?:\/es)?\/blogs\/news)\?page=1"/g, 'href="$1"');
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
    hasMainProduct(url) ? m : `<button${attrs} data-ds-open-page="${url}">`);
}

const cache = new Map<string, PageContent>();
function load(file: string): PageContent {
  if (!cache.has(file)) {
    const page = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', file.replace(/^content\//, '')), 'utf8')) as PageContent;
    page.html = fixQuickAddOpeners(fixThemeDefects(fixSquareLinks(optimizeHtml(page.html))));
    // Services book on Square: their product pages drop shopping-only details (quantity, Shop Pay instalments,
    // "+ Free Shipping"). Merchandise pages are unchanged.
    const ph = page.path.match(/^(?:\/es)?\/products\/([^/?#]+)/);
    if (ph && BOOKING_RULES[decodeURIComponent(ph[1])]) {
      page.bodyClass = `${page.bodyClass || ''} ds-square-service`.trim();
      page.html = page.html.replace(/<p>\+ Free Shipping<\/p>/g, '');
    }
    cache.set(file, page);
  }
  return cache.get(file)!;
}

export function getPage(slug: string[] | undefined, lang: Lang): PageContent | null {
  const p = shopifyPathFor(slug, lang);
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
