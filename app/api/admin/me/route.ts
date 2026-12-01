import { adminRoute, audit, bad, body } from '@/lib/cms/api';
import { hashPassword, passwordProblem, ROLE_PERMS, verifyPassword } from '@/lib/cms/auth';
import { one, q } from '@/lib/cms/db';

export const GET = adminRoute(null, async ({ user }) => ({ user, perms: ROLE_PERMS[user.role] }));

/** Change your own password (current password required); signs out your other sessions. */
export const POST = adminRoute(null, async ({ user, req }) => {
  const { current = '', password = '', name } = await body<{ current?: string; password?: string; name?: string }>(req);
  if (typeof name === 'string') { await q(`update users set name = $2 where id = $1`, [user.id, name.trim().slice(0, 80)]); await audit(user, 'user.rename-self', 'user', user.id); }
  if (password) {
    const u = await one<{ password_hash: string }>(`select password_hash from users where id = $1`, [user.id]);
    if (!verifyPassword(current, u?.password_hash ?? null)) throw bad('Your current password is not correct.');
    const pp = passwordProblem(password); if (pp) throw bad(pp);
    await q(`update users set password_hash = $2, password_changed_at = now() where id = $1`, [user.id, hashPassword(password)]);
    await q(`delete from sessions where user_id = $1 and token_hash <> (select token_hash from sessions where user_id = $1 order by last_seen_at desc limit 1)`, [user.id]);
    await audit(user, 'user.password-changed', 'user', user.id);
  }
  return { ok: true };
});
