# Data and Integrations Specification

Status: specification. **No new integration is connected.** Each one below needs credentials the owner creates and adds in Vercel environment variables (never in chat, never in GitHub, never shown in the admin UI), and some involve costs that must be approved first.

## 1. Data sources elements can bind to

| Source | Today | In the builder |
|---|---|---|
| Services & booking destinations | `booking.config` setting + `lib/square.ts` mappings (17 services verified against the 57-service Square catalogue snapshot, `content/square-catalog.json`) | Service, pricing and booking elements bind by service key; one change in Link Manager/Services updates every button |
| Products | `content/products.json` (Shopify data snapshot) + Shopify links | Product elements bind by handle; checkout stays on Shopify |
| Business settings | Contact settings, footer | New “Business” settings: name, address, phone, email (display), hours, socials, time zone `America/New_York`; feeds contact/hours/map elements and LocalBusiness JSON-LD |
| Menus | `lib/cms/nav.ts` | Navigation elements |
| Media folders | `media` | Galleries bind to a folder |
| Events, artists, releases | none | New simple record types (Phase 3) with editor screens |
| Reviews | Judge.me (already on site) | Reviews element displays existing Judge.me data only |
| Forms | `/api/contact` + `forms` settings | Form elements submit through it; new form types add fields, not new destinations |

Prices shown on the site are **display text owned by the website**; the builder never changes Square prices. Where a display price differs from the Square catalogue, the editor shows a warning badge (known current differences: Full Production $85 on Square vs $75 on the site, plus Engineering, Mastering and Podcasting/Voice-Over). Resolving them is the owner’s decision.

## 2. Square

| Level | What it enables | Requirement | Cost / approval |
|---|---|---|---|
| Current (no token) | Booking buttons open the public Square booking site; catalogue snapshot refreshed by scraping the public booking page | None | — |
| Read-only API (Phase 4, optional) | Live service list, durations and prices for mismatch warnings; availability preview (“Next available: Thu 2 pm”) | Square **production access token** with read scopes (`ITEMS_READ`, `APPOINTMENTS_READ`, `APPOINTMENTS_BUSINESS_SETTINGS_READ`), env `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID` | No cost assumed; owner to confirm with their Square plan. Read-only: the builder never writes to Square |
| Write (bookings created on-site) | Out of scope | — | Not proposed |

## 3. Shopify

| Level | What it enables | Requirement |
|---|---|---|
| Current | Product cards from the snapshot; Buy links to Shopify | None |
| Storefront API (Phase 4, optional) | Live prices/availability, add-to-cart into a Shopify cart, checkout on Shopify | Storefront access token (public, scoped) via a Shopify custom app, env `SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_STORE_DOMAIN` |
| Admin API (optional) | Product sync into the picker | Admin API token (`read_products` only), env `SHOPIFY_ADMIN_TOKEN` (server-only) |

Checkout is never modified; prices are never edited from the builder.

## 4. Analytics and search

| Integration | Purpose | Requirement | Notes |
|---|---|---|---|
| First-party events (Phase 4) | Page views, CTA/booking clicks, form submits, scroll depth for builder sections | New `analytics_events` table; cookie-less (daily-rotating hashed session id, no IP stored) | Shown only as recorded numbers with date ranges; nothing estimated or invented. Consent banner text reviewed by owner |
| Google Analytics 4 (optional) | Traffic reports inside the dashboard | GA4 property id + service-account JSON (env `GA4_PROPERTY_ID`, `GOOGLE_SERVICE_ACCOUNT_JSON`) with Viewer access | Free Google product; loading the GA tag on the site needs consent handling |
| Google Search Console (optional) | Search queries, clicks, impressions per page | Same service account added as a user to the GSC property | Free |
| Vercel Web Analytics (optional) | Vercel’s own analytics | Enable in Vercel | Plan-dependent cost — owner decision |

Dashboards display only data returned by these sources; empty states say “No data yet”. Conversion rates are shown only when both numerator and denominator are recorded events.

## 5. Embeds

Approved embed domains (initial allowlist): open.spotify.com, w.soundcloud.com, www.youtube-nocookie.com, player.vimeo.com, www.google.com/maps, embed.music.apple.com, bandcamp.com, square.site (booking), the existing Elfsight widget domain. Adding a domain: owner only, logged.

## 6. Email

Form email uses the existing provider configuration (the earlier exposed Resend key must not be used; a new key is the owner’s to create). Real email delivery is still untested and is part of the owner’s acceptance checklist.

## 7. Webhooks / sync

None in Phase 2–3. Phase 4 optional: nightly sync job (Vercel Cron) refreshing the Square/Shopify snapshots read-only and reporting differences — Vercel Cron availability depends on plan.
