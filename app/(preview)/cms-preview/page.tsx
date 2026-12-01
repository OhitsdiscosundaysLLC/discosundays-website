import { redirect } from 'next/navigation';
import ShopifyPage from '@/components/ShopifyPage';
import { transformPage } from '@/lib/content';
import { currentUser } from '@/lib/cms/auth';
import { one } from '@/lib/cms/db';
import { getEditable } from '@/lib/cms/pages';
import { docToPage, snapshot, type PageDoc } from '@/lib/cms/public';
import { getSetting, globalKey, type GlobalBlock } from '@/lib/cms/settings';
import { DEFAULT_BOOKING } from '@/lib/square';

export const dynamic = 'force-dynamic';

/** Full preview of a draft (or a saved version), with the theme's scripts running — only for signed-in admins. */
export default async function Preview({ searchParams }: { searchParams: Promise<{ path?: string; version?: string }> }) {
  const user = await currentUser();
  const { path = '/', version } = await searchParams;
  if (!user) redirect(`/admin/login?next=${encodeURIComponent('/cms-preview?path=' + path)}`);
  let doc: PageDoc;
  if (version) {
    const v = await one<{ doc: PageDoc }>(`select doc from page_versions where id = $1 and path = $2`, [Number(version), path]);
    if (!v) return <p style={{ padding: 40 }}>Version not found.</p>;
    doc = v.doc;
  } else doc = (await getEditable(path)).doc;
  const lang = doc.lang === 'es' ? 'es' : 'en';
  const h = await getSetting<GlobalBlock>(globalKey('header', lang));
  const f = await getSetting<GlobalBlock>(globalKey('footer', lang));
  const booking = (await snapshot())?.booking || DEFAULT_BOOKING;
  const page = transformPage(docToPage(doc, path, { header: h?.draft ?? h?.published ?? null, footer: f?.draft ?? f?.published ?? null }), booking);
  return (
    <>
      <div style={{ position: 'fixed', zIndex: 2147483647, bottom: 12, left: 12, background: '#111', color: '#fff', padding: '8px 14px', borderRadius: 8, font: '600 13px/1.3 system-ui', boxShadow: '0 4px 14px rgba(0,0,0,.3)' }}>
        Preview{version ? ` of version #${version}` : ' of draft'} — not published · <a href={`/admin/edit?path=${encodeURIComponent(path)}`} style={{ color: '#a78bfa' }}>back to editor</a>
      </div>
      <ShopifyPage page={page} booking={booking} />
    </>
  );
}
