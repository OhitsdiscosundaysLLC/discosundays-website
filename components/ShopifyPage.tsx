import type { PageContent } from '@/lib/content';
import { DEFAULT_BOOKING, type BookingConfig } from '@/lib/square';
import Islands from './Islands';

/**
 * Renders a page exactly as the Shopify theme produced it.
 * The markup, the theme CSS and the theme scripts are kept verbatim (asset URLs point to local copies),
 * so layout, animations, sliders and hover effects behave identically. Shopify-only features are
 * replaced by native "islands" mounted on placeholders (see components/Islands.tsx).
 */
// Runs before any theme script: routes Shopify storefront endpoints (cart, section rendering, product .js)
// to the native handler installed by Islands, queueing calls made before hydration.
const FETCH_BOOT = `(function(){if(window.__dsOrigFetch)return;var of=window.fetch.bind(window);window.__dsOrigFetch=of;window.fetch=function(i,o){try{var u=new URL(typeof i==='string'?i:(i&&i.url)?i.url:String(i),location.href);var p=u.pathname.replace(/^\\/es(?=\\/)/,'');if(u.origin===location.origin&&(/^\\/cart(\\.js|\\.json|\\/.+)$/.test(p)||(/^\\/products\\/[^/]+$/.test(p)&&u.searchParams.get('section_id'))||/^\\/products\\/[^/]+\\.js$/.test(p))){return new Promise(function(res,rej){(function w(){window.__dsHandle?window.__dsHandle(i,o).then(res,rej):setTimeout(w,25)})()})}}catch(e){}return of(i,o)}})();`;

// The theme hides its full-screen preloader on window "load", i.e. after every image and video on the page has
// downloaded (seconds on mobile). Same fade, but once the page is parsed and its first screen has had a moment to
// paint (600 ms after DOMContentLoaded, never later than load).
const PRELOADER_BOOT = `(function(){var p=document.querySelector('.preloader');if(!p)return;var h=function(){p.classList.add('load')};var t=function(){setTimeout(h,600)};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',t):t();window.addEventListener('load',h)})();`;

export default function ShopifyPage({ page, booking = DEFAULT_BOOKING }: { page: PageContent; booking?: BookingConfig }) {
  // Services hidden in the admin: their cards disappear from listings (the page itself is unpublished there).
  const hiddenCss = (booking.hidden || []).map((h) => `.grid__item:has(a[href$="/products/${h}"]),li:has(> .card-wrapper a[href$="/products/${h}"]){display:none!important}`).join('');
  const bodyBoot = FETCH_BOOT + `document.documentElement.className=${JSON.stringify(page.htmlClass)};document.body.className=${JSON.stringify(page.bodyClass)};document.body.setAttribute('style',${JSON.stringify(page.bodyStyle)});`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bodyBoot }} />
      {page.jsonld.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j }} />
      ))}
      {booking !== DEFAULT_BOOKING && <script id="ds-booking" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(booking).replace(/</g, '\\u003c') }} />}
      {hiddenCss && <style dangerouslySetInnerHTML={{ __html: hiddenCss }} />}
      <div id="ds-page" style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.html }} />
      <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT }} />
      <Islands lang={page.lang} path={page.path} />
    </>
  );
}
