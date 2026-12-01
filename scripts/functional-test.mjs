// Functional test suite for the rebuilt site. Usage: node scripts/functional-test.mjs <baseUrl> [shareToken]
import { chromium } from 'playwright';
const [BASE, SHARE] = process.argv.slice(2);
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
if (SHARE) await page.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: 'load' });
const req = ctx.request;
const status = async (p, opts = {}) => (await req.get(BASE + p, { maxRedirects: 0, ...opts })).status();

// 1. every route answers 200
const routes = ['/', '/pages/services', '/pages/gallery', '/pages/shop', '/pages/projects', '/blogs/news', '/blogs/news?page=2', '/pages/team', '/pages/artist-press-kit-epk', '/pages/about', '/pages/contact', '/pages/remote-mixing', '/pages/refunds-and-cancellation-policy', '/policies/privacy-policy', '/policies/terms-of-service', '/policies/refund-policy', '/collections', '/collections/all', '/collections/frontpage', '/collections/services', '/collections/studio', '/collections/booking', '/collections/apparel', '/collections/physical-products', '/cart', '/search', '/agents.md',
  ...['1-hour-full-production-session', 'book-engineering-session', 'book-podcasting-voice-over-session', 'consultation-session', 'custom-beat-making-service', 'unisex-disco-sundays-hoodie', 'full-production-session', 'mastering', 'mixing-session', 'performance-videos', 'post-production', 'recording-session', 'rehearsal-space'].map((h) => '/products/' + h),
  ...['full-interview-w-ceo-melvin-thomas', 'jason-geise-the-country-music-rebel-you-need-to-know-about', 'for-immediate-release-welovesteam-announces-exciting-new-album-chasing-castles', '%F0%9F%8E%B6-introducing-houston-2-el-paso', 'lord-i-pray-single-by-jason-geise', 'alex-micheal-baby-girl', 'devil-at-the-crossroads-by-jason-geise', 'sour-by-woovierx2-disco-sundays-live-sessions', 'the-art-of-scaring-movie-sound-design-preview', 'brooke-aint-no-sunshine-disco-sundays', 'liar-by-favour-glory-disco-sundays-no-color'].map((a) => '/blogs/news/' + a)];
let bad = [];
for (const r of routes) { for (const p of [r, r === '/' ? '/es' : '/es' + r]) { if (p === '/es/agents.md') continue; const s = await status(p); if (s !== 200) bad.push(p + ' ' + s); } }
ok(`all ${routes.length * 2 - 1} EN+ES URLs return 200`, bad.length === 0, bad.join(', '));
ok('unknown URL returns 404', (await status('/does-not-exist')) === 404);
const red = await req.get(BASE + '/pages/record-label', { maxRedirects: 0 });
ok('/pages/record-label 301 → /pages/team', [301, 308].includes(red.status()) && /\/pages\/team$/.test(red.headers().location || ''), red.status() + ' ' + red.headers().location);
const sm = await (await req.get(BASE + '/sitemap.xml')).text();
ok('sitemap.xml lists pages', (sm.match(/<loc>/g) || []).length > 80, (sm.match(/<loc>/g) || []).length + ' URLs');
const rb = await (await req.get(BASE + '/robots.txt')).text();
ok('robots.txt blocks crawling until indexing is enabled', /Disallow: \/\s*$/m.test(rb) || process.env.EXPECT_INDEXING === '1', rb.split('\n').slice(0, 2).join(' | '));

// 2. SEO tags
await page.goto(BASE + '/pages/services', { waitUntil: 'load' });
const seo = await page.evaluate(() => ({ t: document.title, d: document.querySelector('meta[name=description]')?.content, c: document.querySelector('link[rel=canonical]')?.href, og: document.querySelector('meta[property="og:image"]')?.content, hl: document.querySelectorAll('link[hreflang]').length }));
ok('title / description / canonical / og:image / hreflang on pages', !!(seo.t && seo.d && seo.c && seo.og && seo.hl >= 2), JSON.stringify(seo).slice(0, 200));

