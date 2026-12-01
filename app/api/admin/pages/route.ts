import { adminRoute, audit, bad, body } from '@/lib/cms/api';
import { createPage, listPages, validatePath, langOf } from '@/lib/cms/pages';

export const GET = adminRoute('content.edit', async () => ({ pages: await listPages() }));

/** Create a page: blank (theme frame + one text section) or a copy of an existing page as a template. */
export const POST = adminRoute('content.edit', async ({ user, req }) => {
  const b = await body<{ path: string; title: string; from?: string }>(req);
  if (!b.title?.trim()) throw bad('Give the page a title.');
  const path = validatePath(b.path || '');
  if (b.from && langOf(b.from) !== langOf(path)) { /* allowed: e.g. create a Spanish page from an English one */ }
  await createPage(path, b.title.trim(), user, b.from || undefined);
  await audit(user, 'page.create', 'page', path, { from: b.from || null, title: b.title });
  return { path };
});
