// Local-only: publishes /pages/builder-catalogue (one section per catalogue category holding every library preset)
// for visual review. Run: OWNER_EMAIL=… npx tsx scripts/builder-catalogue-showcase.mts http://localhost:3000
import { CATS, EL } from '../lib/builder/elements';
import { PRESETS, type PresetNode } from '../lib/builder/presets';
const [BASE = 'http://localhost:3000'] = process.argv.slice(2);
if (!/localhost|127\.0\.0\.1/.test(BASE)) { console.error('Local servers only.'); process.exit(2); }
const jar = new Map<string, string>();
const call = async (m: string, p: string, b?: unknown) => {
  const r = await fetch(BASE + p, { method: m, headers: { origin: BASE, 'content-type': 'application/json', cookie: [...jar].map(([k, v]) => `${k}=${v}`).join('; ') }, body: b ? JSON.stringify(b) : undefined });
  for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); jar.set(kv.slice(0, i), kv.slice(i + 1)); }
  const t = await r.text(); try { return JSON.parse(t); } catch { return t; }
};
await call('POST', '/api/admin/auth/login', { email: process.env.OWNER_EMAIL, password: 'Test-password-2026!' });
const P = '/pages/builder-catalogue';
await call('POST', '/api/admin/pages', { path: P, title: 'Builder catalogue' });
const ed = await call('GET', '/api/admin/pages/item?path=' + encodeURIComponent(P));
const doc = ed.doc; doc.segments = doc.segments.filter((s: { kind: string; region: string }) => !(s.kind === 'section' && s.region === 'main'));
const at = doc.segments.findIndex((s: { region: string }) => s.region === 'main-close');
const img = '/shop/files/NEWSTUFFDESIGN.png';
let k = 0;
const toNode = (p: PresetNode): Record<string, unknown> => {
  const props = structuredClone(p.props) as Record<string, unknown>;
  for (const key of ['src', 'before', 'after', 'src2', 'logo']) if (key in (EL[p.type]?.defaults || {}) && !props[key]) props[key] = img;
  if (Array.isArray(props.images)) props.images = (props.images as Record<string, unknown>[]).map((x) => ({ ...x, src: img, alt: 'Studio photo' }));
  if ('alt' in (EL[p.type]?.defaults || {}) && !props.alt) props.alt = 'Studio photo';
  return { id: 'c' + (k++).toString(36), type: p.type, props, styles: p.styles, children: EL[p.type]?.container ? (p.children || []).map(toNode) : undefined };
};
const segs = [];
for (const [cat, label] of CATS) {
  const items = PRESETS.filter((p) => p.cat === cat); if (!items.length) continue;
  const tree = { id: 'r' + (k++).toString(36), type: 'section', props: { width: 'page', scheme: 'light' }, children: [
    { id: 'h' + (k++).toString(36), type: 'heading', props: { text: `${label} (${items.length})`, level: 'h2', size: 'h1' } },
    ...items.flatMap((p) => [{ id: 'l' + (k++).toString(36), type: 'eyebrow-text', props: { text: p.label } }, toNode(p.node)]),
  ] };
  segs.push({ id: 'shopify-section-b_' + ('c' + cat.replace(/[^a-z0-9]/g, '') + '0000000000').slice(0, 10), kind: 'section', region: 'main', label, tree, html: '' });
}
doc.segments.splice(at, 0, ...segs);
const put = await call('PUT', '/api/admin/pages/item?path=' + encodeURIComponent(P), { doc });
console.log('saved', typeof put === 'object' ? JSON.stringify(put).slice(0, 300) : String(put).slice(0, 300));
console.log(JSON.stringify(await call('POST', '/api/admin/pages/item?path=' + encodeURIComponent(P), { action: 'publish', note: 'catalogue showcase' })).slice(0, 300));
