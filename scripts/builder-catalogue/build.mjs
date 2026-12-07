// Generates the visual-builder specification catalogue from the element/section records.
// Usage: node scripts/builder-catalogue/build.mjs   → writes docs/builder/**
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { svg } from './wire.mjs';
import { BREAKPOINTS, GROUPS, CATEGORIES, CAT, ownerSteps, COMMON_TESTS } from './defs.mjs';
import SECTIONS, { FAMILIES } from './sections.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const out = path.join(root, 'docs/builder');
const files = fs.readdirSync(here).filter((f) => /^el-.*\.mjs$/.test(f)).sort();
const raw = [];
for (const f of files) raw.push(...(await import(path.join(here, f))).default);

const KIND = { element: 'Element', container: 'Container', nested: 'Nested/attached element', component: 'Component', section: 'Section-level element' };
const PHASE = { 1: 'Phase 2 — first builder release', 2: 'Phase 3', 3: 'Phase 4', 4: 'Phase 5 — later / optional' };
const PH_SHORT = { 1: 'P2', 2: 'P3', 3: 'P4', 4: 'P5' };

// ——— normalise + validate
const problems = [];
const els = raw.map((e) => ({ ...e, name: e.n, kind: e.k, rd: e.rd || e.cat, catObj: CAT[e.cat] }));
const ids = new Map();
for (const e of els) {
  if (!e.catObj) problems.push(`${e.id}: unknown category ${e.cat}`);
  for (const k of ['id', 'n', 'sub', 'k', 'ph', 'p', 'vis', 'wf', 'f', 's', 'ch', 'ix', 'vx', 't']) if (e[k] === undefined) problems.push(`${e.id}: missing ${k}`);
  if (ids.has(e.id)) problems.push(`duplicate id ${e.id}`);
  ids.set(e.id, e);
}
const names = new Map();
for (const e of els) {
  const key = e.name.toLowerCase();
  if (names.has(key)) problems.push(`duplicate name "${e.name}" (${names.get(key)}, ${e.id})`);
  names.set(key, e.id);
}
const allIds = new Set([...ids.keys(), ...SECTIONS.map((s) => s.id)]);
const slug = (t) => t.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const aliasTo = new Map();
for (const e of els) for (const a of e.aliases || []) aliasTo.set(slug(a), e.id);
const danglingRel = [];
for (const e of els) e.rel = (e.rel || []).map((r) => { const b = slug(r); if (allIds.has(r)) return r; if (aliasTo.has(b)) return aliasTo.get(b); const hit = els.find((x) => slug(x.name) === b); if (hit) return hit.id; danglingRel.push(`${e.id} → ${r}`); return null; }).filter((r, i, a) => r && r !== e.id && a.indexOf(r) === i);
for (const s of SECTIONS) if (ids.has(s.id)) problems.push(`section id clashes with element: ${s.id}`);

