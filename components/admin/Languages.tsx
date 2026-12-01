'use client';
import { useMemo, useState } from 'react';
import { api, StatusPill, useLoad, useToast } from './ui';

type P = { path: string; lang: string; title: string; status: string; hasDraft: boolean; kind: string };
const counterpart = (p: string) => (p === '/es' || p.startsWith('/es/') ? p.replace(/^\/es/, '') || '/' : p === '/' ? '/es' : '/es' + p);

export default function Languages({ perms }: { perms: string[] }) {
  const { data, error, reload } = useLoad<{ pages: P[] }>('/api/admin/pages');
  const toast = useToast();
  const [only, setOnly] = useState<'all' | 'missing'>('all');
  const rows = useMemo(() => {
    if (!data) return [];
    const by = new Map(data.pages.filter((p) => !['deleted', 'moved'].includes(p.status)).map((p) => [p.path, p]));
    const seen = new Set<string>(); const out: { en?: P; es?: P; en_path: string; es_path: string }[] = [];
    for (const p of by.values()) {
      const en = p.lang === 'es' ? counterpart(p.path) : p.path; const es = counterpart(en);
      if (seen.has(en)) continue; seen.add(en);
      out.push({ en: by.get(en), es: by.get(es), en_path: en, es_path: es });
    }
    return out.sort((a, b) => a.en_path.localeCompare(b.en_path)).filter((r) => only === 'all' || !r.en || !r.es);
  }, [data, only]);
  const missing = rows.filter((r) => !r.en || !r.es).length;
  const translate = async (from: string) => { try { const r = await api<{ path: string }>(`/api/admin/pages/item?path=${encodeURIComponent(from)}`, { body: { action: 'translate' } }); toast('Translation created as a draft copy. Edit the text, then publish.'); reload(); location.href = `/admin/edit?path=${encodeURIComponent(r.path)}`; } catch (e) { toast((e as Error).message, true); } };
  const cell = (p: P | undefined, path: string, other: P | undefined) => p
    ? <td><a href={`/admin/edit?path=${encodeURIComponent(p.path)}`}>{p.title}</a><div className="sub">{p.path} <StatusPill status={p.status} hasDraft={p.hasDraft} /></div></td>
    : <td><span className="pill warn">Missing</span> <span className="sub">{path}</span>{other && perms.includes('content.edit') && <div><button className="btn sm" onClick={() => translate(other.path)}>Create translation</button></div>}</td>;
  return (
    <>
      <div className="top"><div><h1>Languages</h1><div className="sub">English and Spanish pages are edited separately. Each row pairs a page with its translation.</div></div>
        <div className="row"><button className={`btn ${only === 'all' ? 'pri' : ''}`} onClick={() => setOnly('all')}>All pairs</button><button className={`btn ${only === 'missing' ? 'pri' : ''}`} onClick={() => setOnly('missing')}>Missing translations{data ? ` (${missing})` : ''}</button></div></div>
      {error && <p className="err">{error}</p>}
      <div className="card"><p className="sub">“Create translation” copies the page into the other language (keeping the layout and images) as a draft that is not public until you publish it. The header and footer for each language are edited in Navigation.</p>
        <table className="t"><thead><tr><th>English</th><th>Spanish</th></tr></thead><tbody>{rows.map((r) => <tr key={r.en_path}>{cell(r.en, r.en_path, r.es)}{cell(r.es, r.es_path, r.en)}</tr>)}</tbody></table>
        {data && !rows.length && <p className="sub">Every page has both languages.</p>}</div>
    </>
  );
}
