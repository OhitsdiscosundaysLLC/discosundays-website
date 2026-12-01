'use client';
import { useEffect, useState } from 'react';
import { api } from './ui';

const Brand = () => <div className="brand" style={{ border: 0, padding: '0 0 10px' }}><b>DISCO SUNDAYS</b><div className="ttl">Website Control Center</div></div>;
const go = (next?: string | null) => { location.href = next && next.startsWith('/') && !next.startsWith('//') ? next : '/admin'; };

export function LoginForm({ next }: { next?: string }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  return (
    <form className="card" onSubmit={async (e) => { e.preventDefault(); setBusy(true); setErr(''); try { await api('/api/admin/auth/login', { body: { email, password } }); go(next); } catch (x) { setErr((x as Error).message); setBusy(false); } }}>
      <Brand /><h1>Sign in</h1><p className="sub" style={{ marginBottom: 14 }}>Administrators only.</p>
      <label className="f"><span>Email</span><input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></label>
      <label className="f"><span>Password</span><input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      {err && <p className="err">{err}</p>}
      <div className="row" style={{ justifyContent: 'space-between' }}><a href="/admin/forgot">Forgot password?</a><button className="btn pri" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></div>
    </form>
  );
}

export function SetupForm() {
  const [st, setSt] = useState<{ needed: boolean; ownerEmail: string; codeConfigured: boolean; emailConfigured: boolean } | null>(null);
  const [code, setCode] = useState(''); const [name, setName] = useState(''); const [pw, setPw] = useState(''); const [pw2, setPw2] = useState('');
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { api<typeof st>('/api/admin/auth/setup').then(setSt).catch((e) => setErr(e.message)); }, []);
  if (!st) return <div className="card"><Brand />{err ? <p className="err">{err}</p> : 'Loading…'}</div>;
  if (!st.needed) return <div className="card"><Brand /><h1>Already set up</h1><p>The owner account exists. <a href="/admin/login">Sign in</a>.</p></div>;
  return (
    <form className="card" onSubmit={async (e) => { e.preventDefault(); if (pw !== pw2) return setErr('The passwords do not match.'); setBusy(true); setErr(''); try { await api('/api/admin/auth/setup', { body: { code, name, password: pw } }); go('/admin'); } catch (x) { setErr((x as Error).message); setBusy(false); } }}>
      <Brand /><h1>Create the owner account</h1>
      <p className="sub" style={{ marginBottom: 12 }}>The owner account ({st.ownerEmail}) has full control. This page works only until it is created.</p>
      {st.codeConfigured && <label className="f"><span>Setup code (given to you privately)</span><input value={code} onChange={(e) => setCode(e.target.value)} required autoComplete="one-time-code" /></label>}
      <label className="f"><span>Your name</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label className="f"><span>Password (12+ characters, with a number or symbol)</span><input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
      <label className="f"><span>Repeat password</span><input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} required /></label>
      {err && <p className="err">{err}</p>}{msg && <p className="okc">{msg}</p>}
      <div className="row" style={{ justifyContent: 'space-between' }}>
        {st.emailConfigured ? <button type="button" className="btn ghost" onClick={async () => { setErr(''); try { await api('/api/admin/auth/setup', { body: { sendLink: true } }); setMsg(`A setup link was sent to ${st.ownerEmail}.`); } catch (x) { setErr((x as Error).message); } }}>Email me a setup link instead</button> : <span />}
        <button className="btn pri" disabled={busy || !st.codeConfigured}>Create owner account</button>
      </div>
    </form>
  );
}

export function AcceptForm({ token }: { token: string }) {
  const [info, setInfo] = useState<{ email: string; purpose: string; role: string | null } | null>(null);
  const [name, setName] = useState(''); const [pw, setPw] = useState(''); const [pw2, setPw2] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { api<typeof info>('/api/admin/auth/accept?token=' + encodeURIComponent(token)).then(setInfo).catch((e) => setErr(e.message)); }, [token]);
  if (!info) return <div className="card"><Brand />{err ? <p className="err">{err}</p> : 'Checking your link…'}</div>;
  const invite = info.purpose === 'invite';
  return (
    <form className="card" onSubmit={async (e) => { e.preventDefault(); if (pw !== pw2) return setErr('The passwords do not match.'); setBusy(true); setErr(''); try { await api('/api/admin/auth/accept', { body: { token, name, password: pw } }); go('/admin'); } catch (x) { setErr((x as Error).message); setBusy(false); } }}>
      <Brand /><h1>{invite ? 'Create your account' : 'Choose a new password'}</h1>
      <p className="sub" style={{ marginBottom: 12 }}>{info.email}{invite && info.role ? ` · ${info.role}` : ''}</p>
      {invite && <label className="f"><span>Your name</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>}
      <label className="f"><span>Password (12+ characters, with a number or symbol)</span><input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
      <label className="f"><span>Repeat password</span><input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} required /></label>
      {err && <p className="err">{err}</p>}
      <button className="btn pri" disabled={busy}>Save and sign in</button>
    </form>
  );
}

export function ForgotForm() {
  const [email, setEmail] = useState(''); const [done, setDone] = useState(false); const [err, setErr] = useState('');
  return (
    <form className="card" onSubmit={async (e) => { e.preventDefault(); setErr(''); try { await api('/api/admin/auth/forgot', { body: { email } }); setDone(true); } catch (x) { setErr((x as Error).message); } }}>
      <Brand /><h1>Reset your password</h1>
      {done ? <p>If that address belongs to an administrator, a reset link is on its way. It works for 1 hour. <a href="/admin/login">Back to sign in</a></p> : <>
        <label className="f"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></label>
        {err && <p className="err">{err}</p>}
        <div className="row" style={{ justifyContent: 'space-between' }}><a href="/admin/login">Back</a><button className="btn pri">Send reset link</button></div></>}
    </form>
  );
}
