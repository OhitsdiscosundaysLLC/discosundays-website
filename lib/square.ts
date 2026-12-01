// Square Appointments is the booking system. Each bookable website service is mapped to its exact Square service.
// This file holds the DEFAULT mapping (verified against the live Square booking sites, see docs/SQUARE_BOOKING.md);
// the admin dashboard (Link Manager / Services) saves an edited copy in the database, which the site then uses.
// Durations with no Square counterpart are listed explicitly and never sent to a different service.
export const SQUARE_BOOKING_BASE = 'https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services';
export const SQUARE_SECOND_BASE = 'https://book.squareup.com/appointments/fk5phm6o38fjpy/location/LBRQ3J5MYKNYX/services';
export const squareServiceUrl = (id: string, base = SQUARE_BOOKING_BASE) => `${base}/${id}`;

/** A Square service. `url` is its exact booking page (on whichever Square booking site publishes it). */
export type SquareService = { id: string; name: string; price: string; url: string };
export const serviceUrl = (sv: SquareService) => sv.url || squareServiceUrl(sv.id);

const sv = (id: string, name: string, price: string, base = SQUARE_BOOKING_BASE): SquareService => ({ id, name, price, url: squareServiceUrl(id, base) });

/** A Square destination: the service key, and for services with several options the option label to pick on Square. */
export type Target = string | { service: string; option: string };

/**
 * Website product handle -> Square service(s).
 *  - byVariant: each website duration maps to a Square service (and option); unlisted durations are unmapped
 *  - all: every option books the same Square service
 *  - choices: the product covers several Square services; the visitor picks one
 */
export type BookingRule =
  | { kind: 'byVariant'; variants: Record<string, Target> }
  | { kind: 'all'; target: Target }
  | { kind: 'choices'; services: string[] };

export type BookingConfig = {
  /** The general services list (used only when a length has no Square equivalent). */
  base: string;
  services: Record<string, SquareService>;
  rules: Record<string, BookingRule>;
  /** Optional button label per service handle and language (default "Book now" / "Reservar ahora"). */
  labels?: Record<string, { en?: string; es?: string }>;
  /** Service handles whose cards and pages are hidden from the public site. */
  hidden?: string[];
};

const opts = (service: string, labels: Record<string, string>) =>
  Object.fromEntries(Object.entries(labels).map(([v, option]) => [v, { service, option }])) as Record<string, Target>;

