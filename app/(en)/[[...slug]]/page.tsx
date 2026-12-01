import { notFound, permanentRedirect, redirect } from 'next/navigation';
import ShopifyPage from '@/components/ShopifyPage';
import { allSlugs, shopifyPathFor } from '@/lib/content';
import { resolvePath } from '@/lib/cms/public';
import { pageMetadata } from '@/lib/metadata';

// Static pages, regenerated on demand when the admin publishes (revalidatePath). New admin pages render on first visit.
export const dynamic = 'force-static';
export const dynamicParams = true;

type Props = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  return allSlugs('en');
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const r = await resolvePath(shopifyPathFor(slug, 'en'));
  return r?.kind === 'page' ? pageMetadata(r.page) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const r = await resolvePath(shopifyPathFor(slug, 'en'));
  if (!r) notFound();
  if (r.kind === 'redirect') { if (r.permanent) permanentRedirect(r.to); else redirect(r.to); }
  return <ShopifyPage page={r.page} booking={r.booking} />;
}
