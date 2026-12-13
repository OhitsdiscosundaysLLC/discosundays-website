'use client';
/**
 * Visual builder panel (right column of the page editor when a builder section is selected).
 * Navigator (tree), element library, content fields generated from the element registry, per-device style controls,
 * undo/redo. Every change goes to the parent, which re-renders on the server and saves the draft.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { CATS, EL, ELEMENTS, ICON_OPTIONS } from '@/lib/builder/elements';
import { PRESETS, type PresetNode } from '@/lib/builder/presets';
import { BREAKPOINTS, COLOR_TOKENS, newNodeId, type BNode, type BP, type Field, type StyleProps } from '@/lib/builder/schema';
import type { Issue } from '@/lib/builder/render';
import { MediaPicker } from './MediaLibrary';
import { Modal } from './ui';

export type Service = { key: string; name: string; price?: string };
type Props = {
  tree: BNode; selected: string | null; onSelect: (id: string | null) => void; onChange: (t: BNode) => void;
  services: Service[]; issues: Issue[]; bp: BP; setBp: (b: BP) => void; lang: string;
};

/* ---------- tree helpers ---------- */
export function findNode(t: BNode, id: string | null): BNode | null { if (!id) return null; if (t.id === id) return t; for (const c of t.children || []) { const f = findNode(c, id); if (f) return f; } return null; }
function findParent(t: BNode, id: string): BNode | null { for (const c of t.children || []) { if (c.id === id) return t; const f = findParent(c, id); if (f) return f; } return null; }
function mapTree(t: BNode, fn: (n: BNode) => BNode): BNode { const n = fn(t); return n.children ? { ...n, children: n.children.map((c) => mapTree(c, fn)) } : n; }
export function reId(n: BNode): BNode { return { ...structuredClone(n), id: newNodeId(), children: n.children?.map(reId) }; }
const clone = <T,>(x: T): T => structuredClone(x);
/** Builds a node from a library preset: element defaults + the preset's settings, children included. */
function fromPreset(pn: PresetNode): BNode {
  const d = EL[pn.type];
  return { id: newNodeId(), type: pn.type, ...(pn.name ? { name: pn.name } : {}), props: { ...clone(d.defaults), ...clone(pn.props) }, ...(pn.styles ? { styles: clone(pn.styles) } : {}), ...(d.container ? { children: (pn.children || []).map(fromPreset) } : {}) };
}
/** Every entry of the element library: each element plus each catalogue record set up as a preset. */
type LibItem = { key: string; label: string; cat: string; desc: string; type: string; preset?: PresetNode };
const LIBRARY: LibItem[] = [
  ...ELEMENTS.filter((e) => e.id !== 'section').map((e) => ({ key: e.id, label: e.label, cat: e.cat, desc: e.desc, type: e.id })),
  ...PRESETS.map((p) => ({ key: 'p:' + p.id, label: p.label, cat: p.cat, desc: p.desc, type: p.node.type, preset: p.node })),
].sort((a, b) => a.label.localeCompare(b.label));
function defaultsOf(type: string): BNode {
  const d = EL[type];
  return { id: newNodeId(), type, props: clone(d.defaults), ...(d.container ? { children: [] } : {}) };
}