export const DEFAULT_BOOKING: BookingConfig = {
  base: SQUARE_BOOKING_BASE,
  services: {
    HOUR_1: sv('KFW5FLXFO6VHQ2WIMFYS6CAO', '1 Hour Session', '$60.00 · 1 hr'),
    HOUR_2: sv('QR6IEWLFU7ZVMZ4G5M37DLLK', '2 Hour Session', '$120.00 · 2 hr'),
    HOUR_3: sv('UKPJOFT65WRBJT62MRY7WQPA', '3 Hour Session', '$180.00 · 3 hr'),
    RECORDING: sv('HOZV5QSEKW3OY5XHRL4HFYCD', 'Recording Session', 'Price varies · 1 hr+'),
    MIXING: sv('QATG23RRM6KKKTSAEK7KUVNJ', 'Mixing Session', '$75.00 · 1 hr'),
    MASTERING: sv('2IMWD3HQTHV7GK3W57FHRQLF', 'Mastering', '$50.00 · 2 hr'),
    LIVE_PERFORMANCE: sv('4KETI3UTKIT76B7Q33UFEKCB', 'Live Performance Session @ LittyProdStudio', 'Price varies upon number of songs · 1 hr'),
    VIDEO_PODCASTING: sv('CJQQUF36A5UV7VQEETQQHQD5', 'Video Podcasting', '$100.00 · 1 hr'),
    VOICE_OVER: sv('SUR2HYKMANGRNQ2EMZMHXRUH', 'Voice-Over Session', '$60.00 · 1 hr'),
    FULL_PRODUCTION: sv('G7RACDY3ZCZJVUV3NVY2IUVR', 'Full Production Session', 'Price varies · 1 hr+'),
    ENGINEERING: sv('OAUOZQSYEJ3WYMAZZ76VBI5G', 'Engineering Session', 'Price varies · 1 hr+'),
    BEAT_MAKING: sv('VBPMKUXNZJZY4KZENS2PCDKR', 'Custom Beat Making Service', '$150.00 · 5 hr'),
    REHEARSAL: sv('ZQEFZXQ6FZZL67BMLGZDNS7W', 'Rehearsal Space | Space Rental', 'Price varies · 1 hr+'),
    CONSULTATION: sv('PE3WIZC2VCZQD26L3AF7VOGN', 'Consultation Session', '$50.00 · 30 min'),
    // Published only on the second Square booking site (fk5phm6o38fjpy, same location).
    POST_PRODUCTION: sv('RIJSZM4DEF4XUVMPQBNMEE3W', 'Post Production & Sound Design', '$150.00 · 1 hr', SQUARE_SECOND_BASE),
    UNLIMITED_MEMBERSHIP: sv('VHW4XWH3IKLBXRJUNNBC37MQ', 'Disco Sundays Unlimited membership', '$200.00 · 4 hr'),
    CREATOR_MEMBERSHIP: sv('5BUHF6IGSFB5TAN6X7AERV7J', 'Creator Membership / Personal Audio Engineer Plan', '$250.00 · 4 hr'),
  },
  rules: {
    // 1-3 hours: Square's per-length sessions. 4-8 hours: Square's "Recording Session" options
    // (8 Hours is now priced on Square, re-verified 2026-11-30). 9-10 hours have no Square option.
    'recording-session': { kind: 'byVariant', variants: {
      '1 Hour': 'HOUR_1', '2 Hours': 'HOUR_2', '3 Hours': 'HOUR_3',
      ...opts('RECORDING', { '4 Hours': '4 Hours', '5 Hours': '5 Hours', '6 Hours': '6 Hours', '7 Hours': '7 Hours', '8 Hours': '8 Hours' }),
    } },
    'mixing-session': { kind: 'all', target: 'MIXING' },
    mastering: { kind: 'all', target: 'MASTERING' },
    'performance-videos': { kind: 'all', target: 'LIVE_PERFORMANCE' },
    'book-podcasting-voice-over-session': { kind: 'choices', services: ['VIDEO_PODCASTING', 'VOICE_OVER'] },
    'full-production-session': { kind: 'byVariant', variants: opts('FULL_PRODUCTION', { '1 Hour': 'Regular', '2 Hours': '2Hour', '3 Hours': '3 Hours', '4 Hours': '4 Hours', '5 Hours': '5 Hours' }) },
    '1-hour-full-production-session': { kind: 'all', target: { service: 'FULL_PRODUCTION', option: 'Regular' } },
    'book-engineering-session': { kind: 'byVariant', variants: opts('ENGINEERING', { '1 Hour': '1 Hour', '2 Hours': '2 Hours', '3 Hours': '3 Hours', '4 Hours': '4 Hour', '5 Hours': '5 Hour', '6 Hours': '6 Hours', '7 Hours': '7 Hours', '8 Hours': '8 Hours' }) },
    'custom-beat-making-service': { kind: 'all', target: 'BEAT_MAKING' },
    // Square no longer offers a 2-hour rehearsal option: 2 Hours opens the Rehearsal Space service, where visitors pick the length.
    'rehearsal-space': { kind: 'byVariant', variants: { '2 Hours': 'REHEARSAL', ...opts('REHEARSAL', { '1 Hour': '1 Hour', '3 Hours': '3 Hours', '4 Hours': '4 Hours', '5 Hours': '5 Hours', '6 Hours': '6 Hours', '7 Hours': '7 Hours', '8 Hours': '8 Hour' }) } },
    'consultation-session': { kind: 'byVariant', variants: { '30 Minutes': 'CONSULTATION' } },
    'post-production': { kind: 'all', target: 'POST_PRODUCTION' },
  },
};

/** Back-compat aliases for code that reads the default mapping directly. */
export const SQUARE_SERVICES = DEFAULT_BOOKING.services;
export const BOOKING_RULES = DEFAULT_BOOKING.rules;

export type Booking = { services: SquareService[]; option?: string; unmappedVariant: boolean };

export function bookingFor(handle: string, variantTitle?: string, cfg: BookingConfig = DEFAULT_BOOKING): Booking | null {
  const rule = cfg.rules[handle];
  if (!rule) return null;
  const svc = (k: string) => cfg.services[k];
  if (rule.kind === 'choices') return { services: rule.services.map(svc).filter(Boolean), unmappedVariant: false };
  const t = rule.kind === 'all' ? rule.target : variantTitle ? rule.variants[variantTitle] : undefined;
  if (!t) return { services: [], unmappedVariant: true };
  const key = typeof t === 'string' ? t : t.service;
  const s = svc(key);
  if (!s) return { services: [], unmappedVariant: true };
  return { services: [s], option: typeof t === 'string' ? undefined : t.option, unmappedVariant: false };
}

export const SQUARE_LINK = /^https:\/\/(book\.squareup\.com|checkout\.square\.site|square\.link)\//;

/**
 * Page-level link corrections, applied when pages render:
 * - every link to Square (booking site, Square checkout links) opens in a new tab, so the website stays open
 * - links whose text names the Unlimited membership but point at the general services list open that service
 *   (the generic "Book your appointment" button keeps the full list on purpose)
 */
export function fixSquareLinks(html: string, cfg: BookingConfig = DEFAULT_BOOKING): string {
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (m, attrs: string, inner: string) => {
    const hm = attrs.match(/\bhref="([^"]*)"/);
    if (!hm || !SQUARE_LINK.test(hm[1])) return m;
    let href = hm[1];
    const text = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const unlimited = cfg.services.UNLIMITED_MEMBERSHIP;
    if ((href === SQUARE_BOOKING_BASE || href === cfg.base) && /unlimited/i.test(text) && unlimited) href = serviceUrl(unlimited);
    const rest = attrs.replace(/\s*\bhref="[^"]*"/, '').replace(/\s*\btarget="[^"]*"/, '').replace(/\s*\brel="[^"]*"/, '');
    return `<a href="${href}" target="_blank" rel="noopener noreferrer"${rest}>${inner}</a>`;
  });
}
