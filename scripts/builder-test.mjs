// End-to-end tests of the visual builder (Phase 2, increment 1) against a running LOCAL server (CMS_LOCAL_DB=1).
// Run after scripts/cms-test.mjs (it creates the owner). Usage: OWNER_EMAIL=... node scripts/builder-test.mjs <baseUrl> [all|persist]
// Never point this at production: it creates and publishes a test page.
const [BASE = 'http://localhost:3000', PHASE = 'all'] = process.argv.slice(2);
if (/discosundays\.com|vercel\.app/.test(BASE)) { console.error('Refusing to run builder tests against a deployed site.'); process.exit(2); }
const PW = 'Test-password-2026!';
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail && !pass ? ' — ' + String(detail).slice(0, 400) : '')); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const jar = new Map();
async function call(method, path, body, headers = {}) {
  const h = { origin: BASE, cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; '), ...headers };
  if (body !== undefined) h['content-type'] = 'application/json';
  const r = await fetch(BASE + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
  for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); }
  const text = await r.text(); let json = null; try { json = JSON.parse(text); } catch {}
  return { status: r.status, json, text };
}
const pub = async (p) => { const r = await fetch(BASE + p); return { status: r.status, text: await r.text() }; };
const fresh = async (p) => { await pub(p); await sleep(500); return pub(p); };
const report = () => { const f = results.filter((r) => !r.pass); console.log(`\n${results.length - f.length}/${results.length} passed`); process.exit(f.length ? 1 : 0); };
const P = '/pages/builder-test-page';

// anonymous / cross-site
ok('builder API refuses anonymous requests', (await call('GET', '/api/admin/builder')).status === 401);
const login = await call('POST', '/api/admin/auth/login', { email: process.env.OWNER_EMAIL || process.env.CONTACT_TO_EMAIL, password: PW });
ok('owner signs in', login.status === 200, login.text);

if (PHASE === 'persist') {
  const r = await fresh(P);
  ok('persist: published builder page still public after restart', r.status === 200 && r.text.includes('Builder persistence marker'), r.status);
  const e = await call('GET', '/api/admin/pages/item?path=' + encodeURIComponent(P));
  ok('persist: builder tree still in the page document', !!e.json?.doc?.segments?.some((s) => s.tree), '');
  report();
}

const info = await call('GET', '/api/admin/builder');
ok('builder enabled locally', info.json?.enabled === true, info.text);
const ELS = info.json?.elements || [], TPLS = info.json?.templates || [], SVCS = info.json?.services || [];
ok(`element registry lists ${ELS.length} elements`, ELS.length >= 113, ELS.length);
ok(`templates listed (${TPLS.length})`, TPLS.length >= 21);
ok(`bookable services listed (${SVCS.length})`, SVCS.length >= 10);
ok('cross-site builder request refused', (await call('POST', '/api/admin/builder', { action: 'render' }, { origin: 'https://evil.example' })).status === 403);

const seg = 'shopify-section-b_test12345';
const render = (tree) => call('POST', '/api/admin/builder', { action: 'render', segId: seg, tree, lang: 'en' });
const S = (children, styles) => ({ id: 'root1', type: 'section', props: {}, children, ...(styles ? { styles } : {}) });

// every element renders with its defaults
let bad = [];
for (const e of ELS) {
  if (e.id === 'section') continue;
  const node = { id: 'el1', type: e.id, props: {} };
  const r = await render(S([e.parents ? { id: 'frm1', type: e.parents[0], props: {}, children: [node] } : node]));
  const errs = (r.json?.issues || []).filter((i) => i.level === 'error');
  if (r.status !== 200 || !r.json?.html?.includes('data-b-id="el1"') || errs.length) bad.push(`${e.id}: ${r.status} ${JSON.stringify(errs)}`);
}
ok(`all ${ELS.length - 1} elements render with defaults`, !bad.length, bad.join('; '));
// every template renders
bad = [];
for (const t of TPLS) { const r = await call('POST', '/api/admin/builder', { action: 'template', id: t.id, lang: 'es' }); if (r.status !== 200 || !r.json?.seg?.tree || !/^shopify-section-b_/.test(r.json.seg.id)) bad.push(t.id); }
ok(`all ${TPLS.length} templates produce a builder section`, !bad.length, bad.join(', '));

