'use client';
import { fmtDate, useLoad } from './ui';
import { SECTIONS } from './Sidebar';

type O = { counts: Record<string, number>; recent: { at: string; user_email: string; action: string; entity: string; entity_id: string }[]; integrations: Record<string, string> };

export default function Dashboard() {
  const { data, error } = useLoad<O>('/api/admin/overview');
  const denied = typeof window !== 'undefined' && location.search.includes('denied=1');
  return (
    <>
      <div className="top"><div><h1>Website overview</h1><div className="sub">Everything on discosundays.com, in one place.</div></div><a className="btn pri" href="/admin/pages">Edit pages</a></div>
      {denied && <p className="warn">Your role does not have access to that section.</p>}
      {error && <p className="err">{error}</p>}
      {data && <>
        <div className="grid g4" style={{ marginBottom: 14 }}>
          {[['Pages', data.counts.pages, `${data.counts.en} English · ${data.counts.es} Spanish`], ['Published', data.counts.live, `${data.counts.drafts} with unpublished draft changes`], ['Not live', data.counts.unpublished, `${data.counts.bin} in the bin`], ['Media files', data.counts.media, `${data.counts.users} administrator(s)`]].map(([k, v, s]) => (
            <div className="card stat" key={k as string}><span>{k}</span><b>{v}</b><span>{s}</span></div>))}
        </div>
        <div className="grid g2">
          <div className="card"><h2>Recent changes</h2>
            {data.recent.length ? <table className="t"><tbody>{data.recent.map((r, i) => <tr key={i}><td className="sub" style={{ whiteSpace: 'nowrap' }}>{fmtDate(r.at)}</td><td>{r.action}</td><td style={{ wordBreak: 'break-all' }}>{r.entity_id}</td><td className="sub">{r.user_email}</td></tr>)}</tbody></table> : <p className="sub">No changes yet.</p>}
            <p style={{ marginTop: 8 }}><a href="/admin/activity">All activity and backups →</a></p></div>
          <div className="card"><h2>Integrations</h2><table className="t"><tbody>{Object.entries(data.integrations).map(([k, v]) => <tr key={k}><td style={{ textTransform: 'capitalize' }}>{k}</td><td>{v}</td></tr>)}</tbody></table>
            <p className="sub" style={{ marginTop: 8 }}>Keys and passwords are kept on the server and are never shown here.</p></div>
        </div>
        <div className="grid g3" style={{ marginTop: 14 }}>{SECTIONS.slice(1).map((s) => <a key={s.href} href={s.href} className="card" style={{ textDecoration: 'none', color: 'inherit' }}><h3>{s.label}</h3><div className="sub">{s.sub}</div></a>)}</div>
      </>}
    </>
  );
}