export default function BuilderPanel({ tree, selected, onSelect, onChange, services, issues, bp, setBp, lang }: Props) {
  const [tab, setTab] = useState<'content' | 'style'>('content');
  const [adding, setAdding] = useState<null | 'inside' | 'after'>(null);
  const hist = useRef<{ past: BNode[]; future: BNode[] }>({ past: [], future: [] });
  const node = findNode(tree, selected) || tree;
  const def = EL[node.type];

  const commit = (next: BNode) => { hist.current.past.push(tree); if (hist.current.past.length > 200) hist.current.past.shift(); hist.current.future = []; onChange(next); };
  const undo = () => { const p = hist.current.past.pop(); if (p) { hist.current.future.push(tree); onChange(p); } };
  const redo = () => { const f = hist.current.future.pop(); if (f) { hist.current.past.push(tree); onChange(f); } };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement; if (tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg?.isContentEditable) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd' && selected && selected !== tree.id) { e.preventDefault(); duplicate(selected); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selected && selected !== tree.id) { e.preventDefault(); remove(selected); }
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  });

  const setNode = (id: string, fn: (n: BNode) => BNode) => commit(mapTree(tree, (n) => (n.id === id ? fn(n) : n)));
  const setProp = (k: string, v: unknown) => setNode(node.id, (n) => ({ ...n, props: { ...n.props, [k]: v } }));
  const setStyle = (k: keyof StyleProps, v: unknown) => setNode(node.id, (n) => {
    const st = clone(n.styles || {}); const cur = { ...(st[bp] || {}) } as Record<string, unknown>;
    if (v === undefined || v === '' || Number.isNaN(v)) delete cur[k]; else cur[k] = v;
    if (Object.keys(cur).length) st[bp] = cur as StyleProps; else delete st[bp];
    return { ...n, styles: Object.keys(st).length ? st : undefined };
  });
  function move(id: string, dir: -1 | 1) {
    const p = findParent(tree, id); if (!p?.children) return;
    const i = p.children.findIndex((c) => c.id === id); const j = i + dir; if (j < 0 || j >= p.children.length) return;
    setNode(p.id, (n) => { const ch = [...n.children!]; [ch[i], ch[j]] = [ch[j], ch[i]]; return { ...n, children: ch }; });
  }
  function duplicate(id: string) {
    const p = findParent(tree, id); if (!p?.children) return; const i = p.children.findIndex((c) => c.id === id); const copy = reId(p.children[i]);
    setNode(p.id, (n) => { const ch = [...n.children!]; ch.splice(i + 1, 0, copy); return { ...n, children: ch }; }); onSelect(copy.id);
  }
  function remove(id: string) {
    const p = findParent(tree, id); if (!p) return; const n = findNode(tree, id);
    if (n?.children?.length && !confirm(`Delete “${n.name || EL[n.type]?.label}” and the ${n.children.length} element(s) inside it?`)) return;
    setNode(p.id, (x) => ({ ...x, children: x.children!.filter((c) => c.id !== id) })); onSelect(p.id);
  }
  function insert(item: string | PresetNode, where: 'inside' | 'after') {
    const nn = typeof item === 'string' ? defaultsOf(item) : fromPreset(item);
    const target = where === 'inside' && EL[node.type]?.container ? node : findParent(tree, node.id) || tree;
    if (target === node) setNode(node.id, (n) => ({ ...n, children: [...(n.children || []), nn] }));
    else { const i = (target.children || []).findIndex((c) => c.id === node.id); setNode(target.id, (n) => { const ch = [...(n.children || [])]; ch.splice(i < 0 ? ch.length : i + 1, 0, nn); return { ...n, children: ch }; }); }
    onSelect(nn.id); setAdding(null);
  }
  function wrap(id: string) {
    const p = findParent(tree, id); if (!p) return; const box: BNode = { id: newNodeId(), type: 'container', props: {}, children: [] };
    setNode(p.id, (n) => ({ ...n, children: n.children!.map((c) => (c.id === id ? { ...box, children: [c] } : c)) })); onSelect(box.id);
  }

  const nodeIssues = issues.filter((i) => i.id === node.id);
  return (
    <div className="bp">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
        <div className="grp" style={{ margin: 0 }}>Builder section</div>
        <div className="row"><button className="btn sm" onClick={undo} disabled={!hist.current.past.length} title="Undo (Ctrl/⌘+Z)">↶</button><button className="btn sm" onClick={redo} disabled={!hist.current.future.length} title="Redo (Ctrl/⌘+Shift+Z)">↷</button></div>
      </div>
      <Navigator tree={tree} selected={node.id} onSelect={onSelect} issues={issues} />
      <div className="row" style={{ margin: '8px 0' }}>
        {def?.container && <button className="btn sm pri" onClick={() => setAdding('inside')}>＋ Add inside</button>}
        {node.id !== tree.id && <button className="btn sm" onClick={() => setAdding('after')}>＋ Add after</button>}
      </div>
      {node.id !== tree.id && <div className="row" style={{ marginBottom: 8 }}>
        <button className="btn sm" onClick={() => move(node.id, -1)} title="Move up">↑</button><button className="btn sm" onClick={() => move(node.id, 1)} title="Move down">↓</button>
        <button className="btn sm" onClick={() => duplicate(node.id)} title="Duplicate (Ctrl/⌘+D)">⧉ Duplicate</button><button className="btn sm" onClick={() => wrap(node.id)} title="Put inside a new container">Wrap</button>
        <button className="btn sm bad" onClick={() => remove(node.id)} title="Delete">Delete</button></div>}

      <div className="bp-head"><span className="pill">{def?.label || node.type}</span>
        <input className="bp-name" value={node.name || ''} placeholder="Name in the list (optional)" onChange={(e) => setNode(node.id, (n) => ({ ...n, name: e.target.value || undefined }))} /></div>
      {def?.desc && <p className="sub" style={{ margin: '4px 0 8px' }}>{def.desc}</p>}
      {nodeIssues.map((i, k) => <p key={k} className={i.level === 'error' ? 'err' : 'warn'}>{i.message}</p>)}

      <div className="tabs2"><button className={tab === 'content' ? 'on' : ''} onClick={() => setTab('content')}>Content</button><button className={tab === 'style' ? 'on' : ''} onClick={() => setTab('style')}>Style</button></div>
      {tab === 'content' ? (
        def?.fields.length ? def.fields.map((f) => <FieldEdit key={node.id + f.key} f={f} v={node.props[f.key]} set={(v) => setProp(f.key, v)} services={services} lang={lang} />) : <p className="sub">This element has no content of its own — use Style, or add elements inside it.</p>
      ) : <StyleEdit node={node} bp={bp} setBp={setBp} setStyle={setStyle} defStyles={def?.styles} container={def?.container} />}
      {adding && <AddElement onClose={() => setAdding(null)} onPick={(t) => insert(t, adding)} where={adding} into={adding === 'inside' ? def?.label : EL[(findParent(tree, node.id) || tree).type]?.label} target={adding === 'inside' ? def : EL[(findParent(tree, node.id) || tree).type]} />}
      <datalist id="bp-links">{['/pages/services', '/pages/contact', '/pages/about', '/collections/all', '/blogs/news'].map((v) => <option key={v} value={(lang === 'es' ? '/es' : '') + v} />)}</datalist>
    </div>
  );
}

