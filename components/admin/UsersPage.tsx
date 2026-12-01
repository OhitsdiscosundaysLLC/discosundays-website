'use client';
import { useState } from 'react';
import { api, Confirm, fmtDate, Modal, useLoad, useToast } from './ui';

type U = { id: number; email: string; name: string; role: string; disabled: boolean; created_at: string; last_login_at: string | null; sessions: number };
type D = { users: U[]; invites: { email: string; role: string; expires_at: string }[]; roles: { role: string; label: string; perms: string[] }[]; owner: { label: string; perms: string[] } };
const PERM_TEXT: Record<string, string> = { 'content.edit': 'Edit pages (drafts)', 'content.publish': 'Publish and unpublish', 'content.delete': 'Delete and restore pages', 'media.upload': 'Upload media', 'media.delete': 'Delete media', 'links.edit': 'Change links site-wide', 'booking.edit': 'Change Square booking links', 'nav.edit': 'Edit menus and footer', 'seo.edit': 'SEO and redirects', 'forms.edit': 'Form recipients and integrations', 'users.manage': 'Manage users', 'activity.view': 'View activity', 'backups.create': 'Create backups', 'backups.restore': 'Restore backups' };

export default function UsersPage({ me }: { me: number }) {
  const { data, error, reload } = useLoad<D>('/api/admin/users');
  const toast = useToast();
  const [inv, setInv] = useState(false); const [email, setEmail] = useState(''); const [role, setRole] = useState('editor');
  const [link, setLink] = useState<{ url: string; emailed: boolean; what: string } | null>(null);
  const [del, setDel] = useState<U | null>(null);
  const act = async (b: Record<string, unknown>, msg: string) => { try { const r = await api<{ url?: string; emailed?: boolean }>('/api/admin/users', { body: b }); if (r.url) setLink({ url: r.url, emailed: !!r.emailed, what: b.action === 'invite' ? 'Invitation' : 'Password reset' }); else toast(msg); reload(); } catch (e) { toast((e as Error).message, true); } };
  if (error) return <p className="err">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <>
      <div className="top"><div><h1>Users &amp; Roles</h1><div className="sub">Only the owner has full control. Invite helpers with limited roles.</div></div><button className="btn pri" onClick={() => setInv(true)}>Invite someone</button></div>
      <div className="card"><table className="t"><thead><tr><th>Person</th><th>Role</th><th>Last sign-in</th><th>Active sessions</th><th /></tr></thead><tbody>
        {data.users.map((u) => <tr key={u.id}><td><b>{u.name || u.email}</b><div className="sub">{u.email}{u.disabled ? ' · disabled' : ''}</div></td>
          <td>{u.role === 'owner' || u.id === me ? <span className="pill live">{u.role === 'owner' ? 'Owner' : u.role}</span> : <select value={u.role} onChange={(e) => act({ action: 'role', id: u.id, role: e.target.value }, 'Role changed; they must sign in again.')} style={{ width: 120 }}>{data.roles.map((r) => <option key={r.role} value={r.role}>{r.label}</option>)}</select>}</td>
          <td className="sub">{fmtDate(u.last_login_at)}</td><td>{u.sessions}</td>
          <td><div className="row">
            {u.sessions > 0 && u.id !== me && <button className="btn sm" onClick={() => act({ action: 'signout', id: u.id }, 'Signed out everywhere.')}>Sign out</button>}
            {u.role !== 'owner' && u.id !== me && <><button className="btn sm" onClick={() => act({ action: 'reset', id: u.id }, '')}>Reset password</button>
              <button className="btn sm" onClick={() => act({ action: u.disabled ? 'enable' : 'disable', id: u.id }, u.disabled ? 'Enabled.' : 'Disabled and signed out.')}>{u.disabled ? 'Enable' : 'Disable'}</button>
              <button className="btn sm bad" onClick={() => setDel(u)}>Remove</button></>}
          </div></td></tr>)}
      </tbody></table>
      {data.invites.length > 0 && <><h3>Pending invitations</h3>{data.invites.map((i) => <div key={i.email + i.expires_at} className="sub">{i.email} — {i.role}, expires {fmtDate(i.expires_at)}</div>)}</>}</div>
      <div className="grid g3" style={{ marginTop: 12 }}>
        {[{ role: 'owner', label: data.owner.label, perms: data.owner.perms }, ...data.roles].map((r) => <div className="card" key={r.role}><h2>{r.label}</h2>{Object.keys(PERM_TEXT).map((p) => <div key={p} className="sub">{r.perms.includes(p) ? '✓' : '—'} {PERM_TEXT[p]}</div>)}</div>)}
      </div>
      {inv && <Modal title="Invite someone" onClose={() => setInv(false)}>
        <label className="f"><span>Email</span><input value={email} onChange={(e) => setEmail(e.target.value)} type="email" /></label>
        <label className="f"><span>Role</span><select value={role} onChange={(e) => setRole(e.target.value)}>{data.roles.map((r) => <option key={r.role} value={r.role}>{r.label}</option>)}</select></label>
        <p className="sub">They get an email with a link (valid 72 hours) to create their password.</p>
        <button className="btn pri" onClick={async () => { await act({ action: 'invite', email, role }, ''); setInv(false); setEmail(''); }}>Send invitation</button></Modal>}
      {link && <Modal title={`${link.what} link`} onClose={() => setLink(null)}>
        <p>{link.emailed ? 'The email was sent. You can also share this link yourself:' : 'The email could not be sent (check Resend). Share this private link with the person directly:'}</p>
        <input readOnly value={link.url} onFocus={(e) => e.target.select()} /><p className="sub">Anyone with the link can use it once, until it expires.</p></Modal>}
      {del && <Confirm title="Remove user" typed="DELETE" message={`${del.email} loses access immediately. Their past changes stay in the activity log.`} okLabel="Remove" onClose={() => setDel(null)} onConfirm={(c) => act({ action: 'delete', id: del.id, confirm: c }, 'User removed.')} />}
    </>
  );
}
