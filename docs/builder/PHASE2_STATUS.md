# Phase 2 status — visual builder

Updated 2026-12-07 (increment 2). Status words follow ACCEPTANCE_TEST_PLAN.md §1. **Nothing here is enabled on the live site.** The builder is behind `BUILDER_ENABLED=1`, which is not set in Production or Preview. Local development (`CMS_LOCAL_DB=1`) has it on.

## Increment 2 — interactive elements, forms, live service blocks (28 elements)

| Feature | Status | Evidence |
|---|---|---|
| Tabs, pop-up window, image carousel, carousel gallery, lightbox gallery, image that opens large, click-to-play video, video player | Verified locally | builder-ui-test visitor checks: tab switching and arrow keys, lightbox open/next/Esc with focus return, pop-up open/close, carousel next, player loads only after click |
| Forms: Form + text, email, phone, message, dropdown, checkboxes, choice, consent fields; sent through the existing contact pipeline (honeypot, rate limit) | Verified locally | builder-test (structure, honeypot, fixed email name); UI test: empty required fields block sending and are marked; filled form reaches /api/contact. **Real email delivery is still your test** |
| Service grid, featured service, service price list, related services, service promotion — names, prices and Book links filled in from booking settings when served | Verified locally | builder-test; showcase shows names/prices from booking settings |
| Masonry gallery, logo wall, testimonials, pricing table, audio player, Spotify/SoundCloud/Apple Music player | Verified locally | All-element render test; showcase screenshots |
| Audio files (MP3, WAV, AAC, M4A) accepted by the Media Library | Built | Upload not exercised (needs a real Blob upload) |
| 6 more templates (contact form, live service grid, tabs, lightbox gallery, image carousel, music player) — 21 total | Verified locally | builder-test: all templates render |
| Test totals this run | — | cms-test 92/92 · builder-test 42/42 · builder-ui-test 28/28 · no overflow at 320/390/1440 px |

**Phase 2 progress: 113 of 141 elements built.** Remaining 28: blog lists (6, incl. article card), Shopify product elements (8), navigation tied to the global header/footer (11), contact conversion block, and the form success/error message elements (today these are Form settings).

## Increment 1 — builder core and 85 elements

| Feature | Status | Evidence |
|---|---|---|
| Builder sections stored as element trees inside page drafts (`lib/builder/*`, `Seg.tree`) | Verified locally | builder-test: save, publish, restore |
| Server re-renders every builder section from its tree on save; HTML from the browser is ignored | Verified locally | builder-test: "server ignores HTML sent by the browser" |
| Validation and cleaning: unknown elements, nesting rules, 1,500-element limit, value ranges | Verified locally | builder-test (4 checks) |
| Output safety: escaped text, rich-text allowlist, link/media/embed allowlists, no CSS break-out | Verified locally | builder-test XSS suite (5 checks) |
| Booking buttons bound to service keys; Square address filled in when served; unknown key → general booking page + warning | Verified locally | builder-test (3 checks) |
| Per-device styles (Desktop, Laptop, Tablet, Mobile, Small) compiled to scoped CSS | Verified locally | builder-test + UI test |
| Shared builder CSS served once per page | Verified locally | builder-test |
| Editor: click to select in canvas, navigator, element library with search, content fields, Style tab per device, duplicate / move / wrap / delete, undo/redo, autosave | Verified locally | builder-ui-test 14/14 (headless Chromium) |
| 15 starter section templates | Verified locally | builder-test: all render |
| Existing pages and CMS unchanged | Verified locally | cms-test 92/92; builder-test non-regression check |
| Visual review of all templates at 1440 / 390 / 320 px | Verified locally | Screenshots reviewed; no horizontal overflow, no script errors |
| Staging (Vercel preview) | **Not yet** | Needs a separate preview database first (see below) |
| Production | **Not enabled** | After owner acceptance on staging |

**Elements built (85 of the 141 Phase 2 elements):** structure 12 · text 13 · buttons 12 · services and booking 5 · images 10 · video and embeds 4 · cards 9 · accordions 2 · information 6 · marketing 6 · galleries 2 · social and contact 4. The editor's element library lists them all.

**Phase 2 elements still to build after increment 1 (56)** — 28 of these were built in increment 2 (above):
- Need small visitor-side scripts: carousels, lightbox, tabs, modal, image-carousel, video player with poster, audio player.
- Forms, wired to the existing contact pipeline.
- Navigation elements tied to the global header and footer: header, menus, drawer, breadcrumbs, language selector.
- Blog and article lists.
- Shopify product elements.
- Service-list blocks: service grid, featured service, pricing, related services, plus service-promotion, testimonial section, logo wall, masonry gallery, contact conversion block.

**Known limitations, by design:**
- Text is per page language, not stored as EN/ES pairs. The CMS already keeps Spanish pages as separate documents.
- The rich-text editor uses the browser's built-in editing. The server cleans its output.
- Copying a builder section to another page using "Copy a section from any page" copies it as fixed HTML. Use Duplicate within the same page to keep it editable.
- "Hide on device" carries down to smaller devices. To show something only on desktop, use the **Show only on…** element.

## To start staging tests (owner action, about 3 minutes)

Preview deployments currently share the live database. Before the builder is switched on for Preview:

1. In Vercel, open **Storage**, then the existing Neon database, then **Projects**, then `disco-sundays-website`. Edit its environments so it is connected to **Production only** (untick Preview).
2. Create a new Neon database on the **Free** plan, for example `disco-sundays-preview`. Free projects cost nothing, and the account allows up to 100. Connect it to `disco-sundays-website` for the **Preview** environment only.
3. Tell Claude when that's done. Claude will then:
   - set `BUILDER_ENABLED=1` for Preview only;
   - redeploy the `improvements` preview;
   - run the test suites against it;
   - send you the preview link.

   You then create a staging owner account at `/admin/setup` on the preview. It uses the same setup code as before, and the database starts empty.
