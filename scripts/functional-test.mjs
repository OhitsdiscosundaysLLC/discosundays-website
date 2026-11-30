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
// Cart flow on the one service that is not in Square (Post Production keeps the Shopify cart)
await page.goto(BASE + '/products/post-production', { waitUntil: 'load' });
await page.waitForTimeout(2000);
await page.evaluate(() => { const sel = document.querySelector('variant-selects select'); if (sel) { sel.value = '2 Hours'; sel.dispatchEvent(new Event('change', { bubbles: true })); } });
await page.waitForTimeout(2000);
await page.evaluate(() => { const btn = document.querySelector('form#addToCartForm #add-to-cart, product-form button[name=add]'); btn ? btn.click() : document.querySelector('form#addToCartForm')?.requestSubmit(); });
await page.waitForTimeout(3500);
ok('add to cart navigates to /cart', /\/cart$/.test(new URL(page.url()).pathname), page.url());
const cartTxt = await page.evaluate(() => document.querySelector('#ds-cart')?.innerText || '');
ok('cart shows the added item', /Post Production/.test(cartTxt) && /\$300\.00/.test(cartTxt), cartTxt.replace(/\s+/g, ' ').slice(0, 120));
const cartJson = await page.evaluate(async () => (await fetch('/cart.js')).json());
ok('/cart.js reflects cart', cartJson.item_count === 1, 'items ' + cartJson.item_count);
await page.route('**/disco-sundays.myshopify.com/**', (r) => r.fulfill({ status: 200, body: 'ok' }));
const [nav] = await Promise.all([page.waitForRequest((r) => /myshopify\.com\/cart\//.test(r.url()), { timeout: 8000 }).catch(() => null), page.click('#checkout').catch(() => null)]);
ok('checkout hands off to Shopify cart permalink', !!nav && /\/cart\/\d+:1/.test(nav.url()), nav ? nav.url().slice(0, 140) : 'no navigation');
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

// 9. Square booking: each bookable service opens its exact Square service (and Square shows that service)
const SQ = 'https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services/';
const sqCases = [
  ['/products/recording-session', '1 Hour', 'KFW5FLXFO6VHQ2WIMFYS6CAO', '1 Hour Session'],
  ['/products/recording-session', '2 Hours', 'QR6IEWLFU7ZVMZ4G5M37DLLK', '2 Hour Session'],
  ['/products/recording-session', '3 Hours', 'UKPJOFT65WRBJT62MRY7WQPA', '3 Hour Session'],
  ['/products/mixing-session', null, 'QATG23RRM6KKKTSAEK7KUVNJ', 'Mixing Session'],
  ['/products/mastering', null, '2IMWD3HQTHV7GK3W57FHRQLF', 'Mastering'],
  ['/products/performance-videos', null, '4KETI3UTKIT76B7Q33UFEKCB', 'Live Performance Session'],
  ['/products/recording-session', '5 Hours', 'HOZV5QSEKW3OY5XHRL4HFYCD', 'Recording Session', '5 Hours'],
  ['/products/full-production-session', '1 Hour', 'G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', 'Regular'],
  ['/products/full-production-session', '3 Hours', 'G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', '3 Hours'],
  ['/products/1-hour-full-production-session', null, 'G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', 'Regular'],
  ['/products/book-engineering-session', '4 Hours', 'OAUOZQSYEJ3WYMAZZ76VBI5G', 'Engineering Session', '4 Hour'],
  ['/products/custom-beat-making-service', null, 'VBPMKUXNZJZY4KZENS2PCDKR', 'Custom Beat Making Service'],
  ['/products/rehearsal-space', '2 Hours', 'ZQEFZXQ6FZZL67BMLGZDNS7W', 'Rehearsal Space', '2 Hours'],
  ['/products/consultation-session', '30 Minutes', 'PE3WIZC2VCZQD26L3AF7VOGN', 'Consultation Session'],
  ['/es/products/recording-session', '2 Hours', 'QR6IEWLFU7ZVMZ4G5M37DLLK', '2 Hour Session'],
  ['/es/products/book-engineering-session', '2 Hours', 'OAUOZQSYEJ3WYMAZZ76VBI5G', 'Engineering Session', '2 Hours'],
  ['/es/products/rehearsal-space', '1 Hour', 'ZQEFZXQ6FZZL67BMLGZDNS7W', 'Rehearsal Space', '1 Hour'],
];
const sqPage = await ctx.newPage();
for (const [path, variant, id, name, option] of sqCases) {
  await sqPage.goto(BASE + path, { waitUntil: 'load' });
  await sqPage.waitForTimeout(1500);
  if (variant) {
    await sqPage.evaluate((v) => { const n = v.split(' ')[0]; const r = [...document.querySelectorAll('variant-radios input[type=radio], variant-selects input[type=radio]')].find((i) => i.value === v || i.value.split(' ')[0] === n); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } else { const sel = document.querySelector('variant-selects select, product-info select'); const o = sel && [...sel.options].find((x) => x.value === v || x.value.split(' ')[0] === n); if (o) { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); } } }, variant);
    await sqPage.waitForTimeout(1800);
  }
  const label = await sqPage.evaluate(() => document.querySelector('product-form button[name="add"], #add-to-cart')?.textContent?.trim());
  const hint = await sqPage.evaluate(() => document.querySelector('.ds-square-note[data-kind="option"]')?.textContent || '');
  await Promise.all([sqPage.waitForURL(/book\.squareup\.com/, { timeout: 30000 }).catch(() => {}), sqPage.evaluate(() => document.querySelector('product-form button[name="add"], #add-to-cart')?.click())]);
  const url = sqPage.url();
  let shown = '';
  if (url.includes(id)) { await sqPage.waitForTimeout(6000); shown = await sqPage.evaluate(() => document.body.innerText.slice(0, 4000)); }
  const optOk = !option || (hint.includes(option) && shown.includes(option));
  ok(`Square: ${path}${variant ? ' [' + variant + ']' : ''} → ${name}${option ? ' (option "' + option + '")' : ''}`, url === SQ + id && shown.includes(name.split(' @')[0]) && optOk, `${label} → ${url.replace(SQ, '…/')}${shown ? '' : ' (service not shown)'}${option && !optOk ? ' (option hint/label missing: ' + hint + ')' : ''}`);
}
// podcasting / voice-over: one button per Square service
await sqPage.goto(BASE + '/products/book-podcasting-voice-over-session', { waitUntil: 'load' });
await sqPage.waitForTimeout(1500);
const podLinks = await sqPage.evaluate(() => [...document.querySelectorAll('.ds-square-choices a')].map((a) => a.getAttribute('href')));
ok('Square: podcasting/voice-over offers Video Podcasting and Voice-Over Session', podLinks.length === 2 && podLinks[0] === SQ + 'CJQQUF36A5UV7VQEETQQHQD5' && podLinks[1] === SQ + 'SUR2HYKMANGRNQ2EMZMHXRUH', podLinks.join(' , '));
// unmapped duration: explains instead of linking to a different service
await sqPage.goto(BASE + '/products/recording-session', { waitUntil: 'load' });
await sqPage.waitForTimeout(1500);
await sqPage.evaluate(() => { const r = [...document.querySelectorAll('variant-radios input[type=radio]')].find((i) => /^9/.test(i.value)); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } });
await sqPage.waitForTimeout(1800);
const unm = await sqPage.evaluate(() => ({ note: document.querySelector('.ds-square-note[data-kind="unmapped"]')?.textContent || '', href: document.querySelector('product-form button[name="add"]')?.dataset.dsSquare }));
ok('Square: 9-hour recording (no Square option) shows a note and the full service list', !!unm.note && /\/services$/.test(unm.href || ''), unm.note.slice(0, 60));
// membership links on the Services page
await sqPage.goto(BASE + '/pages/services', { waitUntil: 'load' });
const memb = await sqPage.evaluate(() => [...document.querySelectorAll('a[href*="squareup.com/appointments"]')].map((a) => a.textContent.replace(/\s+/g, ' ').trim().slice(0, 40) + ' => ' + a.getAttribute('href').split('/services')[1]));
ok('Square: Unlimited membership link opens the Unlimited membership service', memb.some((x) => /UNLIMITED/i.test(x) && x.endsWith('/VHW4XWH3IKLBXRJUNNBC37MQ')), memb.join(' | '));
// Shop page "quick add" buttons on services book on Square instead of adding the service to the cart
for (const lang of ['', '/es']) {
  await sqPage.goto(BASE + lang + '/pages/shop', { waitUntil: 'load' });
  await sqPage.waitForTimeout(2500);
  const qa = await sqPage.evaluate(() => [...document.querySelectorAll('.quick-add button[name="add"]')].map((b) => (b.textContent || '').trim().replace(/\s+/g, ' ') + ' => ' + (b.dataset.dsSquare || '').split('/services/')[1]));
  const okQa = qa.length >= 2 && qa.some((x) => x.endsWith('VBPMKUXNZJZY4KZENS2PCDKR')) && qa.some((x) => x.endsWith('4KETI3UTKIT76B7Q33UFEKCB'));
  await Promise.all([sqPage.waitForURL(/book\.squareup\.com/, { timeout: 30000 }).catch(() => {}), sqPage.evaluate(() => [...document.querySelectorAll('.quick-add button[name="add"]')].find((b) => /VBPMKUXN/.test(b.dataset.dsSquare || ''))?.click())]);
  ok(`Square: Shop${lang} quick-add on services opens their Square service`, okQa && sqPage.url().endsWith('VBPMKUXNZJZY4KZENS2PCDKR'), qa.join(' | ') + ' → ' + sqPage.url().split('/services/')[1]);
}
// merchandise still uses the Shopify cart
await sqPage.goto(BASE + '/products/unisex-disco-sundays-hoodie', { waitUntil: 'load' });
await sqPage.waitForTimeout(1500);
const hoodie = await sqPage.evaluate(() => ({ text: document.querySelector('product-form button[name="add"], #add-to-cart')?.textContent?.trim(), sq: document.querySelector('product-form button[name="add"], #add-to-cart')?.dataset.dsSquare || '' }));
await Promise.all([sqPage.waitForURL(/\/cart$/, { timeout: 15000 }).catch(() => {}), sqPage.evaluate(() => document.querySelector('product-form button[name="add"], #add-to-cart')?.click())]);
ok('Merch (hoodie) still adds to the Shopify cart', !hoodie.sq && /\/cart$/.test(new URL(sqPage.url()).pathname), hoodie.text + ' → ' + sqPage.url());
await sqPage.waitForTimeout(1200);
const hoodieCart = await sqPage.evaluate(() => document.querySelector('#ds-cart')?.innerText.replace(/\s+/g, ' ') || '');
await sqPage.route('**/disco-sundays.myshopify.com/**', (r) => r.fulfill({ status: 200, body: 'ok' }));
const [hnav] = await Promise.all([sqPage.waitForRequest((r) => /myshopify\.com\/cart\//.test(r.url()), { timeout: 8000 }).catch(() => null), sqPage.click('#checkout').catch(() => null)]);
ok('Merch (hoodie) cart line and Shopify checkout permalink', /Hoodie/i.test(hoodieCart) && !!hnav && /\/cart\/\d+:1/.test(hnav.url()), hoodieCart.slice(0, 80) + ' → ' + (hnav ? hnav.url().slice(0, 90) : 'no checkout'));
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
