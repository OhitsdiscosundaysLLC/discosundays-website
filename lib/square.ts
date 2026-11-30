// Square Appointments is the booking system. Each bookable website service is mapped to its exact Square
// service (IDs read from the live booking site on 2026-11-30, see docs/SQUARE_BOOKING.md). Durations with no
// Square counterpart are listed explicitly and never sent to a different service.
export const SQUARE_BOOKING_BASE = 'https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services';
export const squareServiceUrl = (id: string) => `${SQUARE_BOOKING_BASE}/${id}`;

/** `url` is set only when the service is published on a different Square booking site than SQUARE_BOOKING_BASE. */
export type SquareService = { id: string; name: string; price: string; url?: string };
export const serviceUrl = (sv: SquareService) => sv.url || squareServiceUrl(sv.id);

export const SQUARE_SERVICES = {
  HOUR_1: { id: 'KFW5FLXFO6VHQ2WIMFYS6CAO', name: '1 Hour Session', price: '$60.00 · 1 hr' },
  HOUR_2: { id: 'QR6IEWLFU7ZVMZ4G5M37DLLK', name: '2 Hour Session', price: '$120.00 · 2 hr' },
  HOUR_3: { id: 'UKPJOFT65WRBJT62MRY7WQPA', name: '3 Hour Session', price: '$180.00 · 3 hr' },
  RECORDING: { id: 'HOZV5QSEKW3OY5XHRL4HFYCD', name: 'Recording Session', price: 'Price varies · 1 hr+' },
  MIXING: { id: 'QATG23RRM6KKKTSAEK7KUVNJ', name: 'Mixing Session', price: '$75.00 · 1 hr' },
  MASTERING: { id: '2IMWD3HQTHV7GK3W57FHRQLF', name: 'Mastering', price: '$50.00 · 2 hr' },
  LIVE_PERFORMANCE: { id: '4KETI3UTKIT76B7Q33UFEKCB', name: 'Live Performance Session @ LittyProdStudio', price: 'Price varies · 1 hr' },
  VIDEO_PODCASTING: { id: 'CJQQUF36A5UV7VQEETQQHQD5', name: 'Video Podcasting', price: '$100.00 · 1 hr' },
  VOICE_OVER: { id: 'SUR2HYKMANGRNQ2EMZMHXRUH', name: 'Voice-Over Session', price: '$60.00 · 1 hr' },
  FULL_PRODUCTION: { id: 'G7RACDY3ZCZJVUV3NVY2IUVR', name: 'Full Production Session', price: 'Price varies · 1 hr+' },
  ENGINEERING: { id: 'OAUOZQSYEJ3WYMAZZ76VBI5G', name: 'Engineering Session', price: 'Price varies · 1 hr+' },
  BEAT_MAKING: { id: 'VBPMKUXNZJZY4KZENS2PCDKR', name: 'Custom Beat Making Service', price: '$150.00 · 5 hr' },
  REHEARSAL: { id: 'ZQEFZXQ6FZZL67BMLGZDNS7W', name: 'Rehearsal Space | Space Rental', price: 'Price varies · 30 min+' },
  CONSULTATION: { id: 'PE3WIZC2VCZQD26L3AF7VOGN', name: 'Consultation Session', price: '$50.00 · 30 min' },
  // Only published on the second Square booking site (fk5phm6o38fjpy, same location); verified 2026-11-30.
  POST_PRODUCTION: { id: 'RIJSZM4DEF4XUVMPQBNMEE3W', name: 'Post Production & Sound Design', price: '$150.00 · 5 hr', url: 'https://book.squareup.com/appointments/fk5phm6o38fjpy/location/LBRQ3J5MYKNYX/services/RIJSZM4DEF4XUVMPQBNMEE3W' },
  UNLIMITED_MEMBERSHIP: { id: 'VHW4XWH3IKLBXRJUNNBC37MQ', name: 'Disco Sundays Unlimited membership', price: '$200.00 · 4 hr' },
  CREATOR_MEMBERSHIP: { id: '5BUHF6IGSFB5TAN6X7AERV7J', name: 'Creator Membership / Personal Audio Engineer Plan', price: '$250.00 · 4 hr' },
} satisfies Record<string, SquareService>;
export type ServiceKey = keyof typeof SQUARE_SERVICES;

/** A Square destination: the service, and for services with several options the option label to pick on Square. */
export type Target = ServiceKey | { service: ServiceKey; option: string };

/**
 * Website product handle -> Square service(s).
 *  - byVariant: each website duration maps to a Square service (and option); unlisted durations are unmapped
 *  - all: every option books the same Square service
 *  - choices: the product covers several Square services; the visitor picks one
 */
export type BookingRule =
  | { kind: 'byVariant'; variants: Record<string, Target> }
  | { kind: 'all'; target: Target }
  | { kind: 'choices'; services: ServiceKey[] };

const opts = (service: ServiceKey, labels: Record<string, string>) =>
  Object.fromEntries(Object.entries(labels).map(([v, option]) => [v, { service, option }])) as Record<string, Target>;

