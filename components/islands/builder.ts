'use client';
/**
 * Visitor-side behaviour for visual-builder elements: tabs, carousels, lightbox, pop-up windows and click-to-play
 * video. Does nothing on pages without builder content. Everything works with the keyboard and respects
 * prefers-reduced-motion. Without this script the content stays readable (see lib/builder/elements2.ts).
 */
export function bindBuilder(): () => void {
  const root = document.querySelectorAll('.dsb');
  if (!root.length) return () => {};
  const off: (() => void)[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, ev: K | string, fn: (e: Event) => void) => { el.addEventListener(ev, fn); off.push(() => el.removeEventListener(ev, fn)); };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tabs (WAI-ARIA tabs pattern, automatic activation)
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-tabs]').forEach((w) => {
    const tabs = Array.from(w.querySelectorAll<HTMLButtonElement>('[role=tab]'));
    const panels = tabs.map((tb) => document.getElementById(tb.getAttribute('aria-controls') || ''));
    const select = (i: number, focus = false) => tabs.forEach((tb, k) => {
      tb.setAttribute('aria-selected', String(k === i)); tb.tabIndex = k === i ? 0 : -1;
      const p = panels[k]; if (p) p.hidden = k !== i;
      if (k === i && focus) tb.focus();
    });
    w.classList.add('is-js'); select(0);
    tabs.forEach((tb, i) => {
      on(tb, 'click', () => select(i));
      on(tb, 'keydown', (e) => { const k = (e as KeyboardEvent).key; const n = tabs.length;
        if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'Home' || k === 'End') { e.preventDefault(); select(k === 'Home' ? 0 : k === 'End' ? n - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + n) % n, true); } });
    });
  });

  // Carousels: native scroll-snap track + previous/next (+ optional autoplay with pause)
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-carousel]').forEach((c) => {
    const track = c.querySelector<HTMLElement>('.dsb-car-track'); if (!track) return;
    const step = (dir: number) => { const s = track.querySelector<HTMLElement>('.dsb-slide'); const w = s ? s.getBoundingClientRect().width + 12 : track.clientWidth;
      const max = track.scrollWidth - track.clientWidth - 2;
      const to = dir > 0 && track.scrollLeft >= max ? 0 : dir < 0 && track.scrollLeft <= 2 ? max : track.scrollLeft + dir * w;
      track.scrollTo({ left: to, behavior: reduced ? 'auto' : 'smooth' }); };
    c.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => on(b, 'click', () => step(Number(b.dataset.dir))));
    on(track, 'keydown', (e) => { const k = (e as KeyboardEvent).key; if (k === 'ArrowRight' || k === 'ArrowLeft') { e.preventDefault(); step(k === 'ArrowRight' ? 1 : -1); } });
    if (c.dataset.autoplay === '1' && !reduced) {
      let paused = false; let hover = false;
      const pb = c.querySelector<HTMLButtonElement>('[data-pause]');
      const timer = window.setInterval(() => { if (!paused && !hover && !c.contains(document.activeElement) && document.visibilityState === 'visible') step(1); }, 5000);
      off.push(() => clearInterval(timer));
      on(c, 'mouseenter', () => { hover = true; }); on(c, 'mouseleave', () => { hover = false; });
      if (pb) on(pb, 'click', () => { paused = !paused; pb.textContent = paused ? '▶' : '❚❚'; pb.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow'); });
    } else c.querySelector('[data-pause]')?.remove();
  });

  // Lightbox (native <dialog>: focus trap, Esc to close)
  let lb: HTMLDialogElement | null = null;
  const openLb = (links: HTMLAnchorElement[], i: number) => {
    if (!lb) {
      lb = document.createElement('dialog'); lb.className = 'dsb-lb'; lb.setAttribute('aria-label', 'Image viewer');
      lb.innerHTML = '<img alt=""><p></p><button type="button" class="lb-prev" aria-label="Previous image">‹</button><button type="button" class="lb-next" aria-label="Next image">›</button><button type="button" class="lb-close" aria-label="Close">✕</button>';
      document.body.appendChild(lb); const d = lb; off.push(() => d.remove());
      on(lb, 'click', (e) => { if (e.target === lb) lb!.close(); });
    }
    const d = lb; let cur = i;
    const show = () => { const a = links[cur]; const im = d.querySelector('img')!; im.src = a.href; im.alt = a.querySelector('img')?.alt || ''; d.querySelector('p')!.textContent = a.dataset.caption || ''; (d.querySelector('.lb-prev') as HTMLElement).hidden = (d.querySelector('.lb-next') as HTMLElement).hidden = links.length < 2; };
    d.querySelector<HTMLButtonElement>('.lb-prev')!.onclick = () => { cur = (cur - 1 + links.length) % links.length; show(); };
    d.querySelector<HTMLButtonElement>('.lb-next')!.onclick = () => { cur = (cur + 1) % links.length; show(); };
    d.querySelector<HTMLButtonElement>('.lb-close')!.onclick = () => d.close();
    d.onkeydown = (e) => { if (e.key === 'ArrowRight') d.querySelector<HTMLButtonElement>('.lb-next')!.click(); if (e.key === 'ArrowLeft') d.querySelector<HTMLButtonElement>('.lb-prev')!.click(); };
    const opener = links[i]; d.onclose = () => opener.focus();
    show(); d.showModal();
  };
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-lightbox]').forEach((g) => {
    const links = Array.from(g.querySelectorAll<HTMLAnchorElement>('a[data-dsb-lb]'));
    links.forEach((a, i) => on(a, 'click', (e) => { e.preventDefault(); openLb(links, i); }));
  });

  // Pop-up windows
  document.querySelectorAll<HTMLButtonElement>('.dsb [data-dsb-open]').forEach((b) => {
    const d = document.getElementById(b.dataset.dsbOpen || '') as HTMLDialogElement | null; if (!d) return;
    on(b, 'click', () => d.showModal());
    d.querySelectorAll('[data-dsb-close]').forEach((x) => on(x, 'click', () => d.close()));
    on(d, 'click', (e) => { if (e.target === d) d.close(); });
    on(d, 'close', () => b.focus());
  });

  // Click-to-play video: the player (and its requests to YouTube/Vimeo) loads only after the visitor clicks
  document.querySelectorAll<HTMLButtonElement>('.dsb [data-dsb-facade]').forEach((b) => on(b, 'click', () => {
    const box = b.parentElement!; const f = document.createElement('iframe');
    f.src = b.dataset.dsbFacade || ''; f.title = b.dataset.title || 'Video'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
    box.replaceChildren(f); f.focus();
  }));

  // Forms: show the browser's own messages next to the first invalid field before sending
  document.querySelectorAll<HTMLFormElement>('.dsb form.dsb-form').forEach((f) => on(f, 'submit', (e) => {
    f.querySelectorAll('[aria-invalid]').forEach((x) => x.removeAttribute('aria-invalid'));
    if (!f.checkValidity()) { e.preventDefault(); e.stopImmediatePropagation(); const bad = Array.from(f.elements).filter((x) => !(x as HTMLInputElement).validity.valid) as HTMLElement[]; bad.forEach((x) => x.setAttribute('aria-invalid', 'true')); bad[0]?.focus(); f.reportValidity(); }
  }));

  // ---- increment 3 ----
  // Scroll-into-view effects (fade/slide groups, bars, rings, timelines, letters, typewriter, image reveal)
  const ioEls = document.querySelectorAll<HTMLElement>('.dsb .dsb-io');
  if (ioEls.length) {
    if (reduced || !('IntersectionObserver' in window)) ioEls.forEach((el) => el.classList.add('is-in'));
    else { const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
      ioEls.forEach((el) => io.observe(el)); off.push(() => io.disconnect()); }
  }
  // Counting numbers
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-count]').forEach((el) => {
    const to = Number(el.dataset.dsbCount) || 0; if (reduced || !('IntersectionObserver' in window)) return;
    el.textContent = '0';
    const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now();
      const tick = (now: number) => { const k = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); });
    io.observe(el); off.push(() => io.disconnect());
  });
  // Countdowns
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-countdown]').forEach((el) => {
    const end = new Date(el.dataset.dsbCountdown || '').getTime(); if (!Number.isFinite(end)) return;
    const set = (u: string, v: number) => { const b = el.querySelector(`[data-u="${u}"]`); if (b) b.textContent = String(v).padStart(2, '0'); };
    const run = () => { const ms = end - Date.now();
      if (ms <= 0) { const box = el.querySelector('.dsb-cd-u'); if (box) box.textContent = el.dataset.done || ''; clearInterval(timer); return; }
      set('d', Math.floor(ms / 864e5)); set('h', Math.floor(ms / 36e5) % 24); set('m', Math.floor(ms / 6e4) % 60); set('s', Math.floor(ms / 1e3) % 60); };
    const timer = setInterval(run, 1000); run(); off.push(() => clearInterval(timer));
  });
  // Copy and share
  const say = (btn: HTMLElement, msg: string) => { const live = btn.parentElement?.querySelector('[aria-live]'); if (live) live.textContent = msg; const old = btn.textContent; btn.textContent = msg; setTimeout(() => { btn.textContent = old; }, 1600); };
  document.querySelectorAll<HTMLButtonElement>('.dsb [data-dsb-copy]').forEach((b) => on(b, 'click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.dsbCopy || location.href); say(b, b.dataset.done || 'Copied'); } catch { say(b, 'Press Ctrl+C to copy'); } }));
  document.querySelectorAll<HTMLButtonElement>('.dsb [data-dsb-share]').forEach((b) => on(b, 'click', async () => {
    const data = { title: document.title, url: location.href };
    if (navigator.share) { try { await navigator.share(data); } catch { /* cancelled */ } return; }
    try { await navigator.clipboard.writeText(location.href); say(b, 'Link copied'); } catch { /* ignore */ } }));
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-sharebar]').forEach((bar) => {
    const u = encodeURIComponent(location.href), tt = encodeURIComponent(document.title);
    bar.querySelectorAll<HTMLAnchorElement>('a[data-net]').forEach((a) => { const n = a.dataset.net;
      a.href = n === 'x' ? `https://x.com/intent/post?url=${u}&text=${tt}` : n === 'fb' ? `https://www.facebook.com/sharer/sharer.php?u=${u}` : n === 'wa' ? `https://wa.me/?text=${tt}%20${u}` : `mailto:?subject=${tt}&body=${u}`; });
  });
  // Rotating words (one visible at a time)
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-rotate]').forEach((w) => {
    const ws = Array.from(w.children) as HTMLElement[]; if (ws.length < 2 || reduced) return;
    const per = (parseFloat(getComputedStyle(w.parentElement!).getPropertyValue('--dsb-sp')) || 12) * 1000 / ws.length; let i = 0;
    const timer = setInterval(() => { ws[i].classList.remove('on'); i = (i + 1) % ws.length; ws[i].classList.add('on'); }, Math.max(1200, per));
    off.push(() => clearInterval(timer));
  });
  // Back to top
  const tops = document.querySelectorAll<HTMLAnchorElement>('.dsb [data-dsb-totop]');
  if (tops.length) { const upd = () => tops.forEach((a) => a.classList.toggle('is-on', scrollY > 600)); on(window, 'scroll', upd); upd();
    tops.forEach((a) => on(a, 'click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); })); }
  // Before / after slider
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-ba]').forEach((w) => { const r = w.querySelector('input'); if (r) on(r, 'input', () => w.style.setProperty('--pos', `${r.value}%`)); });
  // Slider form field value
  document.querySelectorAll<HTMLInputElement>('.dsb input[data-dsb-range]').forEach((r) => on(r, 'input', () => { const o = r.nextElementSibling; if (o) o.textContent = (r.dataset.dsbRange || '') + r.value; }));
  // Filterable gallery
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-filter]').forEach((g) => {
    const btns = Array.from(g.querySelectorAll<HTMLButtonElement>('.dsb-fg-b button'));
    btns.forEach((b) => on(b, 'click', () => { const f = b.dataset.f || ''; btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      g.querySelectorAll<HTMLElement>('.dsb-fg-g figure').forEach((fig) => { fig.hidden = !!f && fig.dataset.tag !== f; }); }));
  });
  // Main image + thumbnails
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-thumbs]').forEach((g) => {
    const main = g.querySelector<HTMLImageElement>('.dsb-thumbs-main img'); const bs = Array.from(g.querySelectorAll<HTMLButtonElement>('.dsb-thumbs-row button'));
    bs.forEach((b) => on(b, 'click', () => { if (main && b.dataset.src) { main.src = b.dataset.src; main.alt = b.dataset.alt || ''; } bs.forEach((x) => x.setAttribute('aria-current', String(x === b))); }));
  });
  // Video playlist: first click loads the player in the big box
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-playlist]').forEach((pl) => {
    const main = pl.querySelector<HTMLElement>('.dsb-vl-main'); if (!main) return;
    pl.querySelectorAll<HTMLButtonElement>('[data-dsb-pl]').forEach((b) => on(b, 'click', () => {
      const f = document.createElement('iframe'); f.src = b.dataset.dsbPl || ''; f.title = b.dataset.title || 'Video'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      main.replaceChildren(f); main.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' }); }));
  });
  // Background video pause button
  document.querySelectorAll<HTMLButtonElement>('.dsb [data-dsb-vpause]').forEach((b) => on(b, 'click', () => {
    const v = b.parentElement?.querySelector('video'); if (!v) return; if (v.paused) { v.play(); b.textContent = '❚❚'; b.setAttribute('aria-label', 'Pause background video'); } else { v.pause(); b.textContent = '▶'; b.setAttribute('aria-label', 'Play background video'); } }));
  // Parallax (images/groups move a little slower than the page)
  const px = document.querySelectorAll<HTMLElement>('.dsb [data-dsb-parallax]');
  if (px.length && !reduced) { const upd = () => px.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; el.style.setProperty('--dsb-py', `${(-k * 40).toFixed(1)}px`); if (el.classList.contains('dsb-mo')) el.style.transform = `translateY(${(-k * 40).toFixed(1)}px)`; });
    on(window, 'scroll', upd); upd(); }
  // Magnetic buttons and tilting cards (pointer devices only)
  if (!reduced && matchMedia('(hover:hover)').matches) {
    document.querySelectorAll<HTMLElement>('.dsb [data-dsb-magnetic]').forEach((b) => { on(b, 'mousemove', (e) => { const r = b.getBoundingClientRect(); const me = e as MouseEvent; b.style.transform = `translate(${(me.clientX - r.left - r.width / 2) * 0.25}px,${(me.clientY - r.top - r.height / 2) * 0.35}px)`; }); on(b, 'mouseleave', () => { b.style.transform = ''; }); });
    document.querySelectorAll<HTMLElement>('.dsb [data-dsb-tilt]').forEach((c) => { on(c, 'mousemove', (e) => { const r = c.getBoundingClientRect(); const me = e as MouseEvent; c.style.transform = `perspective(700px) rotateY(${((me.clientX - r.left) / r.width - 0.5) * 8}deg) rotateX(${(0.5 - (me.clientY - r.top) / r.height) * 8}deg)`; }); on(c, 'mouseleave', () => { c.style.transform = ''; }); });
  }
  // Language links: same page in the other language
  document.querySelectorAll<HTMLAnchorElement>('.dsb a[data-dsb-lang]').forEach((a) => {
    const path = location.pathname.replace(/^\/es(?=\/|$)/, '') || '/'; const es = location.pathname === '/es' || location.pathname.startsWith('/es/');
    a.href = a.dataset.dsbLang === 'es' ? (path === '/' ? '/es' : `/es${path}`) : path; if ((a.dataset.dsbLang === 'es') === es) a.setAttribute('aria-current', 'true');
  });
  // Menus that link to #sections highlight the section in view
  document.querySelectorAll<HTMLElement>('.dsb [data-dsb-spy]').forEach((nav) => {
    const as = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).filter((a) => a.getAttribute('href')!.length > 1); if (!as.length || !('IntersectionObserver' in window)) return;
    const map = new Map<Element, HTMLAnchorElement>(); as.forEach((a) => { const t = document.getElementById(decodeURIComponent(a.getAttribute('href')!.slice(1))); if (t) map.set(t, a); });
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { as.forEach((x) => x.classList.remove('is-on')); map.get(en.target)?.classList.add('is-on'); } }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_a, t) => io.observe(t)); off.push(() => io.disconnect());
  });

  return () => off.forEach((u) => u());
}
