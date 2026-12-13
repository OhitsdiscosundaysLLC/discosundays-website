# 18. Advanced and custom

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 19 element records · generated 2026-12-07

Category defaults — appearance: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Custom HTML embed (sanitised)](#custom-html-embed) | Code | Element | P3 |
| [Approved external embed](#approved-external-embed) | Code | Element | P2 |
| [Custom code component (developer)](#custom-code-component) | Code | Element | P5 |
| [Lottie animation](#lottie-animation) | Motion | Element | P4 |
| [SVG graphic](#svg-graphic) | Graphics | Element | P3 |
| [Decorative background](#decorative-background) | Backgrounds | Element | P3 |
| [Particle background](#particle-background) | Backgrounds | Element | P5 |
| [Gradient mesh](#gradient-mesh) | Backgrounds | Element | P4 |
| [Glassmorphism container](#glassmorphism-container) | Containers | Container | P4 |
| [3D visual element (model viewer)](#visual-3d-element) | Graphics | Element | P5 |
| [Parallax scene](#parallax-scene) | Motion | Container | P4 |
| [Scroll animation](#scroll-animation) | Motion | Nested/attached element | P3 |
| [Interactive canvas](#interactive-canvas) | Graphics | Element | P5 |
| [Custom cursor effect](#custom-cursor) | Motion | Element | P5 |
| [Motion sequence](#motion-sequence) | Motion | Container | P5 |
| [Split-text animation](#split-text-animation) | Motion | Element | P4 |
| [Image reveal](#image-reveal) | Motion | Element | P3 |
| [Layered hero](#layered-hero) | Compositions | Element | P4 |
| [Custom reusable component](#custom-reusable-component) | Components | Component | P3 |

---

### Custom HTML embed (sanitised)
<a id="custom-html-embed"></a>

![Custom HTML embed (sanitised) — wireframe illustration](../wireframes/elements/custom-html-embed.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `custom-html-embed` |
| Category | 18. Advanced and custom › Code |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 3 |
| Also covers | HTML embed, Safe custom code block |

**B. Purpose** — Paste HTML/CSS for layouts the library doesn’t cover; sanitised on save.

Use cases: Special formatting; Third-party badge HTML. · Typical pages: All.

Related: [Approved external embed](#approved-external-embed), [Custom code component (developer)](#custom-code-component).

**C. Default appearance** — Renders the sanitised HTML in a contained box.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| HTML | Yes | — | Owner-entered |
| Scoped CSS | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Contain overflow
- Sanitiser report
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Links only.

**H. Visitor experience** — Sees custom content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “custom html embed (sanitised)” or browse **Advanced and custom → Code**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Run through the a11y linter; owner warned of issues. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Allowlist sanitiser: no <script>, no on* handlers, no javascript: URLs, no <iframe> except allowlisted domains, CSS scoped to the element. Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] <script> removed and reported
- [ ] onClick removed
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Approved external embed
<a id="approved-external-embed"></a>

![Approved external embed — wireframe illustration](../wireframes/elements/approved-external-embed.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `approved-external-embed` |
| Category | 18. Advanced and custom › Code |
| Type | Element |
| Renderer family | `embed` |
| Delivery | Phase 2 — first builder release |
| Also covers | Iframe embed with domain restrictions, External widget |

**B. Purpose** — Iframe embed from an approved domain list (Spotify, SoundCloud, YouTube, Vimeo, Google Maps, Calendly-like booking widgets the owner approves).

Use cases: Third-party widgets. · Typical pages: All.

Related: [Embedded video (YouTube / Vimeo)](#embedded-video), [Audio embed (Spotify, SoundCloud, Apple Music)](#audio-embed).

**C. Default appearance** — Facade then iframe; aspect ratio box.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| URL or embed code | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Aspect ratio/height
- Load on click
- Sandbox flags
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Click to load.

**H. Visitor experience** — Uses the embedded widget.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “approved external embed” or browse **Advanced and custom → Code**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Domain allowlist managed by the owner in Integrations (adding a domain requires owner role). Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Non-allowlisted domain rejected
- [ ] iframe sandboxed
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Custom code component (developer)
<a id="custom-code-component"></a>

![Custom code component (developer) — wireframe illustration](../wireframes/elements/custom-code-component.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `custom-code-component` |
| Category | 18. Advanced and custom › Code |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 5 — later / optional |
| Also covers | Custom code component with strict authorization, API-powered data block |

**B. Purpose** — A developer-registered React component exposed to the builder with a property schema (for truly custom features).

Use cases: Bespoke widgets built by a developer. · Typical pages: Any.

Related: [Custom reusable component](#custom-reusable-component).

**C. Default appearance** — Whatever the registered component renders.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Component (from registry) | Yes | — | Owner-entered |
| Props per schema | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Props
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Per component.

**G. Interactions** — Per component.

**H. Visitor experience** — Uses a custom feature.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “custom code component (developer)” or browse **Advanced and custom → Code**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Code lives in the repository (reviewed, deployed); owners can only place and configure it — never write code in the browser. Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Props validated against schema
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Lottie animation
<a id="lottie-animation"></a>

![Lottie animation — wireframe illustration](../wireframes/elements/lottie-animation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `lottie-animation` |
| Category | 18. Advanced and custom › Motion |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 4 |
| Also covers | Rive animation (via export), Motion graphic |

**B. Purpose** — Plays a Lottie JSON animation (lightweight vector animation).

Use cases: Animated icons; Logo stings. · Typical pages: Home, landing.

Related: [SVG graphic](#svg-graphic), [Motion sequence](#motion-sequence).

**C. Default appearance** — Animation in a box; plays on view/hover/loop.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Lottie file | Yes | — | Owner-entered |
| Fallback image | Yes | — | Owner-entered |
| Title | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Trigger
- Loop
- Speed
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Hover/scroll/click play.

**H. Visitor experience** — Sees a smooth animation.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “lottie animation” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Decorative or titled; reduced motion shows the fallback/first frame. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Lottie JSON validated (no embedded scripts/expressions). Rive files are not supported natively; export to Lottie/video. Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Fallback with reduced motion
- [ ] Player script loaded only on pages that use it
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### SVG graphic
<a id="svg-graphic"></a>

![SVG graphic — wireframe illustration](../wireframes/elements/svg-graphic.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `svg-graphic` |
| Category | 18. Advanced and custom › Graphics |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 3 |
| Also covers | Custom SVG, Custom icon |

**B. Purpose** — Upload or paste an SVG illustration/icon (sanitised), recolourable with tokens.

Use cases: Custom icons; Decorative shapes. · Typical pages: All.

Related: [Decorative background](#decorative-background).

**C. Default appearance** — Inline SVG scaled to its box; currentColor recolouring.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| SVG | Yes | — | Owner-entered |
| Title (if meaningful) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Size
- Colour (token)
- Rotate/flip
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Optional link.

**H. Visitor experience** — Sees crisp graphics.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “svg graphic” or browse **Advanced and custom → Graphics**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — role=img + title or aria-hidden if decorative. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Sanitised (no scripts, no external references). Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Scripts inside SVG removed
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Decorative background
<a id="decorative-background"></a>

![Decorative background — wireframe illustration](../wireframes/elements/decorative-background.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `decorative-background` |
| Category | 18. Advanced and custom › Backgrounds |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 3 |

**B. Purpose** — Patterns/shapes/noise behind content (dots, grid, blobs, film grain).

Use cases: Section atmosphere. · Typical pages: Home, events.

Related: [Gradient mesh](#gradient-mesh), [Particle background](#particle-background).

**C. Default appearance** — Absolutely positioned layer behind section content.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Pattern preset | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Colour
- Opacity
- Scale
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Feels the brand vibe.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “decorative background” or browse **Advanced and custom → Backgrounds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — aria-hidden. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Behind content (z-index)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Particle background
<a id="particle-background"></a>

![Particle background — wireframe illustration](../wireframes/elements/particle-background.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `particle-background` |
| Category | 18. Advanced and custom › Backgrounds |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Animated floating particles/sparkles (disco dust) on a canvas behind content.

Use cases: Event pages, holiday promos. · Typical pages: Events.

Related: [Decorative background](#decorative-background).

**C. Default appearance** — Small particles drifting; density/colour set.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Density
- Colour
- Speed
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Optional pointer repel.

**H. Visitor experience** — Sees subtle sparkle.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “particle background” or browse **Advanced and custom → Backgrounds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — aria-hidden; disabled with reduced motion/mobile by default; pauses off-screen. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] CPU < 5% on a mid laptop; off on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Gradient mesh
<a id="gradient-mesh"></a>

![Gradient mesh — wireframe illustration](../wireframes/elements/gradient-mesh.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `gradient-mesh` |
| Category | 18. Advanced and custom › Backgrounds |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 4 |

**B. Purpose** — Soft multi-colour blurred gradient background (CSS only), optionally slowly shifting.

Use cases: Hero backgrounds. · Typical pages: Home, landing.

Related: [Decorative background](#decorative-background).

**C. Default appearance** — 3–4 radial gradients blended, optional 20 s animation.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Colours (2–4) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Animation
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a modern colourful backdrop.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “gradient mesh” or browse **Advanced and custom → Backgrounds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Contrast checked for overlaid text. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Pure CSS (no JS)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Glassmorphism container
<a id="glassmorphism-container"></a>

![Glassmorphism container — wireframe illustration](../wireframes/elements/glassmorphism-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `glassmorphism-container` |
| Category | 18. Advanced and custom › Containers |
| Type | Container |
| Renderer family | `advanced` |
| Delivery | Phase 4 |

**B. Purpose** — Container with frosted-glass styling (blur + translucency).

Use cases: Panels over media. · Typical pages: Home, events.

Related: [Glass card](#glass-card).

**C. Default appearance** — Blur 16 px, 12% white, light border, radius 16.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (slot) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Blur
- Tint
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Any elements.

**G. Interactions** — None.

**H. Visitor experience** — Reads content over imagery.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “glassmorphism container” or browse **Advanced and custom → Containers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Fallback solid tint; contrast check. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Fallback without backdrop-filter
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### 3D visual element (model viewer)
<a id="visual-3d-element"></a>

![3D visual element (model viewer) — wireframe illustration](../wireframes/elements/visual-3d-element.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `visual-3d-element` |
| Category | 18. Advanced and custom › Graphics |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 5 — later / optional |
| Also covers | 3D visual element |

**B. Purpose** — Displays a 3D model (GLB) the visitor can rotate (e.g. microphone, vinyl) using the standard model-viewer web component.

Use cases: Product/equipment showcase. · Typical pages: Landing.

Related: [3D-style card stack gallery](#card-stack-gallery).

**C. Default appearance** — Model in a box with drag-to-rotate, poster until loaded.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| GLB file (< 5 MB) | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Auto-rotate
- Camera
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Drag/pinch.

**H. Visitor experience** — Inspects an object in 3D.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “3d visual element (model viewer)” or browse **Advanced and custom → Graphics**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Alt text; keyboard rotate; poster fallback. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Loaded only on interaction; off on low-end mobile. Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Poster shown until interaction
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Parallax scene
<a id="parallax-scene"></a>

![Parallax scene — wireframe illustration](../wireframes/elements/parallax-scene.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `parallax-scene` |
| Category | 18. Advanced and custom › Motion |
| Type | Container |
| Renderer family | `advanced` |
| Delivery | Phase 4 |
| Also covers | Parallax media |

**B. Purpose** — Multiple layers moving at different speeds while scrolling (depth scene).

Use cases: Hero with layered cut-outs. · Typical pages: Home.

Related: [Image with parallax](#image-parallax), [Layered composition](#layered-composition).

**C. Default appearance** — 2–5 layers with speed factors.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Layers (image, speed) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Speeds
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Image/text layers.

**G. Interactions** — Scroll-linked transforms.

**H. Visitor experience** — Feels depth.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “parallax scene” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Static with reduced motion. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Transforms only (no layout thrash)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Scroll animation
<a id="scroll-animation"></a>

![Scroll animation — wireframe illustration](../wireframes/elements/scroll-animation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `scroll-animation` |
| Category | 18. Advanced and custom › Motion |
| Type | Nested/attached element |
| Renderer family | `advanced` |
| Delivery | Phase 3 |
| Also covers | Scroll-triggered animation, Reveal animation |

**B. Purpose** — Scroll-linked animation applied to any element (fade/move/scale/rotate as you scroll) — an animation setting exposed as an element preset.

Use cases: Subtle motion on images/text. · Typical pages: All.

Related: [Scroll-triggered content](#scroll-triggered-content).

**C. Default appearance** — Target element transforms between start/end states across a scroll range.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target element | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Property
- From/to values
- Scroll range
- Easing
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Attached to an element.

**G. Interactions** — Scroll-linked (CSS scroll-driven animations with JS fallback).

**H. Visitor experience** — Sees motion tied to scrolling.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “scroll animation” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Disabled with reduced motion. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Off with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Interactive canvas
<a id="interactive-canvas"></a>

![Interactive canvas — wireframe illustration](../wireframes/elements/interactive-canvas.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `interactive-canvas` |
| Category | 18. Advanced and custom › Graphics |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Generative visual (audio-reactive bars, pointer ripples) from a small set of built-in presets.

Use cases: Music-themed hero accents. · Typical pages: Home, music.

Related: [Particle background](#particle-background).

**C. Default appearance** — Canvas filling its box with preset visual.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Preset | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Content/source
- Size/aspect
- Performance mode (off on mobile / low power)
- Reduced-motion fallback
- z-index/blend
- Colours
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Pointer.

**H. Visitor experience** — Plays with a visual.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “interactive canvas” or browse **Advanced and custom → Graphics**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — aria-hidden; static fallback image. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Presets only — no custom scripts. Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Static fallback with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Custom cursor effect
<a id="custom-cursor"></a>

![Custom cursor effect — wireframe illustration](../wireframes/elements/custom-cursor.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `custom-cursor` |
| Category | 18. Advanced and custom › Motion |
| Type | Element |
| Renderer family | `advanced` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Replaces the cursor with a styled dot/ring that grows on links (desktop only).

Use cases: Creative brand pages. · Typical pages: Selected pages.

Related: [Magnetic button](#magnetic-button).

**C. Default appearance** — 8 px dot + 32 px ring following the pointer with lag.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Blend mode
- Pages
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — Pointer follow.

**H. Visitor experience** — Enjoys a playful cursor.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “custom cursor effect” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Never hides the system cursor for keyboard/touch users; off with reduced motion; off on forms. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] System cursor restored over form fields
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Motion sequence
<a id="motion-sequence"></a>

![Motion sequence — wireframe illustration](../wireframes/elements/motion-sequence.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `motion-sequence` |
| Category | 18. Advanced and custom › Motion |
| Type | Container |
| Renderer family | `advanced` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Timeline of animations across several child elements (choreographed entrance).

Use cases: Hero entrance choreography. · Typical pages: Home.

Related: [Split-text animation](#split-text-animation), [Scroll-triggered content](#scroll-triggered-content).

**C. Default appearance** — Children animate in a defined order and timing.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Steps (child, effect, delay, duration) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Trigger
- Replay
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Any elements.

**G. Interactions** — On load/view.

**H. Visitor experience** — Sees a polished entrance.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “motion sequence” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Reduced motion shows final state. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Total sequence ≤ 2 s recommended (warning)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Split-text animation
<a id="split-text-animation"></a>

![Split-text animation — wireframe illustration](../wireframes/elements/split-text-animation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `split-text-animation` |
| Category | 18. Advanced and custom › Motion |
| Type | Element |
| Renderer family | `text-anim` |
| Delivery | Phase 4 |

**B. Purpose** — Heading split into characters/words/lines that animate individually.

Use cases: Hero headlines. · Typical pages: Home.

Related: [Animated text](#animated-text), [Motion sequence](#motion-sequence).

**C. Default appearance** — Characters rise/fade with stagger.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Split by
- Effect
- Stagger
- Duration
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — On view.

**H. Visitor experience** — Sees an animated headline.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “split-text animation” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Accessible name = whole text; spans aria-hidden. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Screen reader reads text once
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image reveal
<a id="image-reveal"></a>

![Image reveal — wireframe illustration](../wireframes/elements/image-reveal.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-reveal` |
| Category | 18. Advanced and custom › Motion |
| Type | Element |
| Renderer family | `reveal` |
| Delivery | Phase 3 |

**B. Purpose** — Image uncovered by a moving mask (wipe/curtain/circle) when scrolled into view.

Use cases: Dramatic image entrances. · Typical pages: All.

Related: [Video reveal](#video-reveal), [Text reveal](#text-reveal).

**C. Default appearance** — Clip-path animation 700 ms.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Direction/shape
- Duration
- Delay
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — None.

**G. Interactions** — On view.

**H. Visitor experience** — Sees images appear stylishly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image reveal” or browse **Advanced and custom → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Reduced motion shows image. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Image never permanently hidden if JS fails
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Layered hero
<a id="layered-hero"></a>

![Layered hero — wireframe illustration](../wireframes/elements/layered-hero.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `layered-hero` |
| Category | 18. Advanced and custom › Compositions |
| Type | Element |
| Renderer family | `layers` |
| Delivery | Phase 4 |

**B. Purpose** — Hero composition with cut-out subject in front of large text and background (depth effect).

Use cases: Artist feature heroes. · Typical pages: Artist pages, events.

Related: [Layered composition](#layered-composition), [Parallax scene](#parallax-scene).

**C. Default appearance** — Background → giant text → cut-out PNG subject → foreground CTA.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Background | Yes | — | Owner-entered |
| Big text | Yes | — | Owner-entered |
| Subject cut-out (PNG) | Yes | — | Owner-entered |
| CTA | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Layer offsets
- Parallax
- Mobile: simplify
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Layers.

**G. Interactions** — Optional parallax.

**H. Visitor experience** — Sees an editorial hero.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “layered hero” or browse **Advanced and custom → Compositions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Text remains real text; alt for subject. Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Simplified stack on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Custom reusable component
<a id="custom-reusable-component"></a>

![Custom reusable component — wireframe illustration](../wireframes/elements/custom-reusable-component.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `custom-reusable-component` |
| Category | 18. Advanced and custom › Components |
| Type | Component |
| Renderer family | `component` |
| Delivery | Phase 3 |
| Also covers | Custom layout template, Dynamic content block, Conditional visibility block |

**B. Purpose** — Any selection of elements saved by the owner as a reusable, linked component with exposed properties and variants.

Use cases: House-style service card; Shared CTA band. · Typical pages: Any.

Related: [Reusable component container](#component-container).

**C. Default appearance** — Whatever was saved.

Category defaults: Depends on the element; must not break the surrounding design (contained in its box, overflow hidden by default).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Component | Yes | — | Owner-entered |
| Exposed props | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Variant
- Overrides
- Visibility conditions (device, language, date range, page)
- Plus the common Layout, Style, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Advanced category.

**F. Children / nesting** — Slots defined by the component.

**G. Interactions** — Per content.

**H. Visitor experience** — Sees consistent design.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “custom reusable component” or browse **Advanced and custom → Components**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Select elements → **Save as component** → name, folder, choose which fields are editable per instance; later edit globally or detach.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per element. |
| Selected | Editor: outline + security badge (sanitised / sandboxed). |
| Empty | Editor: placeholder. |
| Loading | Per element; heavy effects load after the page is interactive. |
| Error | Sanitiser removes disallowed markup and reports what was removed; failing effects fall back to a static image/background. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Heavy effects (particles, 3D, canvas, custom cursor) off by default on mobile and with reduced data. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Decorative effects are aria-hidden; embeds need a title; custom HTML is checked by the accessibility linter before publishing. Motion: Per element; always disabled with prefers-reduced-motion.

**M. Data, integrations and acceptance** — Custom HTML is sanitised server-side (allowlist; no <script>, no inline event handlers, no javascript: URLs). Iframes only from the approved-domain list. Scripts are never executed from owner input.

Element-specific tests:
- [ ] Global edit updates every linked instance after publish
- [ ] Visibility conditions evaluated server-side
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
