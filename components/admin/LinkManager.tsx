'use client';
import { useMemo, useState } from 'react';
import { api, Modal, useLoad, useToast } from './ui';

type Use = { path: string; section: string; text: string; where: string; lang: string };
type Row = { url: string; category: string; uses: Use[]; issues: { level: string; message: string }[]; disabled?: boolean };
type Data = { links: Row[] };

export default function LinkManager({ perms }: { perms: string[] }) {
  const { data, error, reload } = useLoad<Data>('/api/admin/links');
  const toast = useToast();
  const [cat, setCat] = useState('all'); const [qs, setQs] = useState(''); const [onlyIssues, setOnlyIssues] = useState(false); const [lang, setLang] = useState('all');
  const [open, setOpen] = useState<Row | null>(null);
  const cats = useMemo(() => [...new Set((data?.links || []).map((l) => l.category))].sort(), [data]);
  const rows = useMemo(() => (data?.links || []).filter((l) => (cat === 'all' || l.category === cat) && (!onlyIssues || l.issues.length) && (lang === 'all' || l.uses.some((u) => u.lang === lang)) && (!qs || (l.url + ' ' + l.uses.map((u) => u.text).join(' ')).toLowerCase().includes(qs.toLowerCase()))), [data, cat, qs, onlyIssues, lang]);
  const issues = (data?.links || []).reduce((n, l) => n + l.issues.length, 0);
  return (
    <>
      <div className="top"><div><h1>Link Manager</h1><div className="sub">Every link and button on the website: Square booking, membership checkout, Shopify, maps, social, navigation, footer, internal and external.</div></div>
        <a className="btn" href="/admin/services">Square booking per service →</a></div>
      <div className="note" style={{ marginBottom: 12 }}>Service “Book now” buttons on service pages, Shop cards and pop-ups take their Square page from <a href="/admin/services">Services &amp; Shop</a>, so changing a service there updates all of them. Links written into page content (e.g. the Services page membership buttons, footer, menus) are listed here.</div>
      <div className="card" style={{ marginBottom: 12 }}><div className="row">
        <input className="grow" style={{ maxWidth: 320 }} placeholder="Search links or button text" value={qs} onChange={(e) => setQs(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)} style={{ width: 240 }}><option value="all">All kinds of link</option>{cats.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ width: 150 }}><option value="all">All languages</option><option value="en">English</option><option value="es">Spanish</option></select>
        <label className="row"><input type="checkbox" style={{ width: 'auto' }} checked={onlyIssues} onChange={(e) => setOnlyIssues(e.target.checked)} /> Only links with warnings ({issues})</label>
        <span className="sub">{rows.length} link(s)</span></div></div>
      {error && <p className="err">{error}</p>}
      {!data ? <p>Scanning every page…</p> : <div className="card" style={{ padding: 0, overflow: 'auto' }}><table className="t">
        <thead><tr><th>Destination</th><th>Kind</th><th>Used</th><th>Checks</th><th></th></tr></thead>
        <tbody>{rows.map((l) => (
          <tr key={l.url}><td style={{ wordBreak: 'break-all', maxWidth: 460 }}>{l.disabled && <span className="pill off">disabled</span>} {l.url || <i>(empty)</i>}<div className="sub">{[...new Set(l.uses.map((u) => u.text).filter(Boolean))].slice(0, 3).join(' · ')}</div></td>
            <td><span className="pill">{l.category}</span></td>
            <td className="sub">{l.uses.length}× on {new Set(l.uses.map((u) => u.path)).size} page(s)</td>
            <td>{l.issues.length ? l.issues.map((i, k) => <div key={k} className={i.level === 'error' ? 'err' : 'warn'} style={{ fontSize: 12.5 }}>{i.message}</div>) : <span className="okc">OK</span>}</td>
            <td><button className="btn sm" onClick={() => setOpen(l)}>Manage</button></td></tr>))}</tbody></table></div>}
      {open && <LinkDetails row={open} perms={perms} onClose={() => setOpen(null)} onDone={() => { setOpen(null); reload(); }} toast={toast} />}
    </>
  );
}

