import fs from 'node:fs';
import path from 'node:path';
import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can } from '@/lib/cms/auth';
import { allProducts, bookingConfig, squareCatalog, validateBooking } from '@/lib/cms/booking';
import { revalidate, setStatus } from '@/lib/cms/pages';
import { deleteSetting, getSetting, setSetting } from '@/lib/cms/settings';
import { DEFAULT_BOOKING, type BookingConfig } from '@/lib/square';

/** Cards that "You may also like" can show, per language (taken from the captured recommendation sections). */
function cardPool() {
  const dir = path.join(process.cwd(), 'content', 'recommendations');
  const pool: Record<string, string[]> = { en: [], es: [] };
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const lang = f.startsWith('es-') ? 'es' : 'en';
    for (const m of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/href="(?:\/es)?\/products\/([^"?#/]+)/g)) if (!pool[lang].includes(m[1])) pool[lang].push(m[1]);
  }
  return pool;
}

export const GET = adminRoute('content.edit', async () => {
  const cfg = await bookingConfig();
  const products = allProducts().map((p) => ({ id: p.id, handle: p.handle, title: p.title, type: p.product_type, variants: p.variants.map((v) => ({ id: v.id, title: v.title, price: v.price })), bookable: !!cfg.rules[p.handle] }));
  return { config: cfg, isDefault: !(await getSetting('booking.config')), defaults: DEFAULT_BOOKING, catalog: squareCatalog(), products, related: (await getSetting<Record<string, string[]>>('related')) || {}, cards: cardPool(), warnings: validateBooking(structuredClone(cfg)) };
});

type B = { action: 'save' | 'reset' | 'related' | 'validate'; config?: BookingConfig; related?: Record<string, string[]> };
export const POST = adminRoute('content.edit', async ({ user, req }) => {
  const b = await body<B>(req);
  if (b.action === 'validate') { if (!b.config) throw bad('Missing configuration.'); return { warnings: validateBooking(structuredClone(b.config)) }; }
  if (!can(user.role, 'booking.edit')) throw new HttpError(403, 'Your role cannot change booking links.');
  const before = await bookingConfig();
  if (b.action === 'reset') {
    await deleteSetting('booking.config');
    await audit(user, 'booking.reset', 'booking', 'config', { before });
    revalidate([], true);
    return { ok: true };
  }
  if (b.action === 'related') {
    await setSetting('related', b.related || {}, user.id);
    await audit(user, 'services.related', 'services', 'related', { related: b.related });
    revalidate([], true);
    return { ok: true };
  }
  if (!b.config) throw bad('Missing configuration.');
  const cfg = structuredClone(b.config);
  const warnings = validateBooking(cfg);
  // Visibility: hidden services are unpublished (EN + ES) and their cards are hidden in listings.
  const was = new Set(before.hidden || []), now = new Set(cfg.hidden || []);
  for (const h of now) if (!was.has(h)) for (const p of [`/products/${h}`, `/es/products/${h}`]) await setStatus(p, 'unpublished', user).catch(() => {});
  for (const h of was) if (!now.has(h)) for (const p of [`/products/${h}`, `/es/products/${h}`]) await setStatus(p, 'live', user).catch(() => {});
  await setSetting('booking.config', cfg, user.id);
  await audit(user, 'booking.save', 'booking', 'config', { before, after: cfg });
  revalidate([], true);
  return { ok: true, warnings };
});
