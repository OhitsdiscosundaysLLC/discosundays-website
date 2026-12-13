'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PageDoc } from '@/lib/cms/public';
import type { Seg } from '@/lib/cms/segments';
import { BLOCKS, newSectionId } from '@/lib/cms/blocks';
import { MediaPicker } from './MediaLibrary';
import BuilderPanel, { reId, type Service } from './BuilderPanel';
import { newBuilderSegId, type BNode, type BP } from '@/lib/builder/schema';
import type { Issue } from '@/lib/builder/render';
import { api, Confirm, fmtDate, Modal, StatusPill, useToast } from './ui';
import StylePanel, { type StyleInfo } from './StylePanel';

type Meta = { path: string; lang: string; status: string; origin: string; hasDraft: boolean; hasFile: boolean; publishedAt: string | null; updatedAt: string | null; doc: PageDoc; translation: { path: string; exists: boolean } };
type Info = { tag: string; text: string; html: string; textEditable: boolean; href: string | null; newTab: boolean; linkText: string; isImg: boolean; isVideo: boolean; poster: string; isEmbed: boolean; src: string; alt: string; objPos: string; bg: string; hasBg: boolean; isRoot: boolean; placeholder: string | null; value: string | null; style?: StyleInfo; hideM?: boolean; hideD?: boolean };
const WIDTHS = { desktop: 1280, laptop: 1024, tablet: 820, mobile: 390, small: 360 } as const;
const DEV_BP: Record<keyof typeof WIDTHS, BP> = { desktop: 'base', laptop: 'l', tablet: 't', mobile: 'm', small: 's' };
type BuilderInfo = { enabled: boolean; services: Service[]; templates: { id: string; family: string; label: string; desc: string }[] };
const REGION_LABEL: Record<string, string> = { top: 'Top of page', main: 'Page sections', after: 'After the page content' };
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

export function cloneSection(seg: Seg, key = 'copy'): Seg {
  if (seg.tree) return { ...seg, id: newBuilderSegId(), tree: reId(seg.tree), hidden: false };
  const core = seg.id.replace(/^shopify-section-/, '');
  const fresh = newSectionId((core.split('__').pop() || key).replace(/_[A-Za-z0-9]{4,6}$/, '').slice(0, 30));
  return { ...seg, id: `shopify-section-${fresh}`, html: seg.html.split(core).join(fresh), hidden: false };
}

