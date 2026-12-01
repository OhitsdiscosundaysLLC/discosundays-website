'use client';
import { useState } from 'react';
import { api, Confirm, fmtDate, useLoad, useToast } from './ui';

type A = { id: number; at: string; user_email: string | null; action: string; entity: string; entity_id: string; detail: unknown };
type B = { id: number; created_at: string; note: string; size: number; email: string | null };
const ACTION: Record<string, string> = { 'page.publish': 'Published page', 'page.save': 'Saved draft', 'page.create': 'Created page', 'page.delete': 'Moved page to bin', 'page.restore': 'Restored page', 'page.unpublish': 'Unpublished page', 'page.move': 'Changed page address', 'media.upload': 'Uploaded media', 'media.delete': 'Deleted media', 'links.replace': 'Replaced a link', 'booking.save': 'Changed booking links', 'nav.publish': 'Published navigation', 'auth.login': 'Signed in', 'auth.login-failed': 'Failed sign-in', 'backup.create': 'Created backup', 'backup.restore': 'Restored backup' };

export default function ActivityPage({ perms }: { perms: string[] }) {
  const [s, setS] = useState(''); const [qv, setQv] = useState('');
  const { data, error } = useLoad<{ rows: A[] }>(`/api/admin/activity?q=${encodeURIComponent(qv)}`, [qv]);
  const bk = useLoad<{ backups: B[] }>('/api/admin/backups');
  const toast = useToast();
  const [restore, setRestore] = useState<B | null>(null); const [del, setDel] = useState<B | null>(null); const [open, setOpen] = useState<number | null>(null);
  const owner = perms.includes('backups.restore');
  return (
    <>
      <div className="top"><div><h1>Activity &amp; Backups</h1><div className="sub">Every change is recorded. Backups capture all pages, drafts, menus, footer, booking links, form settings, redirects and media records.</div></div>
        {perms.includes('backups.create') && <button className="btn pri" onClick={async () => { try { await api('/api/admin/backups', { body: { action: 'create', note: 'Manual backup' } }); toast('Backup created.'); bk.reload(); } catch (e) { toast((e as Error).message, true); } }}>Create backup now</button>}</div>
      <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)' }}>
        <div className="card"><h2>Activity</h2>
          <form className="row" style={{ marginBottom: 8 }} onSubmit={(e) => { e.preventDefault(); setQv(s); }}><input placeholder="Search actions, pages or people" value={s} onChange={(e) => setS(e.target.value)} className="grow" /><button className="btn">Search</button></form>
          {error && <p className="err">{error}</p>}
          <table className="t"><tbody>{(data?.rows || []).map((r) => <tr key={r.id} onClick={() => setOpen(open === r.id ? null : r.id)} style={{ cursor: 'pointer' }}><td className="sub" style={{ whiteSpace: 'nowrap' }}>{fmtDate(r.at)}</td><td><b>{ACTION[r.action] || r.action}</b> <span className="sub">{r.entity_id}</span>{open === r.id && r.detail != null && <pre style={{ whiteSpace: 'pre-wrap', fontSize: 11, maxHeight: 240, overflow: 'auto' }}>{JSON.stringify(r.detail, null, 1).slice(0, 4000)}</pre>}</td><td className="sub">{r.user_email}</td></tr>)}</tbody></table>
        </div>
        <div className="card"><h2>Backups</h2>
          <p className="sub">An automatic backup is made before every restore. Restoring replaces pages, menus, footer and settings with the backup's contents; user accounts are never changed.</p>
          {bk.error && <p className="err">{bk.error}</p>}
          <table className="t"><tbody>{(bk.data?.backups || []).map((b) => <tr key={b.id}><td><b>#{b.id}</b> {b.note}<div className="sub">{fmtDate(b.created_at)} · {(b.size / 1024).toFixed(0)} KB · {b.email || 'system'}</div></td>
            <td><div className="row"><a className="btn sm" href={`/api/admin/backups?download=${b.id}`}>Download</a>{owner && <><button className="btn sm" onClick={() => setRestore(b)}>Restore</button><button className="btn sm bad" onClick={() => setDel(b)}>✕</button></>}</div></td></tr>)}</tbody></table>
          {bk.data && !bk.data.backups.length && <p className="sub">No backups yet.</p>}
        </div>
      </div>
      {restore && <Confirm title={`Restore backup #${restore.id}`} typed="RESTORE" message="The whole website content goes back to this backup. A backup of the current state is made first, so this can be undone." okLabel="Restore" onClose={() => setRestore(null)} onConfirm={async (c) => { try { const r = await api<{ autoBackup: number }>('/api/admin/backups', { body: { action: 'restore', id: restore.id, confirm: c } }); toast(`Restored. The previous state is saved as backup #${r.autoBackup}.`); bk.reload(); } catch (e) { toast((e as Error).message, true); } }} />}
      {del && <Confirm title={`Delete backup #${del.id}`} typed="DELETE" message="This backup will be permanently deleted." okLabel="Delete" onClose={() => setDel(null)} onConfirm={async (c) => { try { await api('/api/admin/backups', { body: { action: 'delete', id: del.id, confirm: c } }); toast('Deleted.'); bk.reload(); } catch (e) { toast((e as Error).message, true); } }} />}
    </>
  );
}
