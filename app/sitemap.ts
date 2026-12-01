import type { MetadataRoute } from 'next';
import { listPaths, SITE_URL } from '@/lib/content';
import { cmsLivePaths, hiddenPaths } from '@/lib/cms/public';

// Rendered on request so pages published, hidden or set to noindex in the admin are reflected immediately.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const skip = /^\/(es\/)?(cart|search|agents\.md)$|\?/;
  const hidden = await hiddenPaths();
  const cms = await cmsLivePaths();
  const exclude = new Set([...hidden, ...cms.filter((c) => c.noindex || !c.sitemap).map((c) => c.path)]);
  const paths = [...new Set([...listPaths(), ...cms.map((c) => c.path)])].filter((p) => !skip.test(p) && !exclude.has(p));
  return paths.map((p) => ({
    url: SITE_URL + (p === '/' ? '' : p),
    changeFrequency: p.includes('/blogs/') ? 'weekly' : 'monthly',
    priority: p === '/' ? 1 : p.split('/').length <= 3 ? 0.8 : 0.6,
  }));
}
