import 'server-only';
import { NextResponse } from 'next/server';
import { actionEmail, emailConfig, sendEmail } from '@/lib/email';
import { clientIp, createSession, endSession, hashPassword, issueToken, loginBlocked, ownerEmail, ownerExists, passwordProblem, readToken, recordAttempt, setupCodeOk, useToken, verifyPassword } from './auth';
import { audit } from './api';
import { one, q } from './db';

const H = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
const ok = (b: unknown = { ok: true }) => NextResponse.json(b, { headers: H });
const fail = (status: number, error: string) => NextResponse.json({ error }, { status, headers: H });
function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  return !!origin && new URL(origin).host === host;
}
const read = async (req: Request) => { try { return (await req.json()) as Record<string, string>; } catch { return {}; } };
export const siteOrigin = (req: Request) => { const u = new URL(req.url); const host = req.headers.get('x-forwarded-host') || u.host; const proto = req.headers.get('x-forwarded-proto') || u.protocol.replace(':', ''); return `${proto}://${host}`; };

export async function login(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Cross-site request refused.');
  const { email = '', password = '' } = await read(req);
  const ip = await clientIp();
  if (await loginBlocked(email, ip)) return fail(429, 'Too many attempts. Wait 15 minutes and try again.');
  const u = await one<{ id: number; email: string; password_hash: string | null; disabled: boolean; role: string; name: string }>(`select * from users where lower(email) = lower($1)`, [email.trim()]);
  const good = !!u && !u.disabled && verifyPassword(password, u.password_hash);
  await recordAttempt(email, ip, good);
  if (!good) return fail(401, 'Email or password is incorrect.');
  await createSession(u!.id);
  await audit({ id: u!.id, email: u!.email, name: u!.name, role: u!.role as never }, 'auth.login', 'user', u!.id, { ip });
  return ok();
}

export async function logout(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Cross-site request refused.');
  await endSession();
  return ok();
}

/** First-run owner setup: only while no owner exists, with the ADMIN_SETUP_CODE secret. The owner email is fixed by the environment. */
export async function setupStatus() {
  const email = ownerEmail();
  const masked = email ? email.replace(/^(.).*?(.)@/, '$1•••$2@') : '';
  return ok({ needed: !(await ownerExists()), ownerEmail: masked, codeConfigured: !!process.env.ADMIN_SETUP_CODE, emailConfigured: !!emailConfig().key && !!email });
}
export async function setup(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Cross-site request refused.');
  if (await ownerExists()) return fail(409, 'The owner account already exists. Sign in instead.');
  const { code = '', name = '', password = '', sendLink } = await read(req);
  const email = ownerEmail();
  if (!email) return fail(500, 'OWNER_EMAIL is not configured.');
  if (sendLink) {
    const ip0 = await clientIp();
    if (await loginBlocked('setup-link', ip0)) return fail(429, 'Too many requests. Wait 15 minutes and try again.');
    await recordAttempt('setup-link', ip0, false);
    const token = await issueToken('invite', { email, role: 'owner', hours: 2 });
    const url = `${siteOrigin(req)}/admin/accept?token=${token}`;
    try { await sendEmail({ to: [email], from: emailConfig().from, ...actionEmail('Set up your Disco Sundays dashboard', 'Use this link within 2 hours to create the owner account for the website dashboard.', url, 'Create owner account') }); }
    catch (e) { return fail(502, 'The setup email could not be sent: ' + (e as Error).message.slice(0, 120)); }
    return ok({ sent: true });
  }
  const ip = await clientIp();
  if (await loginBlocked('setup-code', ip)) return fail(429, 'Too many attempts. Wait 15 minutes and try again.');
  if (!setupCodeOk(code)) { await recordAttempt('setup-code', ip, false); return fail(401, 'That setup code is not correct.'); }
  const pp = passwordProblem(password); if (pp) return fail(400, pp);
  const row = await one<{ id: number }>(`insert into users(email, name, role, password_hash, password_changed_at) values ($1,$2,'owner',$3, now())
    on conflict (email) do update set role = 'owner', password_hash = excluded.password_hash, disabled = false, password_changed_at = now() returning id`, [email, name.trim() || 'Owner', hashPassword(password)]);
  await createSession(row!.id);
  await audit({ id: row!.id, email, name, role: 'owner' }, 'auth.setup', 'user', row!.id);
  return ok();
}

/** Invite / password-reset links: set a password (and create the account for invites). */
export async function accept(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Cross-site request refused.');
  const { token = '', password = '', name = '' } = await read(req);
  const t = await readToken(token);
  if (!t) return fail(410, 'This link has expired or was already used. Ask the owner for a new one.');
  const pp = passwordProblem(password); if (pp) return fail(400, pp);
  if (t.purpose === 'invite' && t.role === 'owner' && (await ownerExists())) return fail(409, 'The owner account already exists.');
  let id = t.user_id;
  if (t.purpose === 'invite') {
    const r = await one<{ id: number }>(`insert into users(email, name, role, password_hash, password_changed_at) values ($1,$2,$3,$4, now())
      on conflict (email) do update set password_hash = excluded.password_hash, role = excluded.role, disabled = false, password_changed_at = now() returning id`, [t.email, name.trim(), t.role || 'editor', hashPassword(password)]);
    id = r!.id;
  } else {
    await q(`update users set password_hash = $2, password_changed_at = now() where id = $1`, [t.user_id, hashPassword(password)]);
    await q(`delete from sessions where user_id = $1`, [t.user_id]);
  }
  await useToken(token);
  await createSession(id!);
  await audit({ id: id!, email: t.email, name, role: (t.role || 'editor') as never }, t.purpose === 'invite' ? 'auth.invite-accepted' : 'auth.password-reset', 'user', id!);
  return ok();
}
export async function tokenInfo(req: Request) {
  const t = await readToken(new URL(req.url).searchParams.get('token') || '');
  return t ? ok({ email: t.email, purpose: t.purpose, role: t.role }) : fail(410, 'This link has expired or was already used.');
}

export async function forgot(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Cross-site request refused.');
  const { email = '' } = await read(req);
  const ip = await clientIp();
  if (await loginBlocked(email, ip)) return fail(429, 'Too many attempts. Wait 15 minutes and try again.');
  await recordAttempt(email, ip, false); // counts towards the limit so the endpoint cannot be used to spam
  const u = await one<{ id: number; email: string; disabled: boolean }>(`select id, email, disabled from users where lower(email) = lower($1)`, [email.trim()]);
  if (u && !u.disabled && emailConfig().key) {
    const token = await issueToken('reset', { userId: u.id, email: u.email, hours: 1 });
    const url = `${siteOrigin(req)}/admin/accept?token=${token}`;
    await sendEmail({ to: [u.email], from: emailConfig().from, ...actionEmail('Reset your dashboard password', 'Use this link within 1 hour to choose a new password. If you did not ask for this, ignore this email.', url, 'Choose a new password') }).catch((e) => console.error('[admin] reset email', e));
  }
  return ok({ sent: true }); // same answer whether or not the address exists
}
