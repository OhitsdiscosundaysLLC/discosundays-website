# Implementation Roadmap

Status: plan for owner approval. Nothing beyond Phase 1 starts without approval.

## 1. Phases

| Phase | Scope | Elements | Environment | Exit criteria |
|---|---|---|---|---|
| **1 — Specification** (this delivery) | Repository audit, element catalogue (466 records + wireframes), 103 section templates, 16 spec documents, visual catalogue | — | Docs only (no website change) | Owner review and approval of §2 decisions |
| **2 — Builder core + essentials** | Builder segment + schema + validator; renderer registry; canvas selection/insert/move; navigator; property panel; design tokens (read from theme); undo/redo; autosave; preview links; publish via existing pipeline; media folders/focal point; migration of the 8 existing blocks to templates; accessibility lint; performance budget check | 141 (P2) | Feature-flagged; staging preview with separate preview DB | Common tests on all P2 elements verified on staging; non-regression identical; owner acceptance on staging; then production enable with owner approval |
| **3 — Library expansion** | Components & variants; templates library (103); global classes; comments/review; events/artists/releases records; video/audio/document media; scheduling | 189 (P3) | Staging → production | Same, per element; component propagation tests |
| **4 — Integrations & AI** | Disco AI Studio; first-party analytics; optional Square read API, Shopify Storefront, GA4/GSC; nightly snapshot sync | 116 (P4) | Staging → production, each integration only after credentials + approval | Integration tests on staging; AI forbidden-action tests; cost cap verified |
| **5 — Later / optional** | Heavy visuals (3D, particles, interactive canvas, custom cursor), advanced developer components | 20 (P5) | As approved | Performance budget met with them enabled |

Phase lengths depend on review turnaround; each phase is delivered in reviewable increments (roughly 20–40 elements per increment) with a status report.

## 2. Decisions and approvals needed

| # | Decision | Why | Cost |
|---|---|---|---|
| A1 | Approve this specification (or request changes) | Required before significant changes | — |
| A2 | Create a separate database branch for Preview deployments | Preview and production currently share one Neon database; staging tests would otherwise touch live data | Depends on the Neon plan’s branch allowance — to be checked and reported before creating |
| A3 | Confirm the Phase 2 element list (141) or trim/add | Sets the first release scope | — |
| A4 | Square read-only API token (optional, Phase 4) | Live service/price checks, availability preview | No cost assumed; confirm with Square |
| A5 | OpenAI key + monthly cap for AI Studio (optional, Phase 4) | AI drafting | Paid per use to OpenAI; owner sets cap |
| A6 | GA4/GSC service account (optional) | Traffic/search data in dashboard | Free Google products |
| A7 | Shopify Storefront/Admin tokens (optional) | Live product data, cart | Free API; Shopify plan unchanged |
| A8 | First-party analytics + consent text (optional) | Builder section performance | Database storage only |
| A9 | Enforce CSP after report-only period | Security hardening | — |
| A10 | Production tests that create content (upload, test page, email) | Some acceptance tests need them | — |
| A11 | Display-price mismatches vs Square (Full Production, Engineering, Mastering, Podcasting/Voice-Over) | Builder will flag them; resolution is the owner’s | — |

## 3. Constraints carried into every phase

No DNS changes; no changes to the separate Disco Sundays CRM or Maryland Recording Studio projects; no changes to prices, durations, memberships or Square settings without permission; secrets only in Vercel env; owner-only full admin; no test content on the live site without approval; no owner-entered scripts executed; no fabricated analytics/reviews; AI never acts autonomously; staging first; existing site preserved.

## 4. Risks

| Risk | Mitigation |
|---|---|
| Builder changes alter existing pages | Hybrid model; legacy segments untouched; 100-route non-regression on every deploy |
| Scope (466 elements) | Shared renderer families (62); phased delivery; elements are records on shared code, not bespoke components |
| Performance regressions | Static render; per-family islands; budgets enforced at publish |
| Shared database during testing | Approval A2 before any staging writes |
| Third-party changes (Square/Shopify/Elfsight) | Read-only, snapshot-based bindings with mismatch warnings |
