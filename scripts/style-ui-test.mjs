// Browser test of the page editor's style controls on a theme page, against a LOCAL server with a fresh local database.
// Needs Playwright. Usage: OWNER_EMAIL=... node style-ui-test.mjs <baseUrl>
import { chromium } from 'playwright';
const [BASE = 'http://localhost:3000'] = process.argv.slice(2);
if (!/localhost|127\.0\.0\.1/.test(BASE)) { console.error('Local servers only.'); process.exit(2); }
const P = '/pages/services';
const results = []; const ok = (n, p, d = '') => { results.push(p); console.log((p ? 'PASS ' : 'FAIL ') + n + (!p && d ? ' — ' + String(d).slice(0, 300) : '')); };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1700, height: 1000 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
const lr = await page.request.post(BASE + '/api/admin/auth/login', { data: { email: process.env.OWNER_EMAIL, password: 'Test-password-2026!' }, headers: { origin: BASE } });
ok('signed in', lr.ok());
const draft = async () => JSON.stringify((await (await page.request.get(BASE + '/api/admin/pages/item?path=' + encodeURIComponent(P))).json()).doc);
await page.goto(BASE + '/admin/edit?path=' + encodeURIComponent(P), { waitUntil: 'networkidle' });
const frame = page.frameLocator('iframe[title="Page editor"]');
const h = frame.locator('.ds-membership__title');
await h.waitFor({ timeout: 20000 });
await h.click(); await page.waitForTimeout(600);
ok('selecting a theme heading shows the style panel', await page.locator('.stypanel').isVisible());
const num = (label) => page.locator('.stypanel label.f', { hasText: label }).first().locator('input[type=number]');
await num('Text size').fill('48'); await num('Text size').press('Enter'); await page.waitForTimeout(500);
ok('text size applies in the page', (await h.evaluate((e) => getComputedStyle(e).fontSize)) === '48px');
await page.waitForTimeout(2500);
ok('style is saved to the draft', /font-size: ?48px/.test(await draft()));
await page.locator('.stypanel select').first().selectOption('900'); await page.waitForTimeout(400);
ok('weight applies', (await h.evaluate((e) => getComputedStyle(e).fontWeight)) === '900');
// phones only
await page.locator('.stypanel button', { hasText: 'Phones only' }).click();
await num('Text size').fill('20'); await num('Text size').press('Enter'); await page.waitForTimeout(400);
ok('phones-only value stored separately', /font-size:20px/.test(await h.getAttribute('data-ds-m') || ''));
ok('desktop keeps its size', (await h.evaluate((e) => getComputedStyle(e).fontSize)) === '48px');
await page.locator('.bar button', { hasText: 'Mobile' }).click(); await page.waitForTimeout(1500);
ok('phone preview shows the phone size', (await h.evaluate((e) => getComputedStyle(e).fontSize)) === '20px');
await page.locator('.bar button', { hasText: 'Desktop' }).click(); await page.waitForTimeout(1500);
await page.waitForTimeout(2000);
const pv = await (await page.request.get(BASE + '/cms-preview?path=' + encodeURIComponent(P))).text();
ok('draft preview carries the phone style rule', pv.includes('<style data-ds-phone>') && pv.includes('font-size:20px !important'));
// hide on phones, then undo it
await h.click(); await page.waitForTimeout(500);
await page.locator('.stypanel button', { hasText: 'Hide on phones' }).click(); await page.waitForTimeout(2500);
ok('hide on phones saved', (await draft()).includes('ds-hide-m'));
await page.locator('.bar button', { hasText: 'Undo' }).click(); await page.waitForTimeout(4000);
ok('undo removes it', !(await draft()).includes('ds-hide-m'));
// whole section
const h2 = frame.locator('.ds-membership__title'); await h2.waitFor();
await h2.click(); await page.waitForTimeout(500);
await page.locator('.col.r button', { hasText: 'Whole section' }).first().click(); await page.waitForTimeout(500);
ok('whole section selectable', ((await page.locator('.col.r .pill').first().textContent()) || '').includes('whole section'));
await page.locator('.stypanel .styhead', { hasText: 'Size & spacing' }).click().catch(() => {});
if (!(await num('Space inside — top').isVisible())) await page.locator('.stypanel .styhead', { hasText: 'Size & spacing' }).click();
await num('Space inside — top').fill('120'); await num('Space inside — top').press('Enter'); await page.waitForTimeout(600);
const root = frame.locator('[data-ds-seg="shopify-section-template--17155627352273__964529d1-ac43-4c7f-8770-dac1b199768f"]');
ok('section spacing applies', (await root.evaluate((e) => getComputedStyle(e).paddingTop)) === '120px');
// reset the heading
await h2.click(); await page.waitForTimeout(500);
await page.locator('.stypanel button', { hasText: 'Reset all style changes' }).click(); await page.waitForTimeout(2800);
const d = await draft();
ok('reset removes the heading styles', !/font-size: ?48px/.test(d) && !d.includes('font-size:20px'));
// the live (published) page is untouched
const live = await (await page.request.get(BASE + P)).text();
ok('published page unchanged until publish', !live.includes('data-ds-o') && !live.includes('padding-top: 120px'));
ok('no script errors in the editor', errors.length === 0, errors.join(' | '));
// clean up: throw the draft away
await page.request.post(BASE + '/api/admin/pages/item?path=' + encodeURIComponent(P), { data: { action: 'discard' }, headers: { origin: BASE } });
await b.close();
const passed = results.filter(Boolean).length;
console.log(`\n${passed}/${results.length} passed`);
process.exit(passed === results.length ? 0 : 1);
