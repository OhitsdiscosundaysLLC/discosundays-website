'use client';
import { useEffect, useRef, useState } from 'react';
import { Inspector } from './Editor';
import { MediaPicker } from './MediaLibrary';
import { api, Confirm, fmtDate, useLoad, useToast } from './ui';

type Item = { label: string; href: string; children: Item[] };
type Part = { hasDraft: boolean; isOriginal: boolean; menus: Item[][]; versions: { id: number; note: string; created_at: string; email: string | null }[] };
type Data = { lang: string; header: Part; footer: Part };
const FRAME_PAGE = { en: '/products/mastering', es: '/es/products/mastering' } as const;

export default function Navigation({ perms, initialLang, initialPart }: { perms: string[]; initialLang: 'en' | 'es'; initialPart: 'header' | 'footer' }) {
  const [lang, setLang] = useState<'en' | 'es'>(initialLang);
  const [part, setPart] = useState<'header' | 'footer'>(initialPart);
  const { data, error, reload } = useLoad<Data>(`/api/admin/nav?lang=${lang}`, [lang]);
  const toast = useToast();
  const [k, setK] = useState(0);
  const [confirm, setConfirm] = useState<null | 'publish' | 'discard'>(null);
  const canEdit = perms.includes('nav.edit'); const canPub = perms.includes('content.publish');
  const p = data?.[part];
  const post = async (b: Record<string, unknown>, msg: string) => { try { await api('/api/admin/nav', { body: { kind: part, lang, ...b } }); toast(msg); reload(); setK((x) => x + 1); } catch (e) { toast((e as Error).message, true); } };
  return (
    <>
      <div className="top"><div><h1>Navigation &amp; footer</h1><div className="sub">The header menu and the footer are shared by every page of the language. Changes wait in a draft until you publish them.</div></div>
        <div className="row">
          <select value={lang} onChange={(e) => { setLang(e.target.value as 'en' | 'es'); setK((x) => x + 1); }} style={{ width: 140 }}><option value="en">English</option><option value="es">Spanish</option></select>
          <button className={`btn ${part === 'header' ? 'pri' : ''}`} onClick={() => { setPart('header'); setK((x) => x + 1); }}>Header &amp; menu</button>
          <button className={`btn ${part === 'footer' ? 'pri' : ''}`} onClick={() => { setPart('footer'); setK((x) => x + 1); }}>Footer</button>
        </div></div>
      {error && <p className="err">{error}</p>}
      {p && <div className="row" style={{ marginBottom: 12 }}>
        <span className={`pill ${p.hasDraft ? 'draft' : 'live'}`}>{p.hasDraft ? 'Draft changes not published' : p.isOriginal ? 'Original (as on the old site)' : 'Published'}</span>
        <a className="btn sm" href={`/cms-preview?path=${encodeURIComponent(lang === 'es' ? '/es' : '/')}`} target="_blank" rel="noreferrer">Preview on the home page</a>
        {canPub && <button className="btn sm pri" disabled={!p.hasDraft} onClick={() => setConfirm('publish')}>Publish {part}</button>}
        {canEdit && p.hasDraft && <button className="btn sm" onClick={() => setConfirm('discard')}>Discard draft</button>}
      </div>}
      {p && <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
        <div>
          {p.menus.map((m, i) => <MenuEditor key={`${lang}-${part}-${i}-${k}`} title={part === 'header' ? 'Main menu' : `Footer menu ${p.menus.length > 1 ? i + 1 : ''}`} items={m} allowChildren={part === 'header'} disabled={!canEdit} onSave={(items) => post({ action: 'menu', index: i, items }, 'Menu saved to the draft.')} />)}
          <VisualPart key={`${lang}-${part}-${k}`} path={FRAME_PAGE[lang]} mode={part} disabled={!canEdit} onSave={(html) => post({ action: 'html', html }, `${part === 'header' ? 'Header' : 'Footer'} saved to the draft.`)} />
        </div>
        <div className="card"><h2>History</h2>{p.versions.length ? <table className="t"><tbody>{p.versions.map((v) => <tr key={v.id}><td className="sub">{fmtDate(v.created_at)}<div>{v.note}</div></td><td>{canEdit && <button className="btn sm" onClick={() => post({ action: 'restore', version: v.id }, 'Version restored to the draft.')}>Restore</button>}</td></tr>)}</tbody></table> : <p className="sub">No published changes yet.</p>}</div>
      </div>}
      {confirm && <Confirm title={confirm === 'publish' ? `Publish the ${part}` : 'Discard draft'} danger={confirm === 'discard'} message={confirm === 'publish' ? `Every ${lang === 'es' ? 'Spanish' : 'English'} page will show the new ${part}. The previous version stays in History.` : 'Throw away the unpublished changes?'} okLabel={confirm === 'publish' ? 'Publish' : 'Discard'} onClose={() => setConfirm(null)} onConfirm={() => post({ action: confirm }, confirm === 'publish' ? 'Published to every page.' : 'Draft discarded.')} />}
    </>
  );
}

