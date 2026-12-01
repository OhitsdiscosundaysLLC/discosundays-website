import { del } from '@vercel/blob';
import fs from 'node:fs';
import path from 'node:path';
import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can } from '@/lib/cms/auth';
import { one, q } from '@/lib/cms/db';
import { replaceEverywhere, usageOf } from '@/lib/cms/media';

type B = { id?: number; url?: string; action: 'update' | 'delete' | 'replace'; name?: string; folder?: string; alt?: string; force?: string; newUrl?: string; publish?: boolean };

export const POST = adminRoute('media.upload', async ({ user, req }) => {
  const b = await body<B>(req);
  if (b.action === 'replace') {
    if (!can(user.role, 'content.publish') && b.publish) throw new HttpError(403, 'Your role cannot publish.');
    if (!b.url || !b.newUrl) throw bad('Choose the file to replace and the new file.');
    const r = await replaceEverywhere(b.url, b.newUrl, user, !!b.publish);
    await audit(user, 'media.replace-everywhere', 'media', b.url, { newUrl: b.newUrl, pages: r.pages, published: !!b.publish });
    return r;
  }
  const m = await one<{ id: number; url: string; pathname: string; name: string }>(`select id, url, pathname, name from media where id = $1`, [b.id]);
  if (!m) throw new HttpError(404, 'Only uploaded files can be changed; files that ship with the site are read-only.');
  if (b.action === 'update') {
    await q(`update media set name = coalesce($2, name), folder = coalesce($3, folder), alt = coalesce($4, alt) where id = $1`, [m.id, b.name?.slice(0, 200) ?? null, b.folder?.slice(0, 100) ?? null, b.alt ?? null]);
    await audit(user, 'media.update', 'media', m.id, { name: b.name, folder: b.folder });
    return { ok: true };
  }
  if (b.action === 'delete') {
    if (!can(user.role, 'media.delete')) throw new HttpError(403, 'Your role cannot delete media.');
    const uses = await usageOf(m.url);
    if (uses.length && b.force !== 'DELETE') throw new HttpError(409, 'This file is used on the website.', { uses });
    if (m.url.startsWith('/api/media-local/')) { try { fs.unlinkSync(path.join(process.cwd(), '.data', 'uploads', path.basename(m.pathname))); } catch { /* gone */ } }
    else await del(m.url);
    await q(`delete from media where id = $1`, [m.id]);
    await audit(user, 'media.delete', 'media', m.id, { name: m.name, url: m.url, wasUsed: uses.length });
    return { ok: true };
  }
  throw bad('Unknown action.');
});