// security
const xss = await render(S([
  { id: 'h1', type: 'heading', props: { text: '<script>alert(1)</script><img src=x onerror=alert(2)>' } },
  { id: 'r1', type: 'rich-text', props: { html: '<p>ok<script>alert(3)</script><img src=x onerror=alert(4)><a href="javascript:alert(5)">x</a><a href="/pages/contact" onclick="alert(6)">c</a><iframe src="https://evil.example"></iframe></p>' } },
  { id: 'b1', type: 'primary-button', props: { label: 'x', link: { href: 'javascript:alert(7)' } } },
  { id: 'i1', type: 'single-image', props: { src: 'javascript:alert(8)', alt: 'x' } },
  { id: 'i2', type: 'single-image', props: { src: 'https://evil.example/x.png', alt: 'x' } },
  { id: 'v1', type: 'approved-external-embed', props: { url: 'https://evil.example/embed', title: 't' } },
  { id: 'c1', type: 'container', props: {}, styles: { base: { color: 'red;}</style><script>alert(9)</script>', bg: 'url(javascript:x)', pt: '10;color:red', maxWidth: 99999 } }, children: [] },
]));
const h = xss.json?.html || '';
const hm = h.replace(/&lt;[\s\S]*?&gt;/g, '');
ok('XSS: no script tags or event handlers in output', !/<script(?![^>]*application\/ld\+json)/i.test(hm) && !/\son[a-z]+\s*=/i.test(hm) && !/javascript:/i.test(hm), hm.slice(0, 600));
ok('XSS: escaped text shown as text', h.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
ok('XSS: off-site images and non-approved embeds refused', !h.includes('evil.example'));
ok('XSS: style values cannot break out of CSS', (h.match(/<\/style>/g) || []).length === 1 && !h.includes('alert(9)'));
ok('rich text keeps safe links', h.includes('href="/pages/contact"'));
const nest = await render(S([{ id: 'x1', type: 'section', props: {}, children: [] }, { id: 'x2', type: 'not-a-thing', props: {} }]));
ok('nesting rules: section inside section and unknown elements refused', (nest.json?.issues || []).filter((i) => i.level === 'error').length === 2 && !nest.json.html.includes('data-b-id="x1"'));
const many = Array.from({ length: 1600 }, (_, i) => ({ id: 'm' + i + 'xx', type: 'spacer', props: {} }));
const big = await render(S(many));
ok('size limit: more than 1500 elements refused', (big.json?.issues || []).some((i) => /at most/.test(i.message)));
const root = await render({ id: 'r9', type: 'heading', props: {} });
ok('a builder section must start with a Section', root.json?.tree === null);

// forms
const loose = await render(S([{ id: 'ef1', type: 'email-field', props: {} }]));
ok('form fields must be inside a Form', (loose.json?.issues || []).some((i) => i.level === 'error' && /must be placed inside/.test(i.message)) && !loose.json.html.includes('data-b-id="ef1"'));
const noEmail = await render(S([{ id: 'fm1', type: 'contact-form', props: {}, children: [{ id: 'tf1', type: 'text-field', props: { label: 'Name' } }] }]));
ok('a Form without an Email field is flagged', (noEmail.json?.issues || []).some((i) => /add an Email field/.test(i.message)));
const fm = await render(S([{ id: 'fm2', type: 'contact-form', props: { ok: 'Got it!' }, children: [{ id: 'em1', type: 'email-field', props: { label: 'Your address', required: true } }, { id: 'p1x', type: 'heading', props: {} }] }]));
ok('Form accepts only field elements', (fm.json?.issues || []).some((i) => /cannot go inside Form/.test(i.message)));
ok('Form posts through the contact pipeline with honeypot and custom message', /data-island-form="contact"/.test(fm.json.html) && /name="contact\[website\]"/.test(fm.json.html) && /data-ok-message="Got it!"/.test(fm.json.html) && /name="contact\[Email\]"[^>]*required/.test(fm.json.html));
// services bound to booking settings
const sg = await render(S([{ id: 'sg1', type: 'service-grid', props: { services: [{ service: SVCS[0].key }], price: true } }]));
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
ok('service grid shows the service name and price from booking settings', sg.json.html.includes(`data-f="name">${esc(SVCS[0].name)}</span>`) && (SVCS[0].price ? sg.json.html.includes(`data-f="price">${esc(SVCS[0].price)}</span>`) : true), SVCS[0].name);
// interactive markup is accessible without the script
const tb = await render(S([{ id: 'tb1', type: 'tabs', props: {} }, { id: 'md1', type: 'modal', props: {} }]));
ok('tabs and pop-up use accessible roles', /role="tablist"/.test(tb.json.html) && /role="tab"[^>]*aria-controls=/.test(tb.json.html) && /<dialog[^>]*aria-labelledby=/.test(tb.json.html) && !/hidden/.test((tb.json.html.match(/<div class="dsb-tabpanel[^>]*>/) || [''])[0]));

// responsive CSS
const resp = await render(S([{ id: 'g1', type: 'grid-container', props: {}, styles: { base: { columns: 4 }, t: { columns: 2 }, m: { columns: 1, hide: true } }, children: [] }]));
ok('responsive: per-device styles compile to media queries', /\.dsb \.b-g1\.b-g1\.b-g1\{[^}]*repeat\(4/.test(resp.json.html) && /max-width:1023px\)\{\.dsb \.b-g1\.b-g1\.b-g1\{[^}]*repeat\(2/.test(resp.json.html) && /max-width:749px\)\{\.dsb \.b-g1\.b-g1\.b-g1\{[^}]*display:none!important/.test(resp.json.html), resp.json?.html?.slice(0, 300));

// booking binding
const svc = SVCS[0]?.key;
const bk = await render(S([{ id: 'k1', type: 'booking-button', props: { service: svc, label: 'Book it' } }, { id: 'k2', type: 'booking-button', props: { service: 'no-such-service', label: 'Missing' } }]));
ok('booking button opens that service’s Square page', (bk.json.html.match(/<a\b[^>]*data-ds-booking=[^>]*>/g) || []).some((a) => a.includes(`data-ds-booking="${svc}"`) && /href="https:\/\/book\.squareup\.com\/appointments\/[a-z0-9]+\/location\/[A-Z0-9]+\/services\/[A-Z0-9]{24}"/.test(a)), bk.json?.html?.match(/<a[^>]*data-ds-booking[^>]*>/g)?.join(' '));
ok('unknown booking service falls back to the general booking page and warns', /data-ds-booking="no-such-service"[^>]*href="https:\/\/book\.squareup\.com\/[^"]*\/services"/.test(bk.json.html) && bk.json.issues.some((i) => /no longer exists/.test(i.message)));

// page flow: create, save (browser html ignored), publish, public render, versions
await call('POST', '/api/admin/pages', { path: P, title: 'Builder test page' });
const ed = await call('GET', '/api/admin/pages/item?path=' + encodeURIComponent(P));
ok('test page created (draft only)', ed.status === 200 && ed.json.status === 'new', ed.text.slice(0, 200));
const tree1 = S([{ id: 'h1', type: 'heading', props: { text: 'Builder persistence marker', level: 'h1', size: 'h0' } }, { id: 'p1', type: 'paragraph', props: { text: 'Version one' } }, { id: 'bb', type: 'booking-button', props: { service: svc } }]);
const doc = ed.json.doc; const at = doc.segments.findIndex((s) => s.region === 'main-close');
doc.segments.splice(at, 0, { id: seg, kind: 'section', region: 'main', label: 'Builder test', tree: tree1, html: '<script>alert("forged")</script>' });
const put = await call('PUT', '/api/admin/pages/item?path=' + encodeURIComponent(P), { doc });
ok('draft with a builder section saves', put.status === 200, put.text);
const ed2 = await call('GET', '/api/admin/pages/item?path=' + encodeURIComponent(P));
const saved = ed2.json.doc.segments.find((s) => s.id === seg);
ok('server ignores HTML sent by the browser and renders from the tree', saved && !saved.html.includes('forged') && saved.html.includes('Builder persistence marker'));
const badId = structuredClone(ed2.json.doc); badId.segments.find((s) => s.id === seg).id = 'shopify-section-evil';
ok('builder sections need a valid id', (await call('PUT', '/api/admin/pages/item?path=' + encodeURIComponent(P), { doc: badId })).status === 400);
ok('draft is not public before publishing', (await pub(P)).status === 404);
const pubr = await call('POST', '/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'Builder v1' });
ok('publish', pubr.status === 200, pubr.text);
const live = await fresh(P);
ok('published builder content is public', live.status === 200 && live.text.includes('Builder persistence marker') && live.text.includes('data-ds-builder'), live.status);
ok('served page carries the shared builder styles once', (live.text.match(/<style>\.dsb\{/g) || []).length === 1);
ok('public booking button points at Square', (live.text.match(/<a\b[^>]*data-ds-booking=[^>]*>/g) || []).some((a) => /href="https:\/\/book\.squareup\.com\/appointments\/[^"]+\/services\/[A-Z0-9]{24}"/.test(a)));
ok('public page keeps the site header and footer', /shopify-section-[^"]*__header/.test(live.text) && /footer/i.test(live.text));
const pv = await call('GET', '/cms-preview?path=' + encodeURIComponent(P));
ok('preview renders the builder section', pv.status === 200 && pv.text.includes('Builder persistence marker'));
// edit → v2, then restore v1
const d3 = ed2.json.doc; d3.segments.find((s) => s.id === seg).tree.children[1].props.text = 'Version two';
await call('PUT', '/api/admin/pages/item?path=' + encodeURIComponent(P), { doc: d3 });
await call('POST', '/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'Builder v2' });
ok('edit published (v2 live)', (await fresh(P)).text.includes('Version two'));
const vs = await call('GET', '/api/admin/pages/versions?path=' + encodeURIComponent(P));
const v1 = vs.json.versions.find((v) => v.note === 'Builder v1');
await call('POST', '/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'restore-version', version: v1.id });
const rs = await call('GET', '/api/admin/pages/item?path=' + encodeURIComponent(P));
ok('restoring a version restores the builder tree', rs.json.doc.segments.find((s) => s.id === seg)?.tree?.children?.[1]?.props?.text === 'Version one');
ok('restored version is a draft (live still v2)', (await pub(P)).text.includes('Version two'));
await call('POST', '/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'Builder v1 again' });
// editor frame
const fr = await call('GET', '/api/admin/pages/frame?path=' + encodeURIComponent(P));
ok('editor frame marks builder elements for selection', fr.status === 200 && fr.text.includes('data-b-id="h1"') && fr.text.includes(`data-ds-seg="${seg}"`));
// non-regression: an untouched page contains no builder output
const about = await pub('/pages/about');
ok('pages without builder sections are unchanged (no builder markup)', about.status === 200 && !about.text.includes('data-ds-builder'));
report();
