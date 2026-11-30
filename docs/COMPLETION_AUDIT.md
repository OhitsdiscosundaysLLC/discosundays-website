# Completion audit — original site vs. rebuild

_Audited 2026-11-29 (booking re-audited 2026-11-30) against https://discosundays.com (live crawl of 2026-11-24, re-checked against the live sitemap on 2026-11-29: all 85 sitemap URLs present)._

How "matches" and "works" were verified:
- **Exists:** every URL below returns 200 in English and Spanish (`scripts/functional-test.mjs`, check "All URLs return 200").
- **Content matches:** each page is rendered from the live page's own HTML with every asset served locally; pixel comparison against the live site for 20 representative pages at three widths is in [TEST-REPORT.md](TEST-REPORT.md).
- **Works:** interactive features are exercised by the 48 automated checks (real clicks in Chromium), listed in TEST-REPORT.md.

## Pages (50 English + 50 Spanish + 404)

| Original URL | Spanish URL | Exists | Content | Works | Features / notes |
|---|---|---|---|---|---|
| `/` | `/es` | Yes | Yes | Yes | Hero reel (now a looping video), sliders, Google reviews carousel, membership (Square checkout), Google Map |
| `/blogs/news` | `/es/blogs/news` | Yes | Yes | Yes | Static content |
| `/blogs/news/🎶-introducing-houston-2-el-paso` | `/es/blogs/news/🎶-introducing-houston-2-el-paso` | Yes | Yes | Yes | Static content |
| `/blogs/news/alex-micheal-baby-girl` | `/es/blogs/news/alex-micheal-baby-girl` | Yes | Yes | Yes | Static content |
| `/blogs/news/brooke-aint-no-sunshine-disco-sundays` | `/es/blogs/news/brooke-aint-no-sunshine-disco-sundays` | Yes | Yes | Yes | Static content |
| `/blogs/news/devil-at-the-crossroads-by-jason-geise` | `/es/blogs/news/devil-at-the-crossroads-by-jason-geise` | Yes | Yes | Yes | Static content |
| `/blogs/news/for-immediate-release-welovesteam-announces-exciting-new-album-chasing-castles` | `/es/blogs/news/for-immediate-release-welovesteam-announces-exciting-new-album-chasing-castles` | Yes | Yes | Yes | Static content |
| `/blogs/news/full-interview-w-ceo-melvin-thomas` | `/es/blogs/news/full-interview-w-ceo-melvin-thomas` | Yes | Yes | Yes | Static content |
| `/blogs/news/jason-geise-the-country-music-rebel-you-need-to-know-about` | `/es/blogs/news/jason-geise-the-country-music-rebel-you-need-to-know-about` | Yes | Yes | Yes | Static content |
| `/blogs/news/liar-by-favour-glory-disco-sundays-no-color` | `/es/blogs/news/liar-by-favour-glory-disco-sundays-no-color` | Yes | Yes | Yes | Static content |
| `/blogs/news/lord-i-pray-single-by-jason-geise` | `/es/blogs/news/lord-i-pray-single-by-jason-geise` | Yes | Yes | Yes | Static content |
| `/blogs/news/sour-by-woovierx2-disco-sundays-live-sessions` | `/es/blogs/news/sour-by-woovierx2-disco-sundays-live-sessions` | Yes | Yes | Yes | Static content |
| `/blogs/news/the-art-of-scaring-movie-sound-design-preview` | `/es/blogs/news/the-art-of-scaring-movie-sound-design-preview` | Yes | Yes | Yes | Static content |
| `/blogs/news?page=2` | `/es/blogs/news?page=2` | Yes | Yes | Yes | Static content |
| `/cart` | `/es/cart` | Yes | Yes | Yes | Native cart → Shopify checkout |
| `/collections` | `/es/collections` | Yes | Yes | Yes | Static content |
| `/collections/all` | `/es/collections/all` | Yes | Yes | Yes | Static content |
| `/collections/apparel` | `/es/collections/apparel` | Yes | Yes | Yes | Static content |
| `/collections/booking` | `/es/collections/booking` | Yes | Yes | Yes | Static content |
| `/collections/frontpage` | `/es/collections/frontpage` | Yes | Yes | Yes | Static content |
| `/collections/physical-products` | `/es/collections/physical-products` | Yes | Yes | Yes | Static content |
| `/collections/services` | `/es/collections/services` | Yes | Yes | Yes | Static content |
| `/collections/studio` | `/es/collections/studio` | Yes | Yes | Yes | Static content |
| `/pages/about` | `/es/pages/about` | Yes | Yes | Yes | Static content |
| `/pages/artist-press-kit-epk` | `/es/pages/artist-press-kit-epk` | Yes | Yes | Yes | EPK form (was Elfsight) → Resend |
| `/pages/contact` | `/es/pages/contact` | Yes | Yes | Yes | Contact form → Resend; PifyApp form (hosted) |
| `/pages/gallery` | `/es/pages/gallery` | Yes | Yes | Yes | Gallery (theme) |
| `/pages/projects` | `/es/pages/projects` | Yes | Yes | Yes | YouTube gallery (was Elfsight): 28 videos, popup player, slider |
| `/pages/refunds-and-cancellation-policy` | `/es/pages/refunds-and-cancellation-policy` | Yes | Yes | Yes | Static content |
| `/pages/remote-mixing` | `/es/pages/remote-mixing` | Yes | Yes | Yes | Mixing request form with upload (was Elfsight) → Resend |
| `/pages/services` | `/es/pages/services` | Yes | Yes | Yes | Square booking links (general list, Unlimited, Premium membership) |
| `/pages/shop` | `/es/pages/shop` | Yes | Yes | Yes | Static content |
| `/pages/team` | `/es/pages/team` | Yes | Yes | Yes | Team gallery (was Elfsight): 12 photos + lightbox |
| `/policies/privacy-policy` | `/es/policies/privacy-policy` | Yes | Yes | Yes | Static content |
| `/policies/refund-policy` | `/es/policies/refund-policy` | Yes | Yes | Yes | Static content |
| `/policies/terms-of-service` | `/es/policies/terms-of-service` | Yes | Yes | Yes | Static content |
| `/products/1-hour-full-production-session` | `/es/products/1-hour-full-production-session` | Yes | Yes | Yes | Book now → Square Full Production Session ("Regular") in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/book-engineering-session` | `/es/products/book-engineering-session` | Yes | Yes | Yes | Book now → Square Engineering Session (named option, 1–8 h) in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/book-podcasting-voice-over-session` | `/es/products/book-podcasting-voice-over-session` | Yes | Yes | Yes | Two buttons → Square Video Podcasting / Voice-Over Session in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/consultation-session` | `/es/products/consultation-session` | Yes | Yes | Yes | 30 min → Square Consultation Session in a new tab (1 h: note + full list); no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/custom-beat-making-service` | `/es/products/custom-beat-making-service` | Yes | Yes | Yes | Book now → Square Custom Beat Making Service in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/full-production-session` | `/es/products/full-production-session` | Yes | Yes | Yes | Book now → Square Full Production Session (named option, 1–5 h; 6 h: note + list) in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/mastering` | `/es/products/mastering` | Yes | Yes | Yes | Book now → Square Mastering in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/mixing-session` | `/es/products/mixing-session` | Yes | Yes | Yes | Book now → Square Mixing Session in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/performance-videos` | `/es/products/performance-videos` | Yes | Yes | Yes | Book now → Square Live Performance Session in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/post-production` | `/es/products/post-production` | Yes | Yes | Yes | Book now → Square Post Production & Sound Design (second booking site) in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/recording-session` | `/es/products/recording-session` | Yes | Yes | Yes | Book now → Square 1/2/3 Hour Session or Recording Session 4–7 h (named option) in a new tab; 8–10 h: note + list; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/rehearsal-space` | `/es/products/rehearsal-space` | Yes | Yes | Yes | Book now → Square Rehearsal Space (named option, 1–8 h) in a new tab; no quantity / instalments / shipping text; Judge.me reviews, related products |
| `/products/unisex-disco-sundays-hoodie` | `/es/products/unisex-disco-sundays-hoodie` | Yes | Yes | Yes | Size options, Buy now → cart → Shopify checkout; Printful delivery estimate; Judge.me reviews |
| `/search` | `/es/search` | Yes | Yes | Yes | Native search (EN/ES) |

## Features that needed changes

| Original feature | Status before | What was done | Verified by |
|---|---|---|---|
| Square booking for every service | Product pages and Shop cards used Shopify *Add to cart* / *Buy now* → Shopify checkout | Every service button opens its exact Square service in a new tab and the website tab stays open. This covers product pages, Shop cards, the "Choose options" pop-up and Square links in page content. Quantity, Shop Pay instalments and "+ Free Shipping" are removed from service pages. No service can enter the Shopify cart. | 22 booking journeys on desktop and 17 on mobile (EN + ES), each through to Square's date & time step, plus Shop card and pop-up checks |
| Shop "Choose options" on Full Production, Podcasting/Voice-Over, Consultation, Post Production | Theme pop-up failed ("Cannot read properties of null"), same on discosundays.com, so the button did nothing | Opens the product page, where the visitor picks the length and books | One check per card, EN + ES |
| Google reviews carousel above the footer | Built after load, pushing an on-screen footer down 500 px on mobile (Projects CLS 0.27) | Space reserved until the carousel is built; final layout unchanged | Lighthouse mobile CLS |
| Elfsight team gallery (`/pages/team`, `/es/pages/team`) | Loaded from Elfsight, popped in late (layout shift 0.28) | Native gallery with the 12 original photos (originals in `media-originals/`), names, roles and lightbox | Check: 12 photos, lightbox opens, no Elfsight requests |
| Elfsight YouTube gallery (`/pages/projects`, ES) | Loaded from Elfsight | Native grid/slider with all 28 videos (IDs, titles, durations, local thumbnails) and popup player | Check: videos listed, popup plays |
| Elfsight EPK form (`/pages/artist-press-kit-epk`, ES) | Elfsight form | Same fields and layout, native validation, file upload, delivery by Resend | Check: validation, submission, input kept on failure |
| Elfsight mixing form (`/pages/remote-mixing`, ES) | Elfsight form with audio upload | Same, with 4 MB upload limit and a clear message for larger files | same |
| Elfsight home widget (`/`, `/es`) | Disabled in Elfsight; rendered nothing on the live site | Empty placeholder removed (no content exists to recover; Elfsight returns no data and no archive copy exists) | Home renders identically |
| Contact, footer and review forms | Shopify / Judge.me | Resend delivery with templates, validation, honeypot, rate limit; input kept on failure | Checks 23–24 + review form |
| 18 MB hero GIF reel (home) | Downloaded twice (36 MB) | Looping H.264 video with poster, same frames and timing | Lighthouse: home 20.7 MB → 10.4 MB |
| Buy-now product template (hoodie, podcasting, post production, consultation, full production) | Not covered by the Square booking code | Booking and cart handling extended to this template (a regression introduced while doing so was caught by the tests and fixed before deployment) | Checks: podcasting shows both Square services; hoodie adds to cart |
