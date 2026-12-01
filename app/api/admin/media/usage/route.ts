import { adminRoute, bad } from '@/lib/cms/api';
import { usageOf } from '@/lib/cms/media';

export const GET = adminRoute('content.edit', async ({ req }) => {
  const url = new URL(req.url).searchParams.get('url');
  if (!url) throw bad('Missing file.');
  return { uses: await usageOf(url) };
});
