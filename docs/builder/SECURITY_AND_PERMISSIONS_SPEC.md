# Security and Permissions Specification

Status: specification. Builds on the existing auth (`lib/cms/auth.ts`): scrypt passwords, `ds_admin` HttpOnly session cookie, roles owner/admin/editor, `adminRoute(perm)` with same-origin checks, login/setup throttling, audit log.

## 1. Roles and new permissions

| Permission | Owner | Admin | Editor | Notes |
|---|---|---|---|---|
| builder.edit (edit drafts of builder sections) | ✓ | ✓ | ✓ | Editors only on pages assigned to them (Phase 3) |
| content.publish (existing) | ✓ | ✓ | — | Editors submit for review |
| builder.components (create/edit masters) | ✓ | ✓ | — | |
| design.tokens (edit/publish tokens) | ✓ | ✓ | — | Site-wide impact |
| embeds.domains (manage allowlist) | ✓ | — | — | |
| code.embed (insert custom HTML element) | ✓ | — | — | Sanitised regardless |
| ai.use | ✓ | ✓ (default) | — | |
| ai.configure / integrations.configure | ✓ | — | — | Only shows configured/not configured; values live in Vercel |
| analytics.view | ✓ | ✓ | — | |

Full administrative permissions stay restricted to the owner account (`OWNER_EMAIL` env), as today.

## 2. Server-side enforcement

Every builder API route uses `adminRoute(perm)`; the browser never decides permissions. Validation (`validate(tree)`) runs on the server for every save/publish; a client that bypasses the editor gains nothing.

## 3. Secrets

- All credentials (Square, Shopify, Google, OpenAI, email, Blob, database) are Vercel environment variables, server-only (no `NEXT_PUBLIC_` prefix), never committed, never logged, never returned by an API, never stored in the database.
- The admin UI shows only “Configured ✓ / Not configured”.
- `.env*` files remain git-ignored; a pre-commit secret scan (simple regex script in `scripts/`) is added in Phase 2.

## 4. Output safety (XSS)

- Builder rendering never concatenates owner strings into HTML: all text is escaped; rich text is rendered from the JSON document with allowlisted tags (`p, h2–h6, ul, ol, li, strong, em, u, a, code, br, blockquote`).
- Links: allowed schemes `https:`, `http:` (upgraded), `mailto:`, `tel:`, relative paths, `#anchors`. `javascript:`, `data:`, `vbscript:` rejected. External links get `rel="noopener"`; `target=_blank` only when chosen.
- Styles: only generated from the typed style map; no owner CSS strings except the scoped CSS of `custom-html-embed` (parsed, `@import`/`url()` to external hosts/`expression()` removed, selectors prefixed with the node scope).
- SVG: sanitised (no `<script>`, `on*`, `foreignObject`, external `href`).
- Embeds: iframe only for allowlisted domains, `sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"` as needed per domain, `referrerpolicy="strict-origin-when-cross-origin"`, lazy, with titles.

## 5. Custom HTML element (owner only)

Sanitised with an allowlist DOM sanitiser on save and again on render: removes `<script>`, `<iframe>` (unless allowlisted src), `<object>`, `<embed>`, `<form>` posting off-site, all `on*` attributes, `style` with `url()` to external hosts, and `javascript:` URLs. The editor shows a report of anything removed. **Owner-entered scripts are never executed.**

## 6. Content Security Policy (Phase 2, report-only first)

`default-src 'self'; img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://cdn.shopify.com …; frame-src <embed allowlist>; script-src 'self' <existing third-party scripts the site already loads>; style-src 'self' 'unsafe-inline'` — deployed as `Content-Security-Policy-Report-Only` first to confirm the existing site is unaffected, then enforced after owner approval.

## 7. Abuse and integrity

- Rate limits: saves 120/min/user, publish 20/min, AI 30/h, uploads 60/h.
- Payload limits: 1 MB per save request, 1,500 nodes per page.
- Optimistic concurrency: saves carry the draft revision; a stale save is rejected with “page changed in another tab”.
- Audit log entries for: publish, unpublish, restore, delete, token publish, component publish, embed domain changes, AI requests, integration toggles.
- Backups (existing) include builder segments, components, templates and tokens; restore takes an automatic backup first (existing behaviour).

## 8. Preview links

Signed (HMAC with a server secret), expiring (24 h), read-only, `noindex`, and revocable from the page history.
