import { adminRoute, bad } from '@/lib/cms/api';
import { versions } from '@/lib/cms/pages';

export const GET = adminRoute('content.edit', async ({ req }) => {
  const p = new URL(req.url).searchParams.get('path');
  if (!p) throw bad('Missing page path.');
  return { versions: await versions(p) };
});
