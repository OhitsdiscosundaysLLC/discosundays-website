import 'server-only';
import type { AdminUser } from './auth';
import { json, one, q } from './db';
import { revalidate } from './pages';
import { invalidateSnapshot } from './public';

/** Everything editable: pages (drafts, published, status), versions, settings (header/footer, booking, forms, related), redirects and media records. Users and passwords are never included. */
export async function snapshotAll() {
  return {
    v: 1, at: new Date().toISOString(),
    pages: await q(`select path, lang, status, draft, published, origin, created_at, updated_at, published_at from pages`),
    settings: await q(`select key, value from settings`),
    redirects: await q(`select source, destination, permanent, note from redirects`),
    media: await q(`select url, pathname, name, folder, content_type, size, width, height, alt from media`),
  };
}
type Snap = Awaited<ReturnType<typeof snapshotAll>>;

export async function createBackup(user: AdminUser | null, note: string) {
  const data = await snapshotAll();
  const s = JSON.stringify(data);
  const r = await one<{ id: number }>(`insert into backups(created_by, note, size, data) values ($1,$2,$3,$4::jsonb) returning id`, [user?.id ?? null, note.slice(0, 200), s.length, s]);
  return r!.id;
}

export async function restoreBackup(id: number, user: AdminUser) {
  const b = await one<{ data: Snap }>(`select data from backups where id = $1`, [id]);
  if (!b) throw new Error('Backup not found');
  const before = await createBackup(user, `Automatic backup before restoring #${id}`);
  const d = b.data;
  await q(`delete from pages`); await q(`delete from settings`); await q(`delete from redirects`);
  for (const p of d.pages as Record<string, unknown>[]) await q(`insert into pages(path, lang, status, draft, published, origin, created_at, updated_at, published_at, updated_by) values ($1,$2,$3,$4::jsonb,$5::jsonb,$6,$7,now(),$8,$9)`,
    [p.path, p.lang, p.status, p.draft == null ? null : json(p.draft), p.published == null ? null : json(p.published), p.origin, p.created_at, p.published_at, user.id]);
  for (const s of d.settings as { key: string; value: unknown }[]) await q(`insert into settings(key, value, updated_by) values ($1,$2::jsonb,$3)`, [s.key, json(s.value), user.id]);
  for (const r of d.redirects as Record<string, unknown>[]) await q(`insert into redirects(source, destination, permanent, note, created_by) values ($1,$2,$3,$4,$5)`, [r.source, r.destination, r.permanent, r.note || '', user.id]);
  for (const m of d.media as Record<string, unknown>[]) await q(`insert into media(url, pathname, name, folder, content_type, size, width, height, alt) values ($1,$2,$3,$4,$5,$6,$7,$8,$9) on conflict (url) do update set name = excluded.name, folder = excluded.folder, alt = excluded.alt`,
    [m.url, m.pathname, m.name, m.folder, m.content_type, m.size, m.width, m.height, m.alt]);
  invalidateSnapshot();
  revalidate([], true);
  return before;
}
