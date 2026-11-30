'use client';
// Native behaviour for the theme's product forms, equivalent to Shopify's:
// - choosing options updates price, availability, the hidden variant id and ?variant= in the URL
// - "Add to cart" stores the line and opens /cart (what Shopify does when the theme has no cart drawer)
import { addLine, findVariant, money, productByHandle, type ShopifyVariant } from '@/lib/cart';
import { bookingFor, squareServiceUrl, SQUARE_BOOKING_BASE } from '@/lib/square';

export function bindProductForms(lang: string): () => void {
  const offs: (() => void)[] = [];
  const m = location.pathname.match(/\/products\/([^/?#]+)/);
  const product = m ? productByHandle(decodeURIComponent(m[1])) : null;
  const prefix = lang === 'es' ? '/es' : '';
  const handle = m ? decodeURIComponent(m[1]) : '';
  const T = lang === 'es'
    ? { book: 'Reservar ahora', bookX: (n: string) => `Reservar: ${n}`, choose: 'Elegir una sesión en Square', note: 'Esta duración todavía no se puede reservar en línea. Elige otra sesión en Square o escríbenos a ohitsdiscosundays@gmail.com.', pick: (o: string) => `En Square, elige la opción «${o}».` }
    : { book: 'Book now', bookX: (n: string) => `Book ${n}`, choose: 'Choose a session on Square', note: 'This length isn’t bookable online yet. Choose another session on Square or email ohitsdiscosundays@gmail.com.', pick: (o: string) => `On Square, choose the “${o}” option.` };

  const selected = (): ShopifyVariant | undefined => {
    if (!product) return;
    const values: string[] = [];
    document.querySelectorAll('variant-radios fieldset, variant-selects .product-form__input, product-info fieldset').forEach((fs) => {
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
    const id = Number(document.querySelector<HTMLInputElement>('product-form input[name="id"], form#addToCartForm input[name="id"]')?.value);
    return product?.variants.find((v) => v.id === id) || product?.variants[0];
  };

  // Square booking: bookable services book their exact Square service instead of being added to the cart.
  // Two product templates: the theme's <product-form> and the custom "buy now" form (#addToCartForm).
  const BTN = 'product-form button[name="add"], form#addToCartForm #add-to-cart';
  // Collection cards ("quick add" on Shop, "You may also like") are separate products, never the page's product.
  const isQuick = (el: Element) => !!el.closest('.quick-add, product-recommendations, .card-wrapper, .card');
  const mainButtons = () => Array.from(document.querySelectorAll<HTMLButtonElement>(BTN)).filter((b) => !isQuick(b));
  const quickTarget = (btn: HTMLButtonElement): string => {
    const id = Number(btn.closest('form')?.querySelector<HTMLInputElement>('input[name="id"]')?.value);
    const fv = id ? findVariant(id) : null;
    const bk = fv ? bookingFor(fv.product.handle, fv.variant.title) : null;
    if (!fv || !bk) return '';
    // One Square service (and no option to pick): go straight to it; otherwise open the product page to choose.
    return bk.services.length === 1 && !bk.option && !bk.unmappedVariant ? squareServiceUrl(bk.services[0].id) : `${prefix}/products/${fv.product.handle}`;
  };
  const tagQuick = () => document.querySelectorAll<HTMLButtonElement>(BTN).forEach((btn) => {
    if (!isQuick(btn) || btn.dataset.dsSquare) return;
    const t = quickTarget(btn);
    if (!t) return;
    btn.dataset.dsSquare = t;
    (btn.querySelector('span') || btn).textContent = T.book;
  });
  const mainButton = (form: Element) => form.querySelector<HTMLButtonElement>('button[name="add"], #add-to-cart');
  const renderBooking = (v?: ShopifyVariant) => {
    const b = bookingFor(handle, v?.title ?? v?.option1 ?? undefined);
    if (!b) return;
    mainButtons().forEach((btn) => {
      const holder = btn.parentElement!;
      const label = btn.querySelector('span') || btn;
      const single = b.services.length === 1 ? squareServiceUrl(b.services[0].id) : '';
      btn.dataset.dsSquare = single || (b.unmappedVariant ? SQUARE_BOOKING_BASE : '');
      label.textContent = b.unmappedVariant ? T.choose : T.book;
      btn.disabled = false;
      btn.removeAttribute('aria-disabled');
      let box = holder.querySelector<HTMLElement>('.ds-square-choices');
      if (b.services.length > 1) {
        if (!box) { box = document.createElement('div'); box.className = 'ds-square-choices'; btn.after(box); }
        box.innerHTML = b.services.map((sv) => `<a class="button button--full-width button--secondary" style="margin-top:10px" href="${squareServiceUrl(sv.id)}">${T.bookX(sv.name)}</a>`).join('');
        btn.hidden = true;
      } else { box?.remove(); btn.hidden = false; }
      let note = holder.querySelector<HTMLElement>('.ds-square-note');
      const msg = b.unmappedVariant ? T.note : b.option ? T.pick(b.option) : '';
      if (msg) {
        if (!note) { note = document.createElement('p'); note.className = 'ds-square-note'; note.style.cssText = 'margin:10px 0 0;font-size:14px;opacity:.85'; holder.append(note); }
        note.textContent = msg;
        note.dataset.kind = b.unmappedVariant ? 'unmapped' : 'option';
      } else note?.remove();
    });
  };

  const apply = (v: ShopifyVariant) => {
    const price = money(Math.round(parseFloat(v.price) * 100)) + ' USD';
    document.querySelectorAll('[id^="price-"] .price-item--regular, [id^="price-"] .price-item--sale').forEach((el) => { el.textContent = price; });
    document.querySelectorAll('[id^="price-"] .price').forEach((el) => el.classList.toggle('price--sold-out', !v.available));
    document.querySelectorAll<HTMLInputElement>('product-form input[name="id"], form[action*="/cart/add"] input[name="id"]').forEach((i) => { i.value = String(v.id); i.disabled = false; });
    document.querySelectorAll('shopify-payment-terms').forEach((el) => el.setAttribute('variant-id', String(v.id)));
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
    if (btn0 && isQuick(btn0) && !btn0.dataset.dsSquare) { const t = quickTarget(btn0); if (t) btn0.dataset.dsSquare = t; }
    const sq = btn0?.dataset.dsSquare;
    if (sq) { location.href = sq; return; }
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
    const b = (e.target as Element).closest?.(BTN) as HTMLButtonElement | null;
    if (b && isQuick(b) && !b.dataset.dsSquare) { const t = quickTarget(b); if (t) b.dataset.dsSquare = t; }
    if (b?.dataset.dsSquare) { e.preventDefault(); e.stopImmediatePropagation(); location.href = b.dataset.dsSquare; return; }
    if (!b || b.disabled) return;
    const form = b.closest('form') || (b.form as HTMLFormElement | null);
    if (form) { e.preventDefault(); e.stopImmediatePropagation(); form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
  };
  document.addEventListener('click', onClick, true);
  offs.push(() => document.removeEventListener('click', onClick, true));

  tagQuick();
  const qt = [setTimeout(tagQuick, 1500), setTimeout(tagQuick, 4000)];
  offs.push(() => qt.forEach(clearTimeout));

  // Initial state from ?variant=
  const qv = Number(new URLSearchParams(location.search).get('variant'));
  const initial = product?.variants.find((v) => v.id === qv);
  if (initial) apply(initial);
  else renderBooking(current());
  return () => offs.forEach((o) => o());
}
