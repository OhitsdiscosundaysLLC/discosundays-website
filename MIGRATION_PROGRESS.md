# Migration progress

Resumable log for the discosundays.com → Next.js/Vercel migration. Update after every milestone.

_Last updated: 2026-12-01_

## Current state

- **Branches:** all work is on `improvements` and is fast-forwarded into `main` once it is verified on a Vercel preview.
- **Last verified:** preview `dpl_BMYccTfQvxiXsJmqeAzUUkXJBE5Q` (`9ca171f`) and production `dpl_5MQ98AW5FGGzXTbDVJ5jZ5zEwu3A` (`main` `6a6f336`). All 48 functional checks passed on both deployed URLs. Latest: `main` = `3d19bf7`, 61/61 checks on the local production build.
- **Repository:** `OhitsdiscosundaysLLC/discosundays-website`, linked to the Vercel project `disco-sundays-website`.
- **Live site:** untouched. discosundays.com still serves Shopify, and no domain is attached to the Vercel project.

## Milestones

| # | Milestone | State |
|---|---|---|
| 1–13 | Audit, asset capture, rebuild of all EN/ES URLs, native cart/search/reviews, GitHub + Vercel | Done (2026-11-25), see git history |
| 14 | Square booking: every bookable service linked to its exact Square service | Done (re-verified 2026-11-30 with the 6 services you added). Only Post Production has no Square service. Mapping and price differences in docs/SQUARE_BOOKING.md |
| 15 | Elfsight removed: team gallery, YouTube feed, EPK form, remote-mixing form rebuilt natively (EN+ES); disabled home widget removed | Done, tested |
| 16 | Resend email for all forms (contact, review, EPK, remote mixing), with server-side key only | Code done and tested for validation, spam protection and error handling, and the input is kept on failure. **A real send has not been done yet:** the key is Production-only and an automated send was blocked by a permission check. The owner sends one test from the production site. |
| 17 | Performance: GIF→video, WebP/AVIF images, lazy loading, self-hosted jQuery/fonts, CLS fixes | Done. Lighthouse results in docs/TEST-REPORT.md |
| 18 | Completion audit (pages × features, EN/ES) | Done: docs/COMPLETION_AUDIT.md; full-site audit of 102 routes × 3 widths (scripts/site-audit.mjs, results in TEST-REPORT.md) |
| 19 | Square booking everywhere, in a new tab | Done (2026-11-30). The pieces:<br>- every service button and Square link opens its Square service in a new tab, and the website tab stays open;<br>- Post Production is connected (second booking site);<br>- Shop cards and the "Choose options" pop-up book on Square;<br>- service pages drop quantity, instalments and shipping text;<br>- no service can enter the Shopify cart;<br>- merchandise keeps Shopify. |
| 21 | Website Control Center (admin CMS at `/admin`) | Done (2026-12-01): pages, visual editor, media (Vercel Blob), link manager, services & Square links, navigation & footer, EN/ES, SEO & redirects, forms & integrations, users & roles, activity log, backups. Neon Postgres connected. 90/90 CMS tests + 3/3 persistence-after-restart tests on a local production build (docs/ADMIN_GUIDE.md). Deployed to production (`dpl_H1zEsxThqd9pAPrSWLZScJhUcdVN`, `ec207fd`): public suite 107/107 on preview and production; admin protected (401/403), database + setup code + email configured. Owner account is created by the owner at `/admin/setup`. |
| 22 | Square re-verified against the live booking sites | Done (2026-11-30): 57 services, catalog saved in content/square-catalog.json; Recording 8 h now linked; Rehearsal 2 h opens the service (Square removed the 2-hour option) |
| 20 | Domain switch to discosundays.com | **Waiting for your explicit approval** (docs/DOMAIN-MIGRATION.md). Until then discosundays.com still serves Shopify and does not show these changes |

## Exact next action

0. Owner: open `/admin/setup` on the production URL, enter the setup code (Vercel → Settings → Environment Variables → `ADMIN_SETUP_CODE`) and choose your password.

1. Owner: submit the contact form once on https://disco-sundays-website.vercel.app/pages/contact and confirm the email arrives at ohitsdiscosundays@gmail.com.
2. Owner: review docs/MIGRATION_BLOCKERS.md, which covers Square services without a counterpart, price differences, and verifying a Resend sending domain.
3. When you approve going live, follow docs/DOMAIN-MIGRATION.md. Nothing has been changed on discosundays.com.

## How to resume work

- Code and data are all in this repository; `npm install && npm run build && npm start` reproduces the tested site.
- Tests:
  - `node scripts/functional-test.mjs <url> [vercelShareToken]` runs the 48 checks.
  - `node scripts/lighthouse.mjs <url> out.json [paths] [share]` runs Lighthouse.
- Large generated data (media, captured widgets) is imported through `.github/site-data.json` and the **Import site data** workflow.