function Navigator({ tree, selected, onSelect, issues }: { tree: BNode; selected: string; onSelect: (id: string) => void; issues: Issue[] }) {
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const bad = new Set(issues.map((i) => i.id));
  const row = (n: BNode, depth: number): React.ReactNode => {
    const d = EL[n.type]; const kids = n.children || [];
    return (
      <div key={n.id}>
        <div className={`nav-row ${selected === n.id ? 'sel' : ''}`} style={{ paddingLeft: 6 + depth * 14 }} onClick={() => onSelect(n.id)} role="treeitem" aria-selected={selected === n.id} aria-expanded={kids.length ? !closed[n.id] : undefined} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onSelect(n.id); }}>
          {kids.length ? <button className="tw" onClick={(e) => { e.stopPropagation(); setClosed((c) => ({ ...c, [n.id]: !c[n.id] })); }} aria-label={closed[n.id] ? 'Expand' : 'Collapse'}>{closed[n.id] ? '▸' : '▾'}</button> : <span className="tw" />}
          <span className="lbl">{n.name || d?.label || n.type}</span>{bad.has(n.id) && <span title="Has a message" style={{ color: '#b45309' }}>●</span>}
        </div>
        {!closed[n.id] && kids.map((c) => row(c, depth + 1))}
      </div>);
  };
  return <div className="navtree" role="tree" aria-label="Elements in this section">{row(tree, 0)}</div>;
}

