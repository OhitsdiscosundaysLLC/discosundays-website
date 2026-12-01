import { adminRoute, audit, bad, body } from '@/lib/cms/api';
import { getEditable, getRow, publish, saveDraft } from '@/lib/cms/pages';
import { seoReport, setAlt } from '@/lib/cms/seo';

export const GET = adminRoute('content.edit', async () => ({ pages: await seoReport() }));

type B = { action: 'meta' | 'alt'; path: string; publish?: boolean; title?: string; description?: string; canonical?: string | null; noindex?: boolean; sitemap?: boolean; src?: string; alt?: string };
export const POST = adminRoute('seo.edit', async ({ user, req }) => {
  const b = await body<B>(req);
  if (!b.path) throw bad('Missing page.');
  const { doc } = await getEditable(b.path);
  let next = doc;
  if (b.action === 'meta') next = { ...doc, title: b.title ?? doc.title, description: b.description ?? doc.description, canonical: b.canonical === undefined ? doc.canonical : b.canonical || null, seo: { ...doc.seo, ...(b.noindex !== undefined ? { noindex: b.noindex } : {}), ...(b.sitemap !== undefined ? { sitemap: b.sitemap } : {}) } };
  else if (b.action === 'alt') { if (!b.src) throw bad('Missing image.'); next = setAlt(doc, b.src, b.alt || ''); }
  else throw bad('Unknown action.');
  await saveDraft(b.path, next, user);
  if (b.publish && (await getRow(b.path))?.status !== 'new') await publish(b.path, user, b.action === 'alt' ? 'Alt text updated' : 'SEO updated');
  await audit(user, `seo.${b.action}`, 'page', b.path, { title: b.title, description: b.description, src: b.src, alt: b.alt, published: !!b.publish });
  return { ok: true };
});
