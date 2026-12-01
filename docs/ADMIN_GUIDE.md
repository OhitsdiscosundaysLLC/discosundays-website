# Website Control Center (admin dashboard)

Address: `/admin` on the website (for example https://disco-sundays-website.vercel.app/admin, and later
https://discosundays.com/admin). It is not linked from the public site, is blocked in `robots.txt`, and every admin
page and API answer is marked `noindex` and `no-store`.

## First-time setup (once)

1. The database must be connected: Vercel → project **disco-sundays-website** → Storage → **Neon (Postgres)**, connected
   to Production and Preview. Until then `/admin` shows a "database not connected" page and the public site keeps
   working exactly as before from the stored pages.
2. Open `/admin/setup`. The owner account is always the address in the `CONTACT_TO_EMAIL` (or `OWNER_EMAIL`) environment
   variable; it cannot be chosen on the page. Either
   - enter the **setup code** (the `ADMIN_SETUP_CODE` secret in Vercel) and choose a password, or
   - press **Email me a setup link** (sent through Resend to the owner address; valid 2 hours).
3. After the owner exists, setup is closed for good. Sign in at `/admin/login`.

Passwords: at least 12 characters with a number or symbol; stored as scrypt hashes. Sessions last 12 hours of
inactivity (httpOnly, secure cookie). Eight wrong passwords within 15 minutes block further tries for 15 minutes.
"Forgot password" emails a one-hour reset link.

## Roles

| | Owner | Admin | Editor |
|---|---|---|---|
| Edit pages (drafts), upload media | ✓ | ✓ | ✓ |
| Publish / unpublish, delete / restore pages | ✓ | ✓ | — |
| Link Manager, Square links, navigation, SEO & redirects | ✓ | ✓ | — |
| Form recipients & integration settings | ✓ | — | — |
| Users & roles | ✓ | — | — |
| Create backups / restore backups | ✓ / ✓ | ✓ / — | — |

Permissions are checked on the server for every request; hiding a button is never the only protection. Every change is
written to the activity log with who, when and what.

## Sections

- **Dashboard** — counts, recent activity, integration status.
- **Pages** — every page in English and Spanish. New page (blank or from a template page), duplicate, publish,
  unpublish, delete (to a bin, typed confirmation), restore. Open a page in the **editor**:
  - click any text, button, link, image, video or embed on the real page to change it (double-click text to type);
  - sections list: drag to reorder, hide/show, duplicate, delete, edit HTML; **Add section** inserts starter blocks
    (text, call to action, image + text, video, banner, spacer) or a copy of any section from another page;
  - desktop / tablet / mobile widths; changes autosave to a **draft** that is not public;
  - **Preview** shows the draft in full; **Publish** makes it live; **History** restores any earlier version
    (the original page is always kept as the first version);
  - **Page settings**: title, description, address (URL; the old address redirects automatically), canonical,
    noindex, sitemap, social sharing title/description/image, structured data.
- **Media Library** — the site's existing images and videos plus uploads (Vercel Blob, up to 500 MB). Folders, rename,
  alt text, search, where-used, delete (warns if used), and **Replace everywhere**.
- **Link Manager** — every link on the site grouped by kind (Square, Shopify, social, maps, phone, internal, external),
  with problems flagged (broken internal links, malformed Square links…). Replace a link everywhere or on chosen pages,
  disable/enable, test.
- **Services & Shop** — which Square service (and option) each website booking button opens, button labels in
  English/Spanish, visibility, related services. Checked against the saved live Square catalog
  (`content/square-catalog.json`). Changing a service's Square address here updates every button for that service.
  Merchandise stays on Shopify (read-only here). Prices, durations and memberships are only ever changed in Square.
- **Navigation** — header menu (with dropdowns) and footer, separately for English and Spanish; structured editor plus
  visual editing; draft → publish to every page; history.
- **Languages** — English/Spanish pairs, missing translations, one-click "Create translation" (a draft copy).
- **SEO Manager** — warnings for every page (missing/long titles and descriptions, duplicates, H1s, images without alt
  text, noindex), quick edit, and **Redirects** (301/307).
- **Forms & Integrations** — recipients per form, automatic reply on/off, thank-you message; status of Resend, Square,
  Shopify, storage and database. API keys are never shown or sent to the browser.
- **Users & Roles** — invite (email link valid 72 h), change role, disable, reset password, sign out everywhere, remove.
- **Activity & Backups** — searchable change log; create, download and restore backups (typed confirmation; an automatic
  backup of the current state is made first). Backups contain all pages, drafts, menus, footer, booking settings, form
  settings, redirects and media records — never user accounts or passwords.

## How it works (for developers)

- Content of the original site stays in `content/` (unchanged). The database stores only what was changed in the admin:
  `pages` (draft / published per page), `page_versions`, `settings` (shared header/footer per language, booking config,
  forms, related services), `media`, `redirects`, `users`, `sessions`, `audit_log`, `backups`.
- A page is split losslessly into sections (`lib/cms/segments.ts`); editing never re-serialises untouched HTML.
  The test suite publishes every page unchanged and checks the public HTML is identical.
- Public pages stay static (fast) and are regenerated on publish (`revalidatePath`). If the database is unreachable
  the site falls back to the stored pages.
- Env vars: `DATABASE_URL` (Neon, added by the integration), `BLOB_READ_WRITE_TOKEN` (Blob, connected),
  `ADMIN_SETUP_CODE` (secret, setup only), `CONTACT_TO_EMAIL`/`OWNER_EMAIL` (owner), `RESEND_API_KEY`. None are in Git.
- Local development uses an embedded Postgres (PGlite) in `.data/` (`CMS_LOCAL_DB=1`).
- Tests: `ADMIN_SETUP_CODE=… CONTACT_TO_EMAIL=… CMS_LOCAL_DB=1 npm run build && npm start`, then
  `node scripts/cms-test.mjs http://localhost:3000` (and `… persist` after a restart).
