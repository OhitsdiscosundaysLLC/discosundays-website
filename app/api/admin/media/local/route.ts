import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { adminRoute, bad, HttpError } from '@/lib/cms/api';
import { typeOf } from '@/lib/cms/media';

/** Development/test storage when Vercel Blob is not configured: files go to ./.data/uploads. Never used in production. */
export const POST = adminRoute('media.upload', async ({ req }) => {
  if (process.env.BLOB_READ_WRITE_TOKEN) throw new HttpError(400, 'Uploads go to Vercel Blob.');
  if (process.env.VERCEL) throw new HttpError(400, 'Local storage is not available on Vercel.');
  const fd = await req.formData();
  const f = fd.get('file');
  if (!(f instanceof File)) throw bad('No file.');
  if (typeOf(f.name, f.type) === 'other') throw bad('Only images, videos and audio files can be uploaded.');
  if (f.size > 50 * 1024 * 1024) throw bad('Too large for local storage (50 MB).');
  const dir = path.join(process.cwd(), '.data', 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  const safe = f.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(-80);
  const name = `${crypto.randomBytes(4).toString('hex')}-${safe}`;
  fs.writeFileSync(path.join(dir, name), Buffer.from(await f.arrayBuffer()));
  return { url: `/api/media-local/${name}`, pathname: name, contentType: f.type, size: f.size };
});
