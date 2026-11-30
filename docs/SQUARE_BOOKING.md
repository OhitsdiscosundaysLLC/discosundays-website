# Square booking — service mapping

Square Appointments is the booking system. Booking site:
https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services

Every service on the Square site has its own booking URL: `…/services/<SERVICE_ID>`. The IDs below were read from
the live booking site on **2026-11-29** (all 20 services, with names, prices, durations and descriptions). Nothing
here is guessed: a website service is linked to a Square service only when the Square service is clearly the same
offering (same name, word-for-word description, or same price-for-duration). Everything else is listed as unmapped.

Code: [`lib/square.ts`](../lib/square.ts) (IDs and rules) and `components/islands/productForms.ts` (product pages).

## How the booking journey works

1. Visitor opens a service (Shop, Services, Studio and Booking collections, product links in menus and pages).
2. On the product page, the main button reads **Book now** instead of *Add to cart*, for services that exist in Square.
3. Pressing it opens that exact service on Square (date and time selection, customer details, Square payment).
4. If the chosen option has no Square equivalent, the button reads **Choose a session on Square** and a note explains
   it; it opens the full Square list, never a different service.
5. Merchandise (the hoodie) is unchanged: Add to cart → cart → Shopify checkout.

## Mapping

| Website service (URL) | Option(s) | Square service | Square ID | Square price | Why it matches |
|---|---|---|---|---|---|
| Recording Session (`/products/recording-session`) | 1 Hour | 1 Hour Session | `KFW5FLXFO6VHQ2WIMFYS6CAO` | $60.00 · 1 hr | Studio session, identical price for the same length |
| | 2 Hours | 2 Hour Session | `QR6IEWLFU7ZVMZ4G5M37DLLK` | $120.00 · 2 hr | same |
| | 3 Hours | 3 Hour Session | `UKPJOFT65WRBJT62MRY7WQPA` | $180.00 · 3 hr | same |
| | 4–9 Hours | — (no Square service) | — | — | Note + full list |
| Mixing Session (`/products/mixing-session`) | all (per song) | Mixing Session | `QATG23RRM6KKKTSAEK7KUVNJ` | $75.00 · 1 hr | Same name and $75 rate |
| Mastering Session (`/products/mastering`) | all | Mastering | `2IMWD3HQTHV7GK3W57FHRQLF` | $50.00 · 2 hr | Word-for-word description. **Price differs** for longer options (see blockers) |
| Performance Videos (`/products/performance-videos`) | 2 Hour | Live Performance Session @ LittyProdStudio | `4KETI3UTKIT76B7Q33UFEKCB` | Price varies · 1 hr | Word-for-word description |
| Podcasting/Voice-Over (`/products/book-podcasting-voice-over-session`) | all | Video Podcasting **or** Voice-Over Session (visitor chooses) | `CJQQUF36A5UV7VQEETQQHQD5` / `SUR2HYKMANGRNQ2EMZMHXRUH` | $100.00 · 1 hr / $60.00 · 1 hr | Square splits the website's combined service in two |
| Services page: "DISCO SUNDAYS UNLIMITED STUDIO MEMBERSHIP PLAN" | — | Disco Sundays Unlimited membership | `VHW4XWH3IKLBXRJUNNBC37MQ` | $200.00 · 4 hr | Same name (was pointing at the general list) |
| Services page: "Premium Membership Package" | — | Creator Membership / Personal Audio Engineer Plan | `5BUHF6IGSFB5TAN6X7AERV7J` | $250.00 · 4 hr | Link unchanged from the original site |
| Services page: "Book Your Appointment with Square" | — | full services list | — | — | Generic button, kept generic on purpose |
| Home: "MEMBERSHIP" | — | Square checkout link (payment, not a booking) | — | — | Unchanged |

All rows (EN and ES pages) are covered by `scripts/functional-test.mjs`, which clicks the real button and checks that
Square opens with that service's name on screen.

## Website services with no Square service (unresolved — need the owner)

These keep their current Shopify purchase flow until a matching service is created in Square; they are **not**
linked to any other service:

| Website service | Price on website | Closest Square service (not used) |
|---|---|---|
| Full Production Session (`/products/full-production-session`) | $75/hr | none |
| 1 Hour Full Production Session (`/products/1-hour-full-production-session`) | $75 | none |
| Book Engineering Session (`/products/book-engineering-session`) | from $50/hr | none (Square's "1 Hour Session" is the studio/recording session) |
| Custom Beat Making Service (`/products/custom-beat-making-service`) | $150 | none |
| Post Production & Sound Design (`/products/post-production`) | $150/hr | none |
| Rehearsal Space (`/products/rehearsal-space`) | $50/hr | none |
| Consultation Session (`/products/consultation-session`) | $50 / $100 | "Disco Sundays Crash Test" ($75, artist evaluation) — a different offering, so not linked |
| Recording Session 4–9 hours | $60/hr | Square only has 1–3 hour sessions |

To connect one: create the service in Square (Appointments → Services, "Bookable online"), then add its ID to
`BOOKING_RULES` in `lib/square.ts`.

## Differences to reconcile in Square

- **Mastering:** website prices by length ($50 for 30 min up to $250 for 3 hr); Square has one Mastering service at $50.
- **Podcasting/Voice-Over:** website $75/hr; Square Video Podcasting $100/hr, Voice-Over $60/hr.
- **Creator Membership** exists twice in Square (`5BUHF6IGSFB5TAN6X7AERV7J` at $250 and `VN6NGGAFA67BIQRLN2ZEJNHP` at "200").
- Square also lists services the website doesn't sell (Crash Test, membership/course sessions for members). They stay
  reachable through the general "Book Your Appointment" list.
