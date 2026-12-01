'use client';
import { useEffect, useMemo, useState } from 'react';
import type { BookingConfig } from '@/lib/square';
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
      <SquareBooking perms={perms} />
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

type Cat = { site: string; id: string; name: string; price: string; url: string };
/** The Square service behind every "Book now" button: change a URL here and every button for that service follows. */
function SquareBooking({ perms }: { perms: string[] }) {
  const { data, error, reload } = useLoad<{ config: BookingConfig; catalog: { capturedAt: string | null; services: Cat[] }; products: { handle: string; title: string }[] }>('/api/admin/services');
  const toast = useToast();
  const [cfg, setCfg] = useState<BookingConfig | null>(null);
  const [dirty, setDirty] = useState(false);
  const [test, setTest] = useState<Record<string, string>>({});
  useEffect(() => { if (data) { setCfg(structuredClone(data.config)); setDirty(false); } }, [data]);
  const canEdit = perms.includes('booking.edit');
  if (error) return <p className="err">{error}</p>;
  if (!data || !cfg) return <div className="card" style={{ marginBottom: 12 }}>Loading Square booking links…</div>;
  const title = (h: string) => data.products.find((p) => p.handle === h)?.title || h;
  const usedBy = (key: string) => Object.entries(cfg.rules).flatMap(([h, r]) => {
    if (r.kind === 'all') return (typeof r.target === 'string' ? r.target : r.target.service) === key ? [title(h)] : [];
    if (r.kind === 'choices') return r.services.includes(key) ? [title(h)] : [];
    const v = Object.entries(r.variants).filter(([, t]) => (typeof t === 'string' ? t : t.service) === key).map(([n]) => n);
    return v.length ? [`${title(h)} (${v.join(', ')})`] : [];
  });
  const catOf = (url: string) => data.catalog.services.find((c) => url.endsWith('/' + c.id) && url.includes(`/appointments/${c.site}/`));
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}><div><h2 style={{ margin: 0 }}>Square booking buttons</h2>
        <div className="sub">Every “Book now” button on service pages, Shop cards and pop-ups (English and Spanish) opens the Square service below. Change a URL once and every button for that service follows. Which length/option opens which service is set in <a href="/admin/services">Services &amp; Shop</a>.{data.catalog.capturedAt ? ` Square services last checked ${new Date(data.catalog.capturedAt).toLocaleDateString()}.` : ''}</div></div>
        {canEdit && <button className="btn pri" disabled={!dirty} onClick={async () => { try { await api('/api/admin/services', { body: { action: 'save', config: cfg } }); toast('Saved: every button for these services now opens the new Square page.'); reload(); } catch (e) { toast((e as Error).message, true); } }}>Save Square links</button>}</div>
      <table className="t" style={{ marginTop: 8 }}><thead><tr><th>Square service</th><th>Square booking URL</th><th>Used by</th><th>Check</th></tr></thead><tbody>
        {Object.entries(cfg.services).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([k, s]) => { const c = catOf(s.url); return (
          <tr key={k}><td><b>{s.name}</b><div className="sub">{s.price}</div></td>
            <td style={{ minWidth: 380 }}><input value={s.url} disabled={!canEdit} onChange={(e) => { const v = e.target.value.trim(); setCfg((x) => { const n = structuredClone(x!); n.services[k].url = v; n.services[k].id = v.split('/services/')[1] || n.services[k].id; return n; }); setDirty(true); }} style={{ fontSize: 12 }} />
              <div className="row" style={{ marginTop: 4 }}><a className="btn sm" href={s.url} target="_blank" rel="noopener noreferrer">Open</a>
                <button className="btn sm" onClick={async () => { setTest((t) => ({ ...t, [k]: 'Testing…' })); try { const r = await api<{ status: number | null; error?: string }>('/api/admin/links', { body: { action: 'test', url: s.url } }); setTest((t) => ({ ...t, [k]: r.status ? `Square answered ${r.status}` : r.error || 'No answer' })); } catch (e) { setTest((t) => ({ ...t, [k]: (e as Error).message })); } }}>Test</button><span className="sub">{test[k]}</span></div></td>
            <td className="sub">{usedBy(k).join('; ') || 'Not used by a service page'}</td>
            <td>{c ? (c.name === s.name ? <span className="okc">Matches “{c.name}”</span> : <span className="warn">Square calls it “{c.name}”</span>) : <span className="warn">Not in the last Square check</span>}</td></tr>); })}
      </tbody></table>
      <p className="sub" style={{ marginTop: 8 }}>Links written into page text (membership buttons on the Services page, footer, menus) are in the list below.</p>
    </div>
  );
}
