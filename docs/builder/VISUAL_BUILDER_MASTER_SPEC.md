# Disco Sundays Visual Builder — Master Specification

Status: **Phase 1 — specification for owner review. Nothing in this document is implemented.** No change has been made to the live website, its DNS, Square, Shopify, prices, bookings or memberships while preparing it.

Companion documents (all in `docs/builder/`):

| Document | Covers |
|---|---|
| [ELEMENT_CATALOGUE.md](ELEMENT_CATALOGUE.md) (+ `elements/*.md`) | 466 element records, each with spec sections A–M and a wireframe |
| [SECTION_TEMPLATE_CATALOGUE.md](SECTION_TEMPLATE_CATALOGUE.md) | 103 section templates in 9 families |
| [ELEMENT_PROPERTY_SCHEMA.md](ELEMENT_PROPERTY_SCHEMA.md) | Node/tree JSON schema, property types, validation, versioning |
| [DESIGN_SYSTEM_SPEC.md](DESIGN_SYSTEM_SPEC.md) | Design tokens (taken from the current theme), components, variants |
| [VISUAL_EDITOR_UX_SPEC.md](VISUAL_EDITOR_UX_SPEC.md) | Canvas, navigator, property panel, library, keyboard, drafts |
| [RESPONSIVE_BEHAVIOR_SPEC.md](RESPONSIVE_BEHAVIOR_SPEC.md) | Breakpoints, overrides, stacking, images |
| [INTERACTIONS_AND_ANIMATIONS_SPEC.md](INTERACTIONS_AND_ANIMATIONS_SPEC.md) | Triggers, effects, motion budget, reduced motion |
| [DISCO_AI_STUDIO_SPEC.md](DISCO_AI_STUDIO_SPEC.md) | AI generation with server-side OpenAI key, preview/approve |
| [MEDIA_LIBRARY_SPEC.md](MEDIA_LIBRARY_SPEC.md) | Upload, folders, focal points, variants, usage |
| [DATA_AND_INTEGRATIONS_SPEC.md](DATA_AND_INTEGRATIONS_SPEC.md) | Square, Shopify, GA4/GSC, first-party analytics, forms |
| [SECURITY_AND_PERMISSIONS_SPEC.md](SECURITY_AND_PERMISSIONS_SPEC.md) | Roles, permissions, sanitising, secrets, audit |
| [ACCESSIBILITY_SPEC.md](ACCESSIBILITY_SPEC.md) | WCAG 2.2 AA rules for output and editor |
| [PERFORMANCE_SPEC.md](PERFORMANCE_SPEC.md) | Budgets, loading strategy, measurement |
| [ACCEPTANCE_TEST_PLAN.md](ACCEPTANCE_TEST_PLAN.md) | How every feature is proved before it is called complete |
| [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) | Phases, deliverables, approvals, exit criteria |
| `catalogue.html` / `catalogue.json` | Searchable visual catalogue / machine-readable catalogue |

## 1. Goals and non-goals

**Goals.** Give the owner Elementor-level visual control of discosundays.com: add, arrange and style any element on any page, at every device size, with reusable components, a design system, templates, versioned drafts, preview and publish — without code and without risk to the existing site. Add an optional AI assistant that drafts pages and sections for approval.

**Non-goals.** Replacing Square (bookings stay on Square), Shopify (checkout stays on Shopify) or the existing CRM/Maryland Recording Studio projects; running owner-entered scripts; autonomous AI publishing; fabricated analytics or reviews.

## 2. Audit of the existing system (what we already have)

The site runs on Next.js 16 (App Router) on Vercel with the Website Control Center CMS built earlier. Everything below exists, is tested (`scripts/cms-test.mjs`, ~92 checks) and is reused rather than rebuilt.

| Existing piece | Where | Reuse in the builder |
|---|---|---|
| Lossless page segmentation of the theme HTML into regions and sections | `lib/cms/segments.ts` (`Seg {id, kind, region, html, hidden, label}`) | **Kept.** Existing pages stay as HTML segments, so nothing about the current look changes. Builder content is a new segment kind `builder` holding a JSON element tree, placed among the existing sections. |
| Draft / published documents with version history | `pages` (`draft`, `published` jsonb), `page_versions` | **Kept.** Builder trees live inside the same page document, so drafts, preview, publish, version restore and backups already cover them. |
| Frame editor with click-to-select inspector (text, links, images, hide, reorder) | `lib/cms/frame.ts`, `frameScript.ts`, `components/admin/Editor.tsx` (`Inspector`) | **Extended.** The canvas is this iframe; legacy sections keep the current inspector, builder sections get the full property panel. |
| Insertable blocks (rich text, text, CTA, image+text, video, video file, banner, spacer) | `lib/cms/blocks.ts` (8 blocks) | **Migrated.** Each becomes a section template made of builder elements; old inserted blocks keep rendering unchanged. |
| Media library on Vercel Blob with alt text and usage tracking | `lib/cms/media.ts`, `media` table | **Extended** with folders, focal points, responsive variants, replace-everywhere (MEDIA_LIBRARY_SPEC). |
| Global links / Link Manager, booking configuration (17 Square mappings verified) | `lib/cms/links.ts`, `lib/cms/booking.ts`, `booking.config` setting | **Kept as the single source** for every booking/link destination an element uses. |
| Header/footer menus and global header/footer editing | `lib/cms/nav.ts` | Navigation elements bind to these menus. |
| SEO (titles, descriptions, OG, alt report, redirects, sitemap) | `lib/cms/seo.ts`, `redirects` | Builder pages get the same SEO panel; elements emit structured data where noted. |
| Forms pipeline (recipients, auto-reply, success message) | `lib/cms/forms.ts`, `/api/contact` | Form elements submit through it. |
| Users, roles (owner/admin/editor), 14 permissions, sessions, throttling, audit log, backups | `lib/cms/auth.ts`, `audit_log`, `lib/cms/backups.ts` | Extended with builder permissions (SECURITY_AND_PERMISSIONS_SPEC). |
| Storage | Neon Postgres (production + preview share it), PGlite locally | Same database; new tables listed in §5. |

