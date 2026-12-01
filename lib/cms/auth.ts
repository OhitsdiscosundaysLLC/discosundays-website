import 'server-only';
import crypto from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { one, q } from './db';

// ---- roles & permissions -------------------------------------------------------------------------------------
export const ROLES = ['owner', 'admin', 'editor'] as const;
export type Role = (typeof ROLES)[number];
export const PERMS = [
  'content.edit', 'content.publish', 'content.delete', 'media.upload', 'media.delete', 'links.edit', 'booking.edit',
  'nav.edit', 'seo.edit', 'forms.edit', 'users.manage', 'activity.view', 'backups.create', 'backups.restore',
] as const;
export type Perm = (typeof PERMS)[number];
export const ROLE_PERMS: Record<Role, Perm[]> = {
  owner: [...PERMS],
  admin: PERMS.filter((p) => !['users.manage', 'backups.restore', 'forms.edit'].includes(p)),
  editor: ['content.edit', 'media.upload', 'activity.view'],
};
export const ROLE_LABEL: Record<Role, string> = {
  owner: 'Owner — full control',
  admin: 'Admin — everything except users, form recipients and restoring backups',
  editor: 'Editor — edit drafts and upload media; cannot publish, delete or change links',
};
export const can = (role: string, perm: Perm) => (ROLE_PERMS[role as Role] || []).includes(perm);

/** The owner account's address comes from the environment (OWNER_EMAIL, else the forms' CONTACT_TO_EMAIL). */
export const ownerEmail = () => (process.env.OWNER_EMAIL || process.env.CONTACT_TO_EMAIL || '').trim().toLowerCase();

// ---- passwords (scrypt) ----------------------------------------------------------------------------------------
const SCRYPT = { N: 1 << 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
export function hashPassword(pw: string): string {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(pw, salt, 64, SCRYPT);
  return `scrypt$${SCRYPT.N}$${salt.toString('base64')}$${key.toString('base64')}`;
}
export function verifyPassword(pw: string, stored: string | null): boolean {
  if (!stored) return false;
  const [alg, n, salt, key] = stored.split('$');
  if (alg !== 'scrypt') return false;
  const k = crypto.scryptSync(pw, Buffer.from(salt, 'base64'), 64, { ...SCRYPT, N: Number(n) });
  const want = Buffer.from(key, 'base64');
  return k.length === want.length && crypto.timingSafeEqual(k, want);
}
export function passwordProblem(pw: string): string | null {
  if (pw.length < 12) return 'Use at least 12 characters.';
  if (!/[a-z]/i.test(pw) || !/[0-9\W_]/.test(pw)) return 'Use letters and at least one number or symbol.';
  return null;
}

// ---- sessions -------------------------------------------------------------------------------------------------
export const COOKIE = 'ds_admin';
export const sha = (s: string) => crypto.createHash('sha256').update(s).digest('hex');
export const newToken = () => crypto.randomBytes(32).toString('base64url');
const SESSION_HOURS = 12;

export type AdminUser = { id: number; email: string; name: string; role: Role };

export async function clientIp(): Promise<string | null> {
  const h = await headers();
  return (h.get('x-forwarded-for') || '').split(',')[0].trim() || null;
}

export async function createSession(userId: number) {
  const token = newToken();
  const h = await headers();
  await q(`insert into sessions(token_hash, user_id, expires_at, ip, user_agent) values ($1, $2, now() + interval '${SESSION_HOURS} hours', $3, $4)`,
    [sha(token), userId, await clientIp(), (h.get('user-agent') || '').slice(0, 300)]);
  await q(`update users set last_login_at = now() where id = $1`, [userId]);
  const jar = await cookies();
  jar.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_HOURS * 3600 });
}

export async function currentUser(): Promise<AdminUser | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  const row = await one<AdminUser & { disabled: boolean }>(
    `select u.id, u.email, u.name, u.role, u.disabled from sessions s join users u on u.id = s.user_id
      where s.token_hash = $1 and s.expires_at > now()`, [sha(token)]);
  if (!row || row.disabled) return null;
  // sliding expiry, written at most once a minute
  await q(`update sessions set last_seen_at = now(), expires_at = now() + interval '${SESSION_HOURS} hours' where token_hash = $1 and last_seen_at < now() - interval '1 minute'`, [sha(token)]);
  return { id: row.id, email: row.email, name: row.name, role: row.role };
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await q(`delete from sessions where token_hash = $1`, [sha(token)]);
  jar.delete(COOKIE);
}

// ---- login throttling -----------------------------------------------------------------------------------------
export async function loginBlocked(email: string, ip: string | null): Promise<boolean> {
  const r = await one<{ n: number }>(
    `select count(*)::int as n from login_attempts where ok = false and at > now() - interval '15 minutes' and (lower(email) = lower($1) or ip = $2)`, [email, ip]);
  return (r?.n || 0) >= 8;
}
export async function recordAttempt(email: string, ip: string | null, ok: boolean) {
  await q(`insert into login_attempts(email, ip, ok) values ($1, $2, $3)`, [email, ip, ok]);
}

// ---- one-time tokens (invites, password resets) ------------------------------------------------------------------
export async function issueToken(purpose: 'invite' | 'reset', opts: { userId?: number; email: string; role?: string; hours?: number; createdBy?: number }) {
  const token = newToken();
  await q(`insert into user_tokens(token_hash, user_id, email, purpose, role, expires_at, created_by) values ($1,$2,$3,$4,$5, now() + ($6 || ' hours')::interval, $7)`,
    [sha(token), opts.userId ?? null, opts.email.toLowerCase(), purpose, opts.role ?? null, String(opts.hours ?? 48), opts.createdBy ?? null]);
  return token;
}
export async function readToken(token: string) {
  return one<{ token_hash: string; user_id: number | null; email: string; purpose: string; role: string | null }>(
    `select token_hash, user_id, email, purpose, role from user_tokens where token_hash = $1 and used_at is null and expires_at > now()`, [sha(token)]);
}
export async function useToken(token: string) {
  await q(`update user_tokens set used_at = now() where token_hash = $1`, [sha(token)]);
}

export const ownerExists = async () => !!(await one(`select id from users where role = 'owner' and disabled = false limit 1`));

/** First-run setup is allowed only while no owner exists, and only with ADMIN_SETUP_CODE (a server-side secret). */
export function setupCodeOk(code: string): boolean {
  const want = process.env.ADMIN_SETUP_CODE || '';
  if (!want || !code) return false;
  return crypto.timingSafeEqual(Buffer.from(sha(code.trim())), Buffer.from(sha(want)));
}
