'use client';
import { useMemo, useState } from 'react';
import { api, Confirm, fmtDate, Modal, useLoad, useToast } from './ui';

type Row = { path: string; lang: string; status: string; title: string; description: string; canonical: string | null; noindex: boolean; sitemap: boolean; ogImage: string; h1: number; imagesMissingAlt: { src: string; count: number }[]; warnings: string[] };
type Rd = { source: string; destination: string; permanent: boolean; note: string; created_at: string; email: string | null };

export default function SeoManager({ perms }: { perms: string[] }) {
  const [tab, setTab] = useState<'pages' | 'redirects'>('pages');
  return (
    <>
      <div className="top"><div><h1>SEO Manager</h1><div className="sub">Titles, descriptions, indexing, alt text and redirects. Existing values from the old site are kept until you change them.</div></div>
        <div className="row"><button className={`btn ${tab === 'pages' ? 'pri' : ''}`} onClick={() => setTab('pages')}>Pages</button><button className={`btn ${tab === 'redirects' ? 'pri' : ''}`} onClick={() => setTab('redirects')}>Redirects</button>
          <a className="btn" href="/sitemap.xml" target="_blank" rel="noreferrer">View sitemap</a></div></div>
      {tab === 'pages' ? <SeoPages canEdit={perms.includes('seo.edit')} canPub={perms.includes('content.publish')} /> : <Redirects canEdit={perms.includes('seo.edit')} />}
    </>
  );
}

function SeoPages({ canEdit, canPub }: { canEdit: boolean; canPub: boolean }) {
  const { data, error, reload } = useLoad<{ pages: Row[] }>('/api/admin/seo');
  const [f, setF] = useState(''); const [w, setW] = useState(''); const [lang, setLang] = useState('');
  const [edit, setEdit] = useState<Row | null>(null);
  const all = useMemo(() => [...new Set((data?.pages || []).flatMap((p) => p.warnings.map((x) => x.replace(/\d+/g, 'N'))))].sort(), [data]);
  const rows = (data?.pages || []).filter((p) => (!lang || p.lang === lang) && (!f || (p.path + p.title).toLowerCase().includes(f.toLowerCase())) && (!w || p.warnings.some((x) => x.replace(/\d+/g, 'N') === w)));
  if (error) return <p className="err">{error}</p>;
  if (!data) return <p>Checking every page…</p>;
  const withW = data.pages.filter((p) => p.warnings.length).length;
  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 10 }}>
        <input placeholder="Search pages" value={f} onChange={(e) => setF(e.target.value)} style={{ width: 220 }} />
        <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ width: 130 }}><option value="">Both languages</option><option value="en">English</option><option value="es">Spanish</option></select>
        <select value={w} onChange={(e) => setW(e.target.value)} style={{ width: 280 }}><option value="">All pages ({data.pages.length}; {withW} with warnings)</option>{all.map((x) => <option key={x} value={x}>{x.replace(/N/g, '#')}</option>)}</select>
      </div>
      <table className="t"><thead><tr><th>Page</th><th>Title / description</th><th>Warnings</th><th /></tr></thead><tbody>
        {rows.map((p) => <tr key={p.path}><td><b>{p.path}</b><div className="sub">{p.status}{p.noindex ? ' · noindex' : ''}{!p.sitemap ? ' · not in sitemap' : ''}</div></td>
          <td><div>{p.title}</div><div className="sub">{p.description || '—'}</div></td>
          <td>{p.warnings.length ? p.warnings.map((x) => <div key={x} className="sub" style={{ color: '#f5b84d' }}>• {x}</div>) : <span className="pill live">OK</span>}</td>
          <td>{canEdit && <button className="btn sm" onClick={() => setEdit(p)}>Edit</button>}</td></tr>)}
      </tbody></table>
      {edit && <SeoEdit row={edit} canPub={canPub} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} />}
    </div>
  );
}

