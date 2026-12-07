'use client';
import { useMemo, useRef, useState } from 'react';
import { api, Confirm, fmtDate, Modal, useLoad, useToast } from './ui';

export type MediaItem = { id?: number; url: string; name: string; folder: string; type: 'image' | 'video' | 'audio' | 'other'; size: number; width?: number | null; height?: number | null; alt?: string; source: 'upload' | 'site'; created_at?: string };
type Lib = { items: MediaItem[]; driver: 'blob' | 'local'; maxMb: number };
const kb = (n: number) => (n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');

async function dims(file: File): Promise<{ width?: number; height?: number }> {
  if (!file.type.startsWith('image/')) return {};
  return new Promise((res) => { const i = new Image(); i.onload = () => res({ width: i.naturalWidth, height: i.naturalHeight }); i.onerror = () => res({}); i.src = URL.createObjectURL(file); });
}

/** Uploads files to Vercel Blob straight from the browser (or the local driver in development), then registers them. */
export async function uploadFiles(files: File[], folder: string, driver: 'blob' | 'local', onProgress?: (msg: string) => void) {
  const out: string[] = [];
  for (const f of files) {
    onProgress?.(`Uploading ${f.name}…`);
    let url: string, pathname: string;
    if (driver === 'blob') {
      const { upload } = await import('@vercel/blob/client');
      const safe = f.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
      const r = await upload(`media/${folder ? folder.replace(/[^a-z0-9/_-]+/gi, '-') + '/' : ''}${safe}`, f, { access: 'public', handleUploadUrl: '/api/admin/media/upload', contentType: f.type, multipart: f.size > 20 * 1024 * 1024 });
      url = r.url; pathname = r.pathname;
    } else {
      const fd = new FormData(); fd.append('file', f);
      const r = await fetch('/api/admin/media/local', { method: 'POST', body: fd, credentials: 'same-origin' });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Upload failed');
      url = j.url; pathname = j.pathname;
    }
    await api('/api/admin/media', { body: { url, pathname, name: f.name, folder, contentType: f.type, size: f.size, ...(await dims(f)) } });
    out.push(url);
  }
  return out;
}

function useFiltered(items: MediaItem[], kind: string, src: string, folder: string, qs: string) {
  return useMemo(() => items.filter((m) => (kind === 'all' || m.type === kind) && (src === 'all' || m.source === src) && (folder === 'all' || m.folder === folder) && (!qs || (m.name + ' ' + m.url).toLowerCase().includes(qs.toLowerCase()))), [items, kind, src, folder, qs]);
}

export default function MediaLibrary({ perms }: { perms: string[] }) {
  const { data, error, reload } = useLoad<Lib>('/api/admin/media');
  const toast = useToast();
  const [kind, setKind] = useState('all'); const [src, setSrc] = useState('all'); const [folder, setFolder] = useState('all'); const [qs, setQs] = useState('');
  const [busy, setBusy] = useState(''); const [open, setOpen] = useState<MediaItem | null>(null); const [upFolder, setUpFolder] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const items = useFiltered(data?.items || [], kind, src, folder, qs).slice(0, 600);
  const folders = useMemo(() => [...new Set((data?.items || []).map((m) => m.folder))].sort(), [data]);
  const doUpload = async (files: File[]) => {
    if (!files.length || !data) return;
    const tooBig = files.find((f) => f.size > data.maxMb * 1048576); if (tooBig) return toast(`${tooBig.name} is larger than ${data.maxMb} MB.`, true);
    try { await uploadFiles(files, upFolder, data.driver, setBusy); toast(`${files.length} file(s) uploaded.`); reload(); } catch (e) { toast((e as Error).message, true); } finally { setBusy(''); }
  };
  return (
    <>
      <div className="top"><div><h1>Media Library</h1><div className="sub">Images and videos for the website. Files that came with the site are read-only, but you can replace them everywhere with an upload.</div></div>
        {perms.includes('media.upload') && <div className="row"><input placeholder="Folder for uploads (optional)" value={upFolder} onChange={(e) => setUpFolder(e.target.value)} style={{ width: 220 }} list="ds-folders" /><button className="btn pri" onClick={() => input.current?.click()} disabled={!!busy}>{busy || 'Upload images or videos'}</button>
          <input ref={input} type="file" multiple accept="image/*,video/mp4,video/webm,video/quicktime,audio/mpeg,audio/wav,audio/x-wav,audio/aac,audio/mp4,.mp3,.wav,.m4a" hidden onChange={(e) => { doUpload(Array.from(e.target.files || [])); e.target.value = ''; }} /></div>}
      </div>
      <datalist id="ds-folders">{folders.filter((f) => !f.startsWith('site')).map((f) => <option key={f} value={f} />)}</datalist>
      <div className="card" style={{ marginBottom: 12 }} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (perms.includes('media.upload')) doUpload(Array.from(e.dataTransfer.files)); }}>
        <div className="row">
          <input className="grow" style={{ maxWidth: 320 }} placeholder="Search by file name" value={qs} onChange={(e) => setQs(e.target.value)} />
          <select value={kind} onChange={(e) => setKind(e.target.value)} style={{ width: 130 }}><option value="all">All types</option><option value="image">Images</option><option value="video">Videos</option></select>
          <select value={src} onChange={(e) => setSrc(e.target.value)} style={{ width: 160 }}><option value="all">Uploads and site</option><option value="upload">My uploads</option><option value="site">Came with the site</option></select>
          <select value={folder} onChange={(e) => setFolder(e.target.value)} style={{ width: 200 }}><option value="all">All folders</option>{folders.map((f) => <option key={f} value={f}>{f || '(no folder)'}</option>)}</select>
          <span className="sub">{items.length} shown · drop files here to upload</span>
        </div>
      </div>
      {error && <p className="err">{error}</p>}
      {!data ? 'Loading…' : <div className="thumbs">{items.map((m) => (
        <div key={m.url} className="thumb" onClick={() => setOpen(m)} title={m.name}>
          {m.type === 'video' ? <video src={m.url} muted preload="metadata" /> : <img src={m.url} alt={m.alt || ''} loading="lazy" />}
          <div className="m">{m.name}<div className="sub">{m.source === 'site' ? 'site' : m.folder || 'upload'} · {kb(m.size)}</div></div>
        </div>))}</div>}
      {open && data && <MediaDetails item={open} perms={perms} driver={data.driver} onClose={() => setOpen(null)} onChanged={() => { setOpen(null); reload(); }} />}
    </>
  );
}