function AddElement({ onClose, onPick, where, into, target }: { onClose: () => void; onPick: (t: string | PresetNode) => void; where: string; into?: string; target?: (typeof ELEMENTS)[number] }) {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('');
  const fits = (type: string) => { const e = EL[type]; return !!e && (!target || target.accepts === '*' || (target.accepts || []).includes(type)) && (!e.parents || (!!target && e.parents.includes(target.id))); };
  const allowed = useMemo(() => LIBRARY.filter((i) => fits(i.type)), [target]); // eslint-disable-line react-hooks/exhaustive-deps
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  // best matches first: exact name, name starts with the search, name contains it, then description-only matches
  const rank = (i: LibItem) => { const l = i.label.toLowerCase(), qq = q.trim().toLowerCase(); return !qq ? 0 : l === qq ? 0 : l.startsWith(qq) ? 1 : words.every((w) => l.includes(w)) ? 2 : 3; };
  const shown = allowed.filter((i) => (!cat || i.cat === cat) && words.every((w) => `${i.label} ${i.desc} ${i.key} ${EL[i.type]?.label || ''}`.toLowerCase().includes(w))).sort((a, b) => rank(a) - rank(b));
  const counts = useMemo(() => { const c: Record<string, number> = {}; allowed.forEach((i) => { c[i.cat] = (c[i.cat] || 0) + 1; }); return c; }, [allowed]);
  return (
    <Modal title={`Add an element ${where === 'inside' ? `inside ${into || 'this container'}` : 'after the selected one'}`} onClose={onClose} wide>
      <div className="row" style={{ marginBottom: 10 }}><input autoFocus placeholder="Search everything (e.g. button, gallery, FAQ, booking, countdown)" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1 }} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: 14, minHeight: 360 }}>
        <div role="tablist" aria-label="Categories" style={{ display: 'flex', flexDirection: 'column', gap: 2, maxHeight: '60vh', overflow: 'auto' }}>
          <button type="button" role="tab" aria-selected={!cat} className={`btn sm ${!cat ? 'pri' : 'ghost'}`} style={{ justifyContent: 'space-between' }} onClick={() => setCat('')}>All <span>{allowed.length}</span></button>
          {CATS.filter(([k]) => counts[k]).map(([k, l]) => <button type="button" role="tab" aria-selected={cat === k} key={k} className={`btn sm ${cat === k ? 'pri' : 'ghost'}`} style={{ justifyContent: 'space-between', whiteSpace: 'normal', textAlign: 'left' }} onClick={() => setCat(k)}>{l} <span>{counts[k]}</span></button>)}
        </div>
        <div style={{ maxHeight: '60vh', overflow: 'auto' }}>
          <p className="sub" style={{ marginTop: 0 }}>{shown.length} {shown.length === 1 ? 'element' : 'elements'}{q ? ` matching “${q}”` : ''} — click one to add it. You can change everything afterwards.</p>
          <div className="grid g3">{shown.map((i) => (
            <button key={i.key} type="button" className="card" style={{ textAlign: 'left', cursor: 'pointer', color: 'inherit', padding: 12 }} onClick={() => onPick(i.preset || i.type)}>
              <b>{i.label}</b>{EL[i.type]?.container && <span className="pill" style={{ marginLeft: 6 }}>holds elements</span>}<div className="sub" style={{ marginTop: 4 }}>{i.desc}</div></button>))}</div>
          {!shown.length && <p className="sub">Nothing matches. Try another word, or pick “All”.</p>}
        </div>
      </div>
    </Modal>
  );
}

