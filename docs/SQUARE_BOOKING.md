# Square booking: service mapping

Square Appointments is the booking system. The booking site is
https://book.squareup.com/appointments/rot9qejuixvuzc/location/LBRQ3J5MYKNYX/services

Each Square service has its own URL, `…/services/<SERVICE_ID>`. The IDs, names, prices, options and descriptions below were read
from the live booking site on **2026-11-30** and re-read later that day. It lists 26 services. A website service is linked to a
Square service only when they are clearly the same offering.

The location also has a second Square booking site, which the owner pointed to for Post Production:
https://book.squareup.com/appointments/fk5phm6o38fjpy/location/LBRQ3J5MYKNYX/services
- It lists 31 services with the same IDs.
- Five appear only there: **Post Production & Sound Design** `RIJSZM4DEF4XUVMPQBNMEE3W`, Meetings, 4 Hours Sessions, Visit Studio, 1 Hour Course Training Session and Disco Sundays Live Showcase.
- Post Production is linked to that site. Everything else stays on the main site above.

Code:
- [`lib/square.ts`](../lib/square.ts) holds the IDs and rules.
- `components/islands/productForms.ts` wires up the buttons on product pages and on Shop/related-product "quick add" cards.

## How the booking journey works

1. The visitor opens a service from the Home, Services or Shop page, a menu or a collection.
2. On the product page, the main button reads **Book now** instead of *Add to cart*.
3. Pressing it opens that exact Square service **in a new browser tab**; the website stays open in its own tab. Square
   handles the option, staff, date and time, customer details and payment. All Square links and buttons use
   `target="_blank" rel="noopener noreferrer"`. The buttons have an accessible label, e.g. "Book Recording Session on
   Square (opens in a new tab)".
4. Some Square services carry several options (for example "Full Production Session" with 1–5 hours). For these, the page
   shows "On Square, choose the "3 Hours" option." with the option label exactly as it appears on Square. Square does not
   let a link preselect an option.
5. If the chosen length has no Square equivalent, the button reads **Choose a session on Square** and a note explains why.
   The button opens the full Square list, never a different service.
6. Shop page and "You may also like" cards:
   - single-option services (Custom Beat Making, Performance Videos) read **Book now** and open Square;
   - "Choose options" opens the theme's pop-up, where the main button reads **Book now** and opens Square;
   - the quantity field is hidden in pop-ups for services.

   Four products use the theme's custom "buy now" template: Full Production, Podcasting/Voice-Over, Consultation and Post
   Production. The theme's pop-up cannot load these, which is also true on discosundays.com, so their "Choose options"
   button opens the product page.
7. Service pages no longer show the quantity field, the Shop Pay instalments banner or "+ Free Shipping", because Square
   takes the payment. Their content and layout are unchanged.
8. Merchandise (the hoodie) keeps Buy now → cart → Shopify checkout, with its quantity, instalments banner and delivery estimate.

## Mapping (all verified on 2026-11-30)

| Website service | Website option | Square service | Square option | Square ID |
|---|---|---|---|---|
| Recording Session | 1 Hour | 1 Hour Session ($60) | — | `KFW5FLXFO6VHQ2WIMFYS6CAO` |
| | 2 Hours | 2 Hour Session ($120) | — | `QR6IEWLFU7ZVMZ4G5M37DLLK` |
| | 3 Hours | 3 Hour Session ($180) | — | `UKPJOFT65WRBJT62MRY7WQPA` |
| | 4 / 5 / 6 / 7 Hours | Recording Session | "4 Hours" … "7 Hours" (same prices) | `HOZV5QSEKW3OY5XHRL4HFYCD` |
| | 8 / 9 / 10 Hours | — | not linked (see differences) | — |
| Mixing Session | all | Mixing Session ($75) | — | `QATG23RRM6KKKTSAEK7KUVNJ` |
| Mastering Session | all | Mastering ($50 · 2 hr) | — | `2IMWD3HQTHV7GK3W57FHRQLF` |
| Performance Videos | 2 Hour | Live Performance Session @ LittyProdStudio | — | `4KETI3UTKIT76B7Q33UFEKCB` |
| Book Podcasting/Voice-Over Session | all | Video Podcasting **or** Voice-Over Session (visitor chooses) | — | `CJQQUF36A5UV7VQEETQQHQD5` / `SUR2HYKMANGRNQ2EMZMHXRUH` |
| Full Production Session | 1 Hour | Full Production Session | "Regular" | `G7RACDY3ZCZJVUV3NVY2IUVR` |
| | 2 / 3 / 4 / 5 Hours | Full Production Session | "2Hour" / "3 Hours" / "4 Hours" / "5 Hours" | `G7RACDY3ZCZJVUV3NVY2IUVR` |
| | 6 Hours | — | no 6-hour option on Square | — |
| 1 Hour Full Production Session | — | Full Production Session | "Regular" | `G7RACDY3ZCZJVUV3NVY2IUVR` |
| Book Engineering Session | 1–8 Hours | Engineering Session | "1 Hour" … "8 Hours" | `OAUOZQSYEJ3WYMAZZ76VBI5G` |
| Custom Beat Making Service | — | Custom Beat Making Service ($150) | — | `VBPMKUXNZJZY4KZENS2PCDKR` |
| Rehearsal Space | 1, 3–8 Hours | Rehearsal Space \| Space Rental | "1 Hour", "3 Hours" … "8 Hour" | `ZQEFZXQ6FZZL67BMLGZDNS7W` |
| | 2 Hours | Rehearsal Space \| Space Rental (visitor picks the length: Square no longer has a 2-hour option) | — | `ZQEFZXQ6FZZL67BMLGZDNS7W` |
| Consultation Session | 30 Minutes | Consultation Session ($50 · 30 min) | — | `PE3WIZC2VCZQD26L3AF7VOGN` |
| | 1 Hour | — | no 1-hour consultation on Square | — |
| Post Production & Sound Design | all (1–8 Hours) | Post Production & Sound Design ($150 · 1 hr), on booking site `fk5phm6o38fjpy` | — | `RIJSZM4DEF4XUVMPQBNMEE3W` |
| Services page: "Disco Sundays Unlimited Studio Membership Plan" | — | Disco Sundays Unlimited membership | — | `VHW4XWH3IKLBXRJUNNBC37MQ` |
| Services page: "Premium Membership Package" | — | Creator Membership / Personal Audio Engineer Plan ($250) | — | `5BUHF6IGSFB5TAN6X7AERV7J` |
| Services page: "Book Your Appointment with Square" | — | full services list (generic on purpose) | — | — |
| Home: "Membership" | — | Square checkout link (a payment, not a booking; unchanged) | — | — |

