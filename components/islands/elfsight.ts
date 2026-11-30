'use client';
// Native behaviour for the sections that used to be Elfsight widgets (their markup is rendered server-side
// from content/widgets/elfsight): team-gallery lightbox, YouTube grid/slider with popup player, and the EPK and
// Mixing From Anywhere forms (delivered by email through /api/contact).
type Data = {
  kind: 'gallery' | 'youtube' | 'form';
  lightbox?: { title: string; description: string; full: string }[];
  videos?: { id: string; title: string }[];
  form?: { kind: string; successTitle: string; successText: string; fields: { type: string; label: string; required: boolean; options: string[] }[] };
};

const STYLE = `
.ds-modal{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;flex-direction:column;padding:48px 16px}
.ds-modal img{max-width:min(100%,1400px);max-height:calc(100vh - 160px);object-fit:contain}
.ds-modal .ds-modal-frame{width:min(100%,1100px);aspect-ratio:16/9;background:#000}
.ds-modal .ds-modal-frame iframe{width:100%;height:100%;border:0}
.ds-modal-cap{color:#fff;text-align:center;margin-top:14px;font:15px/1.4 inherit}
.ds-modal-cap b{display:block;font-size:17px}
.ds-modal button{position:absolute;background:none;border:0;color:#fff;cursor:pointer;font-size:40px;line-height:1;padding:8px 14px}
.ds-modal .ds-x{top:8px;right:8px}.ds-modal .ds-prev{left:4px;top:50%;transform:translateY(-50%)}.ds-modal .ds-next{right:4px;top:50%;transform:translateY(-50%)}
.ds-elf-msg{margin:12px 0;padding:12px 14px;border-radius:6px;font-size:15px}
.ds-elf-msg.err{background:#fdecec;color:#9b1c1c}.ds-elf-msg.ok{background:#e9f8ee;color:#14532d}
.ds-elf-select{width:100%;padding:12px;border:1px solid rgba(0,0,0,.2);border-radius:4px;font:inherit;background:#fff}
.ds-elf-success{text-align:center;padding:40px 16px}.ds-elf-success h3{font-size:24px;margin:0 0 10px}
`;

function modal(content: HTMLElement, onKey?: (e: KeyboardEvent) => void) {
  const m = document.createElement('div');
  m.className = 'ds-modal';
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-modal', 'true');
  m.append(content);
  const x = document.createElement('button');
  x.className = 'ds-x';
  x.setAttribute('aria-label', 'Close');
  x.innerHTML = '&times;';
  m.append(x);
  const prevFocus = document.activeElement as HTMLElement | null;
  const close = () => { m.remove(); document.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; prevFocus?.focus(); };
  const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); else onKey?.(e); };
  x.onclick = close;
  m.addEventListener('click', (e) => { if (e.target === m) close(); });
  document.addEventListener('keydown', key);
  document.documentElement.style.overflow = 'hidden';
  document.body.append(m);
  x.focus();
  return { m, close };
}

