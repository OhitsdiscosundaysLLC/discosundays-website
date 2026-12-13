// Every element and every library preset must survive cleaning and render safe HTML. Run: npx tsx scripts/builder-catalogue-test.mts
import { ELEMENTS, EL } from '../lib/builder/elements';
import { PRESETS, type PresetNode } from '../lib/builder/presets';
import { cleanTree, renderTree } from '../lib/builder/render';
import { readFileSync } from 'node:fs';
let n = 0; const fails: string[] = [];
const toNode = (p: PresetNode, i = { k: 0 }): Record<string, unknown> => ({ id: 'x' + (i.k++), type: p.type, props: p.props, styles: p.styles, children: EL[p.type]?.container ? (p.children || []).map((c) => toNode(c, i)) : undefined });
const wrap = (node: Record<string, unknown>) => {
  const t = EL[String(node.type)];
  if (t?.parents?.includes('contact-form')) node = { id: 'form0', type: 'contact-form', props: {}, children: [{ id: 'em', type: 'email-field', props: { label: 'Email' } }, node] };
  return { id: 'root0', type: 'section', props: {}, children: [node] };
};
const check = (label: string, raw: Record<string, unknown>) => {
  n++;
  const { tree, issues } = cleanTree(wrap(raw));
  const errs = issues.filter((i) => i.level === 'error');
  if (!tree || errs.length) { fails.push(`${label}: ${errs.map((e) => e.message).join('; ')}`); return; }
  let html = '';
  try { html = renderTree(tree, { lang: 'en' }).html; } catch (e) { fails.push(`${label}: render threw ${(e as Error).message}`); return; }
  if (/<script(?![^>]*application\/ld\+json)|javascript:|<[^>]+\son[a-z]+=/i.test(html)) fails.push(`${label}: unsafe markup in output`);
  if (!html.includes('dsb')) fails.push(`${label}: empty output`);
};
for (const e of ELEMENTS) if (e.id !== 'section') check(`element ${e.id}`, { id: 'a1', type: e.id, props: e.defaults, children: e.container ? [] : undefined });
for (const p of PRESETS) check(`preset ${p.id}`, toNode(p.node));
// hostile values
check('xss text-effect', { id: 'z1', type: 'text-effect', props: { text: '<img src=x onerror=alert(1)>', look: 'gradient', tag: 'script' } });
check('xss custom-html', { id: 'z2', type: 'custom-html', props: { html: '<p onclick="x()">a</p><script>alert(1)</script><a href="javascript:alert(1)">b</a>' } });
check('xss link-columns', { id: 'z3', type: 'link-columns', props: { cols: [{ title: 'x', links: 'Bad | javascript:alert(1)\nOk | /pages/x' }] } });
check('xss range unit', { id: 'z4', type: 'range-field', props: { label: 'B', unit: "';alert(1);'", min: 1, max: 9 } });
// catalogue coverage
const cat = JSON.parse(readFileSync(new URL('../docs/builder/catalogue.json', import.meta.url), 'utf8')) as { elements: { id: string; name: string }[] };
const have = new Set([...ELEMENTS.map((e) => e.id), ...PRESETS.map((p) => p.id)]);
const missing = cat.elements.filter((e) => !have.has(e.id));
console.log(`${n - fails.length}/${n} elements and presets render cleanly`);
console.log(`catalogue coverage: ${cat.elements.length - missing.length} of ${cat.elements.length} records in the element library`);
if (fails.length) { console.log(fails.slice(0, 40).join('\n')); process.exit(1); }
