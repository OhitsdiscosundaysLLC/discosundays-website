# Test report

Tested on 2026-11-25 against a production build (`next build` + `next start`) of this repository's code and data,
compared with the live store at https://discosundays.com. Scripts: `scripts/functional-test.mjs`,
`scripts/visual-compare.mjs`, `scripts/section-compare.mjs` (Playwright + Chromium).

## Functional tests: 27 / 27 passed

| # | Check | Result |
|---|---|---|
| 1 | All 101 English and Spanish URLs return 200 | pass |
| 2 | Unknown URL returns the theme's 404 page with status 404 | pass |
| 3 | `/pages/record-label` permanently redirects to `/pages/team` | pass |
| 4 | `sitemap.xml` lists the pages | pass |
| 5 | `robots.txt` blocks crawling until indexing is enabled | pass |
| 6 | Title, description, canonical, `og:image` and hreflang present on pages | pass |
| 7–11 | No broken images on `/`, `/pages/services`, `/pages/gallery`, `/products/recording-session`, `/blogs/news` | pass |
| 12 | Preserved background video is served | pass |
| 13 | Choosing "2 Hours" on Recording Session changes the price to $120.00 | pass |
| 14 | Judge.me reviews visible on the product page | pass |
| 15 | Related products ("You may also like") load | pass |
| 16 | "Add to cart" opens `/cart` | pass |
| 17 | Cart shows the added item and its price | pass |
| 18 | `/cart.js` reflects the cart in Shopify's format | pass |
| 19 | Checkout hands off to a Shopify cart permalink with the right variant and quantity | pass |
| 20 | Removing the item shows the theme's own empty-cart state | pass |
| 21 | Search returns results | pass |
| 22 | Contact page PifyApp form iframe loads at full height | pass |
| 23 | Contact API answers honestly (503 until Resend is configured, 200 after) | pass |
| 24 | Shopify-style contact form shows a status message | pass |
| 25 | Google reviews carousel rendered (23 reviews + summary card) | pass |
| 26 | Reviews carousel "next" button moves it | pass |
| 27 | Mobile home renders with the same width quirk as live (scroll width ≈ 416 px) | pass |

## Visual comparison (full page, pixel difference vs. live)

Lower is better. 0–2 % is anti-aliasing, video frames and carousel timing. Widths: desktop 1440, tablet 768, mobile 390.

| Page | Desktop | Tablet | Mobile | Notes |
|---|---|---|---|---|
| `/` | 0.94 % | 1.31 % | 2.40 % | |
| `/pages/services` | 0.66 % | 1.60 % | 1.42 % | |
| `/pages/gallery` | 0.89 % | 4.26 % | 4.51 % | Elfsight gallery loads at a different moment |
| `/pages/shop` | 4.32 % | 3.95 % | 4.96 % | Page is 20 px shorter; see blockers |
| `/pages/projects` | 0.38 % | 2.55 % | 3.47 % | YouTube feed thumbnails (live feed) |
| `/blogs/news` | 0.44 % | 2.26 % | 2.39 % | |
| `/pages/team` | 31.4 % | 33.1 % | 23.3 % | The live site shuffles the team order on every load, so no two loads match. The members and layout are the same. |
| `/pages/artist-press-kit-epk` | 0.32 % | 1.85 % | 2.07 % | |
| `/pages/about` | 0.41 % | 2.21 % | 2.51 % | |
| `/pages/contact` | 0.37 % | 2.14 % | 2.41 % | |
| `/pages/remote-mixing` | 1.22 % | 2.21 % | 3.08 % | |
| `/pages/refunds-and-cancellation-policy` | 0.37 % | 1.59 % | 2.04 % | |
| `/policies/privacy-policy` | 0.45 % | 1.31 % | 1.16 % | |
| `/collections/all` | 0.78 % | 1.19 % | 1.82 % | |
| `/products/recording-session` | 0.79 % | 3.73 % | 1.80 % | Was 15–27 % before the Judge.me CSS, size-class and Shop Pay banner fixes |
| `/products/unisex-disco-sundays-hoodie` | 1.09 % | 2.03 % | 2.32 % | Was 9–12 % on tablet/mobile before the Printful delivery line was rebuilt |
| `/blogs/news/full-interview-w-ceo-melvin-thomas` | 0.98 % | 2.46 % | 1.90 % | |
| `/cart` | 0.62 % | 3.43 % | 4.17 % | Was 26 % before the empty-cart state fix |
| `/search` | 0.93 % | 4.20 % | 5.30 % | |
| `/es` | 0.95 % | 1.33 % | 2.40 % | |

