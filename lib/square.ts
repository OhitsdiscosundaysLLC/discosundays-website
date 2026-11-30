// Square Appointments is the booking system. Each bookable website service is mapped to its exact Square
// service (IDs taken from the live booking site, 2026-11-29 — see docs/SQUARE_BOOKING.md). Services or durations
// with no Square counterpart are listed in UNMAPPED and keep their existing Shopify purchase flow until a
// matching Square service exists; they are never sent to a different service.
export const SQUARE_BOOKING_BASE = 'https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services';
export const squareServiceUrl = (id: string) => `${SQUARE_BOOKING_BASE}/${id}`;

export type SquareService = { id: string; name: string; price: string };

export const SQUARE_SERVICES: Record<string, SquareService> = {
  HOUR_1: { id: 'KFW5FLXFO6VHQ2WIMFYS6CAO', name: '1 Hour Session', price: '$60.00 · 1 hr' },
  HOUR_2: { id: 'QR6IEWLFU7ZVMZ4G5M37DLLK', name: '2 Hour Session', price: '$120.00 · 2 hr' },
  HOUR_3: { id: 'UKPJOFT65WRBJT62MRY7WQPA', name: '3 Hour Session', price: '$180.00 · 3 hr' },
  MIXING: { id: 'QATG23RRM6KKKTSAEK7KUVNJ', name: 'Mixing Session', price: '$75.00 · 1 hr' },
  MASTERING: { id: '2IMWD3HQTHV7GK3W57FHRQLF', name: 'Mastering', price: '$50.00 · 2 hr' },
  LIVE_PERFORMANCE: { id: '4KETI3UTKIT76B7Q33UFEKCB', name: 'Live Performance Session @ LittyProdStudio', price: 'Price varies · 1 hr' },
  VIDEO_PODCASTING: { id: 'CJQQUF36A5UV7VQEETQQHQD5', name: 'Video Podcasting', price: '$100.00 · 1 hr' },
  VOICE_OVER: { id: 'SUR2HYKMANGRNQ2EMZMHXRUH', name: 'Voice-Over Session', price: '$60.00 · 1 hr' },
  UNLIMITED_MEMBERSHIP: { id: 'VHW4XWH3IKLBXRJUNNBC37MQ', name: 'Disco Sundays Unlimited membership', price: '$200.00 · 4 hr' },
  CREATOR_MEMBERSHIP: { id: '5BUHF6IGSFB5TAN6X7AERV7J', name: 'Creator Membership / Personal Audio Engineer Plan', price: '$250.00 · 4 hr' },
};

/**
 * Website product handle -> Square service(s).
 *  - byVariant: the product's duration options map one-to-one to Square services (unlisted options are unmapped)
 *  - all: every option books the same Square service
 *  - choices: the product covers several Square services; the visitor picks one
 */
export type BookingRule =
  | { kind: 'byVariant'; variants: Record<string, keyof typeof SQUARE_SERVICES> }
  | { kind: 'all'; service: keyof typeof SQUARE_SERVICES }
  | { kind: 'choices'; services: (keyof typeof SQUARE_SERVICES)[] };

export const BOOKING_RULES: Record<string, BookingRule> = {
  // Same per-hour prices ($60/$120/$180) as the website's Recording Session 1/2/3-hour options.
  'recording-session': { kind: 'byVariant', variants: { '1 Hour': 'HOUR_1', '2 Hours': 'HOUR_2', '3 Hours': 'HOUR_3' } },
  'mixing-session': { kind: 'all', service: 'MIXING' },
  // Square's description is word-for-word the website's ("Make sure your song is as loud & clear…").
  mastering: { kind: 'all', service: 'MASTERING' },
  // Square's description is word-for-word the website's ("Performance | Live Show | Video Production…").
  'performance-videos': { kind: 'all', service: 'LIVE_PERFORMANCE' },
  // The website sells podcasting and voice-over as one product; Square has one service for each.
  'book-podcasting-voice-over-session': { kind: 'choices', services: ['VIDEO_PODCASTING', 'VOICE_OVER'] },
};

/** Website services with no corresponding Square service (documented blockers; they keep the Shopify flow). */
export const UNMAPPED = [
  'full-production-session', '1-hour-full-production-session', 'book-engineering-session', 'custom-beat-making-service',
  'post-production', 'rehearsal-space', 'consultation-session',
] as const;

export function bookingFor(handle: string, variantTitle?: string): { services: SquareService[]; unmappedVariant: boolean } | null {
  const rule = BOOKING_RULES[handle];
  if (!rule) return null;
  if (rule.kind === 'all') return { services: [SQUARE_SERVICES[rule.service]], unmappedVariant: false };
  if (rule.kind === 'choices') return { services: rule.services.map((k) => SQUARE_SERVICES[k]), unmappedVariant: false };
  const key = variantTitle ? rule.variants[variantTitle] : undefined;
  return key ? { services: [SQUARE_SERVICES[key]], unmappedVariant: false } : { services: [], unmappedVariant: true };
}

/**
 * Page-level link corrections: links whose text names a specific Square service but point at the general
 * services list are pointed at that service. (Applied when pages render; the generic "Book your appointment"
 * button keeps the full list on purpose.)
 */
export function fixSquareLinks(html: string): string {
  const base = SQUARE_BOOKING_BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.replace(new RegExp(`(<a\\b[^>]*href=")${base}("[^>]*>)([\\s\\S]*?)(</a>)`, 'g'), (m, a, b, inner: string, c) => {
    const text = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (/unlimited/i.test(text)) return `${a}${squareServiceUrl(SQUARE_SERVICES.UNLIMITED_MEMBERSHIP.id)}${b}${inner}${c}`;
    return m;
  });
}
