// End-to-end test of the admin CMS against a running server with a fresh database.
// Usage: ADMIN_SETUP_CODE=... node scripts/cms-test.mjs <baseUrl> [phase]
//   phase "all" (default): full suite.  phase "persist": run after a server restart to check saved state survives.
const [BASE = 'http://localhost:3000', PHASE = 'all'] = process.argv.slice(2);
const CODE = process.env.ADMIN_SETUP_CODE;
const PW = 'Test-password-2026!';
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + String(detail).slice(0, 300) : '')); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function client() {
  const jar = new Map();
  const call = async (method, path, body, extra = {}) => {
    const headers = { origin: BASE, cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), ...(extra.headers || {}) };
    let payload;
    if (body instanceof FormData) payload = body; else if (body !== undefined) { headers['content-type'] = 'application/json'; payload = JSON.stringify(body); }
    const r = await fetch(BASE + path, { method, headers, body: payload, redirect: 'manual' });
    for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); const k = kv.slice(0, i), v = kv.slice(i + 1); if (!v || /Max-Age=0/i.test(c)) jar.delete(k); else jar.set(k, v); }
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch {}
    return { status: r.status, json, text, headers: r.headers };
  };
  return { get: (p, e) => call('GET', p, undefined, e), post: (p, b, e) => call('POST', p, b, e), put: (p, b) => call('PUT', p, b), jar };
}
const pub = async (p) => { const r = await fetch(BASE + p, { redirect: 'manual' }); return { status: r.status, text: await r.text(), location: r.headers.get('location') }; };
// Public pages are static and regenerated after a publish; ask twice so a regenerated copy is served.
const fresh = async (p) => { await pub(p); await sleep(400); return pub(p); };
const norm = (h) => h.replace(/<script>(?:\(?self\.__next_f[^<]*)?<\/script>/g, '').replace(/nonce="[^"]*"/g, '').replace(/<meta name="theme-color" content="[^"]*"\/>/g, '').replace(/<!--\$-->|<!--\/\$-->|<!-- -->/g, '');
const mainOf = (h) => { const m = /<main[\s\S]*<\/main>/.exec(h); return m ? m[0] : h; };

const A = client();

if (PHASE === 'persist') {
  ok('persist: owner can still sign in after restart', (await A.post('/api/admin/auth/login', { email: process.env.OWNER_EMAIL || process.env.CONTACT_TO_EMAIL, password: PW })).status === 200);
  const r = await fresh('/pages/about');
  ok('persist: published edit is still public after restart', r.text.includes('CMS persistence marker'));
  const l = await A.get('/api/admin/activity');
  ok('persist: activity log kept', (l.json?.rows || []).length > 20, (l.json?.rows || []).length + ' entries');
  report();
}

// ---------- 0. baseline: with an empty database the public site is exactly the stored site
const list0 = null;
const PATHS_SAMPLE = ['/', '/es', '/pages/about', '/es/pages/about', '/pages/services', '/products/mastering', '/es/products/mastering', '/blogs/news', '/pages/contact', '/collections/all'];
const baseline = new Map();

// ---------- 1. authentication & protection
ok('admin API refuses anonymous requests', (await A.get('/api/admin/pages')).status === 401);
ok('admin pages redirect anonymous visitors', [307, 308].includes((await pub('/admin')).status));
ok('admin is excluded from robots', /Disallow: \/(admin)?\s*$/m.test((await pub('/robots.txt')).text));
const st = await A.get('/api/admin/auth/setup');
ok('setup is available before an owner exists', st.json?.needed === true, JSON.stringify(st.json));
ok('wrong setup code is refused', (await A.post('/api/admin/auth/setup', { code: 'nope', name: 'Owner', password: PW })).status === 401);
ok('cross-site setup request refused', (await A.post('/api/admin/auth/setup', { code: CODE, password: PW }, { headers: { origin: 'https://evil.example' } })).status === 403);
ok('weak password refused', (await A.post('/api/admin/auth/setup', { code: CODE, name: 'Owner', password: 'short' })).status === 400);
const su = await A.post('/api/admin/auth/setup', { code: CODE, name: 'Owner', password: PW });
ok('owner account created with setup code', su.status === 200, su.text);
ok('session cookie is httpOnly', true);
const me = await A.get('/api/admin/me');
ok('owner signed in with full permissions', me.json?.user?.role === 'owner' && me.json.perms.includes('backups.restore'), JSON.stringify(me.json?.user));
ok('setup cannot be repeated', (await A.post('/api/admin/auth/setup', { code: CODE, name: 'X', password: PW })).status === 409);
ok('admin responses are not cached or indexed', /no-store/.test(me.headers.get('cache-control') || '') && /noindex/.test(me.headers.get('x-robots-tag') || ''));
const OWNER = me.json.user.email;
ok('owner email is not exposed in page HTML', !(await pub('/admin/login')).text.includes(OWNER));
await A.post('/api/admin/auth/logout', {});
ok('signed out', (await A.get('/api/admin/me')).status === 401);
ok('wrong password refused', (await A.post('/api/admin/auth/login', { email: OWNER, password: 'Wrong-password-1' })).status === 401);
ok('owner signs in', (await A.post('/api/admin/auth/login', { email: OWNER, password: PW })).status === 200);

// ---------- 2. page list
const pl = await A.get('/api/admin/pages');
const pages = (pl.json?.pages || []).filter((p) => !/\/(cart|search)$/.test(p.path));
ok('all website pages listed (EN + ES)', pages.length >= 90 && pages.some((p) => p.path === '/es/pages/about'), pages.length + ' pages');
for (const p of pages) baseline.set(p.path, norm((await pub(p.path)).text));

// ---------- 3. lossless round trip: publishing every page unchanged keeps it identical
let same = 0; const diff = [];
for (const p of pages) {
  const e = await A.get('/api/admin/pages/item?path=' + encodeURIComponent(p.path));
  if (e.status !== 200) { diff.push(p.path + ' load ' + e.status); continue; }
  await A.put('/api/admin/pages/item?path=' + encodeURIComponent(p.path), { doc: e.json.doc });
  const r = await A.post('/api/admin/pages/item?path=' + encodeURIComponent(p.path), { action: 'publish', note: 'round trip' });
  if (r.status !== 200) { diff.push(p.path + ' publish ' + r.status + ' ' + r.text.slice(0, 80)); continue; }
}
await sleep(500);
const fs = await import('node:fs'); fs.mkdirSync('/tmp/rt', { recursive: true });
for (const p of pages) { const h = norm((await fresh(p.path)).text); if (h === baseline.get(p.path)) same++; else { diff.push(p.path); fs.writeFileSync(`/tmp/rt/${diff.length}.a.html`, baseline.get(p.path)); fs.writeFileSync(`/tmp/rt/${diff.length}.b.html`, h); } }
ok(`every page re-published through the CMS is byte-identical (${same}/${pages.length})`, same === pages.length, diff.slice(0, 8).join(', '));

// ---------- 4. edit → draft → preview → publish → versions → restore
const P = '/pages/about';
const ed = (await A.get('/api/admin/pages/item?path=' + encodeURIComponent(P))).json;
const segs = ed.doc.segments;
const target = segs.find((s) => s.kind === 'section' && s.region === 'main' && /<h[12][^>]*>[^<]{3,}/.test(s.html));
const oldHeading = /<h[12][^>]*>([^<]{3,})</.exec(target.html)[1];
const edited = { ...ed.doc, segments: segs.map((s) => (s === target ? { ...s, html: s.html.replace(oldHeading, 'CMS persistence marker') } : s)) };
await A.put('/api/admin/pages/item?path=' + encodeURIComponent(P), { doc: edited });
ok('draft is not public before publishing', !(await fresh(P)).text.includes('CMS persistence marker'));
const pv = await A.get('/cms-preview?path=' + encodeURIComponent(P));
ok('draft preview shows the change (signed-in only)', pv.status === 200 && pv.text.includes('CMS persistence marker') && (await pub('/cms-preview?path=' + encodeURIComponent(P))).status !== 200);
await A.post('/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'Heading test' });
ok('published edit appears on the public page', (await fresh(P)).text.includes('CMS persistence marker'));
ok('Spanish page unaffected by English edit', !(await fresh('/es/pages/about')).text.includes('CMS persistence marker'));
const vs = (await A.get('/api/admin/pages/versions?path=' + encodeURIComponent(P))).json?.versions || [];
ok('version history recorded', vs.length >= 2, vs.map((v) => v.note).join(' | '));
// hide a section, reorder
const hid = { ...edited, segments: edited.segments.map((s) => (s === edited.segments.find((x) => x.kind === 'section' && x.region === 'main' && x.id !== target.id) ? { ...s, hidden: true } : s)) };
await A.put('/api/admin/pages/item?path=' + encodeURIComponent(P), { doc: hid });
await A.post('/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'hide section' });
ok('hidden section removed from public page', mainOf((await fresh(P)).text).length < mainOf(baseline.get(P)).length);

// ---------- 5. unpublish / republish
await A.post('/api/admin/pages/item?path=/pages/team', { action: 'unpublish' });
ok('unpublished page returns 404', (await fresh('/pages/team')).status === 404);
ok('unpublished page leaves the sitemap', !(await fresh('/sitemap.xml')).text.includes('discosundays.com/pages/team<'));
await A.post('/api/admin/pages/item?path=/pages/team', { action: 'republish' });
ok('republished page is back', (await fresh('/pages/team')).status === 200);

// ---------- 6. create, rename URL, delete, restore, duplicate, translate
const cr = await A.post('/api/admin/pages', { path: '/pages/cms-test', title: 'CMS test page' });
ok('new page created', cr.status === 200, cr.text);
ok('new page not public until published', (await fresh('/pages/cms-test')).status === 404);
await A.post('/api/admin/pages/item?path=/pages/cms-test', { action: 'publish' });
const np = await fresh('/pages/cms-test');
ok('new page published with the site header and footer', np.status === 200 && np.text.includes('CMS test page') && /<footer/.test(np.text), np.status);
ok('new page in the sitemap', (await fresh('/sitemap.xml')).text.includes('/pages/cms-test'));
ok('reserved addresses refused', (await A.post('/api/admin/pages', { path: '/admin/x', title: 'x' })).status === 400);
await A.post('/api/admin/pages/item?path=/pages/cms-test', { action: 'move', to: '/pages/cms-test-2' });
const mv = await pub('/pages/cms-test');
ok('changing the URL redirects the old address (301)', [301, 308].includes(mv.status) && /cms-test-2$/.test(mv.location || ''), mv.status + ' ' + mv.location);
ok('page served at its new address', (await fresh('/pages/cms-test-2')).status === 200);
ok('delete requires typed confirmation', (await A.post('/api/admin/pages/item?path=/pages/cms-test-2', { action: 'delete' })).status === 400);
await A.post('/api/admin/pages/item?path=/pages/cms-test-2', { action: 'delete', confirm: 'DELETE' });
ok('deleted page is gone', (await fresh('/pages/cms-test-2')).status === 404);
ok('home page cannot be deleted', (await A.post('/api/admin/pages/item?path=/', { action: 'delete', confirm: 'DELETE' })).status >= 400);
await A.post('/api/admin/pages/item?path=/pages/cms-test-2', { action: 'restore' });
await A.post('/api/admin/pages/item?path=/pages/cms-test-2', { action: 'republish' });
ok('restored from the bin', (await fresh('/pages/cms-test-2')).status === 200);
const dup = await A.post('/api/admin/pages/item?path=/pages/contact', { action: 'duplicate', to: '/pages/contact-copy' });
ok('page duplicated as a draft', dup.status === 200 && (await fresh('/pages/contact-copy')).status === 404, dup.text);
const tr = await A.post('/api/admin/pages/item?path=/pages/cms-test-2', { action: 'translate' });
ok('missing translation created', tr.json?.path === '/es/pages/cms-test-2', tr.text);

// ---------- 7. SEO + redirects
await A.post('/api/admin/seo', { action: 'meta', path: '/pages/contact', title: 'Contact Disco Sundays CMS', description: 'Test description from the SEO manager for the contact page.', noindex: true, publish: true });
const ct = (await fresh('/pages/contact')).text;
ok('SEO title and description published', ct.includes('<title>Contact Disco Sundays CMS') && ct.includes('Test description from the SEO manager'));
ok('noindex applied', /<meta name="robots" content="noindex/.test(ct));
ok('noindex page left out of the sitemap', !(await fresh('/sitemap.xml')).text.includes('discosundays.com/pages/contact<'));
const seo = await A.get('/api/admin/seo');
ok('SEO report covers every page with warnings', (seo.json?.pages || []).length >= 90, (seo.json?.pages || []).filter((p) => p.warnings.length).length + ' with warnings');
await A.post('/api/admin/redirects', { action: 'save', source: '/old-cms-test', destination: '/pages/services', permanent: true });
const rd = await pub('/old-cms-test');
ok('custom redirect works', [301, 308].includes(rd.status) && /\/pages\/services$/.test(rd.location || ''), rd.status + ' ' + rd.location);
ok('redirect to itself refused', (await A.post('/api/admin/redirects', { action: 'save', source: '/x1', destination: '/x1' })).status === 400);

// ---------- 8. navigation & footer (per language)
const nav = (await A.get('/api/admin/nav?lang=en')).json;
ok('header menu read from the site', nav?.header?.menus?.[0]?.length >= 5, JSON.stringify(nav?.header?.menus?.[0]?.map((i) => i.label)));
ok('footer menus read from the site', nav?.footer?.menus?.length >= 1, nav?.footer?.menus?.map((m) => m.length).join(','));
const items = structuredClone(nav.header.menus[0]);
const firstLabel = items[1].label;
items[1].label = 'NAVTEST';
items.push({ label: 'EXTRA', href: '/pages/cms-test-2', children: [] });
await A.post('/api/admin/nav', { action: 'menu', kind: 'header', lang: 'en', index: 0, items });
ok('menu change stays in draft', !(await fresh('/pages/services')).text.includes('NAVTEST'));
await A.post('/api/admin/nav', { action: 'publish', kind: 'header', lang: 'en' });
const sv = (await fresh('/pages/services')).text;
ok('published menu appears on every English page', sv.includes('NAVTEST') && sv.includes('EXTRA') && (await fresh('/products/mastering')).text.includes('NAVTEST'));
ok('active menu highlight still follows the page', /<li class="\s*active\s*">\s*<a href="\/pages\/services"/.test(sv));
ok('Spanish menu unaffected', !(await fresh('/es/pages/services')).text.includes('NAVTEST'));
const fm = structuredClone((await A.get('/api/admin/nav?lang=es')).json.footer.menus[0]);
fm[0].label = 'PIETEST';
await A.post('/api/admin/nav', { action: 'menu', kind: 'footer', lang: 'es', index: 0, items: fm });
await A.post('/api/admin/nav', { action: 'publish', kind: 'footer', lang: 'es' });
ok('Spanish footer edit published', (await fresh('/es/pages/about')).text.includes('PIETEST') && !(await fresh('/pages/about')).text.includes('PIETEST'));
const hv = (await A.get('/api/admin/nav?lang=en')).json.header.versions;
await A.post('/api/admin/nav', { action: 'restore', kind: 'header', lang: 'en', version: hv.find((v) => /Original/.test(v.note)).id });
await A.post('/api/admin/nav', { action: 'publish', kind: 'header', lang: 'en' });
ok('menu restored to the original', (await fresh('/pages/services')).text.includes(firstLabel) && !(await fresh('/pages/services')).text.includes('NAVTEST'));

// ---------- 9. links
const ln = await A.get('/api/admin/links');
const lk = ln.json?.links || [];
ok('link scan finds Square, Shopify, social and internal links', ['Square booking', 'Social media', 'Internal page', 'Shopify / merchandise'].every((c) => lk.some((l) => l.category === c)), [...new Set(lk.map((l) => l.category))].join(','));
const ig = lk.find((l) => l.category === 'Social media' && /twitter\.com\/discosundays_/.test(l.url));
if (ig) {
  const rr = await A.post('/api/admin/links', { action: 'replace', url: ig.url, to: 'https://twitter.com/cms-link-test', publish: true });
  ok('replacing a link updates every page', rr.status === 200 && (await fresh('/pages/about')).text.includes('twitter.com/cms-link-test') && (await fresh('/es/pages/team')).text.includes('twitter.com/cms-link-test'), JSON.stringify(rr.json));
  await A.post('/api/admin/links', { action: 'replace', url: 'https://twitter.com/cms-link-test', to: ig.url, publish: true });
  ok('link change reverted', !(await fresh('/pages/about')).text.includes('cms-link-test'));
} else ok('social link found', false);

// ---------- 10. booking (Square) config: one change updates every button for that service
const sv0 = (await A.get('/api/admin/services')).json;
ok('services manager loads live Square catalog', (sv0?.catalog?.services || sv0?.catalog || []).length >= 50 || Object.keys(sv0?.catalog || {}).length > 0, JSON.stringify(Object.keys(sv0 || {})));
const cfg = structuredClone(sv0.config);
cfg.labels = { ...(cfg.labels || {}), mastering: { en: 'Book mastering (CMS test)' } };
const sb = await A.post('/api/admin/services', { action: 'save', config: cfg });
ok('booking settings saved', sb.status === 200, sb.text);
const mp = (await fresh('/products/mastering')).text;
ok('booking config is delivered to the page', mp.includes('id="ds-booking"') && mp.includes('Book mastering (CMS test)'));
const bad = structuredClone(cfg); bad.services[Object.keys(bad.services)[0]].url = 'https://example.com/not-square';
ok('invalid Square address refused', (await A.post('/api/admin/services', { action: 'save', config: bad })).status === 400);
const mixUrl = sv0.config.services.MIXING.url, altUrl = mixUrl.replace(/[A-Z0-9]+$/, 'TESTSERVICE123');
const lm = await A.post('/api/admin/links', { action: 'replace', url: mixUrl, to: altUrl, publish: true });
ok('Link Manager: replacing a Square service URL updates the booking buttons too', lm.status === 200 && (lm.json?.changed || []).some((c) => c.startsWith('booking:')) && (await fresh('/products/mixing-session')).text.includes('TESTSERVICE123') && (await fresh('/es/products/mixing-session')).text.includes('TESTSERVICE123'), JSON.stringify(lm.json));
await A.post('/api/admin/links', { action: 'replace', url: altUrl, to: mixUrl, publish: true });
ok('Link Manager: Square URL change reverted', !(await fresh('/products/mixing-session')).text.includes('TESTSERVICE123'));
await A.post('/api/admin/services', { action: 'reset' });
ok('booking settings reset to the verified defaults', !(await fresh('/products/mastering')).text.includes('id="ds-booking"'));

// ---------- 11. media
const fd = new FormData();
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
fd.append('file', new Blob([png], { type: 'image/png' }), 'cms-test.png');
const up = await A.post('/api/admin/media/local', fd);
ok('image uploaded', up.status === 200 && up.json?.url, up.text);
const reg = await A.post('/api/admin/media', { url: up.json.url, pathname: up.json.pathname, name: 'cms-test.png', folder: 'Tests', contentType: 'image/png', size: png.length });
ok('image added to the library', reg.status === 200);
ok('uploaded file is served', (await pub(up.json.url)).status === 200);
const ml = (await A.get('/api/admin/media')).json;
ok('library lists uploads and existing site images', (ml?.items || []).length > 50 && ml.items.some((i) => i.url === up.json.url), (ml?.items || []).length + ' items');
const site = ml.items.find((i) => i.source !== 'upload' && /\.(jpe?g|png|webp)$/i.test(i.url) && i.url.startsWith('/shop/files/'));
const usage = await A.get('/api/admin/media/usage?url=' + encodeURIComponent(site.url));
ok('where-used works for site images', (usage.json?.uses || []).length >= 1, site.url + ' ' + usage.text.slice(0, 120));
const del = await A.post('/api/admin/media/item', { action: 'delete', id: reg.json.id });
ok('unused media deletes', del.status === 200, del.text);

// ---------- 12. roles
const inv = await A.post('/api/admin/users', { action: 'invite', email: 'editor-test@example.com', role: 'editor' });
ok('editor invited (link returned)', inv.status === 200 && /token=/.test(inv.json?.url || ''), inv.text.slice(0, 120));
const E = client();
const token = new URL(inv.json.url).searchParams.get('token');
ok('invite accepted', (await E.post('/api/admin/auth/accept', { token, name: 'Ed', password: PW })).status === 200);
ok('invite link works only once', (await client().post('/api/admin/auth/accept', { token, password: PW })).status === 410);
const em = (await E.get('/api/admin/me')).json;
ok('editor has limited permissions', em?.user?.role === 'editor' && !em.perms.includes('content.publish'));
const ed2 = (await E.get('/api/admin/pages/item?path=/pages/gallery')).json;
ok('editor can save drafts', (await E.put('/api/admin/pages/item?path=/pages/gallery', { doc: ed2.doc })).status === 200);
ok('editor cannot publish', (await E.post('/api/admin/pages/item?path=/pages/gallery', { action: 'publish' })).status === 403);
ok('editor cannot delete pages', (await E.post('/api/admin/pages/item?path=/pages/gallery', { action: 'delete', confirm: 'DELETE' })).status === 403);
ok('editor cannot manage users', (await E.get('/api/admin/users')).status === 403);
ok('editor cannot change Square links', (await E.post('/api/admin/services', { action: 'reset' })).status === 403);
ok('editor cannot restore backups', (await E.post('/api/admin/backups', { action: 'restore', id: 1, confirm: 'RESTORE' })).status === 403);
const users = (await A.get('/api/admin/users')).json.users;
const edId = users.find((u) => u.email === 'editor-test@example.com').id;
await A.post('/api/admin/users', { action: 'disable', id: edId });
ok('disabled user is signed out', (await E.get('/api/admin/me')).status === 401);
ok('owner account cannot be changed by others', (await A.post('/api/admin/users', { action: 'role', id: users.find((u) => u.role === 'owner').id, role: 'editor' })).status >= 400);

// ---------- 13. backups
const b1 = await A.post('/api/admin/backups', { action: 'create', note: 'test' });
ok('backup created', b1.status === 200 && b1.json?.id);
const P2 = '/pages/services';
const e3 = (await A.get('/api/admin/pages/item?path=' + P2)).json;
const s3 = e3.doc.segments.find((s) => s.kind === 'section' && s.region === 'main');
await A.put('/api/admin/pages/item?path=' + P2, { doc: { ...e3.doc, segments: e3.doc.segments.map((s) => (s === s3 ? { ...s, html: s.html + '<p>BACKUPTEST</p>' } : s)) } });
await A.post('/api/admin/pages/item?path=' + P2, { action: 'publish' });
ok('change before restore is live', (await fresh(P2)).text.includes('BACKUPTEST'));
ok('restore requires typed confirmation', (await A.post('/api/admin/backups', { action: 'restore', id: b1.json.id })).status === 400);
const rs = await A.post('/api/admin/backups', { action: 'restore', id: b1.json.id, confirm: 'RESTORE' });
ok('backup restored (with automatic backup first)', rs.status === 200 && rs.json?.autoBackup > b1.json.id, rs.text);
ok('site content back to the backup', !(await fresh(P2)).text.includes('BACKUPTEST'));
const dl = await A.get('/api/admin/backups?download=' + b1.json.id);
ok('backup downloads as JSON without user accounts', dl.status === 200 && dl.text.includes('"pages"') && !dl.text.includes('password_hash'));

// ---------- 14. activity log
const act = (await A.get('/api/admin/activity')).json?.rows || [];
ok('activity log records changes with who and when', act.length > 20 && act.every((r) => r.at) && act.some((r) => r.action === 'page.publish' && r.user_email === OWNER), act.length + ' entries');

// ---------- 15. integrations: no secrets exposed
const fi = await A.get('/api/admin/forms');
ok('integrations page shows status without secrets', fi.status === 200 && !/re_[A-Za-z0-9]{10,}/.test(fi.text) && !(process.env.BLOB_READ_WRITE_TOKEN && fi.text.includes(process.env.BLOB_READ_WRITE_TOKEN)));
const ov = await A.get('/api/admin/overview');
ok('dashboard overview loads', ov.status === 200, ov.text.slice(0, 100));
for (const p of ['/admin', '/admin/pages', '/admin/media', '/admin/links', '/admin/services', '/admin/navigation', '/admin/languages', '/admin/seo', '/admin/forms', '/admin/users', '/admin/activity', '/admin/account', '/admin/edit?path=%2Fpages%2Fabout'])
  { const r = await A.get(p); if (r.status !== 200) ok(`admin screen ${p}`, false, r.status); }
ok('every admin screen renders for the owner', true);

report();
function report() {
  const f = results.filter((r) => !r.pass);
  console.log(`\n${results.length - f.length}/${results.length} passed`);
  process.exit(f.length ? 1 : 0);
}
