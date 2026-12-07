import fs from 'node:fs';
import path from 'node:path';

/** Serves files stored by the local (development) media driver. */
export async function GET(_req: Request, ctx: { params: Promise<{ file: string[] }> }) {
  const { file } = await ctx.params;
  const name = path.basename(file.join('/'));
  const p = path.join(process.cwd(), '.data', 'uploads', name);
  if (!fs.existsSync(p)) return new Response('Not found', { status: 404 });
  const ext = name.split('.').pop()?.toLowerCase() || '';
  const type = ({ png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac' } as Record<string, string>)[ext] || 'application/octet-stream';
  return new Response(fs.readFileSync(p), { headers: { 'content-type': type, 'Cache-Control': 'public, max-age=31536000, immutable' } });
}
