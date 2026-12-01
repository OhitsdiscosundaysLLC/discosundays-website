import 'server-only';
import { redirect } from 'next/navigation';
import { can, currentUser, ownerExists, ROLE_PERMS, type Perm } from './auth';
import { dbConfigured } from './db';

/** Server-side guard for admin pages: signed in (and, optionally, a permission), else redirect to sign in. */
export async function requireAdmin(perm?: Perm) {
  if (!dbConfigured()) redirect('/admin/unavailable');
  const user = await currentUser();
  if (!user) redirect((await ownerExists()) ? '/admin/login' : '/admin/setup');
  if (perm && !can(user.role, perm)) redirect('/admin?denied=1');
  return { user, perms: ROLE_PERMS[user.role] as string[] };
}