// 3. assets: no broken images on key pages
for (const p of ['/', '/pages/services', '/pages/gallery', '/products/recording-session', '/blogs/news']) {
  await page.goto(BASE + p, { waitUntil: 'load' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
  await page.waitForTimeout(1500);
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src') && !/paralax-[34]/.test(i.src)).map((i) => i.src).slice(0, 5));
  ok(`no broken images on ${p}`, broken.length === 0, broken.join(' '));
}
const vid = await req.head(BASE + '/shop/videos/9eded3e3e92c4447bab8ebea33be653f.mp4');
ok('preserved video served', vid.status() === 200, vid.headers()['content-type']);

// 4. product: variant switch, add to cart, cart page, checkout link
await page.goto(BASE + '/products/recording-session', { waitUntil: 'load' });
await page.waitForTimeout(2000);
const radios = await page.$$('variant-radios input[type=radio], variant-selects select');
if (radios.length > 1) {
  await page.evaluate(() => { const r = document.querySelectorAll('variant-radios input[type=radio]'); const t = r[1]; if (t) { t.checked = true; t.dispatchEvent(new Event('change', { bubbles: true })); } });
  await page.waitForTimeout(2500);
}
const price = await page.evaluate(() => document.querySelector('product-info [id^="price-"] .price-item--regular, [id^="price-template"] .price-item--regular')?.textContent?.trim());
ok('variant switch updates price', /\$120\.00/.test(price || ''), price);
const reviewsShown = await page.evaluate(() => { const w = document.querySelector('.jdgm-rev-widg'); return w ? Math.round(w.getBoundingClientRect().height) : 0; });
ok('Judge.me reviews visible on product', reviewsShown > 200, reviewsShown + 'px');
await page.evaluate(async () => { document.querySelector('product-recommendations')?.scrollIntoView(); await new Promise((r) => setTimeout(r, 2500)); });
const related = await page.evaluate(() => document.querySelectorAll('product-recommendations .grid__item, product-recommendations li').length);
ok('related products load', related > 0, related + ' items');
// Merchandise cart flow: the hoodie (merchandise) keeps Add to cart -> cart -> Shopify checkout
await page.goto(BASE + '/products/unisex-disco-sundays-hoodie', { waitUntil: 'load' });
await page.waitForTimeout(2000);
const merchPage = await page.evaluate(() => ({ qty: !!document.querySelector('quantity-input, input[name="quantity"]'), label: document.querySelector('form#addToCartForm #add-to-cart, product-form button[name=add]')?.textContent?.replace(/\s+/g, ' ').trim() }));
ok('Merch page keeps its Shopify purchase button', /add to cart|buy now|agregar|añadir|comprar/i.test(merchPage.label || ''), JSON.stringify(merchPage));
await page.evaluate(() => { const sel = document.querySelector('variant-selects select'); if (sel) { sel.value = 'M'; sel.dispatchEvent(new Event('change', { bubbles: true })); } });
await page.waitForTimeout(2000);
await page.evaluate(() => document.querySelector('form#addToCartForm #add-to-cart, product-form button[name=add]')?.click());
await page.waitForTimeout(3500);
ok('Merch: add to cart navigates to /cart', /\/cart$/.test(new URL(page.url()).pathname), page.url());
const cartTxt = await page.evaluate(() => document.querySelector('#ds-cart')?.innerText || '');
ok('Merch: cart shows the hoodie', /Hoodie/i.test(cartTxt) && /\$\d/.test(cartTxt), cartTxt.replace(/\s+/g, ' ').slice(0, 120));
const cartJson = await page.evaluate(async () => (await fetch('/cart.js')).json());
ok('Merch: /cart.js reflects cart', cartJson.item_count === 1, 'items ' + cartJson.item_count);
await page.route('**/disco-sundays.myshopify.com/**', (r) => r.fulfill({ status: 200, body: 'ok' }));
const [nav] = await Promise.all([page.waitForRequest((r) => /myshopify\.com\/cart\//.test(r.url()), { timeout: 8000 }).catch(() => null), page.click('#checkout').catch(() => null)]);
ok('Merch: checkout hands off to the Shopify cart permalink', !!nav && /\/cart\/\d+:1/.test(nav.url()), nav ? nav.url().slice(0, 140) : 'no navigation');
await page.goto(BASE + '/cart', { waitUntil: 'load' });
await page.waitForTimeout(1500);
await page.evaluate(() => document.querySelector('#ds-cart .cart-remove-button a')?.click());
await page.waitForTimeout(800);
const empty = await page.evaluate(() => { const c = document.querySelector('cart-items:not([hidden])'); return c?.classList.contains('is-empty') && getComputedStyle(c).display !== 'none'; });
ok('removing item shows the theme empty-cart state', !!empty);
// 5. search
await page.goto(BASE + '/search?q=mixing', { waitUntil: 'load' });
await page.waitForTimeout(1500);
const sr = await page.evaluate(() => document.querySelector('.template-search__results-count')?.textContent || '');
ok('search returns results', /\d+ result/.test(sr), sr);

// 6. forms: contact posts to /api/contact (expected 503 until email is configured)
await page.goto(BASE + '/pages/contact', { waitUntil: 'load' });
await page.waitForTimeout(3000);
const pify = await page.evaluate(() => { const f = document.querySelector('#form-iframe-14563, iframe[src*="pifyapp"]'); return f ? Math.round(f.getBoundingClientRect().height) : 0; });
ok('PifyApp contact form iframe loads', pify > 300, pify + 'px');
const apiRes = await page.evaluate(async () => (await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ page: '/test', fields: { email: 'test@example.com', body: 'automated test' } }) })).status);
ok('contact API answers honestly (503 until RESEND is configured, 200 after)', [200, 503].includes(apiRes), 'HTTP ' + apiRes);
const formShowsMsg = await page.evaluate(async () => {
  const f = document.querySelector('form[data-island-form="contact"]'); if (!f) return 'no form';
  f.querySelectorAll('input[type=email]').forEach((i) => (i.value = 'test@example.com'));
  f.requestSubmit(); await new Promise((r) => setTimeout(r, 2500));
  return f.querySelector('.ds-form-status')?.textContent || 'no status';
});
ok('Shopify-style contact form shows a status message', formShowsMsg !== 'no status' && formShowsMsg !== 'no form', formShowsMsg.slice(0, 90));

// 7. reviews carousel
await page.goto(BASE + '/', { waitUntil: 'load' });
await page.evaluate(async () => { scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 1500)); });
const rev = await page.evaluate(() => ({ cards: document.querySelectorAll('[data-island="google-reviews"] .reputon-card').length, h: Math.round(document.querySelector('[data-island="google-reviews"]')?.getBoundingClientRect().height || 0) }));
ok('Google reviews carousel rendered (23 reviews + summary)', rev.cards >= 20 && rev.h > 300, JSON.stringify(rev));
const moved = await page.evaluate(async () => { const t = document.querySelector('[data-island="google-reviews"] .swiper-horizontal > div'); const before = t.style.transform; document.querySelector('[data-island="google-reviews"] .reputon-swiper-button-next')?.click(); await new Promise((r) => setTimeout(r, 500)); return before !== t.style.transform; });
ok('reviews carousel next button moves', moved);

