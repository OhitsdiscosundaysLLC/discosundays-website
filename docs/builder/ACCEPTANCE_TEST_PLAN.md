# Acceptance Test Plan

Status: specification. Rule: **a feature is “complete” only when its tests pass on the deployed environment named in its status** (“Verified locally”, “Verified on staging preview”, “Verified on production”). A local pass is never reported as production-verified. Tests that would create live content, real bookings, real orders, real emails or real uploads on production run only with the owner’s approval, or are performed by the owner.

## 1. Status vocabulary

| Status | Meaning |
|---|---|
| Specified | In these documents; no code |
| Built | Code exists; not yet tested |
| Verified locally | Automated tests pass against local PGlite |
| Verified on staging | Tests pass on the Vercel preview deployment (separate preview database, once approved) |
| Verified on production | Owner-approved checks pass on discosundays.com |
| Owner accepted | Owner completed their checklist item |

## 2. Common element tests (apply to each of the 466 records)

1. Findable by name and category in the element library
2. Insertable on the canvas and in the navigator; rejected where nesting rules forbid
3. Selectable from the canvas and the navigator
4. Every content field edits the output
5. Every listed setting changes the rendered output (no decorative controls)
6. Reorder, duplicate, hide/show, lock work
7. Autosaves; survives refresh, logout/login and redeployment
8. Renders identically in editor preview and on the public page
9. Desktop, tablet and mobile render per the responsive spec; no horizontal overflow at 320 px
10. Keyboard and screen-reader checks pass (axe: no serious/critical issues)
11. Publishing and restoring a version reproduce the exact output
12. Existing page content outside the element is byte-identical before/after

Element-specific tests are listed in each record (section M). Automation: a generated Playwright suite iterates the registry — for each element type it inserts the element with schema defaults + a sample value for every prop into a scratch page **in the local/staging database**, renders it at five widths, runs axe, and compares editor and public HTML.

## 3. Platform tests

| Area | Test |
|---|---|
| Non-regression | 100-route comparison of every existing page (scripts stripped) identical before/after each deploy; existing `cms-test.mjs` (~92 checks) and `functional-test.mjs` pass |
| Schema | Fuzzed trees rejected with exact paths; nesting rules enforced via API (not just UI); migration of schema v1 → v2 fixture |
| Security | XSS payload corpus (script tags, `javascript:` links, SVG with script, CSS `url(javascript:)`, iframe from non-allowlisted domain) all neutralised in output; permission matrix tested per role via API; secrets never in any API response or client bundle (bundle grep for env names/values) |
| Drafts/publish | Draft never visible publicly; publish visible within revalidation; restore exact; concurrent save conflict handled |
| Components | Master edit propagates to all instances on publish; overrides kept; detach works |
| Tokens | Token edit previews, publishes, restores; legacy sections unaffected |
| Responsive | All builder pages at 320/390/768/1024/1440: no overflow, breakpoint overrides applied |
| Performance | Lighthouse budgets (PERFORMANCE spec) on staging |
| Accessibility | axe on all builder pages; manual keyboard/screen-reader checklist per interactive family |
| Booking | Each booking element opens the configured destination for its service (URL assertion only; no bookings made) |
| Shopify | Product elements link to the right product; no checkout performed |
| Forms | Submission reaches the forms pipeline on staging (test recipient); production email test by the owner |
| Media | Upload, alt, focal point, replace-everywhere on staging; production upload with owner approval |
| AI Studio | With key on staging: outputs validated, forbidden actions impossible (attempted via crafted prompts), cap enforced, kill switch works, key absent from all responses/logs |
| Analytics | Recorded events counted exactly; empty state when none; no fabricated numbers |
| Persistence | Logout/login, refresh, redeploy: builder content unchanged |

## 4. Owner acceptance checklist (per phase)

Performed by the owner on staging, then production: build a page from a template; edit text, image, button link; switch to mobile and change one setting; preview; publish; confirm on the live site on a phone; restore the previous version; confirm the rest of the site unchanged. Each step ticked in the Control Center checklist doc.

## 5. Reporting

Every phase ends with a report listing each feature with its status from §1, test counts, failures and known limitations — no feature labelled complete without its evidence.