function MenuEditor({ title, items: initial, allowChildren, disabled, onSave }: { title: string; items: Item[]; allowChildren: boolean; disabled: boolean; onSave: (i: Item[]) => void }) {
  const [items, setItems] = useState<Item[]>(initial);
  const [dirty, setDirty] = useState(false);
  const upd = (fn: (x: Item[]) => Item[]) => { setItems((x) => fn(structuredClone(x))); setDirty(true); };
  const row = (it: Item, path: number[], list: Item[]) => {
    const at = path[path.length - 1];
    const parentList = (x: Item[]) => (path.length === 1 ? x : x[path[0]].children);
    return (
      <div key={path.join('-')} className="row" style={{ marginBottom: 6, paddingLeft: path.length > 1 ? 28 : 0 }}>
        <input value={it.label} disabled={disabled} onChange={(e) => upd((x) => { parentList(x)[at].label = e.target.value; return x; })} style={{ width: 220 }} placeholder="Label" />
        <input value={it.href} disabled={disabled} onChange={(e) => upd((x) => { parentList(x)[at].href = e.target.value; return x; })} className="grow" style={{ minWidth: 200 }} placeholder="/pages/... or https://..." list="ds-links3" />
        <button className="btn sm" disabled={disabled || at === 0} onClick={() => upd((x) => { const l = parentList(x); [l[at - 1], l[at]] = [l[at], l[at - 1]]; return x; })} title="Move up">↑</button>
        <button className="btn sm" disabled={disabled || at === list.length - 1} onClick={() => upd((x) => { const l = parentList(x); [l[at + 1], l[at]] = [l[at], l[at + 1]]; return x; })} title="Move down">↓</button>
        {allowChildren && path.length === 1 && <button className="btn sm" disabled={disabled} onClick={() => upd((x) => { x[at].children.push({ label: 'New item', href: '/', children: [] }); return x; })} title="Add a dropdown item">＋ sub</button>}
        <button className="btn sm bad" disabled={disabled} onClick={() => upd((x) => { parentList(x).splice(at, 1); return x; })} title="Remove">✕</button>
      </div>);
  };
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}><h2 style={{ margin: 0 }}>{title}</h2>
        <div className="row"><button className="btn sm" disabled={disabled} onClick={() => upd((x) => [...x, { label: 'New item', href: '/', children: [] }])}>Add item</button><button className="btn sm pri" disabled={disabled || !dirty} onClick={() => { onSave(items); setDirty(false); }}>Save menu to draft</button></div></div>
      {items.map((it, i) => <div key={i}>{row(it, [i], items)}{it.children.map((c, j) => row(c, [i, j], it.children))}</div>)}
      {allowChildren && <p className="sub">Items with “sub” entries become dropdown menus.</p>}
      <LinkList />
    </div>
  );
}

function LinkList() {
  const [o, setO] = useState<{ value: string; label: string }[]>([]);
  useEffect(() => { api<{ suggestions: typeof o }>('/api/admin/links?suggest=1').then((r) => setO(r.suggestions)).catch(() => {}); }, []);
  return <datalist id="ds-links3">{o.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}</datalist>;
}

function VisualPart({ path, mode, disabled, onSave }: { path: string; mode: 'header' | 'footer'; disabled: boolean; onSave: (html: string) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [info, setInfo] = useState<Parameters<typeof Inspector>[0]['info']>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [pick, setPick] = useState<null | 'img' | 'bg' | 'video' | 'poster'>(null);
  useEffect(() => {
    const on = (ev: MessageEvent) => { const m = ev.data || {}; if (m.source !== 'ds-frame' || ev.source !== frame.current?.contentWindow) return;
      if (m.type === 'select') setInfo(m.info || null);
      if (m.type === 'ready') frame.current?.contentWindow?.postMessage({ source: 'ds-admin', type: 'scrollTo', seg: mode === 'footer' ? '__footer' : '__header' }, '*');
      if (m.type === 'change' && (m.seg === '__header' || m.seg === '__footer')) setPending(m.html); };
    addEventListener('message', on); return () => removeEventListener('message', on);
  }, [mode]);
  const send = (op: string, value?: unknown, extra: Record<string, unknown> = {}) => frame.current?.contentWindow?.postMessage({ source: 'ds-admin', op, value, ...extra }, '*');
  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}><h2 style={{ margin: 0 }}>Edit the {mode} visually</h2>
        <button className="btn sm pri" disabled={disabled || !pending} onClick={() => { if (pending) { onSave(pending); setPending(null); } }}>{pending ? 'Save changes to draft' : 'No changes'}</button></div>
      <p className="sub">Click text, links, icons, images or contact details in the {mode}. Double-click text to type. Other parts of the page are dimmed.</p>
      <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1fr) 300px', alignItems: 'start' }}>
        <iframe ref={frame} src={`/api/admin/pages/frame?path=${encodeURIComponent(path)}&mode=${mode}`} title={`${mode} editor`} style={{ width: '100%', height: 620, border: 0, borderRadius: 8, background: '#fff' }} />
        <div>{disabled ? <p className="note">Your role can view; an admin edits the navigation.</p> : <Inspector info={info} send={send} onPick={setPick} onRename={() => {}} />}</div>
      </div>
      {pick && <MediaPicker kind={pick === 'video' ? 'video' : 'image'} onClose={() => setPick(null)} onPick={(u) => { send(pick === 'img' ? 'img' : pick === 'bg' ? 'bg' : pick === 'video' ? 'video' : 'poster', u); setPick(null); }} />}
    </div>
  );
}
