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

  return () => off.forEach((u) => u());
}
