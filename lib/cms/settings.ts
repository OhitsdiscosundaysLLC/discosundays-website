import 'server-only';
import { json, one, q } from './db';

export async function getSetting<T>(key: string): Promise<T | null> {
  const r = await one<{ value: T }>(`select value from settings where key = $1`, [key]);
  return r ? r.value : null;
}

export async function setSetting(key: string, value: unknown, userId: number | null) {
  await q(`insert into settings(key, value, updated_at, updated_by) values ($1, $2::jsonb, now(), $3)
           on conflict (key) do update set value = excluded.value, updated_at = now(), updated_by = excluded.updated_by`, [key, json(value), userId]);
}

export async function deleteSetting(key: string) {
  await q(`delete from settings where key = $1`, [key]);
}

/** Shared header / footer per language. `draft` is what the editor shows; `published` is what the site serves. */
export type GlobalBlock = { draft: string | null; published: string | null; updatedAt?: string };
export const globalKey = (kind: 'header' | 'footer', lang: string) => `global.${kind}.${lang}`;
