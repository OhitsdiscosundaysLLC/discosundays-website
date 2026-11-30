# Migration blockers and known differences

## Needs something from the owner

| # | Item | Why it is blocked | What unblocks it |
|---|---|---|---|
| 1 | Resend sending domain | `RESEND_API_KEY` is set (sensitive, **Production only**). Mail is sent from `onboarding@resend.dev`, which Resend only delivers to the Resend account owner's own address. On previews (no key) the forms show an error and keep the visitor's input. | Verify `discosundays.com` in Resend (DNS records added by you), then set `CONTACT_FROM_EMAIL` to an address on it. Optionally add the key to Preview too. |
| 1a | Square: services with no Square counterpart | Full Production Session, 1-Hour Full Production Session, Book Engineering Session, Custom Beat Making, Post Production, Rehearsal Space, Consultation Session have no matching service on Square. They keep their Shopify cart (or "Choose a session on Square" for durations Square does not offer). | Create the services in Square (or tell me which existing Square service each should use) and I will add the IDs to `lib/square.ts`. |
| 1b | Square: price/name differences | Mastering, Video Podcasting / Voice Over prices on Square differ from the Shopify product; Creator Membership exists twice on Square. | Confirm the correct prices; remove the duplicate membership in Square. Details in docs/SQUARE_BOOKING.md. |
| 2 | Cowlendar booking date picker | Replaced by direct Square booking links for mapped services. | Nothing, unless Cowlendar is wanted back. |
| 3 | Going live on discosundays.com | Needs your explicit approval and DNS changes | Follow docs/DOMAIN-MIGRATION.md after you approve |
| 4 | Google Maps on preview URLs | The existing API key may be restricted to discosundays.com | Add the Vercel URLs to the key's HTTP-referrer list (optional) |
| 5 | Chatbase bubble on preview URLs | Bot may have a domain allow-list | Add the Vercel URL in Chatbase (optional) |

## Known small visual differences (measured, not blocking)

| Page | Difference | Cause |
|---|---|---|
| `/pages/team` | 23–33 % pixel difference | The live site shuffles the team order on every load. Same members, same layout. |
| `/pages/shop` | Rebuild is 20 px shorter (≈4 % difference) | Not yet identified |
| Most pages on mobile | Rebuild is 4 px shorter in the footer reviews area | Not yet identified |
| `/products/recording-session` on tablet | Rebuild is 24 px shorter (3.7 %) | Not yet identified |

## Snapshot data (refresh when the store changes)

Products, prices, related products, Google reviews and Judge.me reviews are snapshots taken on 2026-11-25. Run the
**Sync content from Shopify** workflow while discosundays.com still serves the Shopify store to refresh them.
After the domain moves, product edits made in Shopify will not appear on the site until the snapshot is refreshed.
The sync scripts currently read from `https://discosundays.com`; before launch they need pointing at the Shopify domain
that stays on Shopify (see DOMAIN-MIGRATION.md).

## Not migrated on purpose

- Shopify analytics, web pixels, Shop app sign-in, accelerated checkout buttons: they only work on a Shopify-hosted storefront.
- Mailchimp and Instafeed scripts: loaded on the live site but nothing visible uses them.
- 4K video masters (365 MB and 369 MB): not used by any page; the renditions the site plays are included.

## Elfsight

All four active widgets are native now. The home widget `56e46520…` was **disabled in Elfsight** and showed nothing on the live site, so its empty placeholder was removed rather than replaced. If you want content there, tell me what it should show.
