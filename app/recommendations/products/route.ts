import { recommendationsHtml } from '@/lib/cms/related';

/** Serves the related-products section that the theme fetches (Shopify's section rendering API). */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const id = (u.searchParams.get('product_id') || '').replace(/\D/g, '');
  const lang = u.pathname.startsWith('/es/') ? 'es' : 'en';
  const html = id ? await recommendationsHtml(id, lang) : null;
  if (!html) return new Response('', { status: 404 });
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}