Most mobile pages are 4 px shorter than live, which shifts everything below that point by 4 px and accounts for most
of the 1–3 % mobile difference. The cause has not been pinned down yet (it is in the shared footer area; see
MIGRATION_BLOCKERS.md).

## Bugs reproduced on purpose (they exist on the live site too)

- Console: `ReferenceError: SearchForm is not defined` (theme script order).
- `/img/paralax-3.png` and `/img/paralax-4.png` return 404 (referenced by the theme, missing on the live site).
- Elfsight widget `56e46520…` reports `WIDGET_DISABLED`.

## How to re-run

```bash
npm run build && npm start &
npx playwright install chromium
node scripts/functional-test.mjs http://localhost:3000
node scripts/visual-compare.mjs http://localhost:3000 vt-out
node scripts/section-compare.mjs http://localhost:3000 /products/recording-session 768
```

## 2026-11-30: Square, Elfsight removal, Resend, performance

### Functional checks: 48/48

`scripts/functional-test.mjs` was run on the Vercel preview `dpl_BMYccTfQvxiXsJmqeAzUUkXJBE5Q` (commit `9ca171f`, built by Vercel from GitHub). The new checks cover:
- Square booking buttons, EN and ES: 1, 2 and 3-hour recording, mixing, mastering, live performance, podcasting/voice-over choice, the unmapped 5-hour note, and the Unlimited membership link;
- the Shopify cart on rehearsal-space and the hoodie;
- the Elfsight replacements, EN and ES: a 12-photo team gallery with lightbox, the YouTube list with 56 videos and its player, and the EPK and remote-mixing forms (validation, submission, input kept on failure);
- no requests to any Elfsight host.

### Lighthouse (performance score; local production build, same machine before/after)

| Page | Mobile before → after | Desktop before → after | Notes |
|---|---|---|---|
| Home | 52 → 68 | 74 → 96 | Mobile LCP 101 s → 7.8 s; page weight 20.7 MB → 9.3 MB (hero GIFs now H.264 video) |
| Team | 45 → 63 | 86 → 88 | CLS 0.28 → 0.008 |
| Projects | 49 → 57–69 | 84 → 96 | CLS 0.38 → 0.007 (one run in two still shows a 0.26 footer shift while the masonry grid settles) |
| Recording Session | 58 → 65 | 93 → 93 | |
| Services | 63 → 63 | 91 → 91 | |

Mobile scores are limited by the theme's own render-blocking CSS and the large photo galleries that remain (FCP about 2.6–3.2 s on simulated slow 4G).

## 2026-11-30 (later): all seven new Square services, full-site audit

### Functional checks: 61/61 (local production build of `3d19bf7`)

The 13 new checks cover:
- Square booking for Recording Session 5 h (Square "Recording Session", option "5 Hours");
- Full Production 1 h and 3 h, and 1-Hour Full Production;
- Engineering 4 h (EN) and 2 h (ES);
- Custom Beat Making;
- Rehearsal Space 2 h (EN) and 1 h (ES);
- Consultation 30 min;
- the Shop page quick-add buttons (EN and ES);
- the hoodie cart line and its Shopify checkout permalink.

The cart flow now runs on Post Production, the one service that isn't on Square.

For services with options, each check confirms two things:
- the page names the option to pick;
- that option exists on the Square page that opened.

### Site audit: `scripts/site-audit.mjs`

All 102 routes (85 sitemap URLs + pagination, policies, cart and search, EN and ES) were checked at desktop (1440), tablet (820) and mobile (390).
- **Status:** every route answers 200 except `/404-test-page`, which is a 404 on the live site as well.
- **Layout:** no horizontal overflow at any width.
- **Links:** 161 internal link targets checked. The broken ones were also broken on the live site and are now fixed:
  - `?page=1` blog links;
  - the cart's Shopify sign-in link;
  - the "Text Us" booking contact, which linked to a relative URL "833-559-7876".
- **Console:** every page logged "SearchForm is not defined", also on the live site, because the theme never loaded `search-form.js`. Fixed: it now loads once, before `main-search.js` / `predictive-search.js`. Rechecked on search, home (EN and ES), services and product pages: no errors left.
- **Production re-run** (disco-sundays-website.vercel.app, `3d19bf7`): 61/61 functional checks; 102 routes × 3 widths all 200; 155 internal links, 0 broken; no overflow; no broken images.
- **Missing assets (same on the live site, not visible):** `img/paralax-3.png`, `img/paralax-4.png` and `pages/img/banner-bg-1.jpg` are referenced by the theme's decorative parallax layers and 404 on discosundays.com too.
- **Broken images:** none besides Metricool's tracking pixel.
- **SEO:**
  - every page has a title, a canonical URL and `hreflang` (x-default/en/es);
  - pages that have no meta description on Shopify (collections, blog list, some posts, cart) still have none;
  - `sitemap.xml` lists 94 URLs;
  - `robots.txt` answers 200 and blocks indexing until launch.

