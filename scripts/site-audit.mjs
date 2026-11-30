// Full-site audit: every route in content/routes.json at desktop, tablet and mobile widths.
// Checks HTTP status, same-origin failed requests (missing assets), console errors, broken images,
// horizontal overflow, SEO tags (title, description, canonical, hreflang), and every internal link target.
// Usage: node scripts/site-audit.mjs <baseUrl> [vercelShareToken] [out.json]
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const SHARE = process.argv[3] && process.argv[3] !== '-' ? process.argv[3] : '';
const OUT = process.argv[4] || 'site-audit.json';
const routes = Object.keys(JSON.parse(fs.readFileSync(new URL('../content/routes.json', import.meta.url))));
const host = new URL(BASE).host;
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, tablet: { width: 820, height: 1180 }, mobile: { width: 390, height: 844 } };

const b = await chromium.launch();
const report = { base: BASE, at: new Date().toISOString(), pages: [], links: {}, sitemap: null, robots: null };
const links = new Set();

for (const [vp, size] of Object.entries(VIEWPORTS)) {
  const ctx = await b.newContext({ viewport: size, isMobile: vp === 'mobile', hasTouch: vp !== 'desktop' });
  const page = await ctx.newPage();
  if (SHARE) await page.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: 'load' }).catch(() => {});
  // Square, Shopify checkout and YouTube are never followed; block video bytes to keep the run fast.
  await page.route(/\.(mp4|webm|mov)(\?|$)/i, (r) => r.abort());
  for (const route of routes) {
    const errors = []; const failed = [];
    const onConsole = (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); };
    const onPageError = (e) => errors.push('pageerror: ' + String(e.message).slice(0, 200));
    const onResp = (r) => { try { const u = new URL(r.url()); if (u.host === host && r.status() >= 400) failed.push(r.status() + ' ' + u.pathname); } catch {} };
    const onFail = (r) => { try { const u = new URL(r.url()); if (u.host === host && !/\.(mp4|webm|mov)/i.test(u.pathname)) failed.push('failed ' + u.pathname); } catch {} };
    page.on('console', onConsole); page.on('pageerror', onPageError); page.on('response', onResp); page.on('requestfailed', onFail);
    let status = 0;
    try {
      const res = await page.goto(BASE + route, { waitUntil: 'load', timeout: 60000 });
      status = res?.status() || 0;
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await page.waitForTimeout(vp === 'desktop' ? 1200 : 600);
    } catch (e) { errors.push('navigation: ' + e.message.slice(0, 120)); }
    const info = await page.evaluate(() => {
      const meta = (sel) => document.querySelector(sel)?.getAttribute('content') || '';
      const imgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src') && !i.src.startsWith('data:') && getComputedStyle(i).display !== 'none');
      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
        hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.getAttribute('hreflang')),
        ogImage: meta('meta[property="og:image"]'),
        h1: document.querySelectorAll('h1').length,
        overflow: document.documentElement.scrollWidth - innerWidth,
        brokenImages: imgs.map((i) => i.getAttribute('src')).slice(0, 10),
        emptyLinks: [...document.querySelectorAll('a[href="#"], a[href=""]')].filter((a) => a.offsetParent && !a.closest('[role=tablist],.slick-dots,.swiper-pagination') && !a.getAttribute('onclick') && !a.dataset.toggle).length,
        links: [...document.querySelectorAll('a[href]')].map((a) => a.href),
      };
    }).catch(() => ({ links: [] }));
    for (const l of info.links || []) { try { const u = new URL(l); if (u.host === host && !/^\/(cart|account|checkouts)\b/.test(u.pathname)) { u.hash = ''; u.searchParams.delete('_vercel_share'); links.add(u.pathname + u.search); } } catch {} }
    delete info.links;
    page.off('console', onConsole); page.off('pageerror', onPageError); page.off('response', onResp); page.off('requestfailed', onFail);
    report.pages.push({ vp, route, status, ...info, errors: [...new Set(errors)], failed: [...new Set(failed)] });
    process.stdout.write(`${vp} ${status} ${route} ${errors.length ? 'E' + errors.length : ''}${failed.length ? ' F' + failed.length : ''}\n`);
  }
  await ctx.close();
}

// every internal link target
const lctx = await b.newContext();
const lp = await lctx.newPage();
if (SHARE) await lp.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: 'load' }).catch(() => {});
for (const l of links) {
  const r = await lp.request.get(BASE + l, { maxRedirects: 5, timeout: 30000 }).catch((e) => ({ status: () => 'ERR ' + e.message.slice(0, 60) }));
  report.links[l] = r.status();
}
const sm = await lp.request.get(BASE + '/sitemap.xml'); const smText = await sm.text();
report.sitemap = { status: sm.status(), urls: (smText.match(/<loc>/g) || []).length };
const rb = await lp.request.get(BASE + '/robots.txt'); report.robots = { status: rb.status(), text: (await rb.text()).slice(0, 400) };
await b.close();

fs.writeFileSync(OUT, JSON.stringify(report, null, 1));
const bad = report.pages.filter((p) => p.status !== 200 && !/404/.test(p.route));
const brokenLinks = Object.entries(report.links).filter(([, s]) => s !== 200);
console.log(`\nroutes ${routes.length} × ${Object.keys(VIEWPORTS).length} viewports; non-200 pages: ${bad.length}; internal links checked: ${links.size}, broken: ${brokenLinks.length}`);
for (const [l, s] of brokenLinks) console.log('  broken link', s, l);
console.log('sitemap', JSON.stringify(report.sitemap), 'robots', report.robots.status);