Every mapping has been checked on the real Square page. The services page also has a link-level check.
`scripts/functional-test.mjs` clicks the real button for each path (EN and ES) and checks two things: that Square opens with
that service's name on screen, and, for services with options, that the option label exists on that Square page.

## Differences between the website and Square (need your decision; nothing was changed)

Square is the booking source of truth: the customer pays the Square price. Website prices were **not** changed.

| Service | Website | Square |
|---|---|---|
| Full Production Session | $75/hr, 1–6 hours | $85/hr ("Regular" $85 … 5 Hours $425); no 6-hour option |
| 1 Hour Full Production Session | $75 | $85 ("Regular") |
| Engineering Session | $50, $90, $135, $180, $225, $270, $315, $360 (1–8 h) | $50, $100, $150, $200, $250, $300, $350, $400 |
| Mastering | $50 (30 min), $100 (1 h), $150 (1.5 h), $200 (2 h), $250 (3 h) | one service, $50 · 2 hr |
| Podcasting / Voice-Over | $75/hr for both | Video Podcasting $100 · 1 hr; Voice-Over $60 · 1 hr |
| Recording Session 8 Hours | $480 | now matches ("8 Hours" $480 · 8 hr) and is linked |
| Recording Session 9–10 Hours | $540 / $600 | no option |
| Rehearsal Space 2 Hours | $100 | Square no longer has a 2-hour option (1, 3–8 hours only); the button opens the service so the visitor picks a length |
| Rehearsal Space (all) | "Price varies" | Square now shows "Price varies · 1 hr+" |
| Live Performance Session | — | Square shows "Price varies upon number of songs · 1 hr" |
| Consultation 1 Hour | $100 | no option (Square has 30 min only) |
| Post Production & Sound Design | $150/hr, 1–8 hours | one service, $150 · 1 hr, only on the second booking site |
| Mixing, Video Podcasting, Crash Test | Mixing $75 · 1 hr; Video Podcasting $100 · 1 hr; Crash Test $75 · 1 hr (main site) | the second site shows newer settings for the same services: Mixing "Regular $75 / 2 hours $150"; Video Podcasting and Crash Test "Price varies" |
| Creator Membership | — | listed **twice**: `5BUHF6IGSFB5TAN6X7AERV7J` ($250 · 4 hr, linked from the website) and `VN6NGGAFA67BIQRLN2ZEJNHP` ("200" · 4 hr) |

Square services the website does not sell are still reachable through the general "Book Your Appointment" list:
- Disco Sundays Crash Test;
- Live Session Performances (members);
- the free Membership Sessions.

Any of the rows above becomes a one-line change in `BOOKING_RULES` once it is fixed in Square. If you want every button to
use the second booking site (`fk5phm6o38fjpy`), that is also a one-line change (`SQUARE_BOOKING_BASE`). Note that the
Live Performance Session (`4KETI3UTKIT76B7Q33UFEKCB`) is listed only on the main site.

## Re-verification 2026-11-30 (live Square, both booking sites)

All 57 services on both booking sites (`rot9qejuixvuzc`: 26, `fk5phm6o38fjpy`: 31) were opened one by one; the result
is saved in `content/square-catalog.json` (name, price, category, options, address) and is what the dashboard's
**Services & Shop** page checks mappings against. Every one of the 17 services the website links to resolves to its own
service page with the expected name. Changes found since the previous check, and what was done (nothing on Square was changed):
- Recording Session "8 Hours" is now $480 · 8 hr (was $0.00) → the website's 8-hour option now opens it.
- Rehearsal Space no longer has a "2 Hours" option → the website's 2-hour option opens the Rehearsal Space service (no preselected option).
- Rehearsal Space shows "Price varies · 1 hr+"; Post Production & Sound Design shows $150.00 · 1 hr; Live Performance shows
  "Price varies upon number of songs · 1 hr" → display text in the booking settings updated to match.
- Recording Session no longer lists a "3 Hours" option; the website's 3-hour option already uses the separate "3 Hour Session".
