# 1. Structure and layout

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 30 element records · generated 2026-12-07

Category defaults — appearance: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Section](#section) | Page structure | Container | P2 |
| [Container](#container) | Boxes | Container | P2 |
| [Inner container](#inner-container) | Boxes | Container | P3 |
| [Full-width container](#full-width-container) | Boxes | Container | P3 |
| [Box](#box) | Boxes | Container | P2 |
| [Flex container](#flex-container) | Flex and grid | Container | P2 |
| [Grid container](#grid-container) | Flex and grid | Container | P2 |
| [Horizontal stack](#horizontal-stack) | Flex and grid | Container | P2 |
| [Vertical stack](#vertical-stack) | Flex and grid | Container | P2 |
| [Columns](#columns) | Columns | Container | P2 |
| [Nested columns](#nested-columns) | Columns | Container | P3 |
| [Split layout](#split-layout) | Columns | Container | P2 |
| [Asymmetric columns](#asymmetric-columns) | Columns | Container | P4 |
| [Masonry layout](#masonry-layout) | Flex and grid | Container | P3 |
| [Overlapping layout](#overlapping-layout) | Layers | Container | P4 |
| [Absolute-positioned container](#absolute-container) | Layers | Container | P4 |
| [Sticky container](#sticky-container) | Scroll behaviour | Container | P3 |
| [Fixed container](#fixed-container) | Scroll behaviour | Container | P4 |
| [Spacer](#spacer) | Spacing | Element | P2 |
| [Divider](#divider) | Spacing | Element | P2 |
| [Vertical divider](#vertical-divider) | Spacing | Element | P3 |
| [Shape divider](#shape-divider) | Spacing | Element | P3 |
| [Separator](#separator) | Spacing | Element | P3 |
| [Responsive visibility wrapper](#responsive-visibility-wrapper) | Responsive | Container | P2 |
| [Background wrapper](#background-wrapper) | Backgrounds | Container | P3 |
| [Content width wrapper](#content-width-wrapper) | Boxes | Container | P3 |
| [Scroll container](#scroll-container) | Scroll behaviour | Container | P4 |
| [Horizontal overflow container](#horizontal-overflow-container) | Scroll behaviour | Container | P3 |
| [Layered composition](#layered-composition) | Layers | Container | P4 |
| [Reusable component container](#component-container) | Components | Component | P3 |

---

### Section
<a id="section"></a>

![Section — wireframe illustration](../wireframes/elements/section.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `section` |
| Category | 1. Structure and layout › Page structure |
| Type | Container |
| Renderer family | `section` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The top-level band of a page; every builder-made part of a page lives inside a section.

Use cases: Start any new block of content; Group a heading, text and media into one band; Give a band its own background. · Typical pages: All pages.

Related: [Container](#container), [Full-width container](#full-width-container), [Background wrapper](#background-wrapper).

**C. Default appearance** — Full browser width band; inner content constrained to the page width token (160 rem max, as the theme) with 36 px top/bottom padding on desktop and 27 px on mobile (same as existing rich-text sections). Background none, colour, gradient, image or video.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Section name (navigator label) | — | — | Owner-entered |
| Anchor id (for #links) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Content width: page / narrow (72 rem) / full
- Min height (px, vh)
- Vertical alignment
- Background (colour token, gradient, image with focal point, video)
- Overlay colour + opacity
- Top/bottom shape divider
- Section spacing preset (none/S/M/L/XL)
- HTML tag (section/div/header/footer/aside)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element or container. Cannot be nested in another section (use Container).

**G. Interactions** — None; anchor id makes it a scroll target.

**H. Visitor experience** — Sees a band of content that matches the surrounding Disco Sundays sections.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “section” or browse **Structure and layout → Page structure**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Defaults to <section> with aria-labelledby pointing to its first heading. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Inserted between two existing theme sections, the existing sections are unchanged byte-for-byte
- [ ] Anchor id #foo is reachable via a link to /page#foo
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Container
<a id="container"></a>

![Container — wireframe illustration](../wireframes/elements/container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `container` |
| Category | 1. Structure and layout › Boxes |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — General-purpose box that groups elements and lays them out as a stack or row.

Use cases: Group a heading + text + button; Create a coloured panel inside a section; Align content inside a column. · Typical pages: Anywhere.

Related: [Inner container](#inner-container), [Box](#box), [Flex container](#flex-container).

**C. Default appearance** — Transparent box, width 100% of its parent, children stacked vertically with a 16 px gap; can take a background, border, radius and shadow.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Direction (vertical/horizontal)
- Gap (spacing token)
- Align / justify
- Wrap
- Width, max width, min height
- Padding/margin per side
- Background, border, radius, shadow
- Overflow
- HTML tag
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element, including other containers (unlimited depth; navigator warns past 6 levels).

**G. Interactions** — Optional whole-box link (renders as a link overlay, not nested links).

**H. Visitor experience** — Sees grouped content; no visible box unless styled.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “container” or browse **Structure and layout → Boxes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Direction change re-flows children without losing them
- [ ] Nested 3 levels deep renders and saves
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Inner container
<a id="inner-container"></a>

![Inner container — wireframe illustration](../wireframes/elements/inner-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `inner-container` |
| Category | 1. Structure and layout › Boxes |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 3 |

**B. Purpose** — A container constrained to the content width inside a full-width parent, so text lines stay readable.

Use cases: Centred text column inside a full-bleed image band; Narrow form column. · Typical pages: Hero, about, contact.

Related: [Container](#container), [Content width wrapper](#content-width-wrapper).

**C. Default appearance** — Centred box with max width (default 72 rem) and auto side margins.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Max width (token or px)
- Alignment (left/centre/right)
- Padding
- Direction/gap like Container
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees a comfortably narrow column of content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “inner container” or browse **Structure and layout → Boxes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Max width applies at desktop and collapses to 100% − gutters on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full-width container
<a id="full-width-container"></a>

![Full-width container — wireframe illustration](../wireframes/elements/full-width-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-width-container` |
| Category | 1. Structure and layout › Boxes |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 3 |

**B. Purpose** — Breaks out of the page width to span the whole viewport.

Use cases: Edge-to-edge image strip; Full-bleed colour band inside a section. · Typical pages: Home, gallery.

Related: [Section](#section), [Full-bleed image](#full-bleed-image).

**C. Default appearance** — Spans 100vw (no side padding) regardless of the parent width; children can still be constrained with an inner container.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Side padding (0 default)
- Background
- Direction/gap
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees content running to both screen edges.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full-width container” or browse **Structure and layout → Boxes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — No horizontal scrollbar is introduced (uses width:100vw with scrollbar compensation). Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] No horizontal scroll at any width
- [ ] Works inside a narrow section
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Box
<a id="box"></a>

![Box — wireframe illustration](../wireframes/elements/box.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `box` |
| Category | 1. Structure and layout › Boxes |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A styled panel: a container with sensible visible defaults (padding, background, radius).

Use cases: Highlight a note; Panel behind a form; Info box on a service page. · Typical pages: Services, contact.

Related: [Container](#container), [Glass card](#glass-card), [Information panel](#information-panel).

**C. Default appearance** — Light tint background (#f6f7fa), 10 px radius, 24 px padding, children stacked with 12 px gap.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Background, border, radius, shadow presets
- Padding
- Direction/gap
- Width
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — Optional link overlay.

**H. Visitor experience** — Sees a softly shaded panel.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “box” or browse **Structure and layout → Boxes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Preset “tint” uses the surface token; changing the token updates all boxes using it
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Flex container
<a id="flex-container"></a>

![Flex container — wireframe illustration](../wireframes/elements/flex-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `flex-container` |
| Category | 1. Structure and layout › Flex and grid |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Full flexbox control for advanced layouts (row/column, wrap, grow/shrink per child).

Use cases: Logo + menu + button bar; Icon next to text with precise alignment; Equal-height columns. · Typical pages: Anywhere.

Related: [Horizontal stack](#horizontal-stack), [Grid container](#grid-container).

**C. Default appearance** — Row by default; children sized by content with 16 px gap.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Direction (row, column, reverse)
- Wrap
- Justify content
- Align items/content
- Gap (row/column)
- Per-child grow, shrink, basis, align-self, order (in the child’s Position tab)
- Responsive direction per breakpoint
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees elements side by side, wrapping naturally.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “flex container” or browse **Structure and layout → Flex and grid**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Per-breakpoint direction change (row → column on mobile) applies only at that breakpoint
- [ ] Child order override per breakpoint
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Grid container
<a id="grid-container"></a>

![Grid container — wireframe illustration](../wireframes/elements/grid-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `grid-container` |
| Category | 1. Structure and layout › Flex and grid |
| Type | Container |
| Renderer family | `grid` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — CSS grid with explicit columns/rows for card grids and editorial layouts.

Use cases: 3-column service grid; Bento-style layouts with spanning items; Logo walls. · Typical pages: Services, shop, home.

Related: [Columns](#columns), [Masonry layout](#masonry-layout).

**C. Default appearance** — 3 equal columns, auto rows, 16 px gaps; children can span columns/rows.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Columns (count or template, e.g. 2fr 1fr)
- Rows (auto or template)
- Column/row gap
- Auto-flow (row, dense)
- Justify/align items
- Per-child column/row span and start (Position tab)
- Columns per breakpoint (desktop/tablet/mobile)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees a tidy grid of items.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “grid container” or browse **Structure and layout → Flex and grid**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Columns 3/2/1 at desktop/tablet/mobile
- [ ] A child spanning 2 columns renders correctly and collapses on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Horizontal stack
<a id="horizontal-stack"></a>

![Horizontal stack — wireframe illustration](../wireframes/elements/horizontal-stack.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `horizontal-stack` |
| Category | 1. Structure and layout › Flex and grid |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Quick preset: items in a row with even spacing, vertically centred.

Use cases: Buttons side by side; Icon + label rows; Price + button line. · Typical pages: Anywhere.

Related: [Flex container](#flex-container), [Multi-action button group](#multi-action-button-group).

**C. Default appearance** — Row, centred vertically, 12 px gap, wraps on small screens.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Gap
- Alignment
- Wrap
- Stack vertically below (breakpoint)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees items in a line.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “horizontal stack” or browse **Structure and layout → Flex and grid**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Wraps instead of overflowing at 320 px
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Vertical stack
<a id="vertical-stack"></a>

![Vertical stack — wireframe illustration](../wireframes/elements/vertical-stack.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `vertical-stack` |
| Category | 1. Structure and layout › Flex and grid |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Quick preset: items stacked with consistent spacing.

Use cases: Heading, text, button groups; Form columns. · Typical pages: Anywhere.

Related: [Container](#container).

**C. Default appearance** — Column, left aligned, 12 px gap.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Gap
- Horizontal alignment
- Max width
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees evenly spaced stacked content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “vertical stack” or browse **Structure and layout → Flex and grid**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Changing the spacing token updates every stack using it
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Columns
<a id="columns"></a>

![Columns — wireframe illustration](../wireframes/elements/columns.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `columns` |
| Category | 1. Structure and layout › Columns |
| Type | Container |
| Renderer family | `columns` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Side-by-side columns with preset ratios; each column is a container.

Use cases: Text beside an image; Two or three content columns. · Typical pages: About, services, contact.

Related: [Nested columns](#nested-columns), [Split layout](#split-layout), [Asymmetric columns](#asymmetric-columns).

**C. Default appearance** — 2 equal columns with a 32 px gutter; presets 50/50, 33/67, 67/33, 3×33, 4×25, 25/50/25.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Column count | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Ratio preset or custom widths
- Gutter
- Vertical alignment
- Stack below (tablet/mobile/never)
- Reverse order when stacked
- Equal height
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — 2–6 Column containers (auto-created); each column accepts any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees content arranged in columns that stack on phones.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “columns” or browse **Structure and layout → Columns**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Pick a ratio preset from the visual picker; drag the divider between columns on the canvas to fine-tune widths (snaps to 5%).
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Ratio drag updates widths and persists
- [ ] Reverse-on-mobile puts the image first only on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Nested columns
<a id="nested-columns"></a>

![Nested columns — wireframe illustration](../wireframes/elements/nested-columns.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `nested-columns` |
| Category | 1. Structure and layout › Columns |
| Type | Container |
| Renderer family | `columns` |
| Delivery | Phase 3 |

**B. Purpose** — A columns layout placed inside one column of another, for complex compositions.

Use cases: A wide text column with two small image columns underneath; Feature lists inside a split layout. · Typical pages: Services, about.

Related: [Columns](#columns).

**C. Default appearance** — Same as Columns, inset in its parent column, gutter reduced to 16 px.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Column count | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Same as Columns
- Inherit stacking from parent (default on)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — 2–4 columns. Allowed only inside a Column; depth limited to 2 levels of columns.

**G. Interactions** — None.

**H. Visitor experience** — Sees a richer multi-level layout.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “nested columns” or browse **Structure and layout → Columns**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Third nesting level is refused with an explanation
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Split layout
<a id="split-layout"></a>

![Split layout — wireframe illustration](../wireframes/elements/split-layout.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `split-layout` |
| Category | 1. Structure and layout › Columns |
| Type | Container |
| Renderer family | `columns` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Two halves, typically media on one side and content on the other, with media filling its half.

Use cases: Image + text sections; Studio introduction; Booking promo. · Typical pages: About, services, home.

Related: [Columns](#columns), Image-and-text split (section).

**C. Default appearance** — 50/50; media side bleeds to the section edge (setting) and fills full height (object-fit cover); content side padded 48 px and vertically centred.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Media | Yes | — | Owner-entered |
| Content side (children) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Media side left/right
- Ratio 50/50, 40/60, 60/40
- Media bleed to edge
- Content vertical alignment
- Stack order on mobile (media first/last)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Two slots: Media slot (image, video, gallery, map) and Content slot (any elements).

**G. Interactions** — None.

**H. Visitor experience** — Sees a striking half-image, half-text band.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “split layout” or browse **Structure and layout → Columns**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Swap sides button mirrors layout
- [ ] Mobile stacks with media first by default
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Asymmetric columns
<a id="asymmetric-columns"></a>

![Asymmetric columns — wireframe illustration](../wireframes/elements/asymmetric-columns.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `asymmetric-columns` |
| Category | 1. Structure and layout › Columns |
| Type | Container |
| Renderer family | `grid` |
| Delivery | Phase 4 |

**B. Purpose** — Editorial column layouts with offsets (a column pushed down or overlapping), for magazine-style pages.

Use cases: Artist feature pages; Project stories. · Typical pages: Projects, record label.

Related: [Overlapping layout](#overlapping-layout), [Editorial gallery](#editorial-gallery).

**C. Default appearance** — 12-column grid; columns placed with start/span and vertical offset (e.g. column B starts 80 px lower).

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Columns (2–3) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Per-column start/span (12-col grid)
- Vertical offset per column (px, responsive)
- Gap
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Column containers.

**G. Interactions** — None.

**H. Visitor experience** — Sees a deliberate, magazine-like composition.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “asymmetric columns” or browse **Structure and layout → Columns**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Offsets reset to 0 on mobile unless overridden
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Masonry layout
<a id="masonry-layout"></a>

![Masonry layout — wireframe illustration](../wireframes/elements/masonry-layout.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `masonry-layout` |
| Category | 1. Structure and layout › Flex and grid |
| Type | Container |
| Renderer family | `masonry` |
| Delivery | Phase 3 |

**B. Purpose** — Pinterest-style columns where items of varying heights pack without gaps.

Use cases: Mixed-height cards; Testimonial walls. · Typical pages: Gallery, projects.

Related: [Masonry gallery](#masonry-gallery), [Grid container](#grid-container).

**C. Default appearance** — CSS columns (3 desktop / 2 tablet / 1 mobile) with 16 px gaps; items keep their natural height; order flows top-to-bottom per column (setting: left-to-right via JS packing).

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Columns per breakpoint
- Gap
- Order: column-first / row-first
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element (cards, images, quotes).

**G. Interactions** — None.

**H. Visitor experience** — Sees a dynamic, gap-free mosaic.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “masonry layout” or browse **Structure and layout → Flex and grid**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Reading order follows the DOM order; row-first packing keeps DOM order equal to visual reading order. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] No item is cut across columns
- [ ] Keyboard tab order matches visual order in row-first mode
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Overlapping layout
<a id="overlapping-layout"></a>

![Overlapping layout — wireframe illustration](../wireframes/elements/overlapping-layout.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `overlapping-layout` |
| Category | 1. Structure and layout › Layers |
| Type | Container |
| Renderer family | `layers` |
| Delivery | Phase 4 |

**B. Purpose** — Two or more children that overlap by a set amount (e.g. text card over the corner of an image).

Use cases: Editorial hero; Founder story with a card over a photo. · Typical pages: About, artist pages.

Related: [Layered composition](#layered-composition), [Overlapping images](#overlapping-images).

**C. Default appearance** — Child B overlaps child A by a configured offset (default 15% of A) with a higher z-index and a drop shadow.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Overlap amount X/Y (%, px)
- Which child is on top
- Shadow on top child
- Disable overlap on mobile (default on)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — 2–3 children.

**G. Interactions** — None.

**H. Visitor experience** — Sees layered, designed compositions.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “overlapping layout” or browse **Structure and layout → Layers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Overlap removed on mobile so text never covers the image
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Absolute-positioned container
<a id="absolute-container"></a>

![Absolute-positioned container — wireframe illustration](../wireframes/elements/absolute-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `absolute-container` |
| Category | 1. Structure and layout › Layers |
| Type | Container |
| Renderer family | `layers` |
| Delivery | Phase 4 |

**B. Purpose** — Places a child at exact coordinates inside a relative parent (badges on images, decorative shapes).

Use cases: “New” badge on a card corner; Decorative sticker on a hero. · Typical pages: Anywhere (advanced mode).

Related: [Layered composition](#layered-composition).

**C. Default appearance** — Positioned relative to its nearest positioned parent with top/right/bottom/left offsets; does not take up space.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Anchor (9-point picker)
- Offsets (px/% per breakpoint)
- z-index
- Hide on mobile
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — Drag on the canvas to position (snaps to 4 px).

**H. Visitor experience** — Sees the item placed precisely.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “absolute-positioned container” or browse **Structure and layout → Layers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Positioned content stays in DOM order; editor warns if it covers interactive elements. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Never escapes its parent box on mobile (clamped)
- [ ] Advanced mode only
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Sticky container
<a id="sticky-container"></a>

![Sticky container — wireframe illustration](../wireframes/elements/sticky-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `sticky-container` |
| Category | 1. Structure and layout › Scroll behaviour |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 3 |

**B. Purpose** — Sticks within its parent while the page scrolls (e.g. a booking summary next to long content).

Use cases: Sticky “Book this service” panel; Sticky table of contents. · Typical pages: Service detail, articles.

Related: [Fixed container](#fixed-container), [Table of contents](#table-of-contents).

**C. Default appearance** — Behaves like a container until it reaches the top offset, then stays visible until its parent ends.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Top offset (px; default header height)
- Sticky on desktop/tablet/mobile
- z-index
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — Scroll-driven (CSS position:sticky).

**H. Visitor experience** — Sees key info stay in view while reading.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “sticky container” or browse **Structure and layout → Scroll behaviour**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Does not hide under the site header
- [ ] Disabled on mobile by default
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Fixed container
<a id="fixed-container"></a>

![Fixed container — wireframe illustration](../wireframes/elements/fixed-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `fixed-container` |
| Category | 1. Structure and layout › Scroll behaviour |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 4 |

**B. Purpose** — Fixed to the viewport (e.g. a floating booking bar on mobile).

Use cases: Mobile “Book now” bar; Floating contact button group. · Typical pages: Service pages.

Related: [Floating action button](#floating-action-button), [Sticky container](#sticky-container).

**C. Default appearance** — Fixed at a viewport edge (bottom by default) with safe-area padding; shadow above.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Edge (top/bottom/left/right/corner)
- Show after scroll (px)
- Show on breakpoints
- Dismissible
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Buttons, text, icons (no forms, no galleries).

**G. Interactions** — Appears after the scroll threshold; optional close button.

**H. Visitor experience** — Has the key action always reachable.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “fixed container” or browse **Structure and layout → Scroll behaviour**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Page bottom padding added so content is never hidden behind it; close button labelled. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Does not cover the cookie/consent banner or form submit buttons
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Spacer
<a id="spacer"></a>

![Spacer — wireframe illustration](../wireframes/elements/spacer.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `spacer` |
| Category | 1. Structure and layout › Spacing |
| Type | Element |
| Renderer family | `spacer` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Adds vertical (or horizontal) space between elements.

Use cases: Breathing room between sections or elements. · Typical pages: Anywhere.

Related: [Divider](#divider).

**C. Default appearance** — Empty block, height from the spacing scale (default M = 32 px).

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Height per breakpoint (token or px)
- Horizontal mode (width)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — None.

**G. Interactions** — Drag its bottom edge on the canvas to resize.

**H. Visitor experience** — Sees space, nothing else.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “spacer” or browse **Structure and layout → Spacing**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — aria-hidden; no content. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Tablet/mobile heights apply independently
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Divider
<a id="divider"></a>

![Divider — wireframe illustration](../wireframes/elements/divider.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `divider` |
| Category | 1. Structure and layout › Spacing |
| Type | Element |
| Renderer family | `divider` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A horizontal rule separating content.

Use cases: Between list groups; Above a footer note. · Typical pages: Anywhere.

Related: [Separator](#separator), [Vertical divider](#vertical-divider), [Shape divider](#shape-divider).

**C. Default appearance** — 1 px line in the border token colour, full width, 24 px margin above/below; styles solid, dashed, dotted, double, gradient.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Style
- Thickness
- Width (%, px) and alignment
- Colour token
- Spacing above/below
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a clean separating line.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “divider” or browse **Structure and layout → Spacing**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders <hr> (semantic thematic break) unless “decorative” → aria-hidden div. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Gradient style renders on all browsers
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Vertical divider
<a id="vertical-divider"></a>

![Vertical divider — wireframe illustration](../wireframes/elements/vertical-divider.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `vertical-divider` |
| Category | 1. Structure and layout › Spacing |
| Type | Element |
| Renderer family | `divider` |
| Delivery | Phase 3 |

**B. Purpose** — A vertical line between inline items (e.g. between stats or menu links).

Use cases: Between two columns of stats; Between footer links. · Typical pages: Footer, stats.

Related: [Divider](#divider).

**C. Default appearance** — 1 px vertical line, height 100% of the row or fixed (24 px).

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Height
- Thickness
- Colour
- Hide when the row wraps (mobile)
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees neat separators.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “vertical divider” or browse **Structure and layout → Spacing**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — aria-hidden. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Hidden when its row stacks on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Shape divider
<a id="shape-divider"></a>

![Shape divider — wireframe illustration](../wireframes/elements/shape-divider.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `shape-divider` |
| Category | 1. Structure and layout › Spacing |
| Type | Element |
| Renderer family | `shape-divider` |
| Delivery | Phase 3 |

**B. Purpose** — Decorative wave/curve/angle edge between two sections with different backgrounds.

Use cases: Wave into a coloured booking band; Angled transition on the home page. · Typical pages: Home, landing pages.

Related: [Section](#section), [Decorative background](#decorative-background).

**C. Default appearance** — SVG shape spanning the section edge (top or bottom), height 40–160 px; shapes: wave, curve, tilt, triangle, zigzag, clouds, brush.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Shape
- Position (top/bottom)
- Height per breakpoint
- Flip horizontal/vertical
- Colour (defaults to the neighbouring section’s background)
- Bring to front
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — None (attached to a section edge).

**G. Interactions** — None.

**H. Visitor experience** — Sees a smooth, designed transition.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “shape divider” or browse **Structure and layout → Spacing**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — aria-hidden SVG. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Colour picker defaults to the next section background
- [ ] Scales without gaps at all widths
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Separator
<a id="separator"></a>

![Separator — wireframe illustration](../wireframes/elements/separator.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `separator` |
| Category | 1. Structure and layout › Spacing |
| Type | Element |
| Renderer family | `divider` |
| Delivery | Phase 3 |

**B. Purpose** — Divider with a centred label or icon (e.g. “or”, a star, the logo).

Use cases: “or” between two booking options; Ornamental break in a story. · Typical pages: Services, articles.

Related: [Divider](#divider).

**C. Default appearance** — Two lines with a centred label/icon in between, 16 px gaps.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label or icon | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Line style/colour
- Label typography
- Icon
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a decorative break.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “separator” or browse **Structure and layout → Spacing**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Label is readable text; icon-only separators aria-hidden. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Label edits inline
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Responsive visibility wrapper
<a id="responsive-visibility-wrapper"></a>

![Responsive visibility wrapper — wireframe illustration](../wireframes/elements/responsive-visibility-wrapper.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `responsive-visibility-wrapper` |
| Category | 1. Structure and layout › Responsive |
| Type | Container |
| Renderer family | `visibility` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Shows its children only on chosen devices — the clean way to offer a mobile-specific alternative.

Use cases: A different hero image arrangement on mobile; Hide a wide table on phones and show cards instead. · Typical pages: Anywhere.

Related: [Custom reusable component](#custom-reusable-component).

**C. Default appearance** — Invisible wrapper; in the editor shows device badges (🖥 💻 📱) for where it is visible.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Visible on: desktop / laptop / tablet / mobile / small mobile
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees only the version meant for their screen.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “responsive visibility wrapper” or browse **Structure and layout → Responsive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Hidden variants use display:none (not announced by screen readers). Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Each breakpoint toggle applies independently
- [ ] Editor device preview hides/shows accordingly
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Background wrapper
<a id="background-wrapper"></a>

![Background wrapper — wireframe illustration](../wireframes/elements/background-wrapper.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `background-wrapper` |
| Category | 1. Structure and layout › Backgrounds |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 3 |

**B. Purpose** — Wraps content with a rich background (image, video, gradient, pattern) and overlay without changing the section.

Use cases: Image behind a CTA inside a section; Gradient panel for a membership promo. · Typical pages: Home, services.

Related: [Section](#section), [Decorative background](#decorative-background), [Gradient mesh](#gradient-mesh).

**C. Default appearance** — Box with background layers: colour → gradient → image/video → overlay; content on top with padding 48 px.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Background media | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Background layers (add/reorder)
- Overlay colour/opacity/blend mode
- Image focal point, size, repeat, attachment (fixed = parallax-lite)
- Padding, radius
- Mobile background image
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Sees content over an atmospheric background.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “background wrapper” or browse **Structure and layout → Backgrounds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Text contrast checked against the overlay; background images are decorative unless given alt in an accessible description field. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Overlay opacity affects the contrast checker result
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Content width wrapper
<a id="content-width-wrapper"></a>

![Content width wrapper — wireframe illustration](../wireframes/elements/content-width-wrapper.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `content-width-wrapper` |
| Category | 1. Structure and layout › Boxes |
| Type | Container |
| Renderer family | `flex` |
| Delivery | Phase 3 |

**B. Purpose** — Constrains content to a reading width preset (narrow, text, wide, page).

Use cases: Long-form articles; FAQ blocks. · Typical pages: Articles, policies.

Related: [Inner container](#inner-container).

**C. Default appearance** — Centred box: narrow 40 rem, text 65 ch, wide 100 rem, page 160 rem.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Width preset or custom
- Alignment
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element.

**G. Interactions** — None.

**H. Visitor experience** — Reads lines of a comfortable length.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “content width wrapper” or browse **Structure and layout → Boxes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Text preset keeps lines ≤ 75 characters
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Scroll container
<a id="scroll-container"></a>

![Scroll container — wireframe illustration](../wireframes/elements/scroll-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `scroll-container` |
| Category | 1. Structure and layout › Scroll behaviour |
| Type | Container |
| Renderer family | `scroll` |
| Delivery | Phase 4 |

**B. Purpose** — A fixed-height area whose content scrolls inside it (terms, long lists in a panel).

Use cases: Track lists; Policy snippets in a card. · Typical pages: Music, legal.

Related: [Horizontal overflow container](#horizontal-overflow-container).

**C. Default appearance** — Box with max height (default 320 px) and a thin styled scrollbar; fade at the bottom edge.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Max height per breakpoint
- Scrollbar style
- Edge fade
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element except fixed/sticky containers.

**G. Interactions** — Mouse wheel, touch and keyboard scrolling.

**H. Visitor experience** — Scrolls the inner area without losing their place on the page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “scroll container” or browse **Structure and layout → Scroll behaviour**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Focusable region (tabindex=0) with a label so keyboard users can scroll it. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Keyboard arrow keys scroll it after Tab focus
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Horizontal overflow container
<a id="horizontal-overflow-container"></a>

![Horizontal overflow container — wireframe illustration](../wireframes/elements/horizontal-overflow-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `horizontal-overflow-container` |
| Category | 1. Structure and layout › Scroll behaviour |
| Type | Container |
| Renderer family | `scroll` |
| Delivery | Phase 3 |

**B. Purpose** — A row of items that scrolls sideways with snap points (swipe on mobile).

Use cases: Swipeable cards; Album covers row. · Typical pages: Home, music, shop.

Related: [Horizontal scrolling gallery](#horizontal-scrolling-gallery), [Carousel controls](#carousel-controls).

**C. Default appearance** — Single row; items sized by “items visible” (e.g. 3.3 desktop, 1.2 mobile so the next card peeks); scroll-snap.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Items visible per breakpoint
- Gap
- Snap alignment
- Show arrows (desktop)
- Hide scrollbar
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Any element (typically cards).

**G. Interactions** — Swipe, trackpad, shift+wheel, optional arrow buttons.

**H. Visitor experience** — Swipes through a row of items.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “horizontal overflow container” or browse **Structure and layout → Scroll behaviour**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Region with label; arrows are labelled buttons; all items reachable by Tab. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] No vertical scroll jitter on iOS
- [ ] Arrow buttons scroll one item
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Layered composition
<a id="layered-composition"></a>

![Layered composition — wireframe illustration](../wireframes/elements/layered-composition.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `layered-composition` |
| Category | 1. Structure and layout › Layers |
| Type | Container |
| Renderer family | `layers` |
| Delivery | Phase 4 |

**B. Purpose** — Free stacking of multiple layers (images, shapes, text) with z-order for posters and hero art.

Use cases: Event poster-style hero; Album launch artwork. · Typical pages: Events, record label.

Related: [Overlapping layout](#overlapping-layout), [Layered hero](#layered-hero).

**C. Default appearance** — A fixed-aspect canvas (default 16:9) where each child is absolutely positioned as a % of the canvas and scales with it.

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Aspect ratio | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Aspect ratio per breakpoint
- Per-layer position %, size %, rotation, z-index, opacity, blend
- Mobile: keep composition / stack layers
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Images, text, shapes, buttons (max 12 layers).

**G. Interactions** — Drag/resize/rotate layers on the canvas.

**H. Visitor experience** — Sees a poster-like designed visual.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “layered composition” or browse **Structure and layout → Layers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Text layers remain real text; DOM order = z-order bottom→top; reading order editable. Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Scaling keeps relative positions at all widths
- [ ] Stack-on-mobile mode outputs a readable single column
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Reusable component container
<a id="component-container"></a>

![Reusable component container — wireframe illustration](../wireframes/elements/component-container.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `component-container` |
| Category | 1. Structure and layout › Components |
| Type | Component |
| Renderer family | `component` |
| Delivery | Phase 3 |

**B. Purpose** — Wraps a saved component instance; shows whether edits change one instance or every linked instance.

Use cases: A service card reused on several pages; A shared CTA band. · Typical pages: Anywhere.

Related: [Custom reusable component](#custom-reusable-component).

**C. Default appearance** — Renders the component; in the editor a violet “Component · Linked” tag (or “Detached”).

Category defaults: Invisible by default: no background, border or shadow until set. Content inherits the site typography (Inter/Montserrat, SF Mono theme fallback) and colours from design tokens.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Component | Yes | — | Owner-entered |
| Instance overrides (per exposed property) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Layout · Spacing · Background · Border · Effects · Position · Responsive · Visibility · Advanced)

- Variant
- Exposed properties (text, image, link, colour)
- Detach instance
- Plus the common Layout, Spacing, Background, Border, Effects, Position, Responsive, Visibility, Advanced controls of the Layout category.

**F. Children / nesting** — Defined by the component (slots only).

**G. Interactions** — Double-click opens the component in isolation (global edit) with a warning listing every page that uses it.

**H. Visitor experience** — Sees ordinary content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “reusable component container” or browse **Structure and layout → Components**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit an exposed field to override this instance only (marked “Overridden · Reset”); click **Edit component** to change every instance (a list of affected pages appears first).
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | No change unless a hover style is set. |
| Selected | Editor only: 1 px violet outline with a name tag and the drop zones of its children. |
| Empty | Editor only: dashed outline with “Drop elements here”. Hidden on the public site. |
| Loading | None (server-rendered). |
| Error | None — invalid settings are rejected at save time. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Full layout as configured. |
| Laptop (1024–1279 px) | Same as desktop; max width clamps to the container width token. |
| Tablet (750–1023 px) | Columns may reduce (setting “Tablet columns”); gaps use the tablet spacing scale. |
| Mobile (390–749 px) | Stacks to one column unless “Keep columns on mobile” is on; horizontal padding = mobile gutter token (16 px). |
| Small mobile (< 390 px) | Same as mobile; minimum touch spacing preserved. |

**L. Accessibility and motion** — Renders a neutral <div> unless a semantic tag is chosen (section, article, aside, nav, header, footer, main is reserved). Landmark tags require an accessible name. Never traps focus. Motion: Entrance: none / fade / slide (up, down, left, right) / scale; stagger children 0–300 ms. Respects prefers-reduced-motion (animations disabled, final state shown).

**M. Data, integrations and acceptance** — Static. No external data.

Element-specific tests:
- [ ] Global edit updates all instances after publish
- [ ] Overrides survive a global edit of other fields
- [ ] Detach creates a plain copy
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