export default function Editor({ path, perms, builder = false }: { path: string; perms: string[]; builder?: boolean }) {
  const toast = useToast();
  const [meta, setMeta] = useState<Meta | null>(null);
  const [doc, setDoc] = useState<PageDoc | null>(null);
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [dirty, setDirty] = useState(false);
  const [device, setDevice] = useState<keyof typeof WIDTHS>('desktop');
  const [frameKey, setFrameKey] = useState(0);
  const [selSeg, setSelSeg] = useState<string | null>(null);
  const [info, setInfo] = useState<Info | null>(null);
  const [modal, setModal] = useState<null | 'settings' | 'versions' | 'add' | 'html' | 'publish' | 'move' | 'delete' | 'discard' | { pick: 'img' | 'bg' | 'video' | 'poster' | 'og' }>(null);
  const [addAt, setAddAt] = useState<{ region: string; after: string | null }>({ region: 'main', after: null });
  const [htmlSeg, setHtmlSeg] = useState<string | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const docRef = useRef<PageDoc | null>(null);
  const saveTimer = useRef<number>(0);
  const scrollY = useRef(0);
  const undoStack = useRef<{ seg: string; html: string; t: number }[]>([]);
  const [undoCount, setUndoCount] = useState(0);
  docRef.current = doc;
  const can = (p: string) => perms.includes(p);
  // ---- visual builder state
  const [bInfo, setBInfo] = useState<BuilderInfo | null>(null);
  const [selB, setSelB] = useState<string | null>(null);
  const [issues, setIssues] = useState<Record<string, Issue[]>>({});
  const renderTimer = useRef<number>(0);
  useEffect(() => { api<BuilderInfo>('/api/admin/builder').then(setBInfo).catch(() => setBInfo({ enabled: false, services: [], templates: [] })); }, []);
  const builderOn = builder && !!bInfo?.enabled;

  const load = useCallback(async () => {
    try { const m = await api<Meta>(`/api/admin/pages/item?path=${encodeURIComponent(path)}`); setMeta(m); setDoc(m.doc); setDirty(false); } catch (e) { setErr((e as Error).message); }
  }, [path]);
  useEffect(() => { load(); }, [load]);

  const save = useCallback(async (d = docRef.current) => {
    if (!d) return;
    clearTimeout(saveTimer.current);
    setSaving('saving');
    try { await api(`/api/admin/pages/item?path=${encodeURIComponent(path)}`, { method: 'PUT', body: { doc: d } }); setSaving('saved'); setDirty(false); setMeta((m) => (m ? { ...m, hasDraft: true } : m)); }
    catch (e) { setSaving('error'); toast((e as Error).message, true); throw e; }
  }, [path, toast]);
  const queueSave = useCallback(() => { setDirty(true); clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => save(), 1200); }, [save]);
  useEffect(() => { const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); } }; addEventListener('beforeunload', h); return () => removeEventListener('beforeunload', h); }, [dirty]);

  // structural change: save now and reload the frame (keeping the scroll position)
  const restructure = useCallback(async (next: PageDoc) => {
    setDoc(next);
    frame.current?.contentWindow?.postMessage({ source: 'ds-admin', type: 'getScroll' }, '*');
    await save(next);
    setFrameKey((k) => k + 1);
  }, [save]);

  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      const m = ev.data || {};
      if (m.source !== 'ds-frame' || ev.source !== frame.current?.contentWindow) return;
      if (m.type === 'ready') { frame.current?.contentWindow?.postMessage({ source: 'ds-admin', type: 'setScroll', y: scrollY.current }, '*'); }
      if (m.type === 'scroll') scrollY.current = m.y || 0;
      if (m.type === 'select') { setSelSeg(m.seg || null); setInfo(m.info || null); if (m.info?.builder) setSelB(m.info.bid || null); }
      if (m.type === 'global') toast(`The ${m.which} is shared by every page. Edit it in Navigation.`);
      if (m.type === 'change' && m.seg && !docRef.current?.segments.find((x) => x.id === m.seg)?.tree) {
        const prev = docRef.current?.segments.find((x) => x.id === m.seg)?.html;
        const top = undoStack.current[undoStack.current.length - 1];
        // a slider drag sends many small changes: keep them as one undo step
        if (prev != null && prev !== m.html && !(top && top.seg === m.seg && Date.now() - top.t < 900 && (top.t = Date.now()))) { undoStack.current.push({ seg: m.seg, html: prev, t: Date.now() }); if (undoStack.current.length > 100) undoStack.current.shift(); setUndoCount(undoStack.current.length); }
        setDoc((d) => (d ? { ...d, segments: d.segments.map((s) => (s.id === m.seg ? { ...s, html: m.html } : s)) } : d));
        queueSave();
      }
    };
    addEventListener('message', onMsg);
    return () => removeEventListener('message', onMsg);
  }, [queueSave, toast]);

  const send = (op: string, value?: unknown, extra: Record<string, unknown> = {}) => frame.current?.contentWindow?.postMessage({ source: 'ds-admin', op, value, ...extra }, '*');
  const post = (msg: Record<string, unknown>) => frame.current?.contentWindow?.postMessage({ source: 'ds-admin', ...msg }, '*');
  /** Builder edit: update the tree, re-render on the server for the preview, then save the draft (which re-renders again). */
  const changeTree = (segId: string, tree: BNode) => {
    setDoc((d) => (d ? { ...d, segments: d.segments.map((s) => (s.id === segId ? { ...s, tree } : s)) } : d));
    docRef.current = docRef.current && { ...docRef.current, segments: docRef.current.segments.map((s) => (s.id === segId ? { ...s, tree } : s)) };
    setDirty(true); setSaving('idle');
    clearTimeout(renderTimer.current);
    renderTimer.current = window.setTimeout(async () => {
      try {
        const r = await api<{ html: string; issues: Issue[] }>('/api/admin/builder', { body: { action: 'render', segId, tree, lang: meta?.lang } });
        if (r.html) post({ type: 'replaceSeg', seg: segId, html: r.html });
        setIssues((x) => ({ ...x, [segId]: r.issues }));
        queueSave();
      } catch (e) { toast((e as Error).message, true); }
    }, 350);
  };
  const selectNode = (segId: string, id: string | null) => { setSelB(id); if (id) post({ type: 'selectB', bid: id }); else post({ type: 'scrollTo', seg: segId }); };
  const segs = doc?.segments || [];
  const sections = segs.filter((s) => s.kind === 'section');
  const regionsOrder = ['top', 'main', 'after'];

  const updateSegs = (fn: (s: Seg[]) => Seg[]) => doc && restructure({ ...doc, segments: fn(doc.segments) });
  /** Undo the last change made inside a section (text, links, images, styles…). Section moves and deletions are undone from History. */
  const undo = () => {
    const last = undoStack.current.pop(); setUndoCount(undoStack.current.length);
    if (!last || !doc) return;
    setInfo(null);
    restructure({ ...doc, segments: doc.segments.map((x) => (x.id === last.seg ? { ...x, html: last.html } : x)) });
  };
  const move = (id: string, beforeId: string | null) => updateSegs((all) => {
    const s = all.find((x) => x.id === id)!; const rest = all.filter((x) => x.id !== id);
    if (beforeId == null) { const lastIdx = rest.map((x) => x.region === s.region && x.kind === 'section').lastIndexOf(true); rest.splice(lastIdx + 1, 0, s); return rest; }
    const t = rest.findIndex((x) => x.id === beforeId); rest.splice(t, 0, s); return rest;
  });
  const insertSection = (seg: Seg) => updateSegs((all) => {
    const out = [...all];
    let i = addAt.after ? out.findIndex((x) => x.id === addAt.after) + 1 : -1;
    if (i <= 0) { const regionIdx = out.map((x) => x.region === addAt.region && x.kind === 'section').lastIndexOf(true); i = regionIdx >= 0 ? regionIdx + 1 : out.findIndex((x) => x.region === 'main-close'); }
    out.splice(i, 0, { ...seg, region: addAt.region as Seg['region'] });
    return out;
  });

  const [dragId, setDragId] = useState<string | null>(null); const [overId, setOverId] = useState<string | null>(null);
  const action = async (a: string, extra: Record<string, unknown> = {}) => {
    try {
      if (dirty) await save();
      const r = await api<{ path?: string }>(`/api/admin/pages/item?path=${encodeURIComponent(path)}`, { body: { action: a, ...extra } });
      toast(a === 'publish' ? 'Published — the live page now shows these changes.' : 'Done.');
      if (r.path && r.path !== path) location.href = `/admin/edit?path=${encodeURIComponent(r.path)}`;
      else { await load(); setFrameKey((k) => k + 1); }
    } catch (e) { toast((e as Error).message, true); }
  };

  if (err) return <div className="main"><p className="err">{err}</p><a href="/admin/pages">← Pages</a></div>;
  if (!meta || !doc) return <div className="main">Loading editor…</div>;
  const frameSrc = `/api/admin/pages/frame?path=${encodeURIComponent(path)}&k=${frameKey}`;
  const selected = sections.find((s) => s.id === selSeg);

  return (
    <div className="ed">
      {/* ---- sections ---- */}
      <div className="col">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}><a href="/admin/pages">← Pages</a><span className="sub">{meta.lang === 'es' ? 'Español' : 'English'}</span></div>
        <h2 style={{ marginBottom: 2 }}>{decode(doc.title)}</h2>
        <div className="sub" style={{ wordBreak: 'break-all', marginBottom: 6 }}>{path}</div>
        <StatusPill status={meta.status} hasDraft={meta.hasDraft || dirty} />
        <div className="grp">Shared header</div>
        <div className="seg" style={{ cursor: 'default' }}><span className="lbl">Site header &amp; menu</span><a className="ic" href={`/admin/navigation?lang=${meta.lang}`} title="Edit in Navigation">↗</a></div>
        {regionsOrder.map((region) => {
          const list = sections.filter((s) => s.region === region);
          if (!list.length && region !== 'main') return null;
          return (
            <div key={region}>
              <div className="grp">{REGION_LABEL[region]}</div>
              {list.map((s) => (
                <div key={s.id} draggable className={`seg ${selSeg === s.id ? 'sel' : ''} ${s.hidden ? 'hid' : ''} ${overId === s.id ? 'drop' : ''}`}
                  onDragStart={() => setDragId(s.id)} onDragEnd={() => { setDragId(null); setOverId(null); }}
                  onDragOver={(e) => { const d = sections.find((x) => x.id === dragId); if (d && d.region === s.region) { e.preventDefault(); setOverId(s.id); } }}
                  onDrop={(e) => { e.preventDefault(); if (dragId && dragId !== s.id) move(dragId, s.id); setOverId(null); }}
                  onClick={() => { setSelSeg(s.id); send('', undefined, { type: 'scrollTo', seg: s.id }); send('', undefined, { type: 'selectSeg', seg: s.id }); }}>
                  <span title="Drag to reorder" style={{ color: 'var(--mut)' }}>⋮⋮</span>
                  <span className="lbl" title={s.label}>{decode(s.label || s.id)}</span>
                  <button className="ic" title={s.hidden ? 'Show this section' : 'Hide this section'} onClick={(e) => { e.stopPropagation(); updateSegs((all) => all.map((x) => (x.id === s.id ? { ...x, hidden: !x.hidden } : x))); }}>{s.hidden ? '◌' : '●'}</button>
                  <button className="ic" title="Duplicate" onClick={(e) => { e.stopPropagation(); updateSegs((all) => { const i = all.findIndex((x) => x.id === s.id); const c = cloneSection(s); c.label = (s.label || '') + ' (copy)'; const o = [...all]; o.splice(i + 1, 0, c); return o; }); }}>⧉</button>
                  {s.tree ? <span className="ic" title="Visual builder section" aria-label="Visual builder section">◆</span> : <button className="ic" title="Edit HTML" onClick={(e) => { e.stopPropagation(); setHtmlSeg(s.id); setModal('html'); }}>‹›</button>}
                  <button className="ic" title="Delete section" onClick={(e) => { e.stopPropagation(); setSelSeg(s.id); setModal('delete'); }}>🗑</button>
                </div>))}
              <div className="seg" style={{ borderStyle: 'dashed', cursor: 'default' }}
                onDragOver={(e) => { const d = sections.find((x) => x.id === dragId); if (d && d.region === region) e.preventDefault(); }}
                onDrop={(e) => { e.preventDefault(); if (dragId) move(dragId, null); }}>
                <button className="btn sm" style={{ width: '100%' }} onClick={() => { setAddAt({ region, after: selSeg && sections.find((x) => x.id === selSeg)?.region === region ? selSeg : null }); setModal('add'); }}>＋ Add section{selSeg && selected?.region === region ? ' after selected' : ''}</button>
              </div>
            </div>);
        })}
        <div className="grp">Shared footer</div>
        <div className="seg" style={{ cursor: 'default' }}><span className="lbl">Reviews, footer &amp; contact</span><a className="ic" href={`/admin/navigation?lang=${meta.lang}&part=footer`} title="Edit in Navigation">↗</a></div>
        <p className="sub" style={{ marginTop: 12 }}>Click anything in the page to edit it. Double-click text to type directly. Drag sections to reorder them.</p>
      </div>

      {/* ---- page ---- */}
      <div className="stage">
        <div className="bar">
          {(Object.keys(WIDTHS) as (keyof typeof WIDTHS)[]).map((d) => <button key={d} className={`btn sm ${device === d ? 'pri' : ''}`} onClick={() => setDevice(d)}>{d[0].toUpperCase() + d.slice(1)}</button>)}
          <span className="sub grow" style={{ textAlign: 'center' }}>{saving === 'saving' ? 'Saving draft…' : saving === 'saved' ? 'Draft saved' : saving === 'error' ? 'Not saved — retry' : dirty ? 'Unsaved changes' : meta.hasDraft ? 'Draft not yet published' : 'No unpublished changes'}</span>
          <button className="btn sm" onClick={() => setModal('settings')}>Page settings &amp; SEO</button>
          <button className="btn sm" disabled={!undoCount} title="Undo the last change in the page" onClick={undo}>↶ Undo</button>
          <button className="btn sm" onClick={() => setModal('versions')}>History</button>
          <button className="btn sm" onClick={async () => { if (dirty) await save(); window.open(`/cms-preview?path=${encodeURIComponent(path)}`, '_blank'); }}>Preview</button>
          {meta.hasDraft && <button className="btn sm" onClick={() => setModal('discard')}>Discard draft</button>}
          {can('content.publish') && <button className="btn sm pri" onClick={() => setModal('publish')}>Publish</button>}
        </div>
        <div className="frame">
          <iframe ref={frame} key={frameKey} src={frameSrc} title="Page editor" style={{ width: WIDTHS[device], maxWidth: '100%', minHeight: '100%' }} />
        </div>
      </div>

      {/* ---- inspector ---- */}
      <div className="col r">
        {selected?.tree ? (builderOn
          ? <><div className="grp">Section</div><label className="f"><span>Name in this list</span><input defaultValue={selected.label} key={selected.id} onBlur={(e) => e.target.value !== selected.label && updateSegs((all) => all.map((x) => (x.id === selSeg ? { ...x, label: e.target.value } : x)))} /></label>
            <BuilderPanel key={selected.id} tree={selected.tree} selected={selB} onSelect={(id) => selectNode(selected.id, id)} onChange={(t) => changeTree(selected.id, t)} services={bInfo?.services || []} issues={issues[selected.id] || []} bp={DEV_BP[device]} setBp={(b) => setDevice((Object.keys(DEV_BP) as (keyof typeof WIDTHS)[]).find((k) => DEV_BP[k] === b) || 'desktop')} lang={meta.lang} /></>
          : <p className="sub">This section was made with the visual builder, which is not enabled on this environment. You can still move, hide or delete it.</p>)
          : <Inspector phoneView={device === 'mobile' || device === 'small'} info={info} send={send} onPick={(k) => setModal({ pick: k })} selected={selected} onRename={(label) => updateSegs((all) => all.map((x) => (x.id === selSeg ? { ...x, label } : x)))} />}
        <div className="grp">Page</div>
        <div className="sub">Last saved {fmtDate(meta.updatedAt)} · published {fmtDate(meta.publishedAt)}</div>
        <div className="row" style={{ marginTop: 8 }}>
          {meta.translation.exists ? <a className="btn sm" href={`/admin/edit?path=${encodeURIComponent(meta.translation.path)}`}>{meta.lang === 'es' ? 'English version' : 'Spanish version'}</a>
            : <button className="btn sm" onClick={() => action('translate')}>Create {meta.lang === 'es' ? 'English' : 'Spanish'} version</button>}
          {can('content.publish') && meta.status === 'live' && <button className="btn sm" onClick={() => action('unpublish')}>Unpublish</button>}
          {can('content.publish') && meta.status === 'unpublished' && <button className="btn sm" onClick={() => action('republish')}>Republish</button>}
          {can('content.publish') && <button className="btn sm" onClick={() => setModal('move')}>Change URL</button>}
          <a className="btn sm" href={path.replace(/\?page=(\d+)$/, '?page=$1')} target="_blank" rel="noreferrer">View live</a>
        </div>
      </div>

      {modal === 'settings' && <PageSettings doc={doc} perms={perms} onClose={() => setModal(null)} onSave={async (d) => { await restructure(d); setModal(null); toast('Settings saved to the draft. Publish to apply them.'); }} onPickOg={() => setModal({ pick: 'og' })} />}
      {modal === 'versions' && <Versions path={path} onClose={() => setModal(null)} onRestore={async (id) => { await action('restore-version', { version: id }); setModal(null); }} />}
      {modal === 'add' && <AddSection lang={meta.lang as 'en' | 'es'} templates={builderOn ? bInfo!.templates : []} onClose={() => setModal(null)} onInsert={(seg) => { insertSection(seg); setModal(null); if (seg.tree) { setSelSeg(seg.id); setSelB(seg.tree.id); } }} />}
      {modal === 'html' && htmlSeg && <HtmlEdit seg={segs.find((s) => s.id === htmlSeg)!} onClose={() => setModal(null)} onSave={(html) => { updateSegs((all) => all.map((x) => (x.id === htmlSeg ? { ...x, html } : x))); setModal(null); }} />}
      {modal === 'publish' && <PublishDialog onClose={() => setModal(null)} onPublish={(note) => action('publish', { note })} status={meta.status} />}
      {modal === 'move' && <MoveDialog path={path} onClose={() => setModal(null)} onMove={(to) => action('move', { to })} />}
      {modal === 'discard' && <Confirm title="Discard draft" message="Throw away all changes since the last publish? The live page is not affected." okLabel="Discard changes" onClose={() => setModal(null)} onConfirm={() => action('discard')} />}
      {modal === 'delete' && selSeg && <Confirm title="Delete section" message={<p>Remove <b>{decode(selected?.label || selSeg)}</b> from this page? You can undo it from History until you publish, and earlier published versions keep it.</p>} okLabel="Delete section" onClose={() => setModal(null)} onConfirm={() => { updateSegs((all) => all.filter((x) => x.id !== selSeg)); setSelSeg(null); setInfo(null); }} />}
      {modal && typeof modal === 'object' && 'pick' in modal && (
        <MediaPicker kind={modal.pick === 'video' ? 'video' : 'image'} onClose={() => setModal(null)} onPick={(url) => {
          if (modal.pick === 'og') { setDoc((d) => d && { ...d, og: { ...d.og, image: url } }); setModal('settings'); return; }
          send(modal.pick === 'img' ? 'img' : modal.pick === 'bg' ? 'bg' : modal.pick === 'video' ? 'video' : 'poster', url); setModal(null);
        }} />)}
    </div>
  );
}

