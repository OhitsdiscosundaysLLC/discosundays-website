'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/** JSON fetch for the admin API: same-origin cookies, errors thrown with the server's message. */
export async function api<T = Record<string, unknown>>(url: string, opts: { method?: string; body?: unknown } = {}): Promise<T> {
  const r = await fetch(url, {
    method: opts.method || (opts.body ? 'POST' : 'GET'),
    headers: opts.body ? { 'content-type': 'application/json' } : undefined,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: 'same-origin',
    cache: 'no-store',
  });
  const data = await r.json().catch(() => ({}));
  if (r.status === 401 && typeof window !== 'undefined' && !location.pathname.startsWith('/admin/login')) location.href = '/admin/login?next=' + encodeURIComponent(location.pathname + location.search);
  if (!r.ok) throw new Error((data as { error?: string }).error || `Request failed (${r.status})`);
  return data as T;
}

type ToastT = { msg: string; err?: boolean } | null;
const ToastCtx = createContext<(msg: string, err?: boolean) => void>(() => {});
export function ToastHost({ children }: { children: React.ReactNode }) {
  const [t, setT] = useState<ToastT>(null);
  const timer = useRef<number>(0);
  const show = useCallback((msg: string, err?: boolean) => { setT({ msg, err }); clearTimeout(timer.current); timer.current = window.setTimeout(() => setT(null), err ? 7000 : 3500); }, []);
  return <ToastCtx.Provider value={show}>{children}{t && <div className={`toast ${t.err ? 'err' : ''}`} role="status">{t.msg}</div>}</ToastCtx.Provider>;
}
export const useToast = () => useContext(ToastCtx);

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="modalbg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} style={wide ? { maxWidth: 1100 } : undefined}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}><h2 style={{ margin: 0 }}>{title}</h2><button className="btn sm ghost" onClick={onClose} aria-label="Close">✕</button></div>
        {children}
      </div>
    </div>
  );
}

/** Confirmation for destructive actions; `typed` requires the user to type a word (e.g. DELETE). */
export function Confirm({ title, message, typed, danger = true, onConfirm, onClose, okLabel = 'Confirm' }: { title: string; message: React.ReactNode; typed?: string; danger?: boolean; onConfirm: (typedValue: string) => Promise<void> | void; onClose: () => void; okLabel?: string }) {
  const [v, setV] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <Modal title={title} onClose={onClose}>
      <div style={{ marginBottom: 12 }}>{message}</div>
      {typed && <label className="f"><span>Type <b>{typed}</b> to confirm</span><input value={v} onChange={(e) => setV(e.target.value)} autoFocus /></label>}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn" onClick={onClose}>Cancel</button>
        <button className={`btn ${danger ? 'bad' : 'pri'}`} disabled={busy || (!!typed && v !== typed)} onClick={async () => { setBusy(true); try { await onConfirm(v); onClose(); } finally { setBusy(false); } }}>{okLabel}</button>
      </div>
    </Modal>
  );
}

export function useLoad<T>(url: string | null, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!url) return;
    let live = true;
    api<T>(url).then((d) => live && (setData(d), setError(''))).catch((e) => live && setError(e.message));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, n, ...deps]);
  return { data, error, reload: () => setN((x) => x + 1), setData };
}

export const fmtDate = (s?: string | null) => (s ? new Date(s).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—');

export function StatusPill({ status, hasDraft }: { status: string; hasDraft?: boolean }) {
  const cls = status === 'live' ? 'live' : status === 'new' ? 'new' : 'off';
  const label = status === 'live' ? 'Published' : status === 'new' ? 'Not published' : status === 'unpublished' ? 'Unpublished' : status === 'deleted' ? 'In bin' : status === 'moved' ? 'Moved' : status;
  return <span className="row" style={{ gap: 4 }}><span className={`pill ${cls}`}>{label}</span>{hasDraft && <span className="pill draft">Draft changes</span>}</span>;
}
