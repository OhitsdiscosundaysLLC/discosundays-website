# Disco AI Studio Specification

Status: specification (Phase 4). **Not enabled, and no AI key is configured.** AI Studio stays off until the owner adds an OpenAI key in Vercel and turns it on.

## 1. What it does

AI Studio is a drafting assistant inside the editor. It **proposes**; the owner **approves**. Every result is a draft shown in preview, never applied to the live site by itself.

| Capability | Input | Output (always a draft) |
|---|---|---|
| Generate a section | Prompt + chosen family (e.g. “studio hero for mixing services, confident tone”) | One builder section tree using catalogue elements and current tokens |
| Generate a page outline | Page goal, audience, services to feature | Ordered list of section templates with draft copy |
| Rewrite / shorten / expand text | Selected text node(s) + instruction | Replacement text with a diff |
| Translate EN ⇄ ES | Selected nodes or page | Spanish (or English) values in the `es` fields, marked “AI-translated, review” |
| SEO suggestions | Page | Title/description/alt-text suggestions with character counts |
| Alt text suggestions | Image (sent to the model only if the owner enables image input) | Alt text suggestion |
| Layout critique | Page tree (no personal data) | Checklist of accessibility/consistency suggestions |

## 2. Hard limits (enforced in code, not just policy)

AI output can never: publish, schedule, delete, change prices/durations/memberships, change booking destinations or Square settings, modify Shopify checkout, change DNS, change users/roles/permissions, change authentication, add embed domains, or insert `custom-html-embed`/code elements. The server applies AI output **only** through the same `validate(tree)` used for human edits, plus an AI allowlist of element types (all content/layout/media elements; excluded: code, embeds, forms that send data to new destinations, payments, booking configuration).

AI never invents facts presented as real: it must not generate testimonials, reviews, client names, awards, statistics, prices or analytics. Fields for those are left as clearly marked placeholders (“[Add a real testimonial]”), and publishing with placeholders is blocked.

## 3. Architecture

```
Editor (owner) ──POST /api/admin/ai/{action}──► server route (adminRoute('ai.use'), same-origin, rate limited)
                                                 │ builds prompt: system rules + element schemas (subset) + tokens + page context
                                                 │ calls OpenAI from the server with OPENAI_API_KEY (env, never sent to browser)
                                                 │ requests structured JSON output matching the builder schema
                                                 ▼
                                         validate(tree) + AI allowlist + content checks
                                                 ▼
                         stored in ai_requests (prompt, model, token usage, cost estimate, result, status)
                                                 ▼
                       Editor shows preview: [Insert as draft] [Regenerate] [Discard]
```

- **Key handling:** `OPENAI_API_KEY` is added by the owner in Vercel → Project → Settings → Environment Variables (Production, and Preview if wanted). It is never pasted in chat, never stored in the database, never logged, never returned by any API, and the admin UI only shows “Configured / Not configured”.
- **Model:** configurable env `OPENAI_MODEL` (owner chooses; the spec does not assume a specific model or price). The request uses structured outputs (JSON schema) so results parse reliably.
- **Data sent:** the prompt, the relevant element schemas, token values, and the selected content. Not sent: user accounts, emails, form submissions, analytics, secrets, or other pages unless selected.

## 4. Cost controls

- Owner sets a **monthly cap in US cents** (`AI_MONTHLY_CAP_CENTS`, default 0 = disabled). Each request’s token usage is recorded and estimated cost is computed from owner-entered per-token prices (`AI_PRICE_INPUT_PER_MTOK`, `AI_PRICE_OUTPUT_PER_MTOK`); requests stop when the cap is reached.
- Per-request limits: max input/output tokens; max 30 requests per hour per user.
- Usage screen: requests this month, tokens, estimated cost, cap, history with outcomes (inserted / discarded).
- **Kill switch:** `AI_ENABLED=0` (env) or the owner toggle in Integrations disables every AI route immediately.

The actual OpenAI bill depends on the model and usage and is paid by the owner directly to OpenAI; this is a new paid service and requires explicit owner approval (Roadmap A5).

## 5. Permissions

New permission `ai.use` (owner: yes; admin: configurable, default yes; editor: no). Settings (`ai.configure`): owner only. All AI requests are in the audit log.

## 6. UX

AI Studio panel in the left rail: prompt box with examples, scope selector (this section / this page / selected text), tone presets (from brand voice notes the owner writes once), result preview in the canvas with a coloured “AI draft” frame, accept → inserted as a normal draft edit (undoable), regenerate, discard. Every AI-created node carries `meta.ai = { requestId }` until edited by a human, and the publish checklist lists unreviewed AI content.

## 7. Failure handling

Timeouts (30 s), invalid output (retry once with the validator errors; then show “Couldn’t produce a valid section”), cap reached, key missing, provider outage → clear message; nothing partial is inserted.