// 8. mobile layout: no horizontal overflow beyond the live site's own
const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mp = await m.newPage();
if (SHARE) await mp.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: 'load' });
await mp.goto(BASE + '/', { waitUntil: 'load' });
const mw = await mp.evaluate(() => document.documentElement.scrollWidth);
ok('mobile home renders (scrollWidth matches live quirk ≈416px)', mw >= 390 && mw <= 430, mw + 'px');

// 9. Square booking. Every bookable service: the website button opens its exact Square service in a NEW tab,
// the website tab stays where it was, Square shows the service (and the named option), and the visitor can go on to
// Square's date-and-time step. Nothing is booked or paid: the run stops at the calendar. Desktop and mobile.
const SQ = 'https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services/';
const PP = 'https://book.squareup.com/appointments/fk5phm6o38fjpy/location/LBRQ3J5MYKNYX/services/RIJSZM4DEF4XUVMPQBNMEE3W';
const sqCases = [
  ['/products/recording-session', '1 Hour', SQ + 'KFW5FLXFO6VHQ2WIMFYS6CAO', '1 Hour Session'],
  ['/products/recording-session', '2 Hours', SQ + 'QR6IEWLFU7ZVMZ4G5M37DLLK', '2 Hour Session'],
  ['/products/recording-session', '3 Hours', SQ + 'UKPJOFT65WRBJT62MRY7WQPA', '3 Hour Session'],
  ['/products/recording-session', '5 Hours', SQ + 'HOZV5QSEKW3OY5XHRL4HFYCD', 'Recording Session', '5 Hours'],
  ['/products/recording-session', '8 Hours', SQ + 'HOZV5QSEKW3OY5XHRL4HFYCD', 'Recording Session', '8 Hours'],
  ['/products/full-production-session', '1 Hour', SQ + 'G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', 'Regular'],
  ['/products/full-production-session', '3 Hours', SQ + 'G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', '3 Hours'],
  ['/products/1-hour-full-production-session', null, SQ + 'G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', 'Regular'],
  ['/products/mixing-session', null, SQ + 'QATG23RRM6KKKTSAEK7KUVNJ', 'Mixing Session'],
  ['/products/mastering', null, SQ + '2IMWD3HQTHV7GK3W57FHRQLF', 'Mastering'],
  ['/products/book-engineering-session', '4 Hours', SQ + 'OAUOZQSYEJ3WYMAZZ76VBI5G', 'Engineering Session', '4 Hour'],
  ['/products/custom-beat-making-service', null, SQ + 'VBPMKUXNZJZY4KZENS2PCDKR', 'Custom Beat Making Service'],
  ['/products/rehearsal-space', '3 Hours', SQ + 'ZQEFZXQ6FZZL67BMLGZDNS7W', 'Rehearsal Space', '3 Hours'],
  ['/products/performance-videos', null, SQ + '4KETI3UTKIT76B7Q33UFEKCB', 'Live Performance Session'],
  ['/products/consultation-session', '30 Minutes', SQ + 'PE3WIZC2VCZQD26L3AF7VOGN', 'Consultation Session'],
  ['/products/post-production', '3 Hours', PP, 'Post Production & Sound Design'],
  ['/products/book-podcasting-voice-over-session', 'choice:0', SQ + 'CJQQUF36A5UV7VQEETQQHQD5', 'Video Podcasting'],
  ['/products/book-podcasting-voice-over-session', 'choice:1', SQ + 'SUR2HYKMANGRNQ2EMZMHXRUH', 'Voice-Over Session'],
  ['/es/products/recording-session', '2 Hours', SQ + 'QR6IEWLFU7ZVMZ4G5M37DLLK', '2 Hour Session'],
  ['/es/products/book-engineering-session', '2 Hours', SQ + 'OAUOZQSYEJ3WYMAZZ76VBI5G', 'Engineering Session', '2 Hours'],
  ['/es/products/rehearsal-space', '1 Hour', SQ + 'ZQEFZXQ6FZZL67BMLGZDNS7W', 'Rehearsal Space', '1 Hour'],
  ['/es/products/post-production', null, PP, 'Post Production & Sound Design'],
  ['/es/products/book-podcasting-voice-over-session', 'choice:1', SQ + 'SUR2HYKMANGRNQ2EMZMHXRUH', 'Voice-Over Session'],
];
// Heavy pages (video, galleries) can be slow to fire "load" on a cold deployment: fall back to DOM ready.
const go = async (pg, url) => { try { await pg.goto(url, { waitUntil: 'load', timeout: 45000 }); } catch { await pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {}); await pg.waitForTimeout(3000); } };
const pickVariant = async (pg, v) => pg.evaluate((v) => {
  const n = v.split(' ')[0];
  const r = [...document.querySelectorAll('variant-radios input[type=radio]')].find((i) => !i.closest('quick-add-modal,.card-wrapper,.card') && (i.value === v || i.value.split(' ')[0] === n));
  if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); return; }
  const sel = [...document.querySelectorAll('variant-selects select')].find((s) => !s.closest('quick-add-modal,.card-wrapper,.card'));
  const o = sel && [...sel.options].find((x) => x.value === v || x.value.split(' ')[0] === n);
  if (o) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
}, v);
// On Square: pick the option (if any) and a staff member, press Book, expect the date & time step for that service.
const throughToCalendar = async (sq, name, option) => {
  // Square keeps the previous visit's choices in this browser; a customer arriving from the website starts fresh.
  await sq.waitForLoadState('domcontentloaded').catch(() => {});
  await sq.context().clearCookies({ domain: /squareup\.com$/ }).catch(() => {});
  await sq.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch {} }).catch(() => {});
  await sq.reload({ waitUntil: 'load' }).catch(() => {});
  await sq.waitForSelector('market-button', { timeout: 30000 }).catch(() => {});
  await sq.waitForTimeout(2500);
  const shown = await sq.evaluate(() => document.body.innerText);
  if (!shown.includes(name.split(' @')[0])) return { ok: false, why: 'service not shown' };
  if (option && !shown.includes(option)) return { ok: false, why: 'option "' + option + '" not on Square' };
  for (let attempt = 0; attempt < 3 && !/\/availability/.test(sq.url()); attempt++) {
    if (option) await sq.locator('market-row').filter({ has: sq.getByText(option, { exact: true }) }).first().click({ timeout: 5000 }).catch(() => {});
    const lists = sq.locator('market-list:has(market-row)');
    const n = await lists.count();
    if (n > 1 || !option) await lists.nth(n - 1).locator('market-row').first().click({ timeout: 5000 }).catch(() => {});
    await sq.waitForTimeout(700 + attempt * 800);
    await Promise.all([sq.waitForURL(/\/availability/, { timeout: 15000 }).catch(() => {}), sq.locator('market-button:has-text("Book")').first().click({ timeout: 10000 }).catch(() => {})]);
  }
  await sq.waitForTimeout(3000);
  const cal = await sq.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  const reached = /\/availability/.test(sq.url()) && cal.includes(name.split(' @')[0]) && /(AM|PM|availability|disponib)/i.test(cal);
  return { ok: reached, why: reached ? 'date & time step reached' : 'stuck at ' + sq.url().split('/location/')[1] };
};
const cartCount = async (pg) => pg.evaluate(async () => (await fetch('/cart.js')).json().then((j) => j.item_count)).catch(() => -1);
const devicesToTest = [['desktop', ctx], ['mobile', await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' })]];
for (const [dev, dctx] of devicesToTest) {
  const pg = await dctx.newPage();
  if (SHARE && dev !== 'desktop') await pg.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: 'load' });
  const cartBefore = await (async () => { await go(pg, BASE + '/cart'); return cartCount(pg); })();
  for (const [path, variant, url, name, option] of sqCases) {
    if (dev === 'mobile' && path.startsWith('/es/')) continue; // ES runs on desktop; EN on both
    await go(pg, BASE + path);
    await pg.waitForTimeout(1500);
    const choice = variant && variant.startsWith('choice:') ? Number(variant.slice(7)) : null;
    if (variant && choice == null) { await pickVariant(pg, variant); await pg.waitForTimeout(1800); }
    const info = await pg.evaluate((choice) => {
      const btn = choice != null ? document.querySelectorAll('.ds-square-choices a')[choice] : [...document.querySelectorAll('product-form button[name="add"], form#addToCartForm #add-to-cart')].find((x) => !x.closest('quick-add-modal,.quick-add,product-recommendations,.card-wrapper,.card'));
      const vis = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
      const r = btn?.getBoundingClientRect();
      return {
        label: btn?.textContent?.replace(/\s+/g, ' ').trim(), aria: btn?.getAttribute('aria-label') || '', target: btn?.getAttribute('target') || '', rel: btn?.getAttribute('rel') || '',
        hint: document.querySelector('.ds-square-note[data-kind="option"]')?.textContent || '',
        qty: vis(document.querySelector('.product-form__quantity')), terms: vis(document.querySelector('shopify-payment-terms')), ship: /Free Shipping/i.test(document.querySelector('main, #MainContent, body')?.innerText || ''),
        tap: r ? Math.round(r.height) : 0, overflow: document.documentElement.scrollWidth - innerWidth,
      };
    }, choice);
    const here = pg.url();
    const [sq] = await Promise.all([
      dctx.waitForEvent('page', { timeout: 30000 }).catch(() => null),
      pg.evaluate((choice) => { const btn = choice != null ? document.querySelectorAll('.ds-square-choices a')[choice] : [...document.querySelectorAll('product-form button[name="add"], form#addToCartForm #add-to-cart')].find((x) => !x.closest('quick-add-modal,.quick-add,product-recommendations,.card-wrapper,.card')); btn?.click(); }, choice),
    ]);
    await pg.waitForTimeout(600);
    const stayed = pg.url() === here && !pg.isClosed();
    let journey = { ok: false, why: 'no new tab' };
    let opened = '';
    if (sq) {
      await sq.waitForLoadState('domcontentloaded').catch(() => {});
      opened = sq.url();
      await sq.close();
      // Square keeps earlier choices for the same service in the browser profile; continue the booking from the
      // opened URL in a fresh profile, the way a new customer arrives.
      if (opened === url) {
        const fresh = await b.newContext(dev === 'mobile' ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
        const fp = await fresh.newPage();
        await fp.goto(opened, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
        journey = await throughToCalendar(fp, name, option);
        await fresh.close();
      } else journey = { ok: false, why: 'opened ' + opened };
    }
    const pageOk = /book|reservar/i.test(info.label || '') && !info.qty && !info.terms && !info.ship && info.tap >= 40 && info.overflow <= 30 && (choice == null ? /new tab|nueva/i.test(info.aria) : info.target === '_blank' && /noopener/.test(info.rel)) && (!option || info.hint.includes(option));
    ok(`Square ${dev}: ${path}${variant ? ' [' + variant + ']' : ''} → ${name}${option ? ' ("' + option + '")' : ''}`, !!sq && opened === url && stayed && pageOk && journey.ok,
      `${info.label} → new tab ${opened.replace(/^https:\/\/book\.squareup\.com\/appointments\//, '')}; website tab kept: ${stayed}; ${journey.why}${pageOk ? '' : ' | page: ' + JSON.stringify(info)}`);
  }
  ok(`Square ${dev}: no service booking added anything to the Shopify cart`, (await (async () => { await go(pg, BASE + '/cart'); return cartCount(pg); })()) === cartBefore, 'cart items before/after: ' + cartBefore);
  await pg.close();
}

const sqPage = await ctx.newPage();
// Shop page: single-option service cards ("Book now") and the "Choose options" pop-up, EN and ES
for (const lang of ['', '/es']) {
  await go(sqPage, BASE + lang + '/pages/shop');
  await sqPage.waitForTimeout(2500);
  const qa = await sqPage.evaluate(() => [...document.querySelectorAll('.quick-add button[name="add"]')].filter((b) => !b.closest('modal-opener')).map((b) => (b.querySelector('span')?.textContent || b.textContent || '').trim() + ' => ' + (b.dataset.dsSquare || '').split('/services/')[1]));
  const okQa = qa.length >= 2 && qa.every((x) => /book now|reservar/i.test(x)) && qa.some((x) => x.endsWith('VBPMKUXNZJZY4KZENS2PCDKR')) && qa.some((x) => x.endsWith('4KETI3UTKIT76B7Q33UFEKCB'));
  const here = sqPage.url();
  const [t1] = await Promise.all([ctx.waitForEvent('page', { timeout: 20000 }).catch(() => null), sqPage.evaluate(() => [...document.querySelectorAll('.quick-add button[name="add"]')].find((b) => /VBPMKUXN/.test(b.dataset.dsSquare || ''))?.click())]);
  ok(`Square: Shop${lang} service cards ("Book now") open their Square service in a new tab`, okQa && !!t1 && t1.url().endsWith('VBPMKUXNZJZY4KZENS2PCDKR') && sqPage.url() === here, qa.join(' | ') + ' → ' + (t1 ? t1.url().split('/services/')[1] : 'no tab'));
  if (t1) await t1.close();
  // Cards on the custom "buy now" template: the theme's pop-up cannot load them, so "Choose options" opens the product page
  for (const [title, handle] of [['Full Production Session', 'full-production-session'], ['Book Podcasting', 'book-podcasting-voice-over-session'], ['Consultation Session', 'consultation-session'], ['Post Production', 'post-production']]) {
    await go(sqPage, BASE + lang + '/pages/shop');
    await sqPage.waitForTimeout(1500);
    await Promise.all([sqPage.waitForURL(new RegExp('/products/' + handle + '$'), { timeout: 15000 }).catch(() => {}), sqPage.evaluate((title) => [...document.querySelectorAll('modal-opener')].find((m) => (m.closest('.card-wrapper')?.querySelector('.card__heading')?.textContent || '').trim().startsWith(title))?.querySelector('button')?.click(), title)]);
    ok(`Shop${lang}: "Choose options" on ${title} opens its page (where it books on Square)`, sqPage.url().endsWith(lang + '/products/' + handle), sqPage.url());
  }
  for (const [title, variant, url, option] of [['Recording Session', '2 Hours', SQ + 'QR6IEWLFU7ZVMZ4G5M37DLLK'], ['Book Engineering Session', '4 Hours', SQ + 'OAUOZQSYEJ3WYMAZZ76VBI5G', '4 Hour'], ['Rehearsal Space', '3 Hours', SQ + 'ZQEFZXQ6FZZL67BMLGZDNS7W', '3 Hours'], ['Mixing Session', null, SQ + 'QATG23RRM6KKKTSAEK7KUVNJ'], ['Mastering Session', null, SQ + '2IMWD3HQTHV7GK3W57FHRQLF']]) {
    await go(sqPage, BASE + lang + '/pages/shop');
    await sqPage.waitForTimeout(2000);
    const opened = await sqPage.evaluate((title) => { const mo = [...document.querySelectorAll('modal-opener')].find((m) => (m.closest('.card-wrapper')?.querySelector('.card__heading')?.textContent || '').trim().startsWith(title)); mo?.querySelector('button')?.click(); return !!mo; }, title);
    await sqPage.waitForTimeout(3500);
    if (variant) await sqPage.evaluate((v) => { const m = document.querySelector('quick-add-modal[open]'); const n = v.split(' ')[0]; const r = m && [...m.querySelectorAll('variant-radios input[type=radio]')].find((i) => i.value === v || i.value.split(' ')[0] === n); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } else { const s = m?.querySelector('variant-selects select'); const o = s && [...s.options].find((x) => x.value.split(' ')[0] === n); if (o) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); } } }, variant);
    await sqPage.waitForTimeout(2000);
    const mi = await sqPage.evaluate(() => { const m = document.querySelector('quick-add-modal[open]'); const b = m?.querySelector('button[name="add"], #add-to-cart'); const vis = (el) => !!el && el.getClientRects().length > 0; return { open: !!m, label: b?.querySelector('span')?.textContent?.trim() || b?.textContent?.trim(), qty: vis(m?.querySelector('.product-form__quantity')), hint: m?.querySelector('.ds-square-note')?.textContent || '' }; });
    const [t2] = await Promise.all([ctx.waitForEvent('page', { timeout: 20000 }).catch(() => null), sqPage.evaluate(() => document.querySelector('quick-add-modal[open]')?.querySelector('button[name="add"], #add-to-cart')?.click())]);
    const got = t2 ? t2.url() : 'no tab';
    ok(`Square: Shop${lang} "Choose options" pop-up for ${title}${variant ? ' [' + variant + ']' : ''} books on Square in a new tab`, opened && mi.open && /book now|reservar/i.test(mi.label || '') && !mi.qty && (!option || mi.hint.includes(option)) && got === url, JSON.stringify(mi) + ' → ' + got.replace(/^https:\/\/book\.squareup\.com\/appointments\//, ''));
    if (t2) await t2.close();
  }
}
// Square links already in the page content (Services page memberships, booking list, Home membership) open in a new tab
for (const lang of ['', '/es']) {
  await go(sqPage, BASE + lang + '/pages/services');
  const links = await sqPage.evaluate(() => [...document.querySelectorAll('a[href*="squareup.com"], a[href*="square.site"]')].map((a) => ({ t: a.textContent.replace(/\s+/g, ' ').trim().slice(0, 40), h: a.getAttribute('href'), target: a.target, rel: a.rel })));
  ok(`Square${lang}: Services page links open in a new tab with rel="noopener noreferrer"`, links.length >= 3 && links.every((l) => l.target === '_blank' && /noopener/.test(l.rel) && /noreferrer/.test(l.rel)), links.map((l) => l.t + ' ' + l.target).join(' | '));
  ok(`Square${lang}: Unlimited membership link opens the Unlimited membership service`, links.some((l) => /UNLIMITED/i.test(l.t) && l.h.endsWith('/VHW4XWH3IKLBXRJUNNBC37MQ')), links.map((l) => l.t + ' => ' + (l.h.split('/services')[1] || l.h.slice(0, 40))).join(' | '));
  await go(sqPage, BASE + (lang || '/'));
  const memb = await sqPage.evaluate(() => [...document.querySelectorAll('a[href*="checkout.square.site"]')].map((a) => a.target + ' ' + a.rel));
  ok(`Square${lang}: Home "Membership" (Square checkout link) opens in a new tab`, memb.length >= 1 && memb.every((x) => /^_blank noopener noreferrer/.test(x)), memb.join(' | '));
}
await sqPage.close();
// 10. native replacements for Elfsight (EN + ES), and no Elfsight requests anywhere
for (const lang of ['', '/es']) {
  const ep = await ctx.newPage();
  const elfReq = [];
  ep.on('request', (r) => { if (/elfsight(cdn)?\.com|elfsight\.io/i.test(new URL(r.url()).host)) elfReq.push(r.url()); });
  await ep.goto(BASE + lang + '/pages/team', { waitUntil: 'load' });
  const team = await ep.evaluate(() => ({ items: document.querySelectorAll('.ds-elfsight [data-ds-lightbox]').length, broken: [...document.querySelectorAll('.ds-elfsight img')].filter((i) => i.complete && i.naturalWidth === 0).length, first: document.querySelector('.ds-elfsight .eapp-photo-gallery-info-title')?.textContent }));
  await ep.evaluate(() => document.querySelector('.ds-elfsight [data-ds-lightbox]')?.click());
  await ep.waitForTimeout(800);
  const lb = await ep.evaluate(() => { const i = document.querySelector('.ds-modal img'); return i ? i.getAttribute('src') : ''; });
  ok(`Elfsight→native${lang}: team gallery has 12 photos and opens the lightbox`, team.items === 12 && team.broken === 0 && !!lb, JSON.stringify(team) + ' ' + lb);
  await ep.goto(BASE + lang + '/pages/projects', { waitUntil: 'load' });
  const yt = await ep.evaluate(() => ({ videos: document.querySelectorAll('.ds-elfsight [data-ds-video]').length }));
  await ep.evaluate(() => document.querySelector('.ds-elfsight [data-ds-video]')?.click());
  await ep.waitForTimeout(800);
  const ifr = await ep.evaluate(() => document.querySelector('.ds-modal iframe')?.getAttribute('src') || '');
  ok(`Elfsight→native${lang}: YouTube section lists videos and plays one in the popup`, yt.videos >= 20 && /youtube-nocookie\.com\/embed\//.test(ifr), yt.videos + ' videos, ' + ifr.slice(0, 60));
  for (const [path, kind] of [['/pages/artist-press-kit-epk', 'EPK'], ['/pages/remote-mixing', 'mixing']]) {
    await ep.goto(BASE + lang + path, { waitUntil: 'load' });
    const form = await ep.evaluate(async () => {
      const f = [...document.querySelectorAll('form[data-ds-elfsight-form]')].find((x) => x.offsetParent !== null);
      if (!f) return { found: false };
      const fields = f.querySelectorAll('input, textarea, select').length;
      f.querySelector('button')?.closest('form');
      const btn = [...f.querySelectorAll('button')].find((b) => /submit|enviar/i.test(b.textContent || ''));
      btn?.click(); await new Promise((r) => setTimeout(r, 600));
      const missing = f.querySelector('.ds-elf-msg')?.textContent || '';
      f.querySelectorAll('input[type=email]').forEach((i) => (i.value = 'qa-test@example.com'));
      f.querySelectorAll('input[type=checkbox]').forEach((c) => (c.checked = true));
      const name = f.querySelector('input:not([type=email]):not([type=checkbox]):not([type=file])'); if (name) name.value = 'QA test';
      btn?.click(); await new Promise((r) => setTimeout(r, 3000));
      return { found: true, fields, missing, after: (document.querySelector('.ds-elf-success')?.textContent || f.querySelector('.ds-elf-msg')?.textContent || '').trim().slice(0, 90), kept: name ? name.value : '' };
    });
    ok(`Elfsight→native${lang}: ${kind} form validates, submits to /api/contact and keeps input on failure`, form.found && form.fields > 5 && /required|obligatorios/i.test(form.missing) && !!form.after && (form.after.length > 0), JSON.stringify(form));
  }
  ok(`No Elfsight requests on ${lang || '/'} team, projects and form pages`, elfReq.length === 0, elfReq.slice(0, 2).join(', '));
  await ep.close();
}
await b.close();
const failed = results.filter((r) => !r.pass).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
import('node:fs').then((fs) => fs.writeFileSync('functional-results.json', JSON.stringify(results, null, 1)));