/* ---------- content fields ---------- */
function FieldEdit({ f, v, set, services, lang }: { f: Field; v: unknown; set: (v: unknown) => void; services: Service[]; lang: string }) {
  const [pick, setPick] = useState(false);
  const label = <span>{f.label}{f.required ? ' *' : ''}</span>;
  switch (f.type) {
    case 'text': return <label className="f">{label}<input value={String(v ?? '')} maxLength={f.max} onChange={(e) => set(e.target.value)} /></label>;
    case 'textarea': return <label className="f">{label}<textarea value={String(v ?? '')} maxLength={f.max} onChange={(e) => set(e.target.value)} style={{ fontFamily: 'inherit', minHeight: 70 }} /></label>;
    case 'richtext': return <div className="f">{label}<RichText value={String(v ?? '')} onChange={set} /></div>;
    case 'number': return <label className="f">{label}<input type="number" min={f.min} max={f.max} value={Number(v ?? 0)} onChange={(e) => set(Number(e.target.value))} /></label>;
    case 'select': return <label className="f">{label}<select value={String(v ?? '')} onChange={(e) => set(e.target.value)}>{f.options!.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>;
    case 'bool': return <label className="row" style={{ marginBottom: 10 }}><input type="checkbox" style={{ width: 'auto' }} checked={v === true} onChange={(e) => set(e.target.checked)} /> {f.label}</label>;
    case 'icon': return <label className="f">{label}<select value={String(v ?? 'check')} onChange={(e) => set(e.target.value)}>{ICON_OPTIONS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>;
    case 'color': return <ColorPick label={f.label} v={String(v ?? '')} set={set} />;
    case 'embed': return <label className="f">{label}<input value={String(v ?? '')} placeholder="https://…" onChange={(e) => set(e.target.value)} /><span className="sub">Approved: YouTube, Vimeo, Spotify, SoundCloud, Apple Music, Bandcamp, Google Maps.</span></label>;
    case 'booking': return (
      <label className="f">{label}<select value={String(v ?? '')} onChange={(e) => set(e.target.value)}><option value="">— Choose a service —</option>{services.map((s) => <option key={s.key} value={s.key}>{s.name}{s.price ? ` · ${s.price}` : ''}</option>)}</select>
        <span className="sub">Destinations come from Links › Square booking buttons.</span></label>);
    case 'link': { const o = (v && typeof v === 'object' ? v : {}) as { href?: string; newTab?: boolean };
      return <div className="f">{label}<input list="bp-links" value={o.href || ''} placeholder={lang === 'es' ? '/es/pages/… o https://…' : '/pages/… or https://…'} onChange={(e) => set({ ...o, href: e.target.value })} />
        <label className="row" style={{ marginTop: 4 }}><input type="checkbox" style={{ width: 'auto' }} checked={!!o.newTab} onChange={(e) => set({ ...o, newTab: e.target.checked })} /> Open in a new tab</label></div>; }
    case 'media': case 'video': case 'audio': return (
      <div className="f">{label}
        <div className="row">{v ? (f.type !== 'media' ? <span className="sub" style={{ wordBreak: 'break-all' }}>{String(v)}</span> : <img src={String(v)} alt="" style={{ width: 72, height: 54, objectFit: 'cover', borderRadius: 6 }} />) : <span className="sub">None chosen</span>}
          <button className="btn sm" onClick={() => setPick(true)}>{v ? 'Replace' : 'Choose'}</button>{!!v && !f.required && <button className="btn sm" onClick={() => set('')}>Remove</button>}</div>
        {pick && <MediaPicker kind={f.type === 'media' ? 'image' : f.type} onClose={() => setPick(false)} onPick={(url) => { set(url); setPick(false); }} />}
      </div>);
    case 'list': { const items = (Array.isArray(v) ? v : []) as Record<string, unknown>[];
      const upd = (i: number, k: string, val: unknown) => set(items.map((it, j) => (j === i ? { ...it, [k]: val } : it)));
      const blank = () => Object.fromEntries((f.fields || []).map((sf) => [sf.key, sf.type === 'link' ? { href: '' } : sf.type === 'bool' ? false : sf.type === 'icon' ? 'check' : sf.type === 'select' ? sf.options?.[0]?.[0] : '']));
      return (
        <div className="f">{label}
          {items.map((it, i) => (
            <details key={i} className="rep" open={items.length <= 3}>
              <summary><span>{String(it[(f.fields || [])[0]?.key] || it.label || it.name || `Item ${i + 1}`).slice(0, 40) || `Item ${i + 1}`}</span>
                <span className="row" onClick={(e) => e.preventDefault()}>
                  <button className="btn sm" disabled={i === 0} onClick={() => { const a = [...items]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; set(a); }} aria-label="Move up">↑</button>
                  <button className="btn sm" disabled={i === items.length - 1} onClick={() => { const a = [...items]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; set(a); }} aria-label="Move down">↓</button>
                  <button className="btn sm" onClick={() => { const a = [...items]; a.splice(i + 1, 0, clone(it)); set(a); }} aria-label="Duplicate">⧉</button>
                  <button className="btn sm bad" onClick={() => set(items.filter((_, j) => j !== i))} aria-label="Remove">✕</button></span></summary>
              {(f.fields || []).map((sf) => <FieldEdit key={sf.key} f={sf} v={it[sf.key]} set={(val) => upd(i, sf.key, val)} services={services} lang={lang} />)}
            </details>))}
          <button className="btn sm" disabled={items.length >= (f.maxItems || 50)} onClick={() => set([...items, blank()])}>＋ Add</button>
        </div>); }
  }
  return null;
}

function RichText({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLDivElement>(null); const last = useRef(value);
  useEffect(() => { if (ref.current && value !== last.current) { ref.current.innerHTML = value; last.current = value; } }, [value]);
  useEffect(() => { if (ref.current) ref.current.innerHTML = value; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const cmd = (c: string, arg?: string) => { ref.current?.focus(); document.execCommand(c, false, arg); emit(); };
  const emit = () => { const h = ref.current?.innerHTML || ''; last.current = h; onChange(h); };
  return (
    <div className="rt">
      <div className="row rt-bar">
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); cmd('bold'); }} aria-label="Bold"><b>B</b></button>
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); cmd('italic'); }} aria-label="Italic"><i>I</i></button>
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); const u = prompt('Link address (/pages/… or https://…)'); if (u) cmd('createLink', u); }} aria-label="Link">Link</button>
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); cmd('insertUnorderedList'); }} aria-label="Bulleted list">• List</button>
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); cmd('insertOrderedList'); }} aria-label="Numbered list">1. List</button>
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); cmd('formatBlock', 'h3'); }} aria-label="Subheading">H3</button>
        <button className="btn sm" onMouseDown={(e) => { e.preventDefault(); cmd('formatBlock', 'p'); }} aria-label="Paragraph">¶</button>
      </div>
      <div ref={ref} className="rt-area" contentEditable suppressContentEditableWarning onInput={emit} onBlur={emit} role="textbox" aria-multiline="true" />
    </div>
  );
}

