import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_BOOKING, type BookingConfig, type BookingRule, type Target } from '@/lib/square';
import { bad } from './api';
import { getSetting } from './settings';

export type Product = { id: number; handle: string; title: string; product_type: string; variants: { id: number; title: string; price: string }[] };
let products: Product[] | null = null;
export function allProducts(): Product[] {
  if (products) return products;
  const j = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'products.json'), 'utf8'));
  return (products = (j.products || j) as Product[]);
}
export type CatalogEntry = { site: string; id: string; name: string; price: string; category: string; url: string; resolvesTo: string; options: { label: string; detail: string }[] };
export function squareCatalog(): { capturedAt: string | null; services: CatalogEntry[] } {
  try { return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'square-catalog.json'), 'utf8')); } catch { return { capturedAt: null, services: [] }; }
}

export async function bookingConfig(): Promise<BookingConfig> {
  const saved = await getSetting<BookingConfig>('booking.config');
  return saved ? { ...DEFAULT_BOOKING, ...saved } : DEFAULT_BOOKING;
}

const URL_RE = /^https:\/\/book\.squareup\.com\/appointments\/[a-z0-9]+\/location\/[A-Z0-9]+\/services\/[A-Z0-9]{24}$/;

/** Validates a booking configuration; returns warnings (does not block) and throws on errors. */
export function validateBooking(cfg: BookingConfig): string[] {
  const warn: string[] = [];
  if (!/^https:\/\/book\.squareup\.com\/appointments\/[a-z0-9]+\/location\/[A-Z0-9]+\/services$/.test(cfg.base)) throw bad('The general booking address must be a Square services list (…/services).');
  for (const [k, s] of Object.entries(cfg.services)) {
    if (!/^[A-Z0-9_]+$/.test(k)) throw bad(`Service key “${k}” may only contain capital letters, numbers and _.`);
    if (!s.name?.trim()) throw bad(`Service ${k} needs a name.`);
    if (!URL_RE.test(s.url)) throw bad(`${s.name}: the booking address must be an individual Square service page (…/services/<ID>).`);
    const id = s.url.split('/').pop()!;
    if (s.id && s.id !== id) s.id = id;
    const cat = squareCatalog();
    const hit = cat.services.find((c) => c.id === id && s.url.includes(`/appointments/${c.site}/`));
    if (cat.services.length && !hit) warn.push(`${s.name}: ${id} is not in the verified Square list${cat.capturedAt ? ` (captured ${cat.capturedAt.slice(0, 10)})` : ''}. Test the link.`);
    else if (hit && hit.resolvesTo !== 'service') warn.push(`${s.name}: Square shows the general list for this address, not the service.`);
    else if (hit && hit.name.toLowerCase().replace(/\W/g, '') !== s.name.toLowerCase().replace(/\W/g, '')) warn.push(`${s.name}: Square calls this service “${hit.name}”.`);
  }
  const prods = new Map(allProducts().map((p) => [p.handle, p]));
  const keyOf = (t: Target) => (typeof t === 'string' ? t : t.service);
  for (const [h, r] of Object.entries(cfg.rules) as [string, BookingRule][]) {
    const p = prods.get(h);
    if (!p) warn.push(`Booking rule for “${h}”, which is not a product on the site.`);
    const keys = r.kind === 'choices' ? r.services : r.kind === 'all' ? [keyOf(r.target)] : Object.values(r.variants).map(keyOf);
    for (const k of keys) if (!cfg.services[k]) throw bad(`${p?.title || h} points to a service (${k}) that does not exist.`);
    if (r.kind === 'byVariant' && p) {
      for (const v of Object.keys(r.variants)) if (!p.variants.some((x) => x.title === v)) warn.push(`${p.title}: “${v}” is not one of its options.`);
      const missing = p.variants.filter((x) => !r.variants[x.title]).map((x) => x.title);
      if (missing.length) warn.push(`${p.title}: ${missing.join(', ')} ${missing.length > 1 ? 'have' : 'has'} no Square service (visitors see “Choose a session on Square”).`);
    }
    if (r.kind === 'byVariant' || r.kind === 'all') {
      const opts = r.kind === 'all' ? [r.target] : Object.values(r.variants);
      for (const t of opts) if (typeof t !== 'string') {
        const svc = cfg.services[t.service];
        const hit = svc && squareCatalog().services.find((c) => svc.url.endsWith(c.id) && svc.url.includes(`/appointments/${c.site}/`));
        if (hit?.options.length && !hit.options.some((o) => o.label === t.option)) warn.push(`${p?.title || h}: Square has no option “${t.option}” on ${svc.name} (options: ${hit.options.map((o) => o.label).join(', ')}).`);
      }
    }
  }
  return warn;
}
