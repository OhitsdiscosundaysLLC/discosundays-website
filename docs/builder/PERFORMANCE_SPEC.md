# Performance Specification

Status: specification. Principle: **a builder page must be at least as fast as the current pages.** Builder content is rendered to static HTML on publish (pages are `force-static` with `revalidatePath`), so visitors never run the editor or a layout engine.

## 1. Budgets (per page, mobile, 4G profile)

| Metric | Budget | Blocks publish? |
|---|---|---|
| LCP | ≤ 2.5 s (p75 field; lab target ≤ 2.0 s) | Warning |
| CLS | ≤ 0.1 (builder sections contribute ≤ 0.02) | Warning |
| INP | ≤ 200 ms | Warning |
| Builder CSS (tokens + node styles) | ≤ 25 KB gzip per page | Warning above, error above 60 KB |
| Builder JS islands | ≤ 40 KB gzip per page (0 KB for static-only pages) | Warning above, error above 100 KB |
| Images above the fold | ≤ 250 KB total transferred | Warning |
| Third-party embeds | Facade until interaction (video, maps, Spotify, SoundCloud) | Enforced |
| Web fonts | No new families without approval; `font-display: swap` | Enforced |

The pre-publish checklist shows the page’s estimated CSS/JS/image weight against the budget.

## 2. Rendering strategy

- Server-render every node to HTML; client JS only for interactive families, split per family (`carousel`, `audio`, `form`, `tabs`, `dialog`, `lightbox`, `filter`, `countdown`, `anim`…) and loaded only where used, `type=module`, deferred; idle/visibility-triggered hydration for below-the-fold widgets.
- Node CSS compiled at publish into one small stylesheet per page (deduplicated declarations, atomic where shared), inlined if < 8 KB, else a cached file.
- Tokens stylesheet shared and long-cached.
- Images: `srcset/sizes`, AVIF/WebP via Vercel image optimisation, explicit width/height (or aspect-ratio) to prevent CLS, lazy below the fold, `fetchpriority=high` for the LCP image.
- Video backgrounds: muted MP4 ≤ 4 MB for heroes (warning above), poster first, not loaded on Save-Data/mobile by default.
- Heavy visuals (particles, canvas, 3D, Lottie) load on visibility and are off on mobile by default.
- Data bindings resolve at build/publish time (static); live data (Square availability, Shopify stock) only via opt-in islands with caching.

## 3. Editor performance

Canvas updates < 100 ms for prop changes (patch the affected node’s HTML/CSS in the iframe rather than reloading); pages up to 1,500 nodes; autosave debounced 1.5 s with diff payloads.

## 4. Measurement

- Lab: Lighthouse CI (mobile) on the home page, a service page, and every builder page in the acceptance run; budgets asserted.
- Regression: the existing 100-route content comparison plus a byte-size comparison of HTML/CSS/JS for non-builder pages (must not grow).
- Field: Vercel Speed Insights or first-party web-vitals beacon (Phase 4, optional, owner decision — Speed Insights may have plan costs).
