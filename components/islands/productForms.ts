'use client';
// Native behaviour for the theme's product forms, equivalent to Shopify's:
// - choosing options updates price, availability, the hidden variant id and ?variant= in the URL
// - "Add to cart" stores the line and opens /cart (what Shopify does when the theme has no cart drawer)
import { addLine, findVariant, money, productByHandle, type ShopifyVariant } from '@/lib/cart';
import { bookingFor, DEFAULT_BOOKING, serviceUrl, type Booking, type BookingConfig } from '@/lib/square';

export function bindProductForms(lang: string): () => void {
  const offs: (() => void)[] = [];
  const m = location.pathname.match(/\/products\/([^/?#]+)/);
  const product = m ? productByHandle(decodeURIComponent(m[1])) : null;
  const prefix = lang === 'es' ? '/es' : '';
  const handle = m ? decodeURIComponent(m[1]) : '';
  const T = lang === 'es'
    ? { book: 'Reservar ahora', bookX: (n: string) => `Reservar: ${n}`, choose: 'Elegir una sesión en Square', note: 'Esta duración todavía no se puede reservar en línea. Elige otra sesión en Square o escríbenos a ohitsdiscosundays@gmail.com.', pick: (o: string) => `En Square, elige la opción «${o}».`, aria: (n: string) => `Reservar ${n} en Square (se abre en una pestaña nueva)`, ariaList: 'Elegir una sesión en Square (se abre en una pestaña nueva)' }
    : { book: 'Book now', bookX: (n: string) => `Book ${n}`, choose: 'Choose a session on Square', note: 'This length isn’t bookable online yet. Choose another session on Square or email ohitsdiscosundays@gmail.com.', pick: (o: string) => `On Square, choose the “${o}” option.`, aria: (n: string) => `Book ${n} on Square (opens in a new tab)`, ariaList: 'Choose a session on Square (opens in a new tab)' };
  // The booking mapping saved in the admin, embedded in the page by the server (falls back to the built-in default).
  const cfg: BookingConfig = (() => {
    try { const el = document.getElementById('ds-booking'); return el?.textContent ? (JSON.parse(el.textContent) as BookingConfig) : DEFAULT_BOOKING; } catch { return DEFAULT_BOOKING; }
  })();
  const bookingFor_ = (h: string, t?: string) => bookingFor(h, t, cfg);
  const bookLabel = (h: string) => cfg.labels?.[h]?.[lang === 'es' ? 'es' : 'en'] || T.book;

  const selected = (): ShopifyVariant | undefined => {
    if (!product) return;
    const values: string[] = [];
    document.querySelectorAll('variant-radios fieldset, variant-selects .product-form__input, product-info fieldset').forEach((fs) => {
      if (fs.closest('quick-add-modal, .quick-add, product-recommendations, .card-wrapper, .card')) return;
      const checked = fs.querySelector<HTMLInputElement>('input[type=radio]:checked');
      const sel = fs.querySelector<HTMLSelectElement>('select');
      const v = checked?.value ?? sel?.value;
      if (v != null && !values.includes(v)) values.push(v);
    });
    if (!values.length) return;
    return product.variants.find((v) => [v.option1, v.option2, v.option3].filter((x) => x != null).every((o, i) => o === values[i]));
  };

  // Spanish pages show translated option labels, so fall back to the variant id in the form.
  const current = (): ShopifyVariant | undefined => {
    const byOptions = selected();
    if (byOptions) return byOptions;
    const own = Array.from(document.querySelectorAll<HTMLInputElement>('product-form input[name="id"], form#addToCartForm input[name="id"]')).find((i) => !i.closest('quick-add-modal, .quick-add, product-recommendations, .card-wrapper, .card'));
    const id = Number(own?.value);
    return product?.variants.find((v) => v.id === id) || product?.variants[0];
  };

  // Square booking: bookable services open their exact Square service in a new tab instead of entering the cart.
  // Two product templates: the theme's <product-form> and the custom "buy now" form (#addToCartForm).
  // Three places show them: the product page itself, collection cards ("quick add" on Shop and in "You may also
  // like") and the "Choose options" pop-up (<quick-add-modal>) that opens from a card.
  const BTN = 'product-form button[name="add"], form#addToCartForm #add-to-cart';
  const OTHER = 'quick-add-modal, .quick-add, product-recommendations, .card-wrapper, .card';
  const isQuick = (el: Element) => !!el.closest(OTHER);
  const mainButtons = () => Array.from(document.querySelectorAll<HTMLButtonElement>(BTN)).filter((b) => !isQuick(b));
  const mainButton = (form: Element) => form.querySelector<HTMLButtonElement>('button[name="add"], #add-to-cart');

  // Opens Square in a new full tab (the website stays open in this one). A real link click keeps it reliable on
  // mobile browsers, which block window.open() more readily.
  const openSquare = (url: string) => {
    if (url.startsWith('/')) { location.href = url; return; }
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    document.body.append(a); a.click(); a.remove();
  };

  const variantIn = (scope: ParentNode, p: { variants: ShopifyVariant[] }): ShopifyVariant | undefined => {
    const values: string[] = [];
    scope.querySelectorAll('variant-radios fieldset, variant-selects .product-form__input').forEach((fs) => {
      const checked = fs.querySelector<HTMLInputElement>('input[type=radio]:checked');
      const sel = fs.querySelector<HTMLSelectElement>('select');
      const v = checked?.value ?? sel?.value;
      if (v != null && !values.includes(v)) values.push(v);
    });
    if (!values.length) return;
    return p.variants.find((v) => [v.option1, v.option2, v.option3].filter((x) => x != null).every((o, i) => o === values[i]));
  };

  const paint = (btn: HTMLButtonElement, b: Booking, productHandle: string, withExtras: boolean) => {
    const holder = btn.parentElement!;
    const label = btn.querySelector('span') || btn;
    const single = b.services.length === 1 ? serviceUrl(b.services[0]) : '';
    // A card whose product offers a choice of Square services opens the product page to choose.
    btn.dataset.dsSquare = single || (b.unmappedVariant ? cfg.base : withExtras ? '' : `${prefix}/products/${productHandle}`);
    label.textContent = b.unmappedVariant ? T.choose : bookLabel(productHandle);
    btn.setAttribute('aria-label', single ? T.aria(b.services[0].name) : b.unmappedVariant ? T.ariaList : label.textContent);
    btn.disabled = false;
    btn.removeAttribute('aria-disabled');
    if (!withExtras) return;
    let box = holder.querySelector<HTMLElement>('.ds-square-choices');
    if (b.services.length > 1) {
      if (!box) { box = document.createElement('div'); box.className = 'ds-square-choices'; btn.after(box); }
      box.innerHTML = b.services.map((sv) => `<a class="button button--full-width button--secondary" style="margin-top:10px" href="${serviceUrl(sv)}" target="_blank" rel="noopener noreferrer" aria-label="${T.aria(sv.name).replace(/"/g, '&quot;')}">${T.bookX(sv.name)}</a>`).join('');
      btn.hidden = true;
    } else { box?.remove(); btn.hidden = false; }
    let note = holder.querySelector<HTMLElement>('.ds-square-note');
    const msg = b.unmappedVariant ? T.note : b.option ? T.pick(b.option) : '';
    if (msg) {
      if (!note) { note = document.createElement('p'); note.className = 'ds-square-note'; note.style.cssText = 'margin:10px 0 0;font-size:14px;opacity:.85'; holder.append(note); }
      note.textContent = msg;
      note.dataset.kind = b.unmappedVariant ? 'unmapped' : 'option';
    } else note?.remove();
  };

  const renderBooking = (v?: ShopifyVariant) => {
    const b = bookingFor_(handle, v?.title ?? v?.option1 ?? undefined);
    if (!b) return;
    mainButtons().forEach((btn) => paint(btn, b, handle, true));
  };

  // Cards and pop-ups: the product comes from the variant id in their own form.
  const renderScope = (scope: Element) => {
    const btn = scope.querySelector<HTMLButtonElement>(BTN);
    const form = btn?.closest('form') || scope.querySelector('form[action*="/cart/add"]');
    const idInput = form?.querySelector<HTMLInputElement>('input[name="id"]');
    const fv = idInput ? findVariant(Number(idInput.value)) : null;
    if (!btn || !fv) return;
    const isModal = scope.matches('quick-add-modal');
    const v = (isModal && variantIn(scope, fv.product)) || fv.variant;
    if (isModal && idInput && v.id !== fv.variant.id) idInput.value = String(v.id);
    const b = bookingFor_(fv.product.handle, v.title);
    scope.classList.toggle('ds-square-service', !!b);
    if (b) paint(btn, b, fv.product.handle, isModal);
  };
  const renderOthers = () => {
    document.querySelectorAll('quick-add-modal').forEach((m) => renderScope(m));
    document.querySelectorAll('.quick-add').forEach((q) => { if (!q.querySelector('quick-add-modal')) renderScope(q); });
    document.querySelectorAll('product-recommendations .card-wrapper, product-recommendations .card').forEach((c) => renderScope(c));
  };
  // The pop-up's content is fetched when it opens; re-render whenever it changes.
  let pending = 0;
  const mo = new MutationObserver(() => { clearTimeout(pending); pending = window.setTimeout(renderOthers, 60); });
  document.querySelectorAll('quick-add-modal, product-recommendations').forEach((el) => mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] }));
  offs.push(() => { mo.disconnect(); clearTimeout(pending); });

  const apply = (v: ShopifyVariant) => {
    const price = money(Math.round(parseFloat(v.price) * 100)) + ' USD';
    document.querySelectorAll('[id^="price-"] .price-item--regular, [id^="price-"] .price-item--sale').forEach((el) => { el.textContent = price; });
    document.querySelectorAll('[id^="price-"] .price').forEach((el) => el.classList.toggle('price--sold-out', !v.available));
    document.querySelectorAll<HTMLInputElement>('product-form input[name="id"], form[action*="/cart/add"] input[name="id"]').forEach((i) => { if (isQuick(i)) return; i.value = String(v.id); i.disabled = false; });
    document.querySelectorAll('shopify-payment-terms').forEach((el) => { if (!isQuick(el)) el.setAttribute('variant-id', String(v.id)); });
    mainButtons().forEach((b) => {
      b.disabled = !v.available;
      b.toggleAttribute('aria-disabled', !v.available);
    });
    const u = new URL(location.href);
    u.searchParams.set('variant', String(v.id));
    history.replaceState(history.state, '', u.toString());
    renderBooking(v);
    setTimeout(() => renderBooking(v), 400);
    setTimeout(() => renderBooking(v), 1500);
  };

  const onChange = (e: Event) => {
    const t = e.target as Element;
    if (!t.closest('variant-radios, variant-selects, product-info fieldset')) return;
    const modal = t.closest('quick-add-modal');
    if (modal) { setTimeout(() => renderScope(modal), 0); setTimeout(() => renderScope(modal), 500); return; }
    if (isQuick(t)) return;
    setTimeout(() => { const v = current(); if (v) apply(v); }, 0);
  };
  document.addEventListener('change', onChange, true);
  offs.push(() => document.removeEventListener('change', onChange, true));

  const onSubmit = (e: Event) => {
    const form = e.target as HTMLFormElement;
    if (!(form instanceof HTMLFormElement) || !/\/cart\/add/.test(form.getAttribute('action') || '') || !(form.closest('product-form') || form.getAttribute('id') === 'addToCartForm')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const btn0 = mainButton(form.closest('product-form') || form);
    if (btn0 && isQuick(btn0)) { const sc = btn0.closest('quick-add-modal') || btn0.closest('.quick-add, .card-wrapper, .card'); if (sc) renderScope(sc); }
    const sq = btn0?.dataset.dsSquare;
    if (sq) { openSquare(sq); return; }
    const fd = new FormData(form);
    const id = Number(fd.get('id')) || selected()?.id;
    if (!id) return;
    const props: Record<string, string> = {};
    fd.forEach((v, k) => { const mm = k.match(/^properties\[(.+)\]$/); if (mm && typeof v === 'string' && v) props[mm[1]] = v; });
    const qtyInput = document.querySelector<HTMLInputElement>('quantity-input input[name="quantity"], input[name="quantity"][form="' + (form.getAttribute('id') || '') + '"]');
    addLine(id, Math.max(1, Number(fd.get('quantity') || qtyInput?.value || 1)), props);
    location.href = prefix + '/cart';
  };
  document.addEventListener('submit', onSubmit, true);
  offs.push(() => document.removeEventListener('submit', onSubmit, true));

  // The theme keeps the button aria-disabled while third-party booking widgets load; clicking it must still add.
  const onClick = (e: Event) => {
    // "Choose options" on cards whose pop-up cannot load (see lib/content.ts): open the product page instead.
    const op = (e.target as Element).closest?.('[data-ds-open-page]');
    if (op) { e.preventDefault(); e.stopImmediatePropagation(); location.href = op.getAttribute('data-ds-open-page')!; return; }
    const b = (e.target as Element).closest?.(BTN) as HTMLButtonElement | null;
    if (b && isQuick(b)) { const sc = b.closest('quick-add-modal') || b.closest('.quick-add, .card-wrapper, .card'); if (sc) renderScope(sc); }
    if (b?.dataset.dsSquare) { e.preventDefault(); e.stopImmediatePropagation(); openSquare(b.dataset.dsSquare); return; }
    if (!b || b.disabled) return;
    const form = b.closest('form') || (b.form as HTMLFormElement | null);
    if (form) { e.preventDefault(); e.stopImmediatePropagation(); form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
  };
  document.addEventListener('click', onClick, true);
  offs.push(() => document.removeEventListener('click', onClick, true));

  renderOthers();
  const qt = [setTimeout(renderOthers, 1500), setTimeout(renderOthers, 4000)];
  offs.push(() => qt.forEach(clearTimeout));

  // Initial state from ?variant=
  const qv = Number(new URLSearchParams(location.search).get('variant'));
  const initial = product?.variants.find((v) => v.id === qv);
  if (initial) apply(initial);
  else renderBooking(current());
  return () => offs.forEach((o) => o());
}
