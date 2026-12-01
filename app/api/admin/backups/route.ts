import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can } from '@/lib/cms/auth';
import { one, q } from '@/lib/cms/db';
import { createBackup, restoreBackup } from '@/lib/cms/backups';

export const GET = adminRoute('activity.view', async ({ req }) => {
  const id = new URL(req.url).searchParams.get('download');
  if (id) {
    const b = await one<{ data: unknown; created_at: string }>(`select data, created_at from backups where id = $1`, [Number(id)]);
    if (!b) throw new HttpError(404, 'Backup not found.');
    return new Response(JSON.stringify(b.data, null, 1), { headers: { 'content-type': 'application/json', 'content-disposition': `attachment; filename="disco-sundays-backup-${id}.json"`, 'cache-control': 'no-store' } });
  }
  return { backups: await q(`select b.id, b.created_at, b.note, b.size, u.email from backups b left join users u on u.id = b.created_by order by b.id desc limit 100`) };
});

export const POST = adminRoute('backups.create', async ({ user, req }) => {
  const b = await body<{ action: 'create' | 'restore' | 'delete'; id?: number; note?: string; confirm?: string }>(req);
  if (b.action === 'create') { const id = await createBackup(user, b.note || 'Manual backup'); await audit(user, 'backup.create', 'backup', id); return { ok: true, id }; }
  if (!can(user.role, 'backups.restore')) throw new HttpError(403, 'Only the owner can restore or delete backups.');
  if (b.confirm !== 'RESTORE' && b.action === 'restore') throw bad('Type RESTORE to confirm.');
  if (b.action === 'restore') { const before = await restoreBackup(Number(b.id), user); await audit(user, 'backup.restore', 'backup', b.id, { autoBackup: before }); return { ok: true, autoBackup: before }; }
  if (b.action === 'delete') { if (b.confirm !== 'DELETE') throw bad('Type DELETE to confirm.'); await q(`delete from backups where id = $1`, [b.id]); await audit(user, 'backup.delete', 'backup', b.id); return { ok: true }; }
  throw bad('Unknown action.');
});
