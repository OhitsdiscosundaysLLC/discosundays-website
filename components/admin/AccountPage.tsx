'use client';
import { useState } from 'react';
import { api, useToast } from './ui';

export default function AccountPage({ user }: { user: { email: string; name: string; role: string } }) {
  const toast = useToast();
  const [name, setName] = useState(user.name); const [cur, setCur] = useState(''); const [pw, setPw] = useState(''); const [pw2, setPw2] = useState('');
  return (
    <>
      <div className="top"><div><h1>My account</h1><div className="sub">{user.email} · {user.role}</div></div></div>
      <div className="grid g2">
        <div className="card"><h2>Name</h2><label className="f"><span>Shown in the activity log</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>
          <button className="btn pri" onClick={async () => { try { await api('/api/admin/me', { body: { name } }); toast('Saved.'); } catch (e) { toast((e as Error).message, true); } }}>Save</button></div>
        <div className="card"><h2>Change password</h2>
          <label className="f"><span>Current password</span><input type="password" autoComplete="current-password" value={cur} onChange={(e) => setCur(e.target.value)} /></label>
          <label className="f"><span>New password (12+ characters, with a number or symbol)</span><input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
          <label className="f"><span>Repeat new password</span><input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></label>
          <button className="btn pri" disabled={!pw || pw !== pw2} onClick={async () => { try { await api('/api/admin/me', { body: { current: cur, password: pw } }); toast('Password changed. Other devices were signed out.'); setCur(''); setPw(''); setPw2(''); } catch (e) { toast((e as Error).message, true); } }}>Change password</button>
          {pw && pw2 && pw !== pw2 && <p className="sub">The passwords do not match.</p>}</div>
      </div>
    </>
  );
}
