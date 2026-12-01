'use client';
import { useMemo, useState } from 'react';
import { api, Confirm, fmtDate, Modal, StatusPill, useLoad, useToast } from './ui';

export type PageItem = { path: string; lang: string; title: string; status: string; origin: string; hasDraft: boolean; updatedAt: string | null; publishedAt: string | null; kind: string };
const KINDS: Record<string, string> = { home: 'Home', pages: 'Pages', products: 'Services & products', collections: 'Collections', blogs: 'Blog', policies: 'Policies', cart: 'Cart', search: 'Search' };
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

export default function PagesList() {
  const { data, error, reload } = useLoad<{ pages: PageItem[] }>('/api/admin/pages');
  const toast = useToast();
  const [lang, setLang] = useState('all'); const [kind, setKind] = useState('all'); const [status, setStatus] = useState('active'); const [qs, setQs] = useState('');
  const [creating, setCreating] = useState(false); const [dup, setDup] = useState<PageItem | null>(null); const [del, setDel] = useState<PageItem | null>(null);
  const pages = useMemo(() => (data?.pages || []).filter((p) =>
    (lang === 'all' || p.lang === lang) && (kind === 'all' || p.kind === kind) &&
    (status === 'all' || (status === 'active' ? !['deleted', 'moved'].includes(p.status) : status === 'draft' ? p.hasDraft : p.status === status)) &&
    (!qs || (p.title + ' ' + p.path).toLowerCase().includes(qs.toLowerCase()))), [data, lang, kind, status, qs]);
  const act = async (p: PageItem, action: string, extra: Record<string, unknown> = {}) => {
    try { const r = await api<{ path?: string }>(`/api/admin/pages/item?path=${encodeURIComponent(p.path)}`, { body: { action, ...extra } }); toast('Done.'); reload(); return r; } catch (e) { toast((e as Error).message, true); }
  };
  return (
    <>
      <div className="top"><div><h1>Pages</h1><div className="sub">Every page of the website, English and Spanish. Open one to edit its sections, text, images, links and SEO.</div></div>
        <button className="btn pri" onClick={() => setCreating(true)}>New page</button></div>
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="row">
          <input className="grow" placeholder="Search by title or URL" value={qs} onChange={(e) => setQs(e.target.value)} style={{ maxWidth: 360 }} />
          <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ width: 150 }}><option value="all">All languages</option><option value="en">English</option><option value="es">Spanish</option></select>
          <select value={kind} onChange={(e) => setKind(e.target.value)} style={{ width: 190 }}><option value="all">All page types</option>{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: 170 }}><option value="active">Active pages</option><option value="live">Published</option><option value="draft">With draft changes</option><option value="unpublished">Unpublished</option><option value="new">Never published</option><option value="deleted">Bin</option><option value="moved">Moved</option><option value="all">Everything</option></select>
          <span className="sub">{pages.length} page(s)</span>
        </div>
      </div>
      {error && <p className="err">{error}</p>}
      <div className="card" style={{ padding: 0, overflow: 'auto' }}>
        <table className="t">
          <thead><tr><th>Page</th><th>URL</th><th>Status</th><th>Last edit</th><th style={{ width: 1 }}></th></tr></thead>
          <tbody>{pages.map((p) => (
            <tr key={p.path}>
              <td><a href={`/admin/edit?path=${encodeURIComponent(p.path)}`}>{decode(p.title)}</a><div className="sub">{p.lang === 'es' ? 'Español' : 'English'} · {KINDS[p.kind] || p.kind}{p.origin === 'cms' ? ' · created here' : ''}</div></td>
              <td style={{ wordBreak: 'break-all' }}><a href={p.path.replace('?page=', '/__page-').replace(/\/__page-(\d+)$/, '?page=$1')} target="_blank" rel="noreferrer">{p.path}</a></td>
              <td><StatusPill status={p.status} hasDraft={p.hasDraft} /></td>
              <td className="sub" style={{ whiteSpace: 'nowrap' }}>{fmtDate(p.updatedAt)}</td>
              <td><div className="row" style={{ flexWrap: 'nowrap' }}>
                {p.status === 'deleted' ? <button className="btn sm" onClick={() => act(p, 'restore')}>Restore</button> : p.status === 'moved' ? null : <>
                  <a className="btn sm" href={`/admin/edit?path=${encodeURIComponent(p.path)}`}>Edit</a>
                  <button className="btn sm" onClick={() => setDup(p)}>Duplicate</button>
                  {p.status === 'live' ? <button className="btn sm" onClick={() => act(p, 'unpublish')}>Unpublish</button> : <button className="btn sm" onClick={() => act(p, p.status === 'new' ? 'publish' : 'republish')}>Publish</button>}
                  {p.path !== '/' && p.path !== '/es' && <button className="btn sm bad" onClick={() => setDel(p)}>Delete</button>}
                </>}
              </div></td>
            </tr>))}</tbody>
        </table>
      </div>
      {creating && <NewPage pages={data?.pages || []} onClose={() => setCreating(false)} />}
      {dup && <DuplicatePage page={dup} onClose={() => setDup(null)} onDone={(path) => { location.href = `/admin/edit?path=${encodeURIComponent(path)}`; }} />}
      {del && <Confirm title="Delete page" message={<p>Delete <b>{decode(del.title)}</b> ({del.path})? It disappears from the website and goes to the bin, where you can restore it.</p>} typed="DELETE" okLabel="Move to bin" onClose={() => setDel(null)} onConfirm={async (v) => { await act(del, 'delete', { confirm: v }); }} />}
    </>
  );
}

