import 'server-only';
import { NextResponse } from 'next/server';
import { can, currentUser, type AdminUser, type Perm } from './auth';
import { json, q } from './db';

export class HttpError extends Error {
  constructor(public status: number, message: string, public extra?: Record<string, unknown>) { super(message); }
}
export const bad = (msg: string, extra?: Record<string, unknown>) => new HttpError(400, msg, extra);

export async function audit(user: AdminUser | null, action: string, entity = '', entityId: string | number = '', detail?: unknown) {
  await q(`insert into audit_log(user_id, user_email, action, entity, entity_id, detail) values ($1,$2,$3,$4,$5,$6::jsonb)`,
    [user?.id ?? null, user?.email ?? null, action, entity, String(entityId), json(detail ?? null)]);
}

type Ctx<P> = { user: AdminUser; req: Request; params: P };

/**
 * Wraps an admin API handler: requires a signed-in administrator with `perm` (server-side), rejects cross-site
 * requests for anything that changes data, and turns errors into JSON. Responses are never cached or indexed.
 */
export function adminRoute<P = Record<string, string>>(perm: Perm | null, handler: (ctx: Ctx<P>) => Promise<unknown>) {
  return async (req: Request, ctx?: { params?: Promise<P> }) => {
    const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        const origin = req.headers.get('origin');
        const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
        if (!origin || new URL(origin).host !== host) throw new HttpError(403, 'Cross-site request refused.');
      }
      const user = await currentUser();
      if (!user) throw new HttpError(401, 'Please sign in.');
      if (perm && !can(user.role, perm)) throw new HttpError(403, 'Your role does not allow this.');
      const params = (ctx?.params ? await ctx.params : {}) as P;
      const out = await handler({ user, req, params });
      if (out instanceof Response) return out;
      return NextResponse.json(out ?? { ok: true }, { headers });
    } catch (e) {
      if (e instanceof HttpError) return NextResponse.json({ error: e.message, ...e.extra }, { status: e.status, headers });
      console.error('[admin api]', e);
      return NextResponse.json({ error: 'Something went wrong on the server.' }, { status: 500, headers });
    }
  };
}

export async function body<T = Record<string, unknown>>(req: Request): Promise<T> {
  try { return (await req.json()) as T; } catch { throw bad('Invalid request body.'); }
}