function ColorPick({ label, v, set }: { label: string; v: string; set: (v: string | undefined) => void }) {
  const isTok = COLOR_TOKENS.some(([k]) => k === v);
  return (
    <label className="f"><span>{label}</span>
      <div className="row">
        <select value={isTok ? v : v ? 'custom' : ''} onChange={(e) => set(e.target.value === 'custom' ? '#000000' : e.target.value || undefined)} style={{ flex: 1 }}>
          <option value="">Default</option>{COLOR_TOKENS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}<option value="custom">Custom colour…</option></select>
        {!isTok && v && <input type="color" value={/^#[0-9a-f]{6}$/i.test(v) ? v : '#000000'} onChange={(e) => set(e.target.value)} style={{ width: 44, padding: 2 }} />}
        <span className="swatch" style={{ background: isTok ? COLOR_TOKENS.find(([k]) => k === v)![2] : v || 'transparent' }} />
      </div></label>);
}

/* ---------- style controls ---------- */
function StyleEdit({ node, bp, setBp, setStyle, defStyles, container }: { node: BNode; bp: BP; setBp: (b: BP) => void; setStyle: (k: keyof StyleProps, v: unknown) => void; defStyles?: Partial<Record<BP, StyleProps>>; container?: string }) {
  const own = (node.styles?.[bp] || {}) as Record<string, unknown>;
  // effective value = cascade of default and own styles from desktop down to this breakpoint
  const order = BREAKPOINTS.map((b) => b.key); const upto = order.slice(0, order.indexOf(bp) + 1);
  const eff = (k: string): unknown => { let val: unknown; for (const b of upto) { const d = (defStyles?.[b] as Record<string, unknown> | undefined)?.[k]; const o = (node.styles?.[b] as Record<string, unknown> | undefined)?.[k]; if (d !== undefined) val = d; if (o !== undefined) val = o; } return val; };
  const num = ({ k, label, min = 0, max = 400, step = 4 }: { k: keyof StyleProps; label: string; min?: number; max?: number; step?: number }) => (
    <label key={k} className={`sf ${k in own ? 'ov' : ''}`}><span>{label}</span><input type="number" min={min} max={max} step={step} value={eff(k) === undefined ? '' : Number(eff(k))} placeholder="–" onChange={(e) => setStyle(k, e.target.value === '' ? undefined : Number(e.target.value))} />{k in own && <button className="rs" onClick={() => setStyle(k, undefined)} title="Reset">⟲</button>}</label>);
  const sel = ({ k, label, opts }: { k: keyof StyleProps; label: string; opts: [string, string][] }) => (
    <label key={k} className={`sf ${k in own ? 'ov' : ''}`}><span>{label}</span><select value={eff(k) === undefined ? '' : String(eff(k))} onChange={(e) => setStyle(k, e.target.value === '' ? undefined : e.target.value === 'true' ? true : e.target.value === 'false' ? false : /^\d+$/.test(e.target.value) && k === 'weight' ? Number(e.target.value) : e.target.value)}><option value="">–</option>{opts.map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select>{k in own && <button className="rs" onClick={() => setStyle(k, undefined)} title="Reset">⟲</button>}</label>);
  return (
    <div>
      <div className="row bp-devs" role="group" aria-label="Device">{BREAKPOINTS.map((b) => <button key={b.key} className={`btn sm ${bp === b.key ? 'pri' : ''}`} onClick={() => setBp(b.key)} title={b.max ? `up to ${b.max}px` : '1280px and wider'}>{b.label}</button>)}</div>
      <p className="sub">{bp === 'base' ? 'Desktop styles apply everywhere unless a smaller device overrides them.' : `Changes here apply to ${BREAKPOINTS.find((b) => b.key === bp)!.label.toLowerCase()} and smaller. Highlighted controls are overridden on this device.`}</p>
      {container === 'grid' && <><div className="grp">Layout</div><div className="sgrid">{num({ k: 'columns', label: 'Columns', min: 1, max: 6, step: 1 })}{num({ k: 'gap', label: 'Gap' })}</div></>}
      {container === 'flex' && <><div className="grp">Layout</div><div className="sgrid">
        {sel({ k: 'direction', label: 'Direction', opts: [['row', 'Row'], ['column', 'Column']] })}{sel({ k: 'wrap', label: 'Wrap', opts: [['true', 'Wrap'], ['false', 'No wrap']] })}
        {sel({ k: 'align', label: 'Align', opts: [['start', 'Start'], ['center', 'Centre'], ['end', 'End'], ['stretch', 'Stretch']] })}{sel({ k: 'justify', label: 'Justify', opts: [['start', 'Start'], ['center', 'Centre'], ['end', 'End'], ['between', 'Spread']] })}{num({ k: 'gap', label: 'Gap' })}</div></>}
      <div className="grp">Spacing (px)</div>
      <div className="sgrid">{num({ k: 'pt', label: 'Padding top' })}{num({ k: 'pb', label: 'Padding bottom' })}{num({ k: 'pl', label: 'Padding left' })}{num({ k: 'pr', label: 'Padding right' })}{num({ k: 'mt', label: 'Margin top', min: -200 })}{num({ k: 'mb', label: 'Margin bottom', min: -200 })}</div>
      <div className="grp">Size</div>
      <div className="sgrid">{num({ k: 'maxWidth', label: 'Max width', min: 120, max: 2400, step: 20 })}{num({ k: 'minHeight', label: 'Min height', max: 1600, step: 20 })}{sel({ k: 'width', label: 'Width', opts: [['auto', 'Auto'], ['full', 'Full'], ['half', 'Half'], ['third', 'Third']] })}</div>
      <div className="grp">Text</div>
      <div className="sgrid">{sel({ k: 'textAlign', label: 'Align', opts: [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']] })}{num({ k: 'fontSize', label: 'Font size', min: 10, max: 160, step: 1 })}{sel({ k: 'weight', label: 'Weight', opts: [['400', 'Regular'], ['500', 'Medium'], ['600', 'Semibold'], ['700', 'Bold'], ['800', 'Extra bold']] })}</div>
      <div className="grp">Colours</div>
      <ColorPick label="Text colour" v={String(own.color ?? '')} set={(v) => setStyle('color', v)} />
      <ColorPick label="Background" v={String(own.bg ?? '')} set={(v) => setStyle('bg', v)} />
      <div className="grp">Border and effects</div>
      <div className="sgrid">{num({ k: 'radius', label: 'Corner radius', max: 200, step: 2 })}{num({ k: 'border', label: 'Border width', max: 20, step: 1 })}{sel({ k: 'shadow', label: 'Shadow', opts: [['none', 'None'], ['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']] })}{num({ k: 'opacity', label: 'Opacity %', max: 100, step: 5 })}</div>
      {'border' in own && <ColorPick label="Border colour" v={String(own.borderColor ?? '')} set={(v) => setStyle('borderColor', v)} />}
      <div className="grp">Visibility</div>
      <label className="row"><input type="checkbox" style={{ width: 'auto' }} checked={own.hide === true} onChange={(e) => setStyle('hide', e.target.checked || undefined)} /> Hide on {BREAKPOINTS.find((b) => b.key === bp)!.label.toLowerCase()}{bp !== 's' ? ' and smaller' : ''}</label>
    </div>
  );
}