function SeoEdit({ row, canPub, onClose, onSaved }: { row: Row; canPub: boolean; onClose: () => void; onSaved: () => void }) {
  const toast = useToast();
  const [t, setT] = useState(row.title); const [d, setD] = useState(row.description); const [c, setC] = useState(row.canonical || '');
  const [ni, setNi] = useState(row.noindex); const [sm, setSm] = useState(row.sitemap); const [pub, setPub] = useState(canPub && row.status === 'live');
  const [alts, setAlts] = useState<Record<string, string>>({});
  const save = async () => {
    try {
      await api('/api/admin/seo', { body: { action: 'meta', path: row.path, title: t, description: d, canonical: c || null, noindex: ni, sitemap: sm, publish: false } });
      for (const [src, alt] of Object.entries(alts)) if (alt.trim()) await api('/api/admin/seo', { body: { action: 'alt', path: row.path, src, alt, publish: false } });
      if (pub) await api(`/api/admin/pages/item?path=${encodeURIComponent(row.path)}`, { body: { action: 'publish', note: 'SEO updated' } });
      toast(pub ? 'Saved and published.' : 'Saved to the page draft.'); onSaved();
    } catch (e) { toast((e as Error).message, true); }
  };
  return (
    <Modal title={`SEO — ${row.path}`} onClose={onClose} wide>
      <label className="f"><span>Title <i className="sub">({t.length}/60)</i></span><input value={t} onChange={(e) => setT(e.target.value)} /></label>
      <label className="f"><span>Meta description <i className="sub">({d.length}/160)</i></span><textarea rows={3} value={d} onChange={(e) => setD(e.target.value)} /></label>
      <div className="note" style={{ marginBottom: 10 }}><div style={{ color: '#8ab4f8' }}>{t || 'Title'}</div><div className="sub">discosundays.com{row.path === '/' ? '' : row.path}</div><div className="sub">{d.slice(0, 160) || 'Description'}</div></div>
      <label className="f"><span>Canonical address (leave empty for this page's own address)</span><input value={c} onChange={(e) => setC(e.target.value)} placeholder="https://discosundays.com/..." /></label>
      <label className="row"><input type="checkbox" style={{ width: 'auto' }} checked={ni} onChange={(e) => setNi(e.target.checked)} /> Hide from search engines (noindex)</label>
      <label className="row"><input type="checkbox" style={{ width: 'auto' }} checked={sm} onChange={(e) => setSm(e.target.checked)} /> Include in the sitemap</label>
      {row.imagesMissingAlt.length > 0 && <><h3>Images without alt text</h3>{row.imagesMissingAlt.map((i) => <div className="row" key={i.src} style={{ marginBottom: 6 }}><img src={i.src.startsWith('//') ? 'https:' + i.src : i.src} alt="" style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }} /><input className="grow" placeholder="Describe the image" value={alts[i.src] || ''} onChange={(e) => setAlts({ ...alts, [i.src]: e.target.value })} /><span className="sub">×{i.count}</span></div>)}</>}
      <p className="sub">Social sharing image, structured data and more are in the page editor's Page settings.</p>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 12 }}>
        {canPub && row.status === 'live' ? <label className="row"><input type="checkbox" style={{ width: 'auto' }} checked={pub} onChange={(e) => setPub(e.target.checked)} /> Publish now</label> : <span className="sub">Saved to the draft.</span>}
        <div className="row"><a className="btn" href={`/admin/edit?path=${encodeURIComponent(row.path)}`}>Open in editor</a><button className="btn pri" onClick={save}>Save</button></div></div>
    </Modal>
  );
}

function Redirects({ canEdit }: { canEdit: boolean }) {
  const { data, error, reload } = useLoad<{ redirects: Rd[] }>('/api/admin/redirects');
  const toast = useToast();
  const [n, setN] = useState({ source: '', destination: '', permanent: true, note: '' });
  const [del, setDel] = useState<string | null>(null);
  const save = async (r: typeof n) => { try { await api('/api/admin/redirects', { body: { action: 'save', ...r } }); toast('Redirect saved.'); setN({ source: '', destination: '', permanent: true, note: '' }); reload(); } catch (e) { toast((e as Error).message, true); } };
  return (
    <div className="card">
      <p className="sub">Send visitors (and search engines) from an old address to a new one. Moving a page in the editor adds its redirect automatically. Old Shopify addresses are already handled by the site.</p>
      {canEdit && <div className="row" style={{ marginBottom: 12 }}>
        <input placeholder="From: /old-address" value={n.source} onChange={(e) => setN({ ...n, source: e.target.value })} style={{ width: 230 }} />
        <input placeholder="To: /new-address or https://..." value={n.destination} onChange={(e) => setN({ ...n, destination: e.target.value })} className="grow" />
        <select value={n.permanent ? '1' : '0'} onChange={(e) => setN({ ...n, permanent: e.target.value === '1' })} style={{ width: 160 }}><option value="1">Permanent (301)</option><option value="0">Temporary (307)</option></select>
        <input placeholder="Note" value={n.note} onChange={(e) => setN({ ...n, note: e.target.value })} style={{ width: 160 }} />
        <button className="btn pri" onClick={() => save(n)}>Add</button></div>}
      {error && <p className="err">{error}</p>}
      <table className="t"><thead><tr><th>From</th><th>To</th><th>Type</th><th>Added</th><th /></tr></thead><tbody>
        {(data?.redirects || []).map((r) => <tr key={r.source}><td><a href={r.source} target="_blank" rel="noreferrer">{r.source}</a></td><td>{r.destination}{r.note && <div className="sub">{r.note}</div>}</td><td>{r.permanent ? '301' : '307'}</td><td className="sub">{fmtDate(r.created_at)}<div>{r.email}</div></td>
          <td>{canEdit && <button className="btn sm bad" onClick={() => setDel(r.source)}>Remove</button>}</td></tr>)}
      </tbody></table>
      {data && !data.redirects.length && <p className="sub">No redirects yet.</p>}
      {del && <Confirm title="Remove redirect" message={`Visitors to ${del} will no longer be redirected.`} okLabel="Remove" onClose={() => setDel(null)} onConfirm={async () => { try { await api('/api/admin/redirects', { body: { action: 'delete', source: del } }); toast('Removed.'); reload(); } catch (e) { toast((e as Error).message, true); } }} />}
    </div>
  );
}