Gaps the builder fills: no structured layout model (sections are opaque HTML), no styling controls, no responsive overrides, no components/templates, no design tokens UI, no element library beyond 8 blocks, no AI drafting, no first-party analytics.

## 3. Architecture

```
Owner browser ── /admin/builder (React editor) ──► /api/admin/builder/*  (adminRoute(perm), same-origin, audit)
      │  canvas = iframe of the page in preview mode                       │
      ▼                                                                    ▼
 property panel / navigator / library                          lib/builder/  validate(tree) ─► pages.draft (jsonb)
                                                                  │                                   │ publish
Visitor ──► Next.js page (force-static, revalidatePath on publish) ◄── renderTree(tree) server-side ◄─┘
             legacy HTML segments + builder segments rendered by the renderer registry
```

1. **Hybrid document.** A page document is the existing list of segments; a builder segment is `{ id, kind: 'builder', region: 'main', tree: Node }`. Pages can be all-legacy (today), mixed, or all-builder (new pages).
2. **Element tree.** Each node is `{ id, type, props, styles, children?, ref? }` (full schema in ELEMENT_PROPERTY_SCHEMA). `type` is a catalogue id; `props` are validated against that element’s schema; `styles` hold per-breakpoint and per-state values that reference design tokens.
3. **Renderer registry.** 62 renderer families (for example `button`, `media`, `carousel`, `form`, `booking`) render the 466 element types server-side to HTML + scoped CSS. Families share code; a record chooses a family and its defaults. Client-side JavaScript is added only for interactive families and only on pages that use them (“islands”, as the site already does).
4. **Styling.** Styles compile to atomic, scoped CSS classes per node (`.b-<nodeId>`) using CSS variables from the design tokens; breakpoint overrides compile to media queries; no inline `style=` for owner styles; no owner CSS outside a node’s scope.
5. **Data binding.** Fields marked `@` bind to site data (services and booking destinations, products, business settings, menus, media) through resolver functions at render time, so one change updates every instance.
6. **Components.** A component is a stored tree with exposed properties; instances reference it (`ref`) with overrides; edits to the master propagate on publish; detach copies the tree.
7. **Publishing.** Unchanged pipeline: draft → preview → publish creates a version → `revalidatePath`. Published HTML is static, so builder pages have the same speed as the current site.

## 4. Staging strategy (protecting the live site)

- All builder code ships behind a feature flag `BUILDER_ENABLED` (default off in production) and an owner-only toggle per page.
- Development happens on the `improvements` branch and its Vercel preview URL. **Caveat:** preview and production share one Neon database today; to test without touching live data the plan proposes a separate Neon branch for preview (`DATABASE_URL` for the Preview environment) — Neon plans include a number of branches (the exact limit and any cost depend on the account’s plan, to be checked before approval), and it changes environment configuration and therefore needs owner approval (Roadmap, approval A2).
- No existing page is converted automatically. Converting a legacy section into builder elements is an explicit owner action with a before/after preview, and the original is kept in version history.
- Regression guard: the existing 100-route comparison (`cmp2.mjs`) must show identical output for every non-builder page before each production deploy.

## 5. New storage (Phase 2–4)

| Table | Purpose |
|---|---|
| `builder_components` (id, name, folder, tree jsonb, props schema, version, updated_at/by) | Reusable components |
| `builder_templates` (id, kind page/section, name, tree, thumbnail media id, tags) | Saved templates (the 103 built-in templates ship as code) |
| `design_tokens` (stored in `settings` key `design.tokens`, versioned like globals) | Token values |
| `analytics_events` (id, at, path, event, props jsonb, session hash) | First-party, cookie-less events (opt-in, Phase 4) |
| `ai_requests` (id, at, user, kind, prompt, model, tokens, cost_cents, status, result jsonb) | AI Studio audit and cost tracking (Phase 4) |
| `events` / `artists` / `releases` (Phase 3) | Structured records for event, artist and music elements |

## 6. Counts (honest)

| Measure | Count |
|---|---|
| Distinct element records | 466 |
| Element categories | 18 |
| Section templates | 103 (9 families) |
| Renderer families | 62 |
| Names merged as aliases (not counted) | 100 |
| By phase | P2: 141 · P3: 189 · P4: 116 · P5: 20 |

## 7. Decisions needing owner approval before Phase 2

See IMPLEMENTATION_ROADMAP §2. In short: approve the specification; approve a separate preview database branch; decide on each paid/credentialed integration (Square API token, Shopify Admin token, GA4/GSC service account, OpenAI key and monthly AI cap); confirm the Phase 2 element list.
