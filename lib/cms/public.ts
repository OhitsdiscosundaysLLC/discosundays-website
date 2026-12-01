import 'server-only';
import { getFilePage, transformPage, type PageContent } from '@/lib/content';
import { DEFAULT_BOOKING, type BookingConfig } from '@/lib/square';
import { dbConfigured, one, q } from './db';
import { renderSegments, type Seg } from './segments';
import { globalKey, type GlobalBlock } from './settings';

/**
 * What the public website serves for a path:
 *  - a page saved and published in the admin (pages.status = 'live' with a published document), else
 *  - the stored page captured from Shopify (content/), unless the admin unpublished, deleted or moved it,
 * with the shared header/footer and the Square booking settings saved in the admin.
 * Any database problem falls back to the stored site, so the public site never depends on the admin being up.
 */
export type PageDoc = Omit<PageContent, 'html'> & {
  v: 1;
  segments: Seg[];
  seo?: { noindex?: boolean; sitemap?: boolean };
};

export type Resolved =
  | { kind: 'page'; page: PageContent & { seo?: PageDoc['seo'] }; booking: BookingConfig }
  | { kind: 'redirect'; to: string; permanent: boolean }
  | null;

type Snapshot = { at: number; rows: Map<string, { status: string; has_pub: boolean }>; redirects: Map<string, { destination: string; permanent: boolean }>; globals: Record<string, string | null>; booking: BookingConfig };
// Shared by every bundle in the process (see db.ts), so publishing invalidates what pages read.
const SG = globalThis as unknown as { __dsSnap?: Promise<Snapshot> | null };
// Short so a page re-rendered right after publishing (possibly on another server instance) sees the change; longer during the build, where nothing changes.
const TTL = process.env.NEXT_PHASE === 'phase-production-build' ? 60_000 : 300;

const useDb = () => dbConfigured();

async function load(): Promise<Snapshot> {
  const rows = await q<{ path: string; status: string; has_pub: boolean }>(`select path, status, (published is not null) as has_pub from pages`);
  const red = await q<{ source: string; destination: string; permanent: boolean }>(`select source, destination, permanent from redirects`);
  const sets = await q<{ key: string; value: unknown }>(`select key, value from settings where key like 'global.%' or key = 'booking.config'`);
  const globals: Record<string, string | null> = {};
  let booking: BookingConfig = DEFAULT_BOOKING;
  for (const s of sets) {
    if (s.key === 'booking.config') booking = { ...DEFAULT_BOOKING, ...(s.value as BookingConfig) };
    else globals[s.key] = (s.value as GlobalBlock).published ?? null;
  }
  return { at: Date.now(), rows: new Map(rows.map((r) => [r.path, r])), redirects: new Map(red.map((r) => [r.source, r])), globals, booking };
}

export async function snapshot(): Promise<Snapshot | null> {
  if (!useDb()) return null;
  try {
    if (!SG.__dsSnap || Date.now() - (await SG.__dsSnap).at > TTL) SG.__dsSnap = load();
    return await SG.__dsSnap;
  } catch (e) {
    console.error('[cms] database unavailable, serving stored pages', (e as Error).message);
    SG.__dsSnap = null;
    return null;
  }
}
export function invalidateSnapshot() { SG.__dsSnap = null; }

export function docToPage(doc: PageDoc, path: string, globals: { header?: string | null; footer?: string | null }): PageContent {
  const { segments, seo: _seo, v: _v, ...meta } = doc;
  return { ...(meta as Omit<PageContent, 'html'>), path, html: renderSegments(segments, path, globals) };
}

export async function resolvePath(path: string): Promise<Resolved> {
  const s = await snapshot();
  if (!s) {
    const page = getFilePage(path);
    return page ? { kind: 'page', page, booking: DEFAULT_BOOKING } : null;
  }
  const lang = path === '/es' || path.startsWith('/es/') ? 'es' : 'en';
  const globals = { header: s.globals[globalKey('header', lang)] ?? null, footer: s.globals[globalKey('footer', lang)] ?? null };
  const row = s.rows.get(path);
  if (row && row.status === 'live' && row.has_pub) {
    try {
      const r = await one<{ published: PageDoc }>(`select published from pages where path = $1`, [path]);
      if (r?.published) {
        const page = transformPage(docToPage(r.published, path, globals), s.booking);
        return { kind: 'page', page: { ...page, seo: r.published.seo }, booking: s.booking };
      }
    } catch (e) { console.error('[cms] page load failed, serving stored page', (e as Error).message); }
  }
  const red = s.redirects.get(path);
  if (red) return { kind: 'redirect', to: red.destination, permanent: red.permanent };
  if (row && row.status !== 'live') return null; // unpublished, deleted, moved or never published
  const file = getFilePage(path);
  if (!file) return null;
  if (!globals.header && !globals.footer && s.booking === DEFAULT_BOOKING) return { kind: 'page', page: file, booking: s.booking };
  // Shared header/footer or booking settings changed in the admin: re-render the stored page with them.
  const { segment } = await import('./segments');
  const { rawFilePage } = await import('@/lib/content');
  const raw = rawFilePage(path)!;
  const page = transformPage({ ...raw, html: renderSegments(segment(raw.html), path, globals) }, s.booking);
  return { kind: 'page', page, booking: s.booking };
}

/** Paths of pages created in the admin and published (for static params and the sitemap). */
export async function cmsLivePaths(): Promise<{ path: string; noindex: boolean; sitemap: boolean }[]> {
  if (!useDb()) return [];
  try {
    return await q<{ path: string; noindex: boolean; sitemap: boolean }>(
      `select path, coalesce((published->'seo'->>'noindex')::boolean, false) as noindex, coalesce((published->'seo'->>'sitemap')::boolean, true) as sitemap
         from pages where status = 'live' and published is not null`);
  } catch { return []; }
}
export async function hiddenPaths(): Promise<Set<string>> {
  if (!useDb()) return new Set();
  try { return new Set((await q<{ path: string }>(`select path from pages where status <> 'live'`)).map((r) => r.path)); } catch { return new Set(); }
}