function MediaDetails({ item, perms, driver, onClose, onChanged }: { item: MediaItem; perms: string[]; driver: 'blob' | 'local'; onClose: () => void; onChanged: () => void }) {
  const toast = useToast();
  const { data: usage } = useLoad<{ uses: { path: string; where: string; count: number }[] }>(`/api/admin/media/usage?url=${encodeURIComponent(item.url)}`);
  const [name, setName] = useState(item.name); const [folder, setFolder] = useState(item.folder); const [alt, setAlt] = useState(item.alt || '');
  const [confirmDel, setConfirmDel] = useState<null | { uses: { path: string; where: string }[] }>(null);
  const [replacing, setReplacing] = useState(false); const [publishNow, setPublishNow] = useState(false);
  const up = item.source === 'upload';
  const del = async (force?: string) => {
    try { await api('/api/admin/media/item', { body: { action: 'delete', id: item.id, force } }); toast('Deleted.'); onChanged(); }
    catch (e) { const err = e as Error; if (/used on the website/.test(err.message)) setConfirmDel({ uses: usage?.uses || [] }); else toast(err.message, true); }
  };
  return (
    <Modal title={item.name} onClose={onClose} wide>
      <div className="grid g2">
        <div>{item.type === 'video' ? <video src={item.url} controls style={{ width: '100%', borderRadius: 8 }} /> : <img src={item.url} alt={item.alt || ''} style={{ width: '100%', borderRadius: 8, background: '#222' }} />}
          <p className="sub" style={{ wordBreak: 'break-all' }}>{item.url}<br />{kb(item.size)}{item.width ? ` · ${item.width}×${item.height}` : ''}{item.created_at ? ` · uploaded ${fmtDate(item.created_at)}` : ''}</p>
          <div className="row"><button className="btn sm" onClick={() => { navigator.clipboard.writeText(item.url); toast('Link copied.'); }}>Copy link</button><a className="btn sm" href={item.url} target="_blank" rel="noreferrer">Open</a></div>
        </div>
        <div>
          {up ? <>
            <label className="f"><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="f"><span>Folder</span><input value={folder} onChange={(e) => setFolder(e.target.value)} /></label>
            <label className="f"><span>Default alt text</span><input value={alt} onChange={(e) => setAlt(e.target.value)} /></label>
            <div className="row" style={{ marginBottom: 12 }}><button className="btn pri sm" onClick={async () => { await api('/api/admin/media/item', { body: { action: 'update', id: item.id, name, folder, alt } }); toast('Saved.'); onChanged(); }}>Save</button>
              {perms.includes('media.delete') && <button className="btn bad sm" onClick={() => del()}>Delete</button>}</div>
            <p className="sub">Renaming changes the name shown here; the file's web address stays the same, so nothing on the site breaks.</p>
          </> : <p className="note">This file came with the website. It cannot be renamed or deleted, but you can replace it everywhere it is used.</p>}
          <h3 style={{ marginTop: 12 }}>Where it is used</h3>
          {!usage ? 'Checking…' : !usage.uses.length ? <p className="sub">Not used on any page.</p> :
            <ul style={{ paddingLeft: 18, margin: 0 }}>{usage.uses.map((u, i) => <li key={i}>{u.where === 'header' || u.where === 'footer' ? u.path : <a href={`/admin/edit?path=${encodeURIComponent(u.path)}`}>{u.path}</a>} <span className="sub">({u.where}{u.count > 1 ? `, ${u.count}×` : ''})</span></li>)}</ul>}
          {perms.includes('content.edit') && usage && usage.uses.length > 0 && <>
            <h3 style={{ marginTop: 12 }}>Replace everywhere</h3>
            <p className="sub">Puts another file in every place this one is used. Pages get the change in their draft{perms.includes('content.publish') ? ', or you can publish straight away' : ''}.</p>
            {perms.includes('content.publish') && <label className="row" style={{ marginBottom: 8 }}><input type="checkbox" style={{ width: 'auto' }} checked={publishNow} onChange={(e) => setPublishNow(e.target.checked)} /> Publish the changed pages now</label>}
            <button className="btn sm" onClick={() => setReplacing(true)}>Choose replacement…</button></>}
        </div>
      </div>
      {replacing && <MediaPicker kind={item.type === 'video' ? 'video' : 'image'} driver={driver} onClose={() => setReplacing(false)} onPick={async (url) => {
        setReplacing(false);
        try { const r = await api<{ pages: string[] }>('/api/admin/media/item', { body: { action: 'replace', url: item.url, newUrl: url, publish: publishNow } }); toast(`Replaced on ${r.pages.length} page(s)${publishNow ? ' and published' : ' (in drafts)'}.`); onChanged(); } catch (e) { toast((e as Error).message, true); }
      }} />}
      {confirmDel && <Confirm title="This file is in use" typed="DELETE" okLabel="Delete anyway" onClose={() => setConfirmDel(null)} onConfirm={(v) => del(v)} message={<><p>Deleting it will leave broken images on:</p><ul>{confirmDel.uses.map((u, i) => <li key={i}>{u.path} ({u.where})</li>)}</ul><p>Consider <b>Replace everywhere</b> first.</p></>} />}
    </Modal>
  );
}