function gallery(root: HTMLElement, data: Data) {
  const items = data.lightbox || [];
  const open = (start: number) => {
    let i = start;
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center';
    const img = document.createElement('img');
    const cap = document.createElement('div');
    cap.className = 'ds-modal-cap';
    wrap.append(img, cap);
    const show = () => {
      const it = items[i];
      img.src = it.full; img.alt = it.title;
      cap.innerHTML = '';
      const b = document.createElement('b'); b.textContent = it.title;
      const d = document.createElement('span'); d.textContent = it.description;
      cap.append(b, d);
    };
    const step = (n: number) => { i = (i + n + items.length) % items.length; show(); };
    const { m } = modal(wrap, (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
    for (const [cls, n, label, sym] of [['ds-prev', -1, 'Previous', '&#8249;'], ['ds-next', 1, 'Next', '&#8250;']] as const) {
      const b = document.createElement('button'); b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = sym; b.onclick = () => step(n); m.append(b);
    }
    let x0 = 0;
    m.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    m.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
    show();
  };
  const handler = (e: Event) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-ds-lightbox]');
    if (!t || !root.contains(t)) return;
    if (e instanceof KeyboardEvent && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    open(Number(t.dataset.dsLightbox) || 0);
  };
  root.addEventListener('click', handler);
  root.addEventListener('keydown', handler);
  return () => { root.removeEventListener('click', handler); root.removeEventListener('keydown', handler); };
}

function youtube(root: HTMLElement) {
  const click = (e: Event) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-ds-video]');
    if (a && root.contains(a)) {
      e.preventDefault();
      const id = a.dataset.dsVideo!;
      const frame = document.createElement('div');
      frame.className = 'ds-modal-frame';
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      f.title = a.getAttribute('title') || 'YouTube video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      frame.append(f);
      const wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;display:flex;flex-direction:column;align-items:center';
      const cap = document.createElement('div'); cap.className = 'ds-modal-cap'; cap.textContent = f.title;
      wrap.append(frame, cap);
      modal(wrap);
      return;
    }
    const nav = (e.target as Element).closest('.ds-yt-prev, .ds-yt-next');
    if (nav && root.contains(nav)) {
      const track = root.querySelector<HTMLElement>('[data-ds-yt-track]');
      if (track) track.scrollBy({ left: (nav.classList.contains('ds-yt-next') ? 1 : -1) * track.clientWidth, behavior: 'smooth' });
    }
  };
  root.addEventListener('click', click);
  return () => root.removeEventListener('click', click);
}

