import { adminRoute } from '@/lib/cms/api';
import { q } from '@/lib/cms/db';

export const GET = adminRoute('activity.view', async ({ req }) => {
  const u = new URL(req.url);
  const before = Number(u.searchParams.get('before') || 0);
  const s = (u.searchParams.get('q') || '').trim();
  const rows = await q(`select id, at, user_email, action, entity, entity_id, detail from audit_log
    where ($1 = 0 or id < $1) and ($2 = '' or action ilike '%' || $2 || '%' or entity_id ilike '%' || $2 || '%' or coalesce(user_email,'') ilike '%' || $2 || '%')
    order by id desc limit 100`, [before, s]);
  return { rows };
});
