import 'server-only';

/**
 * Database access for the admin CMS.
 * Production: Neon Postgres (Vercel Marketplace), via DATABASE_URL (or POSTGRES_URL).
 * Local development and the automated tests: PGlite (Postgres compiled to WebAssembly) in ./.data/pglite,
 * so everything runs against real Postgres without a server. PGlite is never used when a database URL is set.
 */
type Row = Record<string, unknown>;
type Driver = { query: <T extends Row = Row>(text: string, params?: unknown[]) => Promise<T[]> };

const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
export const dbConfigured = () => !!DB_URL || process.env.CMS_LOCAL_DB === '1' || process.env.NODE_ENV === 'development';
export const dbKind = () => (DB_URL ? 'postgres' : dbConfigured() ? 'local' : 'none');


async function makeDriver(): Promise<Driver> {
  if (DB_URL) {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(DB_URL);
    return { query: async (text, params = []) => (await sql.query(text, params as never[])) as never };
  }
  if (!dbConfigured()) throw new Error('No database configured (set DATABASE_URL)');
  const mod = '@electric-sql/pglite';
  const { PGlite } = (await import(/* webpackIgnore: true */ mod)) as typeof import('@electric-sql/pglite');
  const dir = process.env.CMS_PGLITE_DIR || `${process.cwd()}/.data/pglite`;
  (await import('node:fs')).mkdirSync(dir, { recursive: true });
  const pg = new PGlite(dir);
  await pg.waitReady;
  return { query: async (text, params = []) => (await pg.query(text, params as never[])).rows as never };
}

// One connection per server process. The framework bundles route handlers and pages separately, so the
// instance lives on globalThis: two local (PGlite) instances on one folder would not see each other's writes.
const G = globalThis as unknown as { __dsDb?: Promise<Driver> | null };
async function driver(): Promise<Driver> {
  if (!G.__dsDb) G.__dsDb = makeDriver().then(async (d) => { await migrate(d); return d; }).catch((e) => { G.__dsDb = null; throw e; });
  return G.__dsDb;
}

export async function q<T extends Row = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  return (await driver()).query<T>(text, params);
}
export async function one<T extends Row = Row>(text: string, params: unknown[] = []): Promise<T | null> {
  return (await q<T>(text, params))[0] ?? null;
}

const SCHEMA_VERSION = 1;
const SCHEMA = [
  `create table if not exists cms_meta (key text primary key, value jsonb not null)`,
  `create table if not exists users (
     id serial primary key, email text not null unique, name text not null default '', role text not null default 'editor',
     password_hash text, disabled boolean not null default false, created_at timestamptz not null default now(),
     last_login_at timestamptz, password_changed_at timestamptz)`,
  `create table if not exists sessions (
     token_hash text primary key, user_id int not null references users(id) on delete cascade,
     created_at timestamptz not null default now(), expires_at timestamptz not null, last_seen_at timestamptz not null default now(),
     ip text, user_agent text)`,
  `create table if not exists login_attempts (id serial primary key, email text, ip text, ok boolean not null, at timestamptz not null default now())`,
  `create table if not exists user_tokens (
     token_hash text primary key, user_id int references users(id) on delete cascade, email text, purpose text not null,
     role text, expires_at timestamptz not null, used_at timestamptz, created_by int)`,
  `create table if not exists pages (
     path text primary key, lang text not null, status text not null default 'draft',
     draft jsonb, published jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
     updated_by int, published_at timestamptz, published_by int, origin text not null default 'file')`,
  `create table if not exists page_versions (
     id serial primary key, path text not null, doc jsonb not null, note text not null default '',
     created_at timestamptz not null default now(), created_by int)`,
  `create index if not exists page_versions_path on page_versions(path, created_at desc)`,
  `create table if not exists settings (key text primary key, value jsonb not null, updated_at timestamptz not null default now(), updated_by int)`,
  `create table if not exists media (
     id serial primary key, url text not null unique, pathname text not null, name text not null, folder text not null default '',
     content_type text not null default '', size bigint not null default 0, width int, height int, alt text not null default '',
     created_at timestamptz not null default now(), created_by int)`,
  `create table if not exists redirects (
     source text primary key, destination text not null, permanent boolean not null default true,
     created_at timestamptz not null default now(), created_by int, note text not null default '')`,
  `create table if not exists audit_log (
     id bigserial primary key, at timestamptz not null default now(), user_id int, user_email text,
     action text not null, entity text not null default '', entity_id text not null default '', detail jsonb)`,
  `create index if not exists audit_log_at on audit_log(at desc)`,
  `create table if not exists backups (
     id serial primary key, created_at timestamptz not null default now(), created_by int, note text not null default '',
     size bigint not null default 0, data jsonb not null)`,
];

async function migrate(d: Driver) {
  for (const s of SCHEMA) await d.query(s);
  await d.query(`insert into cms_meta(key, value) values ('schema_version', $1::jsonb) on conflict (key) do update set value = excluded.value`, [JSON.stringify(SCHEMA_VERSION)]);
}

export const json = (v: unknown) => JSON.stringify(v ?? null);