export function Inspector({ info, send, onPick, selected, onRename, phoneView = false }: { phoneView?: boolean; info: Info | null; send: (op: string, v?: unknown, extra?: Record<string, unknown>) => void; onPick: (k: 'img' | 'bg' | 'video' | 'poster') => void; selected?: Seg; onRename: (l: string) => void }) {
  const [text, setText] = useState(''); const [href, setHref] = useState(''); const [linkText, setLinkText] = useState(''); const [alt, setAlt] = useState(''); const [embed, setEmbed] = useState(''); const [ph, setPh] = useState(''); const [label, setLabel] = useState('');
  useEffect(() => { setText(info?.text || ''); setHref(info?.href || ''); setLinkText(info?.linkText || ''); setAlt(info?.alt || ''); setEmbed(info?.src || ''); setPh(info?.placeholder || ''); }, [info]);
  useEffect(() => { setLabel(selected?.label || ''); }, [selected]);
  const ytEmbed = (u: string) => { const m = /(?:youtu\.be\/|v=|embed\/)([\w-]{11})/.exec(u); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : u; };
  return (
    <div>
      {selected && <><div className="grp">Section</div>
        <label className="f"><span>Name in this list</span><input value={label} onChange={(e) => setLabel(e.target.value)} onBlur={() => label !== selected.label && onRename(label)} /></label></>}
      <div className="grp">Selected element</div>
      {!info ? <p className="sub">Click an element in the page: text, a button, an image, a video…</p> : <>
        <div className="row" style={{ marginBottom: 8 }}><span className="pill">{info.isRoot ? 'whole section' : info.tag}</span>{!info.isRoot && <><button className="btn sm" onClick={() => send('parent')}>Select parent</button><button className="btn sm" onClick={() => send('root')}>Whole section</button></>}</div>
        {info.textEditable && info.text && <>
          <label className="f"><span>Text {info.html !== info.text && /<[a-z]/i.test(info.html) ? '(formatting kept when you type in the page)' : ''}</span><textarea value={text} onChange={(e) => setText(e.target.value)} style={{ fontFamily: 'inherit', minHeight: 70 }} /></label>
          <div className="row" style={{ marginBottom: 10 }}><button className="btn sm pri" onClick={() => send('text', text, { plain: true })}>Apply text</button><button className="btn sm" onClick={() => send('editText')}>Type in the page</button></div></>}
        {info.href !== null && <>
          <label className="f"><span>Link destination</span><input value={href} onChange={(e) => setHref(e.target.value)} placeholder="/pages/services or https://…" list="ds-links" /></label>
          {info.linkText !== undefined && info.tag !== 'img' && <label className="f"><span>Button / link label</span><input value={linkText} onChange={(e) => setLinkText(e.target.value)} /></label>}
          <label className="row" style={{ marginBottom: 8 }}><input type="checkbox" style={{ width: 'auto' }} checked={info.newTab} onChange={(e) => send('newTab', e.target.checked)} /> Open in a new tab</label>
          <div className="row" style={{ marginBottom: 10 }}><button className="btn sm pri" onClick={() => { send('href', href.trim()); if (linkText && linkText !== info.linkText) send('linkText', linkText); }}>Apply link</button>{href && /^https?:/.test(href) && <a className="btn sm" href={href} target="_blank" rel="noreferrer">Test</a>}</div></>}
        {info.isImg && <>
          {info.src && <img src={info.src} alt="" style={{ width: '100%', borderRadius: 8, marginBottom: 8, background: '#222' }} />}
          <div className="row" style={{ marginBottom: 8 }}><button className="btn sm pri" onClick={() => onPick('img')}>Replace image</button></div>
          <label className="f"><span>Alt text (describes the image for screen readers and search engines)</span><input value={alt} onChange={(e) => setAlt(e.target.value)} onBlur={() => alt !== info.alt && send('alt', alt)} /></label>
          <label className="f"><span>Image position (crop focus)</span><select value={info.objPos || ''} onChange={(e) => send('objPos', e.target.value)}><option value="">Theme default</option><option value="center">Centre</option><option value="top">Top</option><option value="bottom">Bottom</option><option value="left">Left</option><option value="right">Right</option></select></label></>}
        {info.hasBg && !info.isImg && <>
          <div className="grp">Background image</div>
          <div style={{ height: 80, borderRadius: 8, background: `#222 url("${info.bg}") center/cover`, marginBottom: 8 }} />
          <button className="btn sm pri" onClick={() => onPick('bg')}>Replace background</button></>}
        {info.isVideo && <><div className="grp">Video</div><p className="sub" style={{ wordBreak: 'break-all' }}>{info.src}</p><div className="row"><button className="btn sm pri" onClick={() => onPick('video')}>Replace video</button><button className="btn sm" onClick={() => onPick('poster')}>Replace poster image</button></div></>}
        {info.isEmbed && <><label className="f"><span>Embedded video / map URL (YouTube links are converted)</span><input value={embed} onChange={(e) => setEmbed(e.target.value)} /></label><button className="btn sm pri" onClick={() => send('embed', ytEmbed(embed.trim()))}>Apply</button></>}
        {info.placeholder !== null && <label className="f"><span>Form field placeholder</span><input value={ph} onChange={(e) => setPh(e.target.value)} onBlur={() => send('placeholder', ph)} /></label>}
        {!info.isRoot && <>
          <div className="grp">Element</div>
          <div className="row"><button className="btn sm" onClick={() => send('up')}>Move up</button><button className="btn sm" onClick={() => send('down')}>Move down</button><button className="btn sm" onClick={() => send('duplicate')}>Duplicate</button><button className="btn sm bad" onClick={() => send('remove')}>Remove</button></div>
          <p className="sub" style={{ marginTop: 6 }}>Duplicate a card, gallery item, testimonial or list item to add another one like it.</p></>}
        <StylePanel style={info.style} tag={info.tag} isImg={info.isImg} isRoot={info.isRoot} hideM={!!info.hideM} hideD={!!info.hideD} phoneView={phoneView} send={send} />
      </>}
      <LinkSuggestions />
    </div>
  );
}