export const BOOKING_RULES: Record<string, BookingRule> = {
  // 1-3 hours: Square's per-length sessions ($60/$120/$180, same as the website). 4-7 hours: Square's
  // "Recording Session" options (same prices). 8 hours is $0.00 on Square, so it is not linked (see docs).
  'recording-session': { kind: 'byVariant', variants: {
    '1 Hour': 'HOUR_1', '2 Hours': 'HOUR_2', '3 Hours': 'HOUR_3',
    ...opts('RECORDING', { '4 Hours': '4 Hours', '5 Hours': '5 Hours', '6 Hours': '6 Hours', '7 Hours': '7 Hours' }),
  } },
  'mixing-session': { kind: 'all', target: 'MIXING' },
  mastering: { kind: 'all', target: 'MASTERING' },
  'performance-videos': { kind: 'all', target: 'LIVE_PERFORMANCE' },
  'book-podcasting-voice-over-session': { kind: 'choices', services: ['VIDEO_PODCASTING', 'VOICE_OVER'] },
  // Same description as the website. Square has 1-5 hours; the website's 6 Hours option has no Square option.
  'full-production-session': { kind: 'byVariant', variants: opts('FULL_PRODUCTION', { '1 Hour': 'Regular', '2 Hours': '2Hour', '3 Hours': '3 Hours', '4 Hours': '4 Hours', '5 Hours': '5 Hours' }) },
  '1-hour-full-production-session': { kind: 'all', target: { service: 'FULL_PRODUCTION', option: 'Regular' } },
  // Same description ("Tailored for music product houses…"), 1-8 hours on both.
  'book-engineering-session': { kind: 'byVariant', variants: opts('ENGINEERING', { '1 Hour': '1 Hour', '2 Hours': '2 Hours', '3 Hours': '3 Hours', '4 Hours': '4 Hour', '5 Hours': '5 Hour', '6 Hours': '6 Hours', '7 Hours': '7 Hours', '8 Hours': '8 Hours' }) },
  'custom-beat-making-service': { kind: 'all', target: 'BEAT_MAKING' },
  // Same description and prices, 1-8 hours on both.
  'rehearsal-space': { kind: 'byVariant', variants: opts('REHEARSAL', { '1 Hour': '1 Hour', '2 Hours': '2 Hours', '3 Hours': '3 Hours', '4 Hours': '4 Hours', '5 Hours': '5 Hours', '6 Hours': '6 Hours', '7 Hours': '7 Hours', '8 Hours': '8 Hour' }) },
  // Square has the 30-minute consultation only; the website's 1 Hour option has no Square counterpart.
  'consultation-session': { kind: 'byVariant', variants: { '30 Minutes': 'CONSULTATION' } },
  // Square has one Post Production & Sound Design service ($150 · 5 hr); every website length books it.
  'post-production': { kind: 'all', target: 'POST_PRODUCTION' },
};

/** Website services with no corresponding Square service (documented blockers; they keep the Shopify flow). */
export const UNMAPPED = [] as const;

export type Booking = { services: SquareService[]; option?: string; unmappedVariant: boolean };
const resolve = (t: Target) => (typeof t === 'string' ? { service: SQUARE_SERVICES[t], option: undefined } : { service: SQUARE_SERVICES[t.service], option: t.option });

export function bookingFor(handle: string, variantTitle?: string): Booking | null {
  const rule = BOOKING_RULES[handle];
  if (!rule) return null;
  if (rule.kind === 'choices') return { services: rule.services.map((k) => SQUARE_SERVICES[k]), unmappedVariant: false };
  const t = rule.kind === 'all' ? rule.target : variantTitle ? rule.variants[variantTitle] : undefined;
  if (!t) return { services: [], unmappedVariant: true };
  const r = resolve(t);
  return { services: [r.service], option: r.option, unmappedVariant: false };
}

const SQUARE_LINK = /^https:\/\/(book\.squareup\.com|checkout\.square\.site|square\.link)\//;

/**
 * Page-level link corrections, applied when pages render:
 * - every link to Square (booking site, Square checkout links) opens in a new tab, so the website stays open
 * - links whose text names the Unlimited membership but point at the general services list open that service
 *   (the generic "Book your appointment" button keeps the full list on purpose)
 */
export function fixSquareLinks(html: string): string {
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (m, attrs: string, inner: string) => {
    const hm = attrs.match(/\bhref="([^"]*)"/);
    if (!hm || !SQUARE_LINK.test(hm[1])) return m;
    let href = hm[1];
    const text = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (href === SQUARE_BOOKING_BASE && /unlimited/i.test(text)) href = squareServiceUrl(SQUARE_SERVICES.UNLIMITED_MEMBERSHIP.id);
    const rest = attrs.replace(/\s*\bhref="[^"]*"/, '').replace(/\s*\btarget="[^"]*"/, '').replace(/\s*\brel="[^"]*"/, '');
    return `<a href="${href}" target="_blank" rel="noopener noreferrer"${rest}>${inner}</a>`;
  });
}