function NewPage({ pages, onClose }: { pages: PageItem[]; onClose: () => void }) {
  const [title, setTitle] = useState(''); const [lang, setLang] = useState('en'); const [slug, setSlug] = useState(''); const [from, setFrom] = useState(''); const [err, setErr] = useState('');
  const auto = (t: string) => (lang === 'es' ? '/es' : '') + '/pages/' + t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const path = slug || (title ? auto(title) : '');
  return (
    <Modal title="New page" onClose={onClose}>
      <label className="f"><span>Title</span><input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus /></label>
      <div className="grid g2"><label className="f"><span>Language</span><select value={lang} onChange={(e) => { setLang(e.target.value); setSlug(''); }}><option value="en">English</option><option value="es">Spanish</option></select></label>
        <label className="f"><span>URL</span><input value={path} onChange={(e) => setSlug(e.target.value)} placeholder="/pages/my-page" /></label></div>
      <label className="f"><span>Start from</span><select value={from} onChange={(e) => setFrom(e.target.value)}><option value="">A blank page (site header, footer and one text section)</option>{pages.filter((p) => p.lang === lang && p.status !== 'deleted').map((p) => <option key={p.path} value={p.path}>A copy of: {decode(p.title)} ({p.path})</option>)}</select></label>
      {err && <p className="err">{err}</p>}
      <div className="row" style={{ justifyContent: 'flex-end' }}><button className="btn" onClick={onClose}>Cancel</button>
        <button className="btn pri" disabled={!title || !path} onClick={async () => { setErr(''); try { const r = await api<{ path: string }>('/api/admin/pages', { body: { path, title, from: from || undefined } }); location.href = `/admin/edit?path=${encodeURIComponent(r.path)}`; } catch (e) { setErr((e as Error).message); } }}>Create draft</button></div>
      <p className="sub" style={{ marginTop: 10 }}>The page stays private until you publish it.</p>
    </Modal>
  );
}

function DuplicatePage({ page, onClose, onDone }: { page: PageItem; onClose: () => void; onDone: (p: string) => void }) {
  const [to, setTo] = useState(page.path.replace(/\/?$/, '-copy')); const [err, setErr] = useState('');
  return (
    <Modal title={`Duplicate ${page.path}`} onClose={onClose}>
      <label className="f"><span>URL of the copy</span><input value={to} onChange={(e) => setTo(e.target.value)} /></label>
      {err && <p className="err">{err}</p>}
      <div className="row" style={{ justifyContent: 'flex-end' }}><button className="btn" onClick={onClose}>Cancel</button>
        <button className="btn pri" onClick={async () => { setErr(''); try { const r = await api<{ path: string }>(`/api/admin/pages/item?path=${encodeURIComponent(page.path)}`, { body: { action: 'duplicate', to } }); onDone(r.path); } catch (e) { setErr((e as Error).message); } }}>Duplicate as draft</button></div>
    </Modal>
  );
}
