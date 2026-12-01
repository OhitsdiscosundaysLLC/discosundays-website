'use client';
import { useEffect, useState } from 'react';
import { api, useLoad, useToast } from './ui';

type S = { recipients?: Record<string, string>; autoReply?: boolean; messages?: Record<string, { ok?: string }> };
type D = { settings: S; forms: Record<string, string>; defaults: { recipients: string; autoReply: boolean }; integrations: { name: string; status: string; detail: string }[] };

export default function FormsPage({ perms }: { perms: string[] }) {
  const { data, error } = useLoad<D>('/api/admin/forms');
  const toast = useToast();
  const [s, setS] = useState<S>({});
  useEffect(() => { if (data) setS(structuredClone(data.settings)); }, [data]);
  const owner = perms.includes('forms.edit');
  if (error) return <p className="err">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <>
      <div className="top"><div><h1>Forms &amp; Integrations</h1><div className="sub">Where form messages go, what visitors see after sending, and the status of Resend, Square, Shopify and storage.</div></div></div>
      <div className="grid g2">
        <div className="card"><h2>Form recipients</h2>
          <p className="sub">Leave empty to use the default ({data.defaults.recipients}). Several addresses: separate with commas.</p>
          {Object.entries(data.forms).map(([k, label]) => <label className="f" key={k}><span>{label}</span><input disabled={!owner} placeholder={data.defaults.recipients} value={s.recipients?.[k] || ''} onChange={(e) => setS({ ...s, recipients: { ...s.recipients, [k]: e.target.value } })} /></label>)}
          <label className="row" style={{ marginBottom: 10 }}><input type="checkbox" style={{ width: 'auto' }} disabled={!owner} checked={s.autoReply ?? data.defaults.autoReply} onChange={(e) => setS({ ...s, autoReply: e.target.checked })} /> Send visitors an automatic “we received your message” email (needs a verified sending domain in Resend)</label>
          <h3>Contact form — message after sending</h3>
          <label className="f"><span>English</span><input disabled={!owner} placeholder="Thanks for contacting us. We'll get back to you as soon as possible." value={s.messages?.en?.ok || ''} onChange={(e) => setS({ ...s, messages: { ...s.messages, en: { ok: e.target.value } } })} /></label>
          <label className="f"><span>Spanish</span><input disabled={!owner} placeholder="Gracias por contactarnos. Te responderemos lo antes posible." value={s.messages?.es?.ok || ''} onChange={(e) => setS({ ...s, messages: { ...s.messages, es: { ok: e.target.value } } })} /></label>
          <p className="sub">Form labels, placeholders and button text are edited on the form's page in the page editor.</p>
          {owner ? <button className="btn pri" onClick={async () => { try { await api('/api/admin/forms', { body: { action: 'save', settings: s } }); toast('Saved.'); } catch (e) { toast((e as Error).message, true); } }}>Save</button> : <p className="note">Only the owner changes recipients and integration settings.</p>}
        </div>
        <div className="card"><h2>Integrations</h2>
          <table className="t"><tbody>{data.integrations.map((i) => <tr key={i.name}><td><b>{i.name}</b><div className="sub">{i.detail}</div></td><td>{i.status}</td></tr>)}</tbody></table>
          <p className="sub" style={{ marginTop: 8 }}>API keys and passwords stay in Vercel's encrypted settings; they are never sent to the browser or shown here.</p>
          {owner && <button className="btn" onClick={async () => { try { const r = await api<{ to: string }>('/api/admin/forms', { body: { action: 'test' } }); toast(`Test email sent to ${r.to}. Check the inbox.`); } catch (e) { toast((e as Error).message, true); } }}>Send a test email to the owner</button>}
        </div>
      </div>
    </>
  );
}
