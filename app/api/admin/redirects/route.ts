import { adminRoute, audit, bad, body } from '@/lib/cms/api';
import { q } from '@/lib/cms/db';
import { revalidate, validatePath } from '@/lib/cms/pages';

export const GET = adminRoute('content.edit', async () => ({ redirects: await q(`select r.*, u.email from redirects r left join users u on u.id = r.created_by order by r.created_at desc`) }));

export const POST = adminRoute('seo.edit', async ({ user, req }) => {
  const b = await body<{ action: 'save' | 'delete'; source: string; destination?: string; permanent?: boolean; note?: string }>(req);
  const source = validatePath(b.source || '');
  if (b.action === 'delete') { await q(`delete from redirects where source = $1`, [source]); await audit(user, 'redirect.delete', 'redirect', source); revalidate([source]); return { ok: true }; }
  const dest = (b.destination || '').trim();
  if (!dest || !(dest.startsWith('/') || /^https:\/\//.test(dest))) throw bad('The destination must be a page on this site (/…) or an https:// address.');
  if (dest === source) throw bad('A page cannot redirect to itself.');
  await q(`insert into redirects(source, destination, permanent, created_by, note) values ($1,$2,$3,$4,$5) on conflict (source) do update set destination = excluded.destination, permanent = excluded.permanent, note = excluded.note`,
    [source, dest, b.permanent !== false, user.id, (b.note || '').slice(0, 200)]);
  await audit(user, 'redirect.save', 'redirect', source, { destination: dest, permanent: b.permanent !== false });
  revalidate([source]);
  return { ok: true };
});
