import { adminRoute } from '@/lib/cms/api';
import { dbKind, one, q } from '@/lib/cms/db';
import { listPages } from '@/lib/cms/pages';
import { emailConfig } from '@/lib/email';

export const GET = adminRoute(null, async () => {
  const pages = await listPages();
  const by = (s: string) => pages.filter((p) => p.status === s).length;
  const media = await one<{ n: number }>(`select count(*)::int as n from media`);
  const users = await one<{ n: number }>(`select count(*)::int as n from users where not disabled`);
  const recent = await q(`select at, user_email, action, entity, entity_id from audit_log order by at desc limit 12`);
  const e = emailConfig();
  return {
    counts: { pages: pages.length, en: pages.filter((p) => p.lang === 'en').length, es: pages.filter((p) => p.lang === 'es').length, live: by('live'), drafts: pages.filter((p) => p.hasDraft).length, unpublished: by('unpublished') + by('new'), bin: by('deleted'), media: media?.n || 0, users: users?.n || 0 },
    recent,
    integrations: {
      database: dbKind(),
      media: process.env.BLOB_READ_WRITE_TOKEN ? 'Vercel Blob' : 'local (development)',
      email: e.key ? `Resend (from ${e.from.replace(/<.*>/, '').trim() || 'default sender'})` : 'not configured',
      square: 'Booking links (no API key needed)',
      shopify: `Checkout via ${process.env.NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN || 'disco-sundays.myshopify.com'}`,
    },
  };
});
