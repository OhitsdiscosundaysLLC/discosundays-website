import { adminRoute, audit, bad, body } from '@/lib/cms/api';
import { q } from '@/lib/cms/db';
import { listMedia, typeOf } from '@/lib/cms/media';

export const GET = adminRoute('content.edit', async () => ({
  items: await listMedia(),
  driver: process.env.BLOB_READ_WRITE_TOKEN ? 'blob' : 'local',
  maxMb: process.env.BLOB_READ_WRITE_TOKEN ? 500 : 50,
}));

/** Register an uploaded file (after the browser uploaded it to Blob, or the local driver stored it). */
export const POST = adminRoute('media.upload', async ({ user, req }) => {
  const b = await body<{ url: string; pathname: string; name: string; folder?: string; contentType?: string; size?: number; width?: number; height?: number; alt?: string }>(req);
  if (!b.url || !/^(https:\/\/[a-z0-9.-]+\.public\.blob\.vercel-storage\.com\/|\/api\/media-local\/)/.test(b.url)) throw bad('Unexpected file location.');
  if (typeOf(b.name, b.contentType) === 'other') throw bad('Only images, videos and audio files can be added.');
  const r = await q<{ id: number }>(`insert into media(url, pathname, name, folder, content_type, size, width, height, alt, created_by) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    on conflict (url) do update set name = excluded.name returning id`, [b.url, b.pathname || b.url, b.name.slice(0, 200), (b.folder || '').slice(0, 100), b.contentType || '', b.size || 0, b.width || null, b.height || null, b.alt || '', user.id]);
  await audit(user, 'media.upload', 'media', r[0].id, { name: b.name, url: b.url, size: b.size });
  return { id: r[0].id };
});