function LinkSuggestions() {
  const [opts, setOpts] = useState<{ value: string; label: string }[]>([]);
  useEffect(() => { api<{ suggestions: { value: string; label: string }[] }>('/api/admin/links?suggest=1').then((r) => setOpts(r.suggestions)).catch(() => {}); }, []);
  return <datalist id="ds-links">{opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</datalist>;
}

function PageSettings({ doc, perms, onClose, onSave, onPickOg }: { doc: PageDoc; perms: string[]; onClose: () => void; onSave: (d: PageDoc) => void; onPickOg: () => void }) {
  const [d, setD] = useState<PageDoc>(structuredClone(doc));
  const [ld, setLd] = useState((doc.jsonld || []).join('\n\n---\n\n'));
  const [err, setErr] = useState('');
  const seo = perms.includes('seo.edit');
  const set = (patch: Partial<PageDoc>) => setD((x) => ({ ...x, ...patch }));
  useEffect(() => { setD((x) => ({ ...x, og: { ...x.og, image: doc.og?.image || '' } })); }, [doc.og?.image]);
  const tl = (d.title || '').length, dl = (d.description || '').length;
  return (
    <Modal title="Page settings & SEO" onClose={onClose} wide>
      <div className="grid g2">
        <div>
          <label className="f"><span>Page title (browser tab and search results) — {tl} characters{tl > 60 ? ' · may be cut off after ~60' : ''}</span><input value={d.title} onChange={(e) => set({ title: e.target.value })} disabled={!seo} /></label>
          <label className="f"><span>Meta description — {dl} characters{dl === 0 ? ' · missing' : dl > 160 ? ' · may be cut off after ~160' : ''}</span><textarea style={{ fontFamily: 'inherit' }} value={d.description} onChange={(e) => set({ description: e.target.value })} disabled={!seo} /></label>
          <label className="f"><span>Canonical URL (leave as the page URL unless this page duplicates another)</span><input value={d.canonical || ''} onChange={(e) => set({ canonical: e.target.value || null })} disabled={!seo} /></label>
          <label className="row" style={{ marginBottom: 8 }}><input type="checkbox" style={{ width: 'auto' }} checked={!!d.seo?.noindex} onChange={(e) => set({ seo: { ...d.seo, noindex: e.target.checked } })} disabled={!seo} /> Hide from search engines (noindex)</label>
          <label className="row" style={{ marginBottom: 8 }}><input type="checkbox" style={{ width: 'auto' }} checked={d.seo?.sitemap !== false} onChange={(e) => set({ seo: { ...d.seo, sitemap: e.target.checked } })} disabled={!seo} /> Include in sitemap.xml</label>
        </div>
        <div>
          <label className="f"><span>Social sharing title (Open Graph)</span><input value={d.og?.title || ''} onChange={(e) => set({ og: { ...d.og, title: e.target.value } })} disabled={!seo} /></label>
          <label className="f"><span>Social sharing description</span><textarea style={{ fontFamily: 'inherit' }} value={d.og?.description || ''} onChange={(e) => set({ og: { ...d.og, description: e.target.value } })} disabled={!seo} /></label>
          <label className="f"><span>Social sharing image</span></label>
          <div className="row" style={{ marginBottom: 10 }}>{d.og?.image && <img src={d.og.image} alt="" style={{ height: 60, borderRadius: 6 }} />}<button className="btn sm" onClick={onPickOg} disabled={!seo}>Choose image</button></div>
        </div>
      </div>
      <label className="f"><span>Structured data (JSON-LD). Separate several blocks with a line containing ---</span><textarea value={ld} onChange={(e) => setLd(e.target.value)} style={{ minHeight: 120 }} disabled={!seo} /></label>
      {err && <p className="err">{err}</p>}
      {!seo && <p className="sub">Your role can view these settings; an admin changes them.</p>}
      <div className="row" style={{ justifyContent: 'flex-end' }}><button className="btn" onClick={onClose}>Cancel</button>
        <button className="btn pri" disabled={!seo} onClick={() => {
          const blocks = ld.split(/\n\s*---\s*\n/).map((x) => x.trim()).filter(Boolean);
          for (const b of blocks) { try { JSON.parse(b); } catch { return setErr('One structured-data block is not valid JSON.'); } }
          onSave({ ...d, jsonld: blocks, twitter: { ...d.twitter, title: d.og?.title || d.title, description: d.og?.description || d.description } });
        }}>Save to draft</button></div>
    </Modal>
  );
}

function Versions({ path, onClose, onRestore }: { path: string; onClose: () => void; onRestore: (id: number) => void }) {
  const [v, setV] = useState<{ id: number; note: string; created_at: string; email: string | null }[] | null>(null);
  useEffect(() => { api<{ versions: typeof v }>(`/api/admin/pages/versions?path=${encodeURIComponent(path)}`).then((r) => setV(r.versions)); }, [path]);
  return (
    <Modal title="History" onClose={onClose}>
      <p className="sub">Every publish is saved. Restoring puts that version into the draft; publish it to make it live.</p>
      {!v ? 'Loading…' : !v.length ? <p className="sub">No published versions yet. The original page is kept until the first publish.</p> :
        <table className="t"><tbody>{v.map((x) => <tr key={x.id}><td>{fmtDate(x.created_at)}</td><td>{x.note}</td><td className="sub">{x.email}</td><td><div className="row"><a className="btn sm" href={`/cms-preview?path=${encodeURIComponent(path)}&version=${x.id}`} target="_blank" rel="noreferrer">Preview</a><button className="btn sm" onClick={() => onRestore(x.id)}>Restore to draft</button></div></td></tr>)}</tbody></table>}
    </Modal>
  );
}

function AddSection({ lang, onClose, onInsert, templates }: { lang: 'en' | 'es'; onClose: () => void; onInsert: (s: Seg) => void; templates: BuilderInfo['templates'] }) {
  const [busy, setBusy] = useState('');
  const [lib, setLib] = useState<{ sections: { path: string; title: string; id: string; label: string }[] } | null>(null);
  const [qs, setQs] = useState('');
  useEffect(() => { api<typeof lib>(`/api/admin/pages/library?lang=${lang}`).then(setLib); }, [lang]);
  const list = useMemo(() => (lib?.sections || []).filter((s) => !qs || (s.label + ' ' + s.title + ' ' + s.path).toLowerCase().includes(qs.toLowerCase())).slice(0, 200), [lib, qs]);
  return (
    <Modal title="Add a section" onClose={onClose} wide>
      {templates.length > 0 && <><h3>Visual builder sections <span className="pill">new</span></h3>
        <p className="sub">Fully editable: add, move and style every element, with settings per device.</p>
        <div className="grid g3" style={{ marginBottom: 16 }}>{templates.map((t) => (
          <button key={t.id} className="card" disabled={!!busy} style={{ textAlign: 'left', cursor: 'pointer', color: 'inherit' }} onClick={async () => { setBusy(t.id); try { const r = await api<{ seg: Seg }>('/api/admin/builder', { body: { action: 'template', id: t.id, lang } }); onInsert(r.seg); } finally { setBusy(''); } }}>
            <span className="sub">{t.family}</span><br /><b>{busy === t.id ? 'Adding…' : t.label}</b><div className="sub">{t.desc}</div></button>))}</div></>}
      <h3>Starter sections (in the site's style)</h3>
      <div className="grid g3" style={{ marginBottom: 16 }}>{BLOCKS.map((b) => (
        <button key={b.key} className="card" style={{ textAlign: 'left', cursor: 'pointer', color: 'inherit' }} onClick={() => { const id = newSectionId(b.key); onInsert({ id: `shopify-section-${id}`, kind: 'section', region: 'main', label: b.label, html: b.html(id, lang) }); }}>
          <b>{b.label}</b><div className="sub">{b.description}</div></button>))}</div>
      <h3>Copy a section from any page</h3>
      <input placeholder="Search sections (e.g. testimonials, booking, gallery)" value={qs} onChange={(e) => setQs(e.target.value)} style={{ marginBottom: 8 }} />
      {!lib ? 'Loading…' : <table className="t"><tbody>{list.map((s) => <tr key={s.path + s.id}><td>{decode(s.label)}</td><td className="sub">{decode(s.title)} · {s.path}</td><td><button className="btn sm" onClick={async () => { const r = await api<{ html: string }>(`/api/admin/pages/library?from=${encodeURIComponent(s.path)}&id=${encodeURIComponent(s.id)}`); onInsert(cloneSection({ id: s.id, kind: 'section', region: 'main', label: s.label, html: r.html })); }}>Insert copy</button></td></tr>)}</tbody></table>}
    </Modal>
  );
}

function HtmlEdit({ seg, onClose, onSave }: { seg: Seg; onClose: () => void; onSave: (h: string) => void }) {
  const [h, setH] = useState(seg.html);
  return (
    <Modal title={`Edit HTML — ${decode(seg.label || seg.id)}`} onClose={onClose} wide>
      <p className="sub">For changes the visual editor does not cover (icons, pricing tables, forms, embeds). Keep the outer element and its id.</p>
      <textarea value={h} onChange={(e) => setH(e.target.value)} style={{ minHeight: '55vh' }} spellCheck={false} />
      <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}><button className="btn" onClick={onClose}>Cancel</button><button className="btn pri" onClick={() => { if (!h.includes(seg.id)) { if (!confirm('The section id is missing; the theme styles for this section may stop applying. Save anyway?')) return; } onSave(h); }}>Save to draft</button></div>
    </Modal>
  );
}

function PublishDialog({ onClose, onPublish, status }: { onClose: () => void; onPublish: (note: string) => Promise<void>; status: string }) {
  const [note, setNote] = useState(''); const [busy, setBusy] = useState(false);
  return (
    <Modal title="Publish" onClose={onClose}>
      <p>{status === 'live' ? 'The live page will be replaced with the draft.' : 'The page will become visible on the website.'} The previous version stays in History.</p>
      <label className="f"><span>Note for the history (optional)</span><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Updated studio photos" /></label>
      <div className="row" style={{ justifyContent: 'flex-end' }}><button className="btn" onClick={onClose}>Cancel</button><button className="btn pri" disabled={busy} onClick={async () => { setBusy(true); await onPublish(note); setBusy(false); onClose(); }}>Publish now</button></div>
    </Modal>
  );
}

function MoveDialog({ path, onClose, onMove }: { path: string; onClose: () => void; onMove: (to: string) => Promise<void> }) {
  const [to, setTo] = useState(path);
  return (
    <Modal title="Change URL" onClose={onClose}>
      <p>The page moves to the new URL. The old URL keeps working: it redirects (301) to the new one, so links and search results are not lost.</p>
      <label className="f"><span>New URL</span><input value={to} onChange={(e) => setTo(e.target.value)} /></label>
      <div className="row" style={{ justifyContent: 'flex-end' }}><button className="btn" onClick={onClose}>Cancel</button><button className="btn pri" disabled={!to || to === path} onClick={() => onMove(to)}>Move page</button></div>
    </Modal>
  );
}
