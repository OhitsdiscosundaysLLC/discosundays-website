import { adminRoute, audit, bad, body, HttpError } from '@/lib/cms/api';
import { can, ownerEmail } from '@/lib/cms/auth';
import { dbKind } from '@/lib/cms/db';
import { formsSettings, type FormsSettings } from '@/lib/cms/forms';
import { setSetting } from '@/lib/cms/settings';
import { actionEmail, emailConfig, FORM_LABELS, sendEmail } from '@/lib/email';

const EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;

export const GET = adminRoute('content.edit', async () => {
  const e = emailConfig();
  return {
    settings: await formsSettings(),
    forms: FORM_LABELS,
    defaults: { recipients: e.to.join(', '), autoReply: e.autoReply },
    integrations: [
      { name: 'Resend (form emails)', status: e.key ? 'Connected — API key stored securely on the server' : 'Not configured: forms show an error', detail: `Sender: ${e.from.replace(/</g, '‹').replace(/>/g, '›')}${/resend\.dev/.test(e.from) ? ' (Resend test sender — verify discosundays.com in Resend to email anyone)' : ''}` },
      { name: 'Square (bookings)', status: 'Booking links (no key needed)', detail: 'Managed in Services & Shop and the Link Manager' },
      { name: 'Shopify (merchandise checkout)', status: 'Cart permalinks', detail: `Checkout at ${process.env.NEXT_PUBLIC_SHOPIFY_CHECKOUT_DOMAIN || 'disco-sundays.myshopify.com'}` },
      { name: 'Media storage', status: process.env.BLOB_READ_WRITE_TOKEN ? 'Vercel Blob (connected)' : 'Local (development only)', detail: '' },
      { name: 'Database', status: dbKind() === 'postgres' ? 'Postgres (connected)' : dbKind() === 'local' ? 'Local (development only)' : 'Not configured', detail: '' },
    ],
    canEdit: true,
  };
});

export const POST = adminRoute('content.edit', async ({ user, req }) => {
  const b = await body<{ action: 'save' | 'test'; settings?: FormsSettings }>(req);
  if (!can(user.role, 'forms.edit')) throw new HttpError(403, 'Only the owner can change form recipients and integration settings.');
  if (b.action === 'test') {
    const e = emailConfig();
    if (!e.key) throw bad('Resend is not configured.');
    const to = ownerEmail() || user.email;
    const r = await sendEmail({ to: [to], from: e.from, ...actionEmail('Test email from your dashboard', 'This confirms that website emails are delivered through Resend.', 'https://disco-sundays-website.vercel.app/admin', 'Open the dashboard') });
    await audit(user, 'forms.test-email', 'forms', 'resend', { id: r.id });
    return { ok: true, id: r.id, to: to.replace(/^(.).*?(.)@/, '$1•••$2@') };
  }
  const s = b.settings || {};
  for (const [k, v] of Object.entries(s.recipients || {})) for (const x of String(v || '').split(',').map((y) => y.trim()).filter(Boolean)) if (!EMAIL.test(x)) throw bad(`${FORM_LABELS[k as keyof typeof FORM_LABELS] || k}: “${x}” is not an email address.`);
  const before = await formsSettings();
  await setSetting('forms.settings', s, user.id);
  await audit(user, 'forms.save', 'forms', 'settings', { before, after: s });
  return { ok: true };
});