// ——— helpers
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const field = (f) => {
  const m = f.match(/^(.*?)([*+@#]*)$/);
  let label = m[1].trim(); const flags = m[2];
  // flags may be embedded before a parenthesis: "Stats+* (number, …)"
  const m2 = f.match(/^([^()]*?)([*+@#]+)\s*(\(.*\))?$/);
  let fl = flags; if (m2) { label = (m2[1] + (m2[3] ? ' ' + m2[3] : '')).trim(); fl = m2[2]; }
  return { label, req: fl.includes('*'), rep: fl.includes('+'), dyn: fl.includes('@'), auto: fl.includes('#') };
};
const fieldRow = (f) => { const x = field(f); return `| ${x.label} | ${x.req ? 'Yes' : '—'} | ${x.rep ? 'Yes' : '—'} | ${x.dyn ? 'Bound to site data' : x.auto ? 'Automatic' : 'Owner-entered'} |`; };
const link = (id) => (ids.has(id) ? `[${ids.get(id).name}](#${id})` : SECTIONS.find((s) => s.id === id) ? `${SECTIONS.find((s) => s.id === id).n} (section)` : id);
const catFile = (c) => `elements/${String(c.n).padStart(2, '0')}-${c.id}.md`;

for (const d of ['elements', 'wireframes']) fs.rmSync(path.join(out, d), { recursive: true, force: true }); // hand-written spec docs in docs/builder are kept
fs.mkdirSync(path.join(out, 'wireframes/elements'), { recursive: true });
fs.mkdirSync(path.join(out, 'wireframes/sections'), { recursive: true });
fs.mkdirSync(path.join(out, 'elements'), { recursive: true });

const svgs = {};
for (const e of els) { const s = svg(e.wf, e.name); svgs[e.id] = s; fs.writeFileSync(path.join(out, `wireframes/elements/${e.id}.svg`), s); }
const ssvgs = {};
for (const s of SECTIONS) { const v = svg(s.wf, s.n, 360); ssvgs[s.id] = v; fs.writeFileSync(path.join(out, `wireframes/sections/${s.id}.svg`), v); }

// ——— per-element record (sections A–M)
function record(e) {
  const c = e.catObj;
  const st = { ...c.states, ...(e.st || {}) };
  const rs = { ...c.resp, ...(e.r || {}) };
  const L = [];
  L.push(`### ${e.name}`, `<a id="${e.id}"></a>`, '');
  L.push(`![${esc(e.name)} — wireframe illustration](../wireframes/elements/${e.id}.svg)`, '');
  L.push('*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*', '');
  L.push('**A. Identity**', '');
  L.push(`| | |`, `|---|---|`, `| ID | \`${e.id}\` |`, `| Category | ${c.n}. ${c.name} › ${e.sub} |`, `| Type | ${KIND[e.kind] || e.kind} |`, `| Renderer family | \`${e.rd}\` |`, `| Delivery | ${PHASE[e.ph]} |`);
  if (e.aliases?.length) L.push(`| Also covers | ${e.aliases.join(', ')} |`);
  if (e.alsoIn?.length) L.push(`| Also listed under | ${e.alsoIn.map((x) => CAT[x]?.name || x).join(', ')} |`);
  L.push('');
  L.push(`**B. Purpose** — ${e.p}`, '');
  L.push(`Use cases: ${e.u.join('; ')}. · Typical pages: ${e.pg}.`, '');
  if (e.rel?.length) L.push(`Related: ${e.rel.map(link).join(', ')}.`, '');
  L.push(`**C. Default appearance** — ${e.vis}`, '', `Category defaults: ${c.look}`, '');
  L.push('**D. Content fields**', '', '| Field | Required | Repeatable | Source |', '|---|---|---|---|', ...(e.f.length ? e.f.map(fieldRow) : ['| (none — purely visual) | — | — | — |']), '');
  L.push(`**E. Settings** (property panel tabs: ${c.groups.map((g) => GROUPS[g]).join(' · ')})`, '', ...e.s.map((s) => `- ${s}`), `- Plus the common ${c.groups.map((g) => GROUPS[g]).filter((g) => !['Content'].includes(g)).join(', ')} controls of the ${c.short} category.`, '');
  L.push(`**F. Children / nesting** — ${e.ch}`, '');
  L.push(`**G. Interactions** — ${e.ix}`, '');
  L.push(`**H. Visitor experience** — ${e.vx}`, '');
  L.push('**I. Owner workflow**', '', ...ownerSteps(e, c).map((s, i) => `${i + 1}. ${s}`), '');
  L.push('**J. States**', '', '| State | Behaviour |', '|---|---|', ...Object.entries(st).map(([k, v]) => `| ${k[0].toUpperCase() + k.slice(1)} | ${v} |`), '');
  L.push('**K. Responsive**', '', '| Breakpoint | Behaviour |', '|---|---|', ...BREAKPOINTS.map((b) => `| ${b.name} (${b.range}) | ${rs[b.key]} |`), '');
  L.push(`**L. Accessibility and motion** — ${e.a ? e.a + ' ' : ''}${c.a11y} Motion: ${e.mo || c.motion}`, '');
  L.push(`**M. Data, integrations and acceptance** — ${e.data ? e.data + ' ' : ''}${c.data}`, '', 'Element-specific tests:', ...e.t.map((t) => `- [ ] ${t}`), `- [ ] Plus the ${COMMON_TESTS.length} common element tests (see ACCEPTANCE_TEST_PLAN.md §2).`, '');
  L.push('---', '');
  return L.join('\n');
}

// ——— counts
const byCat = CATEGORIES.map((c) => ({ c, list: els.filter((e) => e.cat === c.id) }));
const byPhase = [1, 2, 3, 4].map((p) => [p, els.filter((e) => e.ph === p).length]);
const byKind = Object.entries(els.reduce((a, e) => ((a[e.kind] = (a[e.kind] || 0) + 1), a), {}));
const renderers = [...new Set(els.map((e) => e.rd))].sort();
const aliasCount = els.reduce((a, e) => a + (e.aliases?.length || 0), 0);
const alsoInCount = els.reduce((a, e) => a + (e.alsoIn?.length || 0), 0);
const stamp = new Date().toISOString().slice(0, 10);

// ——— per-category files
for (const { c, list } of byCat) {
  const md = [`# ${c.n}. ${c.name}`, '', `[← Element catalogue index](../ELEMENT_CATALOGUE.md) · ${list.length} element records · generated ${stamp}`, '', `Category defaults — appearance: ${c.look}`, '', '| Element | Sub-group | Type | Delivery |', '|---|---|---|---|', ...list.map((e) => `| [${e.name}](#${e.id}) | ${e.sub} | ${KIND[e.kind]} | ${PH_SHORT[e.ph]} |`), '', '---', '', ...list.map(record)].join('\n');
  fs.writeFileSync(path.join(out, catFile(c)), md);
}

// ——— ELEMENT_CATALOGUE.md (index)
const idx = [
  '# Element catalogue — Disco Sundays visual builder', '',
  `Generated ${stamp} from \`scripts/builder-catalogue/\` (edit the records there and re-run \`node scripts/builder-catalogue/build.mjs\`). **Specification only — nothing in this catalogue is implemented yet.** Wireframes are illustrations of the specified design.`, '',
  '## Honest counts', '',
  '| Measure | Count |', '|---|---|',
  `| Distinct element records (each with its own spec A–M and wireframe) | **${els.length}** |`,
  `| Categories | ${CATEGORIES.length} |`,
  `| Additional names merged into existing records (aliases, not counted) | ${aliasCount} |`,
  `| Cross-listings into a second category (not counted twice) | ${alsoInCount} |`,
  `| Renderer families (shared code that renders the records) | ${renderers.length} |`,
  `| Section templates (compositions of elements, separate catalogue) | ${SECTIONS.length} |`, '',
  'Why these numbers differ from a “1,000 elements” headline: many requested names are variants of one element (for example *Counter*, *Animated counter* and *Number ticker* settings), so they are merged as aliases rather than inflated into separate entries. Every record below is a genuinely different thing an owner can add, with different content fields or behaviour.', '',
  '**By type:** ' + byKind.map(([k, n]) => `${KIND[k]} ${n}`).join(' · '), '',
  '**By delivery phase:** ' + byPhase.map(([p, n]) => `${PHASE[p]}: ${n}`).join(' · '), '',
  '**Renderer families:** ' + renderers.map((r) => `\`${r}\``).join(', '), '',
  '## Categories', '',
  '| # | Category | Records | P2 | P3 | P4 | P5 |', '|---|---|---|---|---|---|---|',
  ...byCat.map(({ c, list }) => `| ${c.n} | [${c.name}](${catFile(c)}) | ${list.length} | ${[1, 2, 3, 4].map((p) => list.filter((e) => e.ph === p).length).join(' | ')} |`),
  `| | **Total** | **${els.length}** | ${byPhase.map(([, n]) => n).join(' | ')} |`, '',
  '## How each record is structured', '',
  'A Identity · B Purpose, use cases, related elements · C Default appearance · D Content fields (required / repeatable / bound) · E Settings by property-panel tab · F Children and nesting rules · G Interactions · H Visitor experience · I Owner workflow (find → add → select → edit → reorder → save/preview/publish → remove) · J States (hover, selected, empty, loading, error) · K Responsive behaviour at 5 breakpoints · L Accessibility and motion · M Data/integrations and acceptance tests.', '',
  'Field flags in the source records: `*` required · `+` repeatable · `@` bound to site data (services, products, business settings) · `#` automatic.', '',
  '## Full alphabetical index', '',
  '| Element | Category | Type | Phase | Also covers |', '|---|---|---|---|---|',
  ...[...els].sort((a, b) => a.name.localeCompare(b.name)).map((e) => `| [${e.name}](${catFile(e.catObj)}#${e.id}) | ${e.catObj.name} | ${KIND[e.kind]} | ${PH_SHORT[e.ph]} | ${(e.aliases || []).join(', ')} |`), '',
];
if (false) idx.push('## Related-element references not yet resolvable', '', 'These “related” names point at variants covered as settings of another record:', '', ...danglingRel.map((d) => `- ${d}`), '');
fs.writeFileSync(path.join(out, 'ELEMENT_CATALOGUE.md'), idx.join('\n'));

// ——— SECTION_TEMPLATE_CATALOGUE.md
const unresolvedInSections = [];
const sec = ['# Section template catalogue', '', `Generated ${stamp}. **${SECTIONS.length} section templates** in ${FAMILIES.length} families. A section template is a pre-arranged composition of catalogue elements the owner inserts as a starting point and then edits like any other content (it is not a separate element type and is not counted in the element total). Wireframes are illustrations.`, '',
  '| Family | Templates |', '|---|---|', ...FAMILIES.map(([f, n]) => `| ${n} | ${SECTIONS.filter((s) => s.fam === f).length} |`), `| **Total** | **${SECTIONS.length}** |`, '',
  'Common rules for every template: inserted as a **builder section** in the page draft (never directly live); every text is a placeholder the editor flags until replaced (publishing with placeholder text is blocked); images use the owner’s media library (empty image placeholders until chosen); booking buttons resolve through the central booking configuration; templates follow the design tokens so they match the current site automatically.', ''];
for (const [f, n] of FAMILIES) {
  sec.push(`## ${n}`, '');
  for (const s of SECTIONS.filter((x) => x.fam === f)) {
    const used = [...new Set((s.els.match(/[a-z0-9]+(?:-[a-z0-9]+)+|\b(?:section|footer|tabs|map|countdown|schedule|timeline)\b/g) || []))];
    const known = used.filter((u) => ids.has(u));
    used.filter((u) => !ids.has(u) && !SECTIONS.some((x) => x.id === u) && u !== 'section' && u !== 'footer').forEach((u) => unresolvedInSections.push(`${s.id}: ${u}`));
    sec.push(`### ${s.n}`, `<a id="${s.id}"></a>`, '', `![${esc(s.n)} — wireframe illustration](wireframes/sections/${s.id}.svg)`, '', `**Purpose:** ${s.p}`, '', `**Element tree:** \`${s.els}\``, '', `**Built from:** ${known.map((k) => `[${ids.get(k).name}](${catFile(ids.get(k).catObj)}#${k})`).join(', ') || '—'}`, '', `**Layout variants:** ${s.v.join(' · ')}`, '', `**Owner edits:** ${s.f.join(', ')}`, '', `**Responsive:** ${s.rsp}`, '', '---', '');
  }
}
fs.writeFileSync(path.join(out, 'SECTION_TEMPLATE_CATALOGUE.md'), sec.join('\n'));

// ——— JSON
const json = {
  generated: stamp, note: 'Specification only — not implemented. Wireframes are illustrations.',
  counts: { elements: els.length, categories: CATEGORIES.length, aliases: aliasCount, crossListings: alsoInCount, renderers: renderers.length, sections: SECTIONS.length, byPhase: Object.fromEntries(byPhase.map(([p, n]) => [PH_SHORT[p], n])) },
  breakpoints: BREAKPOINTS, categories: CATEGORIES.map(({ id, n, name, short, groups }) => ({ id, n, name, short, groups })), renderers,
  elements: els.map(({ catObj, wf, n, k, ...e }) => ({ ...e, phase: PH_SHORT[e.ph] })),
  sections: SECTIONS.map(({ wf, ...s }) => s),
};
fs.writeFileSync(path.join(out, 'catalogue.json'), JSON.stringify(json, null, 1));

// ——— catalogue.html (visual documentation environment)
const data = {
  cats: CATEGORIES.map((c) => ({ id: c.id, n: c.n, name: c.name, look: c.look, states: c.states, resp: c.resp, a11y: c.a11y, motion: c.motion, data: c.data, groups: c.groups.map((g) => GROUPS[g]) })),
  bps: BREAKPOINTS, kinds: KIND, phases: PH_SHORT, tests: COMMON_TESTS,
  els: els.map((e) => ({ id: e.id, name: e.name, cat: e.cat, sub: e.sub, kind: e.kind, rd: e.rd, ph: e.ph, p: e.p, u: e.u, pg: e.pg, rel: e.rel || [], aliases: e.aliases || [], vis: e.vis, f: e.f.map(field), s: e.s, ch: e.ch, ix: e.ix, vx: e.vx, a: e.a || '', data: e.data || '', t: e.t, st: e.st || null, r: e.r || null, mo: e.mo || '', own: ownerSteps(e, e.catObj), svg: svgs[e.id] })),
  fams: FAMILIES, secs: SECTIONS.map((s) => ({ id: s.id, fam: s.fam, n: s.n, p: s.p, els: s.els, v: s.v, f: s.f, rsp: s.rsp, svg: ssvgs[s.id] })),
  counts: json.counts,
};
const tpl = fs.readFileSync(path.join(here, 'viewer.html'), 'utf8');
fs.writeFileSync(path.join(out, 'catalogue.html'), tpl.replace('/*__DATA__*/null', JSON.stringify(data).replace(/</g, '\\u003c')).replace('__STAMP__', stamp));

console.log(JSON.stringify({ elements: els.length, sections: SECTIONS.length, renderers: renderers.length, aliases: aliasCount, alsoIn: alsoInCount, byPhase, byKind, byCat: byCat.map(({ c, list }) => [c.id, list.length]), problems, danglingRel: danglingRel.length, unresolvedInSections: unresolvedInSections.length }, null, 0));
if (process.env.VERBOSE) { console.log(danglingRel.join('\n')); console.log(unresolvedInSections.join('\n')); }
