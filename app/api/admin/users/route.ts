import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { issueToken, ROLES, ROLE_LABEL, ROLE_PERMS, type Role } from '@/lib/cms/auth';
import { siteOrigin } from '@/lib/cms/authRoutes';
import { one, q } from '@/lib/cms/db';
import { actionEmail, emailConfig, sendEmail } from '@/lib/email';

const EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;

export const GET = adminRoute('users.manage', async () => ({
  users: await q(`select u.id, u.email, u.name, u.role, u.disabled, u.created_at, u.last_login_at,
    (select count(*)::int from sessions s where s.user_id = u.id and s.expires_at > now()) as sessions from users u order by u.id`),
  invites: await q(`select email, role, expires_at, created_by from user_tokens where purpose = 'invite' and used_at is null and expires_at > now() order by expires_at desc`),
  roles: ROLES.filter((r) => r !== 'owner').map((r) => ({ role: r, label: ROLE_LABEL[r], perms: ROLE_PERMS[r] })),
  owner: { label: ROLE_LABEL.owner, perms: ROLE_PERMS.owner },
}));

type B = { action: 'invite' | 'role' | 'disable' | 'enable' | 'reset' | 'signout' | 'delete'; email?: string; role?: Role; id?: number; confirm?: string };
export const POST = adminRoute('users.manage', async ({ user, req }) => {
  const b = await body<B>(req);
  if (b.action === 'invite') {
    const email = (b.email || '').trim().toLowerCase();
    if (!EMAIL.test(email)) throw bad('Enter a valid email address.');
    const role = b.role === 'admin' ? 'admin' : 'editor';
    if (await one(`select id from users where email = $1`, [email])) throw bad('That person already has an account.');
    const token = await issueToken('invite', { email, role, hours: 72, createdBy: user.id });
    const url = `${siteOrigin(req)}/admin/accept?token=${token}`;
    let emailed = false;
    try { await sendEmail({ to: [email], from: emailConfig().from, ...actionEmail('You have been invited to the Disco Sundays dashboard', `${user.name || 'The owner'} invited you as ${ROLE_LABEL[role]}. The link works for 72 hours.`, url, 'Create your account') }); emailed = true; } catch (e) { console.error('[admin] invite email', e); }
    await audit(user, 'user.invite', 'user', email, { role, emailed });
    return { ok: true, emailed, url };
  }
  const target = await one<{ id: number; email: string; role: Role }>(`select id, email, role from users where id = $1`, [b.id]);
  if (!target) throw new HttpError(404, 'User not found.');
  if (target.role === 'owner' && b.action !== 'signout' && b.action !== 'reset') throw new HttpError(403, 'The owner account cannot be changed here.');
  if (target.id === user.id && b.action !== 'signout') throw bad('Use My account to change your own account.');
  if (b.action === 'role') { const role = b.role === 'admin' ? 'admin' : 'editor'; await q(`update users set role = $2 where id = $1`, [target.id, role]); await q(`delete from sessions where user_id = $1`, [target.id]); }
  else if (b.action === 'disable') { await q(`update users set disabled = true where id = $1`, [target.id]); await q(`delete from sessions where user_id = $1`, [target.id]); }
  else if (b.action === 'enable') await q(`update users set disabled = false where id = $1`, [target.id]);
  else if (b.action === 'signout') await q(`delete from sessions where user_id = $1`, [target.id]);
  else if (b.action === 'delete') { if (b.confirm !== 'DELETE') throw bad('Type DELETE to confirm.'); await q(`delete from users where id = $1`, [target.id]); }
  else if (b.action === 'reset') {
    const token = await issueToken('reset', { userId: target.id, email: target.email, hours: 1, createdBy: user.id });
    const url = `${siteOrigin(req)}/admin/accept?token=${token}`;
    let emailed = false;
    try { await sendEmail({ to: [target.email], from: emailConfig().from, ...actionEmail('Reset your dashboard password', 'Use this link within 1 hour to choose a new password.', url, 'Choose a new password') }); emailed = true; } catch { /* shown below */ }
    await audit(user, 'user.reset', 'user', target.id, { emailed });
    return { ok: true, emailed, url };
  } else throw bad('Unknown action.');
  await audit(user, `user.${b.action}`, 'user', target.id, { email: target.email, role: b.role });
  return { ok: true };
});
