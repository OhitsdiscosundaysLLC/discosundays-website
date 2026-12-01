import { adminRoute, bad, HttpError } from '@/lib/cms/api';
import { one } from '@/lib/cms/db';
import { buildFrame } from '@/lib/cms/frame';
import { getEditable } from '@/lib/cms/pages';
import { snapshot, type PageDoc } from '@/lib/cms/public';
import { getSetting, globalKey, type GlobalBlock } from '@/lib/cms/settings';
import { DEFAULT_BOOKING } from '@/lib/square';

/** The editing view (iframe) of a page draft, of a saved version, or of the shared header/footer. */
export const GET = adminRoute('content.edit', async ({ req }) => {
  const u = new URL(req.url);
  const path = u.searchParams.get('path');
  if (!path) throw bad('Missing page path.');
  const mode = (u.searchParams.get('mode') || 'page') as 'page' | 'header' | 'footer';
  const version = u.searchParams.get('version');
  let doc: PageDoc;
  if (version) {
    const v = await one<{ doc: PageDoc }>(`select doc from page_versions where id = $1 and path = $2`, [Number(version), path]);
    if (!v) throw new HttpError(404, 'Version not found.');
    doc = v.doc;
  } else doc = (await getEditable(path)).doc;
  const lang = doc.lang === 'es' ? 'es' : 'en';
  const h = await getSetting<GlobalBlock>(globalKey('header', lang));
  const f = await getSetting<GlobalBlock>(globalKey('footer', lang));
  // Navigation editor: show the shared header/footer as the site would after publishing (draft, else live, else original).
  const s = await snapshot();
  const html = buildFrame(doc, { header: h?.draft ?? h?.published ?? null, footer: f?.draft ?? f?.published ?? null, booking: s?.booking || DEFAULT_BOOKING, mode });
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'SAMEORIGIN', 'Content-Security-Policy': "frame-ancestors 'self'" } });
});