const labelText = (l: Element) => (l.textContent || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();

function forms(root: HTMLElement, data: Data, lang: string) {
  const offs: (() => void)[] = [];
  const conf = data.form!;
  root.querySelectorAll<HTMLFormElement>('form[data-ds-elfsight-form]').forEach((form) => {
    // custom dropdowns -> native <select> with the original options
    form.querySelectorAll<HTMLElement>('[class*="dropdown__Container"]').forEach((dd) => {
      const fieldEl = dd.closest('[class*="Field"], [class*="field"]') || dd.parentElement!;
      const lbl = fieldEl.querySelector('label');
      const def = conf.fields.find((f) => f.type === 'dropdown' && lbl && labelText(lbl) === f.label);
      if (!def) return;
      const sel = document.createElement('select');
      sel.className = 'ds-elf-select';
      sel.name = def.label;
      sel.innerHTML = `<option value="">${lang === 'es' ? 'Selecciona…' : 'Select…'}</option>` + def.options.map((o) => `<option>${o.replace(/</g, '&lt;')}</option>`).join('');
      if (lbl) { const id = `ds-sel-${Math.random().toString(36).slice(2, 8)}`; sel.id = id; lbl.setAttribute('for', id); }
      dd.replaceWith(sel);
    });
    // file drop areas
    form.querySelectorAll<HTMLInputElement>('input[type=file]').forEach((inp) => {
      const area = inp.closest<HTMLElement>('[class*="File__DropArea"], [class*="File__Container"]') || inp.parentElement!;
      const text = area.querySelector<HTMLElement>('[class*="File__Text"]');
      const original = text?.textContent || '';
      const pick = (e: Event) => { if (e.target !== inp) inp.click(); };
      const change = () => { if (text) text.textContent = inp.files?.length ? Array.from(inp.files).map((f) => f.name).join(', ') : original; };
      const over = (e: DragEvent) => { e.preventDefault(); };
      const drop = (e: DragEvent) => { e.preventDefault(); if (e.dataTransfer?.files.length) { inp.files = e.dataTransfer.files; change(); } };
      area.addEventListener('click', pick); inp.addEventListener('change', change); area.addEventListener('dragover', over); area.addEventListener('drop', drop);
      offs.push(() => { area.removeEventListener('click', pick); inp.removeEventListener('change', change); area.removeEventListener('dragover', over); area.removeEventListener('drop', drop); });
    });
    // checkboxes rendered as custom boxes: mirror the state for styling
    form.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((cb) => {
      const sync = () => cb.closest('label, [class*="Checkbox"]')?.setAttribute('data-checked', String(cb.checked));
      cb.addEventListener('change', sync); offs.push(() => cb.removeEventListener('change', sync));
    });

    const submit = async (e: Event) => {
      e.preventDefault();
      form.querySelectorAll('.ds-elf-msg').forEach((n) => n.remove());
      const fd = new FormData();
      fd.append('form', conf.kind); fd.append('page', location.pathname); fd.append('lang', lang);
      const problems: string[] = [];
      let total = 0;
      form.querySelectorAll('label').forEach((l) => {
        const name = labelText(l);
        if (!name) return;
        const required = /\*/.test(l.textContent || '');
        const ctrl = (l.htmlFor && form.querySelector(`[id="${CSS.escape(l.htmlFor)}"]`)) ||
          (l.closest('[class*="Field"], [class*="field"]') || l.parentElement)?.querySelector('input, textarea, select');
        if (!ctrl) return;
        if (ctrl instanceof HTMLInputElement && ctrl.type === 'file') {
          for (const f of Array.from(ctrl.files || [])) { total += f.size; fd.append(name, f, f.name); }
          if (required && !ctrl.files?.length) problems.push(name);
          return;
        }
        if (ctrl instanceof HTMLInputElement && ctrl.type === 'checkbox') {
          if (required && !ctrl.checked) problems.push(name);
          fd.append(name, ctrl.checked ? 'Yes' : 'No');
          return;
        }
        const v = (ctrl as HTMLInputElement).value.trim();
        if (required && !v) problems.push(name);
        if (v) fd.append(name, v);
      });
      const es = lang === 'es';
      const show = (msg: string, ok = false) => {
        const d = document.createElement('div'); d.className = `ds-elf-msg ${ok ? 'ok' : 'err'}`; d.setAttribute('role', ok ? 'status' : 'alert'); d.textContent = msg;
        (form.querySelector('button')?.parentElement || form).before(d); d.scrollIntoView({ block: 'center', behavior: 'smooth' });
      };
      if (problems.length) return show((es ? 'Completa los campos obligatorios: ' : 'Please fill in the required fields: ') + problems.join(', '));
      if (total > 4 * 1024 * 1024) return show(es ? 'Los archivos superan 4 MB. Envía archivos más pequeños o un enlace de descarga.' : 'Files are larger than 4 MB. Please attach smaller files or include a download link (WeTransfer, Google Drive, Dropbox).');
      const btns = form.querySelectorAll('button'); btns.forEach((b) => (b.disabled = true));
      try {
        const r = await fetch('/api/contact', { method: 'POST', body: fd });
        const j = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        if (r.ok && j.ok) {
          const s = document.createElement('div'); s.className = 'ds-elf-success'; s.setAttribute('role', 'status');
          const h = document.createElement('h3'); h.textContent = conf.successTitle;
          const p = document.createElement('p'); p.textContent = conf.successText;
          s.append(h, p);
          form.replaceWith(s);
          return;
        }
        show(r.status === 422 || r.status === 413 ? j.error || '' : (es ? 'No se pudo enviar el formulario. Inténtalo más tarde o escríbenos a ohitsdiscosundays@gmail.com.' : 'Sorry, the form could not be sent right now. Please try again later or email ohitsdiscosundays@gmail.com.'));
      } catch {
        show(es ? 'Error de conexión. Inténtalo de nuevo.' : 'Connection error. Please try again.');
      } finally { btns.forEach((b) => (b.disabled = false)); }
    };
    const click = (e: Event) => { const b = (e.target as Element).closest('button'); if (b && /submit|enviar/i.test(b.textContent || '')) submit(e); };
    form.addEventListener('submit', submit); form.addEventListener('click', click);
    offs.push(() => { form.removeEventListener('submit', submit); form.removeEventListener('click', click); });
  });
  return () => offs.forEach((o) => o());
}

export function bindElfsight(lang: string): () => void {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('.ds-elfsight'));
  if (!roots.length) return () => {};
  if (!document.getElementById('ds-elfsight-style')) {
    const st = document.createElement('style'); st.id = 'ds-elfsight-style'; st.textContent = STYLE; document.head.append(st);
  }
  const offs = roots.map((root) => {
    let data: Data;
    try { data = JSON.parse(root.querySelector('script.ds-elfsight-data')?.textContent || '{}'); } catch { return () => {}; }
    if (data.kind === 'gallery') return gallery(root, data);
    if (data.kind === 'youtube') return youtube(root);
    if (data.kind === 'form') return forms(root, data, lang);
    return () => {};
  });
  return () => offs.forEach((o) => o());
}