/** Modal used by the page editor and SEO settings to choose (or upload) an image or video. */
export function MediaPicker({ kind, onPick, onClose, driver: d }: { kind: 'image' | 'video' | 'audio'; onPick: (url: string) => void; onClose: () => void; driver?: 'blob' | 'local' }) {
  const { data, reload } = useLoad<Lib>('/api/admin/media');
  const toast = useToast();
  const [qs, setQs] = useState(''); const [src, setSrc] = useState('all'); const [url, setUrl] = useState(''); const [busy, setBusy] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const items = useFiltered(data?.items || [], kind, src, 'all', qs).slice(0, 300);
  return (
    <Modal title={kind === 'video' ? 'Choose a video' : kind === 'audio' ? 'Choose an audio file' : 'Choose an image'} onClose={onClose} wide>
      <div className="row" style={{ marginBottom: 10 }}>
        <input className="grow" style={{ maxWidth: 300 }} placeholder="Search" value={qs} onChange={(e) => setQs(e.target.value)} autoFocus />
        <select value={src} onChange={(e) => setSrc(e.target.value)} style={{ width: 170 }}><option value="all">Uploads and site</option><option value="upload">My uploads</option><option value="site">Came with the site</option></select>
        <button className="btn pri" disabled={!!busy || !data} onClick={() => input.current?.click()}>{busy || 'Upload new'}</button>
        <input ref={input} type="file" hidden accept={kind === 'video' ? 'video/mp4,video/webm,video/quicktime' : kind === 'audio' ? 'audio/mpeg,audio/wav,audio/x-wav,audio/aac,audio/mp4,.mp3,.wav,.m4a' : 'image/*'} onChange={async (e) => { const f = Array.from(e.target.files || []); e.target.value = ''; if (!f.length || !data) return; try { const [u] = await uploadFiles(f, '', d || data.driver, setBusy); setBusy(''); reload(); onPick(u); } catch (x) { setBusy(''); toast((x as Error).message, true); } }} />
      </div>
      <div className="row" style={{ marginBottom: 10 }}><input className="grow" placeholder="…or paste an image/video URL" value={url} onChange={(e) => setUrl(e.target.value)} /><button className="btn" disabled={!url} onClick={() => onPick(url.trim())}>Use URL</button></div>
      {!data ? 'Loading…' : <div className="thumbs">{items.map((m) => (
        <div key={m.url} className="thumb" onClick={() => onPick(m.url)} title={m.name}>
          {m.type === 'video' ? <video src={m.url} muted preload="metadata" /> : <img src={m.url} alt="" loading="lazy" />}
          <div className="m">{m.name}</div></div>))}</div>}
    </Modal>
  );
}
