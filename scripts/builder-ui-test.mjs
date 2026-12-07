// Browser test of the builder UI in the page editor, against a LOCAL server (run after builder-test.mjs).
// Needs Playwright (run from a folder where `playwright` is installed). Usage: OWNER_EMAIL=... node builder-ui-test.mjs <baseUrl>
import { chromium } from 'playwright';
const [BASE = 'http://localhost:3000'] = process.argv.slice(2);
if (!/localhost|127\.0\.0\.1/.test(BASE)) { console.error('Local servers only.'); process.exit(2); }
const P = '/pages/builder-test-page';
const results = []; const ok = (n, p, d = '') => { results.push(p); console.log((p ? 'PASS ' : 'FAIL ') + n + (!p && d ? ' — ' + String(d).slice(0, 300) : '')); };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
const lr = await page.request.post(BASE + '/api/admin/auth/login', { data: { email: process.env.OWNER_EMAIL, password: 'Test-password-2026!' }, headers: { origin: BASE } });
ok('signed in', lr.ok());
await page.goto(BASE + '/admin/edit?path=' + encodeURIComponent(P), { waitUntil: 'networkidle' });
const frame = page.frameLocator('iframe[title="Page editor"]');
await frame.locator('[data-b-id]').first().waitFor({ timeout: 20000 });
// select the heading in the canvas
await frame.locator('h1[data-b-id]').first().click();
await page.waitForTimeout(500);
ok('clicking a builder element opens the builder panel', await page.locator('.bp').isVisible());
ok('panel shows the selected element', (await page.locator('.bp-head .pill').textContent())?.trim() === 'Heading');
const input = page.locator('.bp label.f', { hasText: 'Heading' }).locator('input');
await input.fill('Edited in the visual editor');
await page.waitForTimeout(2500);
ok('typing updates the canvas', (await frame.locator('h1[data-b-id]').first().textContent())?.includes('Edited in the visual editor'));
const d1 = await page.request.get(BASE + '/api/admin/pages/item?path=' + encodeURIComponent(P));
ok('change is autosaved to the draft', JSON.stringify((await d1.json()).doc).includes('Edited in the visual editor'));
// style: padding top on desktop
await page.locator('.tabs2 button', { hasText: 'Style' }).click();
await page.locator('.sf', { hasText: 'Padding top' }).locator('input').fill('80');
await page.waitForTimeout(1500);
ok('style change applies in the canvas', (await frame.locator('h1[data-b-id]').first().evaluate((e) => getComputedStyle(e).paddingTop)) === '80px');
// device override: hide on mobile
await page.locator('.bp-devs button', { hasText: 'Mobile' }).click();
await page.waitForTimeout(1500);
ok('switching device in the panel resizes the canvas', Math.round((await page.locator('iframe[title="Page editor"]').boundingBox()).width) === 390);
await page.locator('.bp label.row', { hasText: 'Hide on mobile' }).locator('input').check();
await page.waitForTimeout(1500);
ok('hidden on mobile', (await frame.locator('h1[data-b-id]').first().evaluate((e) => getComputedStyle(e).display)) === 'none');
await page.locator('.bp-devs button', { hasText: 'Desktop' }).click();
await page.waitForTimeout(1500);
ok('still visible on desktop', (await frame.locator('h1[data-b-id]').first().evaluate((e) => getComputedStyle(e).display)) !== 'none');
// undo the hide
await page.locator('.bp button[title^="Undo"]').click(); await page.waitForTimeout(300);
await page.locator('.bp button[title^="Undo"]').click(); await page.waitForTimeout(3500);
const d2 = (await (await page.request.get(BASE + '/api/admin/pages/item?path=' + encodeURIComponent(P))).json()).doc;
const hs = JSON.stringify(d2.segments.find((s) => s.tree)?.tree?.children?.[0]?.styles || null);
ok('undo reverts changes (and saves)', !JSON.stringify(d2).includes('"hide":true'), 'heading styles in draft: ' + hs + ' | undo disabled: ' + (await page.locator('.bp button[title^="Undo"]').isDisabled()));
// add an element inside the section
const q0 = await frame.locator('figure.dsb-quote').count();
await page.locator('.navtree .nav-row').first().click();
await page.locator('.bp button', { hasText: 'Add inside' }).click();
await page.locator('.modal input[placeholder^="Search"]').fill('quote');
await page.locator('.modal button.card', { hasText: 'Quote' }).first().click();
await page.waitForTimeout(1800);
ok('adding an element from the library', (await frame.locator('figure.dsb-quote').count()) === q0 + 1 && (await page.locator('.navtree').textContent()).includes('Quote'));
// list field: add an item to a bulleted list via duplicate/delete buttons — use the navigator to select the paragraph and duplicate it
await page.locator('.navtree .nav-row', { hasText: 'Paragraph' }).first().click();
await page.locator('.bp button', { hasText: 'Duplicate' }).click(); await page.waitForTimeout(1800);
ok('duplicate element', (await frame.locator('p.dsb-paragraph, p[data-b-id]').count()) >= 2);
// add-section modal offers builder templates
await page.locator('button', { hasText: /Add section/ }).first().click().catch(() => {});
await page.waitForTimeout(800);
ok('add-section dialog lists visual builder sections', (await page.locator('.modal').textContent().catch(() => '')).includes('Visual builder sections'));
await page.keyboard.press('Escape');
ok('no script errors in the editor', errors.length === 0, errors.join(' | '));
await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} passed`);
process.exit(results.every(Boolean) ? 0 : 1);
