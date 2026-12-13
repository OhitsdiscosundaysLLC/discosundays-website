// Local-only: publishes /pages/builder-showcase containing every builder template, for visual review (screenshots).
const [BASE = 'http://localhost:3000'] = process.argv.slice(2);
if (/discosundays\.com|vercel\.app/.test(BASE)) { console.error('Local servers only.'); process.exit(2); }
const jar = new Map();
const call = async (m, p, b) => { const r = await fetch(BASE + p, { method: m, headers: { origin: BASE, 'content-type': 'application/json', cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; ') }, body: b ? JSON.stringify(b) : undefined }); for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); } return r.json().catch(() => null); };
await call('POST', '/api/admin/auth/login', { email: process.env.OWNER_EMAIL, password: 'Test-password-2026!' });
const P = '/pages/builder-showcase';
await call('POST', '/api/admin/pages', { path: P, title: 'Builder showcase' });
const info = await call('GET', '/api/admin/builder');
const ed = await call('GET', '/api/admin/pages/item?path=' + encodeURIComponent(P));
const doc = ed.doc; doc.segments = doc.segments.filter((s) => !(s.kind === 'section' && s.region === 'main'));
const svc = info.services.map((s) => s.key);
const at = doc.segments.findIndex((s) => s.region === 'main-close');
const img = '/shop/files/NEWSTUFFDESIGN.png', bg = '/shop/files/text-block-video-bg.png';
for (const t of info.templates.filter((x) => x.id !== 'blank')) {
  const { seg } = await call('POST', '/api/admin/builder', { action: 'template', id: t.id, lang: 'en' });
  // fill sample media/services so the screenshot shows real styling (local test page only)
  const walk = (n) => { const p = n.props;
    if ('src' in p && p.src === '') p.src = n.type === 'hero-banner' ? bg : img; if ('alt' in p && !p.alt) p.alt = 'Studio photo';
    if ('service' in p && !p.service) p.service = svc[0];
    if (['standard-grid-gallery', 'lightbox-gallery', 'image-carousel', 'carousel-gallery', 'masonry-gallery'].includes(n.type)) p.images = Array.from({ length: 6 }, () => ({ src: img, alt: 'Studio photo', caption: '' }));
    if (n.type === 'service-grid') p.services = svc.slice(0, 3).map((k) => ({ service: k, src: img, text: '' }));
    if (n.type === 'booking-conversion-block') p.options = svc.slice(0, 3).map((k, i) => ({ label: ['1 hour', '2 hours', '3 hours'][i], service: k }));
    if (n.type === 'testimonial-card') { p.quote = 'Sample quote for layout review only.'; p.name = 'Sample name'; }
    if (n.type === 'pricing-card') { p.price = '$—'; p.features = [{ text: 'Feature one' }, { text: 'Feature two' }]; p.service = svc[0]; }
    (n.children || []).forEach(walk); };
  walk(seg.tree);
  doc.segments.splice(at + (doc._n = (doc._n || 0) + 1) - 1, 0, seg);
}
delete doc._n;
await call('PUT', '/api/admin/pages/item?path=' + encodeURIComponent(P), { doc });
console.log(JSON.stringify(await call('POST', '/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'showcase' })));