function LinkDetails({ row, perms, onClose, onDone, toast }: { row: Row; perms: string[]; onClose: () => void; onDone: () => void; toast: (m: string, e?: boolean) => void }) {
  const [to, setTo] = useState(row.url); const [publish, setPublish] = useState(false); const [test, setTest] = useState(''); const [busy, setBusy] = useState(false);
  const [only, setOnly] = useState<string[]>([]);
  const canEdit = perms.includes('links.edit'); const canPub = perms.includes('content.publish');
  const pages = [...new Set(row.uses.map((u) => u.path))];
  const run = async (action: string, extra: Record<string, unknown> = {}) => {
    setBusy(true);
    try { const r = await api<{ changed: string[] }>('/api/admin/links', { body: { action, url: row.url, publish, paths: only.length ? only : undefined, ...extra } }); toast(`Updated on ${r.changed.length} page(s)${publish ? ' and published' : ' (drafts — publish the pages to apply)'}.`); onDone(); }
    catch (e) { toast((e as Error).message, true); } finally { setBusy(false); }
  };
  return (
    <Modal title="Manage link" onClose={onClose} wide>
      <p style={{ wordBreak: 'break-all' }}><span className="pill">{row.category}</span> {row.url}</p>
      {row.issues.map((i, k) => <p key={k} className={i.level === 'error' ? 'err' : 'warn'}>{i.message}</p>)}
      <h3>Where it is used</h3>
      <table className="t"><tbody>{row.uses.map((u, i) => <tr key={i}><td>{u.where === 'page' ? <a href={`/admin/edit?path=${encodeURIComponent(u.path)}`}>{u.path}</a> : <a href={`/admin/navigation?lang=${u.lang}${u.where === 'footer' ? '&part=footer' : ''}`}>{u.path}</a>}</td><td className="sub">{u.section}</td><td>{u.text || <span className="sub">(icon)</span>}</td>
        <td><input type="checkbox" style={{ width: 'auto' }} checked={only.includes(u.path)} onChange={(e) => setOnly((o) => (e.target.checked ? [...new Set([...o, u.path])] : o.filter((x) => x !== u.path)))} title="Change only on the ticked pages" /></td></tr>)}</tbody></table>
      <p className="sub">Tick pages to change the link only there; leave all unticked to change it everywhere ({pages.length} place(s)).</p>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn" onClick={async () => { setTest('Testing…'); const r = await api<{ status: number | null; finalUrl?: string; error?: string }>('/api/admin/links', { body: { action: 'test', url: row.url } }); setTest(r.status ? `Answered ${r.status}${r.finalUrl && r.finalUrl !== row.url ? ` (ends at ${r.finalUrl})` : ''}` : r.error || 'No answer'); }} disabled={!/^https?:/.test(row.url)}>Test from the server</button>
        {/^https?:|^\//.test(row.url) && <a className="btn" href={row.url} target="_blank" rel="noopener noreferrer">Open in a new tab</a>}
        <span className="sub">{test}</span>
      </div>
      {canEdit ? <>
        <h3 style={{ marginTop: 14 }}>Change destination</h3>
        <input value={to} onChange={(e) => setTo(e.target.value)} list="ds-links2" />
        {canPub && <label className="row" style={{ margin: '8px 0' }}><input type="checkbox" style={{ width: 'auto' }} checked={publish} onChange={(e) => setPublish(e.target.checked)} /> Publish the changed pages now (otherwise the change waits in their drafts)</label>}
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 8 }}>
          <div className="row">{row.disabled ? <button className="btn" disabled={busy} onClick={() => run('enable')}>Enable link</button> : <button className="btn bad" disabled={busy} onClick={() => run('disable')}>Disable link (keep the text)</button>}</div>
          <button className="btn pri" disabled={busy || !to.trim() || to === row.url} onClick={() => run('replace', { to })}>Replace {only.length ? `on ${only.length} page(s)` : 'everywhere'}</button>
        </div>
      </> : <p className="note">Your role can view links; an admin changes them.</p>}
    </Modal>
  );
}
