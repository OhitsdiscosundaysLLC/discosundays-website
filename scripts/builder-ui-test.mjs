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

// ---------- visitor-side behaviour on a published page ----------
{
  const PI = '/pages/builder-interactive-test';
  const api = (m, path, data) => page.request.fetch(BASE + path, { method: m, data, headers: { origin: BASE } });
  await api('POST', '/api/admin/pages', { path: PI, title: 'Builder interactive test' });
  const ed = await (await api('GET', '/api/admin/pages/item?path=' + encodeURIComponent(PI))).json();
  const doc = ed.doc; const at = doc.segments.findIndex((x) => x.region === 'main-close');
  const im = '/shop/files/NEWSTUFFDESIGN.png';
  const tree = { id: 'root', type: 'section', props: {}, children: [
    { id: 'tabs1', type: 'tabs', props: { items: [{ title: 'One', html: '<p>Panel one</p>' }, { title: 'Two', html: '<p>Panel two</p>' }, { title: 'Three', html: '<p>Panel three</p>' }] } },
    { id: 'lb1', type: 'lightbox-gallery', props: { images: [{ src: im, alt: 'First' }, { src: im, alt: 'Second' }] } },
    { id: 'md1', type: 'modal', props: { label: 'Open details', title: 'Details title', html: '<p>Inside the window</p>' } },
    { id: 'car1', type: 'image-carousel', props: { images: [{ src: im, alt: 'a' }, { src: im, alt: 'b' }, { src: im, alt: 'c' }] } },
    { id: 'vid1', type: 'video-with-poster', props: { url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', poster: im, title: 'Session' } },
    { id: 'frm1', type: 'contact-form', props: { submit: 'Send it', ok: 'Thanks — test received' }, children: [
      { id: 'nm1', type: 'text-field', props: { label: 'Name', required: true } }, { id: 'em1', type: 'email-field', props: { label: 'Email', required: true } } ] } ] };
  doc.segments.splice(at, 0, { id: 'shopify-section-b_interact01', kind: 'section', region: 'main', label: 'Interactive', tree });
  await api('PUT', '/api/admin/pages/item?path=' + encodeURIComponent(PI), { doc });
  await api('POST', '/api/admin/pages/item?path=' + encodeURIComponent(PI), { action: 'publish', note: 'interactive test' });
  const v = await b.newContext({ viewport: { width: 1280, height: 900 } }); const vp = await v.newPage();
  const verr = []; vp.on('pageerror', (e) => verr.push(e.message));
  const posts = []; vp.on('request', (r) => { if (r.url().includes('/api/contact') && r.method() === 'POST') posts.push(r.postData()); });
  await vp.goto(BASE + PI, { waitUntil: 'networkidle' }); await vp.waitForTimeout(800);
  ok('visitor: tabs show only the first panel', await vp.locator('#dsb-p0-tabs1').isVisible() && !(await vp.locator('#dsb-p1-tabs1').isVisible()));
  await vp.locator('#dsb-t1-tabs1').click();
  ok('visitor: clicking a tab switches panel', await vp.locator('#dsb-p1-tabs1').isVisible() && (await vp.locator('#dsb-t1-tabs1').getAttribute('aria-selected')) === 'true');
  await vp.keyboard.press('ArrowRight');
  ok('visitor: arrow keys move between tabs', await vp.locator('#dsb-p2-tabs1').isVisible() && (await vp.evaluate(() => document.activeElement?.id)) === 'dsb-t2-tabs1');
  await vp.locator('[data-b-id="lb1"] a').first().click(); await vp.waitForTimeout(300);
  ok('visitor: lightbox opens the image', await vp.locator('dialog.dsb-lb[open] img').isVisible());
  await vp.locator('dialog.dsb-lb .lb-next').click();
  await vp.keyboard.press('Escape'); await vp.waitForTimeout(200);
  ok('visitor: lightbox closes with Esc and returns focus', !(await vp.locator('dialog.dsb-lb[open]').count()) && (await vp.evaluate(() => !!document.activeElement?.closest('[data-b-id="lb1"]'))));
  await vp.locator('[data-b-id="md1"] button').first().click(); await vp.waitForTimeout(200);
  ok('visitor: pop-up opens', await vp.locator('#dsb-m-md1[open]').isVisible() && (await vp.locator('#dsb-m-md1').textContent()).includes('Inside the window'));
  await vp.locator('#dsb-m-md1 [data-dsb-close]').click(); await vp.waitForTimeout(200);
  ok('visitor: pop-up closes', !(await vp.locator('#dsb-m-md1[open]').count()));
  const x0 = await vp.locator('[data-b-id="car1"] .dsb-car-track').evaluate((e) => e.scrollLeft);
  await vp.locator('[data-b-id="car1"] [data-dir="1"]').click(); await vp.waitForTimeout(900);
  ok('visitor: carousel next button moves the slides', (await vp.locator('[data-b-id="car1"] .dsb-car-track').evaluate((e) => e.scrollLeft)) > x0);
  ok('visitor: video player not loaded before clicking', !(await vp.locator('[data-b-id="vid1"] iframe').count()));
  await vp.locator('[data-b-id="vid1"] .dsb-play').click(); await vp.waitForTimeout(300);
  ok('visitor: clicking play loads the video player', (await vp.locator('[data-b-id="vid1"] iframe').getAttribute('src'))?.startsWith('https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'));
  await vp.locator('[data-b-id="frm1"] button[type=submit]').click(); await vp.waitForTimeout(500);
  ok('visitor: empty required fields block sending and are marked', posts.length === 0 && (await vp.locator('[data-b-id="frm1"] [aria-invalid=true]').count()) === 2);
  await vp.fill('#dsb-f-nm1', 'Builder Test'); await vp.fill('#dsb-f-em1', 'builder-test@example.com');
  await vp.locator('[data-b-id="frm1"] button[type=submit]').click(); await vp.waitForTimeout(2500);
  const sent = posts[0] ? JSON.parse(posts[0]) : null;
  ok('visitor: completed form is sent to the contact pipeline', !!sent && sent.fields?.Email === 'builder-test@example.com' && sent.fields?.Name === 'Builder Test', posts[0]);
  ok('visitor: a status message is shown after sending', (await vp.locator('[data-b-id="frm1"] .ds-form-status').count()) === 1, await vp.locator('[data-b-id="frm1"] .ds-form-status').textContent().catch(() => ''));
  ok('visitor: no script errors', verr.length === 0, verr.join(' | '));
  await v.close();
}
await b.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} passed`);
process.exit(results.every(Boolean) ? 0 : 1);