### Lighthouse (performance score, local production build of `3d19bf7`)

| Page | Mobile | Desktop | Mobile LCP | CLS (mobile) |
|---|---|---|---|---|
| Home | 65 | 95 | 7.9 s | 0.006 |
| Team | 58 | 88 | 10.3 s | 0.007 |
| Projects | 56–64 | 96 | 6.3 s | 0.27 in one run, 0.0004 in the next |
| Recording Session | 60 | 95 | 8.5 s | 0.009 |

Lighthouse's render-blocking audit names the main remaining mobile cost: the theme's jQuery, jQuery UI, Slick and Bootstrap load synchronously in `<head>` (about 1–1.4 s each on simulated slow 4G). The theme's inline scripts call `$()` while the page parses, so these can't be deferred without rewriting the theme's scripts.

## 2026-11-30 (final): Square booking in a new tab, everywhere

### Functional checks: 105/105 on production (disco-sundays-website.vercel.app, `3412bac`)

**Booking journeys.** There are 22 on desktop (16 English, 6 Spanish) and 17 on mobile (390 px).
- **Services covered:**
  - Recording 1 h, 2 h, 3 h and 5 h; Full Production 1 h and 3 h; 1-Hour Full Production;
  - Mixing; Mastering; Engineering 4 h; Custom Beat Making; Rehearsal 2 h; Performance Videos;
  - Consultation 30 min; Post Production; Video Podcasting and Voice-Over;
  - in Spanish: Recording, Engineering, Rehearsal, Post Production and Voice-Over.
- **On the website page, each check confirms:**
  - the button reads "Book now" / "Reservar ahora", has an accessible "opens in a new tab" label and is at least 40 px tall;
  - the page names the Square option to pick, where Square has options;
  - no quantity field, Shop Pay instalments banner or "Free Shipping" text is shown;
  - there is no horizontal overflow.
- **On click, each check confirms:**
  - Square opens in a **new tab**, at that service's exact URL;
  - the website tab stays where it was.
- **On Square, each check confirms:**
  - the service (and option) is shown;
  - after choosing the option and a staff member, "Book" reaches Square's **date & time step** (`/availability`).
- Nothing is booked or paid; the run stops at the calendar.
- After all journeys, the Shopify cart is still empty on desktop and on mobile.

**Shop page, English and Spanish.**
- Custom Beat Making and Performance Videos cards ("Book now") open Square in a new tab.
- The "Choose options" pop-up for Recording 2 h, Engineering 4 h (with the option hint), Rehearsal 3 h, Mixing and Mastering reads "Book now", hides the quantity and opens the right Square service in a new tab.
- "Choose options" on Full Production, Podcasting/Voice-Over, Consultation and Post Production opens the product page. The theme's pop-up cannot load these four, on the live site as well.

**Square links in page content, English and Spanish.** All links on the Services page and the Home "Membership" Square checkout link use `target="_blank" rel="noopener noreferrer"`. The Unlimited membership link opens its own service.

**Merchandise (hoodie).** The "Buy now" button is unchanged. Size M → cart line "Disco Sundays™ Hoodie $50.00 Size: M" → Shopify checkout permalink.

### Site audit on production: complete (306 page loads)

102 routes × desktop, tablet and mobile:
- every page answers 200, except the intentional `/404-test-page` (EN/ES);
- 155 internal links checked, 0 broken;
- no horizontal overflow and no broken images;
- `sitemap.xml` lists 94 URLs; `robots.txt` answers 200;
- console: no script errors. The only messages are the 404s of the theme's decorative parallax images, which 404 on discosundays.com too, and blocked test video requests.

### Projects page footer (mobile)

The Google reviews carousel above the footer is built after load. It used to push an on-screen footer down 500 px. Its space is now reserved until it's built.

Lighthouse on production, three runs:

| Run | Mobile score | Mobile CLS | Desktop score | Desktop CLS |
|---|---|---|---|---|
| 1 | 70 | 0.006 | 99 | 0.001 |
| 2 | 72 | 0.006 | 99 | 0.001 |
| 3 | 70 | 0.006 | 98 | 0.001 |

Mobile was 56–64 with CLS up to 0.27 before.

### Official domain

discosundays.com still answers `powered-by: Shopify`. The DNS was not moved, as instructed, so it does not show these changes. The latest version is live on the Vercel production deployment.
