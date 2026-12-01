import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can } from '@/lib/cms/auth';
import { disableHref, enableHref, replaceHref, rewriteSite, scanLinks, testUrl } from '@/lib/cms/links';
import { listPages, revalidate } from '@/lib/cms/pages';
import { bookingConfig } from '@/lib/cms/booking';
import { setSetting } from '@/lib/cms/settings';
import { snapshot } from '@/lib/cms/public';
import { DEFAULT_BOOKING, serviceUrl } from '@/lib/square';

export const GET = adminRoute('content.edit', async ({ req }) => {
  if (new URL(req.url).searchParams.get('suggest')) {
    const pages = (await listPages()).filter((p) => p.status === 'live');
    const booking = (await snapshot())?.booking || DEFAULT_BOOKING;
    return { suggestions: [
      ...Object.entries(booking.services).map(([, s]) => ({ value: serviceUrl(s), label: `Square: ${s.name}` })),
      ...pages.map((p) => ({ value: p.path, label: p.title.replace(/&amp;/g, '&') })),
    ] };
  }
  return scanLinks();
});

type B = { action: 'replace' | 'disable' | 'enable' | 'test'; url: string; to?: string; publish?: boolean; paths?: string[] };
export const POST = adminRoute('content.edit', async ({ user, req }) => {
  const b = await body<B>(req);
  if (!b.url && b.action !== 'test') throw bad('Missing link.');
  if (b.action === 'test') return testUrl(b.url);
  if (!can(user.role, 'links.edit')) throw new HttpError(403, 'Your role cannot change links.');
  if (b.publish && !can(user.role, 'content.publish')) throw new HttpError(403, 'Your role cannot publish.');
  let fn: (h: string) => string;
  if (b.action === 'replace') { if (!b.to?.trim()) throw bad('Enter the new destination.'); fn = replaceHref(b.url, b.to.trim()); }
  else if (b.action === 'disable') fn = disableHref(b.url);
  else if (b.action === 'enable') fn = enableHref(b.url);
  else throw bad('Unknown action.');
  const changed = await rewriteSite(fn, user, !!b.publish, b.paths?.length ? b.paths : undefined);
  // A Square service URL is also what the "Book now" buttons use: keep the booking settings in step.
  if (b.action === 'replace' && !b.paths?.length && can(user.role, 'booking.edit')) {
    const cfg = structuredClone(await bookingConfig());
    const hits = Object.entries(cfg.services).filter(([, s]) => s.url === b.url);
    if (hits.length && /^https:\/\/book\.squareup\.com\/appointments\/[a-z0-9]+\/location\/[A-Z0-9]+\/services\/[A-Z0-9]+$/.test(b.to!.trim())) {
      for (const [, s] of hits) { s.url = b.to!.trim(); s.id = s.url.split('/services/')[1]; }
      await setSetting('booking.config', cfg, user.id);
      revalidate([], true);
      changed.push(...hits.map(([k]) => `booking: ${cfg.services[k].name}`));
      await audit(user, 'booking.save', 'booking', 'config', { via: 'link-manager', from: b.url, to: b.to });
    }
  }
  await audit(user, `links.${b.action}`, 'link', b.url, { to: b.to, changed, published: !!b.publish });
  return { changed };
});
