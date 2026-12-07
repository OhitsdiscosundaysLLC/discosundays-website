import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { can, currentUser } from '@/lib/cms/auth';

/** Issues short-lived upload tokens to signed-in administrators who may upload (browser uploads straight to Vercel Blob). */
export async function POST(req: Request) {
  const b = (await req.json()) as HandleUploadBody;
  try {
    const json = await handleUpload({
      body: b, request: req,
      onBeforeGenerateToken: async () => {
        const user = await currentUser();
        if (!user || !can(user.role, 'media.upload')) throw new Error('Not allowed');
        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif', 'image/svg+xml', 'video/mp4', 'video/webm', 'video/quicktime', 'audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/aac', 'audio/mp4'],
          maximumSizeInBytes: 500 * 1024 * 1024, addRandomSuffix: true, tokenPayload: JSON.stringify({ userId: user.id }),
        };
      },
      onUploadCompleted: async () => { /* registration is done by the browser right after upload (works locally too) */ },
    });
    return NextResponse.json(json);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
