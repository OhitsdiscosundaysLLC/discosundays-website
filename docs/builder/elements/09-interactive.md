# 9. Interactive components

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 29 element records · generated 2026-12-07

Category defaults — appearance: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Tabs](#tabs) | Panels | Container | P2 |
| [Nested tabs](#nested-tabs) | Panels | Container | P4 |
| [Accordion](#accordion) | Panels | Container | P2 |
| [FAQ accordion](#faq-accordion) | Panels | Container | P2 |
| [Toggle (content switcher)](#toggle) | Switches | Container | P3 |
| [Switch](#switch) | Switches | Element | P4 |
| [Modal](#modal) | Overlays | Container | P2 |
| [Popup](#popup) | Overlays | Container | P4 |
| [Drawer (off-canvas panel)](#drawer) | Overlays | Container | P3 |
| [Tooltip](#tooltip) | Overlays | Nested/attached element | P3 |
| [Popover](#popover) | Overlays | Container | P3 |
| [Dropdown selector](#dropdown-selector) | Choosers | Element | P3 |
| [Search field](#search-field) | Search | Element | P3 |
| [Search overlay](#search-overlay) | Search | Element | P3 |
| [Command palette (visitor quick-jump)](#command-palette) | Search | Element | P5 |
| [Filter controls](#filter-controls) | Choosers | Element | P3 |
| [Sort controls](#sort-controls) | Choosers | Element | P3 |
| [Range slider (display)](#range-slider) | Choosers | Element | P4 |
| [Step indicator](#step-indicator) | Progress | Element | P3 |
| [Interactive timeline](#interactive-timeline) | Progress | Element | P4 |
| [Countdown](#countdown) | Time | Element | P3 |
| [Number ticker](#number-ticker) | Time | Element | P4 |
| [Carousel controls](#carousel-controls) | Controls | Nested/attached element | P3 |
| [Content reveal](#content-reveal) | Disclosure | Container | P3 |
| [Expandable panel](#expandable-panel) | Disclosure | Container | P3 |
| [Multi-step interface](#multi-step-interface) | Progress | Container | P4 |
| [Scroll-triggered content](#scroll-triggered-content) | Motion | Container | P3 |
| [Interactive comparison](#interactive-comparison) | Choosers | Element | P4 |
| [Repeater component](#repeater) | Data | Container | P3 |

---

### Tabs
<a id="tabs"></a>

![Tabs — wireframe illustration](../wireframes/elements/tabs.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `tabs` |
| Category | 9. Interactive components › Panels |
| Type | Container |
| Renderer family | `tabs` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Switches between panels of content in the same place.

Use cases: Service packages; Rooms A/B/C. · Typical pages: Services, about.

Related: [Nested tabs](#nested-tabs), [Accordion](#accordion).

**C. Default appearance** — Tab list (underline or pill style) above a panel; active tab accent.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Tabs (label, panel content) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Items (add/remove/reorder)
- Default open/active item
- Style preset
- Colours/borders/radius
- Icon style
- Transition speed
- Mobile behaviour
- Orientation (horizontal/vertical)
- Become accordion on mobile
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Tab panels (each accepts any elements).

**G. Interactions** — Click/arrow keys switch; deep-link via #tab-id.

**H. Visitor experience** — Explores options without scrolling.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “tabs” or browse **Interactive components → Panels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — WAI-ARIA tabs: role=tablist/tab/tabpanel, roving tabindex, arrow keys. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Arrow keys move between tabs
- [ ] Mobile accordion keeps panel content
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Nested tabs
<a id="nested-tabs"></a>

![Nested tabs — wireframe illustration](../wireframes/elements/nested-tabs.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `nested-tabs` |
| Category | 9. Interactive components › Panels |
| Type | Container |
| Renderer family | `tabs` |
| Delivery | Phase 4 |

**B. Purpose** — Tabs inside a tab panel (e.g. Service type › Duration).

Use cases: Complex pricing. · Typical pages: Services.

Related: [Tabs](#tabs).

**C. Default appearance** — Inner tab list in a smaller pill style inside the outer panel.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Tabs | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Items (add/remove/reorder)
- Default open/active item
- Style preset
- Colours/borders/radius
- Icon style
- Transition speed
- Mobile behaviour
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Tabs; nesting limited to 2 levels.

**G. Interactions** — Independent state per level.

**H. Visitor experience** — Drills into details.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “nested tabs” or browse **Interactive components → Panels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Each tablist labelled distinctly. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Third level refused
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Accordion
<a id="accordion"></a>

![Accordion — wireframe illustration](../wireframes/elements/accordion.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `accordion` |
| Category | 9. Interactive components › Panels |
| Type | Container |
| Renderer family | `accordion` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Stacked headers that expand to show content.

Use cases: Session details; Policies. · Typical pages: Services, policies.

Related: [FAQ accordion](#faq-accordion), [Expandable panel](#expandable-panel).

**C. Default appearance** — Rows with title and chevron, 1 px dividers; open row shows content with 16 px padding.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items (title, content) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Items (add/remove/reorder)
- Default open/active item
- Style preset
- Colours/borders/radius
- Icon style
- Transition speed
- Mobile behaviour
- Allow multiple open
- Icon (chevron/plus)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Item panels (any elements).

**G. Interactions** — Toggle items.

**H. Visitor experience** — Opens only what they need.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “accordion” or browse **Interactive components → Panels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Buttons with aria-expanded/controls; built on <details>/<summary> where possible. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Content indexable
- [ ] Single-open mode closes others
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### FAQ accordion
<a id="faq-accordion"></a>

![FAQ accordion — wireframe illustration](../wireframes/elements/faq-accordion.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `faq-accordion` |
| Category | 9. Interactive components › Panels |
| Type | Container |
| Renderer family | `accordion` |
| Delivery | Phase 2 — first builder release |
| Also covers | FAQ, Frequently asked questions |

**B. Purpose** — Questions and answers with FAQPage structured data.

Use cases: Booking/cancellation questions. · Typical pages: Services, contact.

Related: [Accordion](#accordion), [FAQ conversion block](#faq-conversion-block).

**C. Default appearance** — Accordion styled with question in semibold.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Questions (question, answer) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Items (add/remove/reorder)
- Default open/active item
- Style preset
- Colours/borders/radius
- Icon style
- Transition speed
- Mobile behaviour
- Emit FAQPage JSON-LD
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Q&A items.

**G. Interactions** — Toggle.

**H. Visitor experience** — Finds answers fast.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “faq accordion” or browse **Interactive components → Panels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — As accordion. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] JSON-LD validates in Rich Results test
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Toggle (content switcher)
<a id="toggle"></a>

![Toggle (content switcher) — wireframe illustration](../wireframes/elements/toggle.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `toggle` |
| Category | 9. Interactive components › Switches |
| Type | Container |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Two-state switch that swaps content (Monthly / Yearly, Studio / Remote).

Use cases: Pricing period switch. · Typical pages: Services.

Related: [Switch](#switch), [Tabs](#tabs).

**C. Default appearance** — Segmented control with two options; content A or B below.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Option A label | Yes | — | Owner-entered |
| Option B label | Yes | — | Owner-entered |
| Content A | Yes | — | Owner-entered |
| Content B | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Items (add/remove/reorder)
- Default open/active item
- Style preset
- Colours/borders/radius
- Icon style
- Transition speed
- Mobile behaviour
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Two panels.

**G. Interactions** — Click switches.

**H. Visitor experience** — Compares two modes.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “toggle (content switcher)” or browse **Interactive components → Switches**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Radio group semantics. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Keyboard arrows switch
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Switch
<a id="switch"></a>

![Switch — wireframe illustration](../wireframes/elements/switch.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `switch` |
| Category | 9. Interactive components › Switches |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 4 |

**B. Purpose** — On/off switch control used inside forms or to show/hide extra info.

Use cases: Show prices incl. extras. · Typical pages: Services.

Related: [Toggle (content switcher)](#toggle), [Checkbox](#checkbox-field).

**C. Default appearance** — Pill track 36×20 with knob; accent when on.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Controls (element to show/hide) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Default state
- Colours
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Toggles target visibility.

**H. Visitor experience** — Flips an option.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “switch” or browse **Interactive components → Switches**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — role=switch aria-checked. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Space toggles
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Modal
<a id="modal"></a>

![Modal — wireframe illustration](../wireframes/elements/modal.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `modal` |
| Category | 9. Interactive components › Overlays |
| Type | Container |
| Renderer family | `dialog` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Centred dialog opened by a button/link (forms, details, videos).

Use cases: Quick contact form; Service details. · Typical pages: All.

Related: [Popup](#popup), [Drawer (off-canvas panel)](#drawer).

**C. Default appearance** — Centred panel max 640 px, backdrop 60% black, close button top-right.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (slot) | Yes | — | Owner-entered |
| Trigger(s) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Width
- Close on backdrop
- Animation
- Full screen on mobile
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Any elements.

**G. Interactions** — Open via trigger; Esc/close/backdrop.

**H. Visitor experience** — Completes a task without leaving the page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “modal” or browse **Interactive components → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Native <dialog> with focus trap, labelled, focus return. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Focus trap and return
- [ ] Esc closes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Popup
<a id="popup"></a>

![Popup — wireframe illustration](../wireframes/elements/popup.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `popup` |
| Category | 9. Interactive components › Overlays |
| Type | Container |
| Renderer family | `dialog` |
| Delivery | Phase 4 |

**B. Purpose** — Automatically shown overlay (timed/exit intent/scroll) for announcements — owner-controlled and limited.

Use cases: New membership launch. · Typical pages: Selected pages.

Related: [Modal](#modal), [Announcement bar](#announcement-bar).

**C. Default appearance** — Modal or corner card; dismiss stores a flag so it is not shown again for N days.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Trigger (delay, scroll %, exit intent)
- Frequency cap
- Pages
- Devices
- Start/end date
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Any elements.

**G. Interactions** — Auto-open per rules; dismiss.

**H. Visitor experience** — Sees an occasional, respectful announcement.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “popup” or browse **Interactive components → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Never on first page load for screen-reader users before content; always dismissible; no popups during checkout/booking flows. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Frequency cap respected
- [ ] Off by default on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Drawer (off-canvas panel)
<a id="drawer"></a>

![Drawer (off-canvas panel) — wireframe illustration](../wireframes/elements/drawer.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `drawer` |
| Category | 9. Interactive components › Overlays |
| Type | Container |
| Renderer family | `dialog` |
| Delivery | Phase 3 |
| Also covers | Off-canvas panel |

**B. Purpose** — Panel sliding from a screen edge (filters, cart-like summaries, extra info).

Use cases: Gallery filters on mobile; Info panel. · Typical pages: Gallery, shop.

Related: [Mobile drawer](#mobile-drawer), [Modal](#modal).

**C. Default appearance** — Slides from right, 400 px / 90% on mobile, overlay.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |
| Trigger | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Side
- Width
- Overlay
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Any elements.

**G. Interactions** — Open/close; swipe to close.

**H. Visitor experience** — Sees extra content without losing place.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “drawer (off-canvas panel)” or browse **Interactive components → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Dialog semantics. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Swipe-close on touch
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Tooltip
<a id="tooltip"></a>

![Tooltip — wireframe illustration](../wireframes/elements/tooltip.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `tooltip` |
| Category | 9. Interactive components › Overlays |
| Type | Nested/attached element |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Short explanatory text appearing on hover/focus of an element.

Use cases: Explain “Stems” in a pricing table. · Typical pages: Services.

Related: [Popover](#popover).

**C. Default appearance** — Dark bubble 13 px text, arrow, appears after 300 ms.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Placement
- Delay
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Attached to an element.

**G. Interactions** — Hover/focus; Esc hides.

**H. Visitor experience** — Understands jargon.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “tooltip” or browse **Interactive components → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — aria-describedby; never contains links (use Popover). Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Shows on keyboard focus
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Popover
<a id="popover"></a>

![Popover — wireframe illustration](../wireframes/elements/popover.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `popover` |
| Category | 9. Interactive components › Overlays |
| Type | Container |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Click-opened small panel with rich content (links, small forms).

Use cases: “What’s included” details. · Typical pages: Services.

Related: [Tooltip](#tooltip), [Modal](#modal).

**C. Default appearance** — White card with shadow anchored to the trigger.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Placement
- Width
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Text, links, buttons.

**G. Interactions** — Click/Enter opens; outside click/Esc closes.

**H. Visitor experience** — Peeks at details.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “popover” or browse **Interactive components → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Native popover/disclosure; focus moves in. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Outside click closes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Dropdown selector
<a id="dropdown-selector"></a>

![Dropdown selector — wireframe illustration](../wireframes/elements/dropdown-selector.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `dropdown-selector` |
| Category | 9. Interactive components › Choosers |
| Type | Element |
| Renderer family | `select` |
| Delivery | Phase 3 |

**B. Purpose** — Select a value to switch displayed content (not a form field) — e.g. choose a room to see its photos.

Use cases: Room selector. · Typical pages: Services.

Related: [Tabs](#tabs), [Select dropdown](#select-dropdown).

**C. Default appearance** — Styled select with label.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Options (label, panel) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Panels.

**G. Interactions** — Change swaps panel.

**H. Visitor experience** — Picks what to view.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “dropdown selector” or browse **Interactive components → Choosers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Native <select> with label. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Native select on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Search field
<a id="search-field"></a>

![Search field — wireframe illustration](../wireframes/elements/search-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `search-field` |
| Category | 9. Interactive components › Search |
| Type | Element |
| Renderer family | `search` |
| Delivery | Phase 3 |

**B. Purpose** — Inline search input that searches the site (pages, articles, products, services).

Use cases: Blog search; Site search on 404. · Typical pages: Blog, 404, shop.

Related: [Search overlay](#search-overlay), [Search form](#search-form).

**C. Default appearance** — Input with magnifier, rounded, suggestions dropdown.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Placeholder | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Scope
- Show suggestions
- Results page
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Type-ahead suggestions; Enter → results.

**H. Visitor experience** — Finds content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “search field” or browse **Interactive components → Search**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Combobox pattern with listbox suggestions. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Server-side search index of published content (EN/ES). Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Spanish query searches Spanish pages
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Search overlay
<a id="search-overlay"></a>

![Search overlay — wireframe illustration](../wireframes/elements/search-overlay.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `search-overlay` |
| Category | 9. Interactive components › Search |
| Type | Element |
| Renderer family | `search` |
| Delivery | Phase 3 |

**B. Purpose** — Full-screen search opened from the header with instant results grouped by type.

Use cases: Global search. · Typical pages: Global.

Related: [Search navigation](#search-navigation).

**C. Default appearance** — White overlay, large input, results grouped (Services, Shop, News).

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Groups
- Max results
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Instant results; keyboard navigation.

**H. Visitor experience** — Finds anything quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “search overlay” or browse **Interactive components → Search**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Dialog + combobox. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Esc closes; focus returns
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Command palette (visitor quick-jump)
<a id="command-palette"></a>

![Command palette (visitor quick-jump) — wireframe illustration](../wireframes/elements/command-palette.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `command-palette` |
| Category | 9. Interactive components › Search |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Ctrl/⌘+K quick-jump to pages and actions (Book, Contact, Shop).

Use cases: Power users, returning clients. · Typical pages: Global.

Related: [Search overlay](#search-overlay).

**C. Default appearance** — Centered modal list with keyboard hints.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Actions (label, destination) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Shortcut
- Include search
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Keyboard shortcut, arrows, Enter.

**H. Visitor experience** — Jumps instantly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “command palette (visitor quick-jump)” or browse **Interactive components → Search**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Dialog + listbox; shortcut documented. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Shortcut does not clash with browser defaults
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Filter controls
<a id="filter-controls"></a>

![Filter controls — wireframe illustration](../wireframes/elements/filter-controls.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `filter-controls` |
| Category | 9. Interactive components › Choosers |
| Type | Element |
| Renderer family | `filter` |
| Delivery | Phase 3 |
| Also covers | Filter panel |

**B. Purpose** — Filter chips/checkboxes that filter a linked list (gallery, services, products, articles).

Use cases: Services by category; Merch by type. · Typical pages: Services, shop, gallery.

Related: [Filterable gallery](#filterable-gallery), [Sort controls](#sort-controls), [Product filter](#product-filter).

**C. Default appearance** — Chips row (desktop) / drawer (mobile).

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target list | Yes | — | Owner-entered |
| Filters (from categories/tags/price) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Multi-select
- Show counts
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Filters without reload; URL params.

**H. Visitor experience** — Narrows results.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “filter controls” or browse **Interactive components → Choosers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — aria-pressed chips; results count announced. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] URL state shareable
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Sort controls
<a id="sort-controls"></a>

![Sort controls — wireframe illustration](../wireframes/elements/sort-controls.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `sort-controls` |
| Category | 9. Interactive components › Choosers |
| Type | Element |
| Renderer family | `filter` |
| Delivery | Phase 3 |
| Also covers | Sort control |

**B. Purpose** — Sort a linked list (newest, price, name).

Use cases: Shop; Blog. · Typical pages: Shop, blog.

Related: [Filter controls](#filter-controls), [Product sorting](#product-sorting).

**C. Default appearance** — Select “Sort by”.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target list | Yes | — | Owner-entered |
| Options | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Default sort
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Re-sorts.

**H. Visitor experience** — Orders results.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “sort controls” or browse **Interactive components → Choosers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Labelled select. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Sort persists in URL
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Range slider (display)
<a id="range-slider"></a>

![Range slider (display) — wireframe illustration](../wireframes/elements/range-slider.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `range-slider` |
| Category | 9. Interactive components › Choosers |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 4 |

**B. Purpose** — Slider that changes a displayed value (e.g. hours → estimated price) without submitting a form.

Use cases: Session cost estimator. · Typical pages: Services.

Related: [Range slider (field)](#range-slider-field), [Pricing table](#pricing-table).

**C. Default appearance** — Track + handle + live value bubble.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Min/max/step | Yes | — | Owner-entered |
| Output template (e.g. “{n} hours · ${n×60}”) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Drag/keys update output.

**H. Visitor experience** — Estimates quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “range slider (display)” or browse **Interactive components → Choosers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — role=slider with aria-valuetext; output in aria-live. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Estimates are labelled as estimates; actual price on Square. Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Estimate label always shown
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Step indicator
<a id="step-indicator"></a>

![Step indicator — wireframe illustration](../wireframes/elements/step-indicator.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `step-indicator` |
| Category | 9. Interactive components › Progress |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 3 |
| Also covers | Stepper |

**B. Purpose** — Shows progress through steps (1 Choose › 2 Book › 3 Session).

Use cases: How booking works; Multi-step forms. · Typical pages: Services, forms.

Related: [Process steps](#process-steps), [Multi-step form](#multi-step-form).

**C. Default appearance** — Numbered circles connected by lines; completed steps accent.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Steps | Yes | Yes | Owner-entered |
| Current step | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Orientation
- Style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Optional click to navigate (in multi-step).

**H. Visitor experience** — Knows where they are in a process.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “step indicator” or browse **Interactive components → Progress**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Ordered list; current step aria-current="step". Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Current step announced
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Interactive timeline
<a id="interactive-timeline"></a>

![Interactive timeline — wireframe illustration](../wireframes/elements/interactive-timeline.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `interactive-timeline` |
| Category | 9. Interactive components › Progress |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 4 |

**B. Purpose** — Horizontal timeline you scrub/click through, showing details per milestone.

Use cases: Studio history; Release history. · Typical pages: About, record label.

Related: [Timeline](#timeline), [Timeline gallery](#timeline-gallery).

**C. Default appearance** — Horizontal line with year nodes; selected node shows a card with image/text below.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Milestones (date, title, text, image) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Orientation
- Autoplay
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Milestones.

**G. Interactions** — Click/arrows/swipe.

**H. Visitor experience** — Explores history interactively.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “interactive timeline” or browse **Interactive components → Progress**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Tabs pattern for nodes. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Keyboard navigation between nodes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Countdown
<a id="countdown"></a>

![Countdown — wireframe illustration](../wireframes/elements/countdown.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `countdown` |
| Category | 9. Interactive components › Time |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Counts down to an event/launch date.

Use cases: Release day; Event start. · Typical pages: Home, events.

Related: [Event promotion](#event-promotion).

**C. Default appearance** — Days : Hours : Minutes : Seconds in large digits with labels.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target date/time + time zone | Yes | — | Owner-entered |
| Ended message | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Units shown
- Style
- After end: hide/message/redirect
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Live ticking.

**H. Visitor experience** — Feels anticipation.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “countdown” or browse **Interactive components → Time**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Updates not announced every second; accessible text “3 days left”. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Correct across time zones
- [ ] Ended state
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Number ticker
<a id="number-ticker"></a>

![Number ticker — wireframe illustration](../wireframes/elements/number-ticker.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `number-ticker` |
| Category | 9. Interactive components › Time |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 4 |

**B. Purpose** — Odometer-style rolling digits for a number (e.g. streams count) when it enters view.

Use cases: Milestone numbers. · Typical pages: Home, about.

Related: [Animated counter](#animated-counter).

**C. Default appearance** — Digits roll vertically to the final value.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Number | Yes | — | Owner-entered |
| Prefix/suffix | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Duration
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — On view.

**H. Visitor experience** — Sees a lively number.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “number ticker” or browse **Interactive components → Time**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Final value in aria-label. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Owner-entered. Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Final value exact
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Carousel controls
<a id="carousel-controls"></a>

![Carousel controls — wireframe illustration](../wireframes/elements/carousel-controls.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `carousel-controls` |
| Category | 9. Interactive components › Controls |
| Type | Nested/attached element |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Standalone arrows/dots/progress that control a linked carousel (custom placement).

Use cases: Arrows in a section header. · Typical pages: All.

Related: [Image carousel](#image-carousel).

**C. Default appearance** — Arrow buttons and/or dots.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target carousel | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Type (arrows/dots/fraction/progress)
- Style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Controls target.

**H. Visitor experience** — Navigates slides.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “carousel controls” or browse **Interactive components → Controls**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Labelled buttons. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Only targets carousels on the same page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Content reveal
<a id="content-reveal"></a>

![Content reveal — wireframe illustration](../wireframes/elements/content-reveal.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `content-reveal` |
| Category | 9. Interactive components › Disclosure |
| Type | Container |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Hides content behind a “Reveal” button (spoilers, lyrics, extra details).

Use cases: Long credits. · Typical pages: Articles, projects.

Related: [Expandable text](#expandable-text).

**C. Default appearance** — Blurred preview with a centred button.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |
| Button label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Blur strength
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Any elements.

**G. Interactions** — Click reveals.

**H. Visitor experience** — Chooses to see more.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “content reveal” or browse **Interactive components → Disclosure**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Disclosure semantics. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Content in DOM
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Expandable panel
<a id="expandable-panel"></a>

![Expandable panel — wireframe illustration](../wireframes/elements/expandable-panel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `expandable-panel` |
| Category | 9. Interactive components › Disclosure |
| Type | Container |
| Renderer family | `disclosure` |
| Delivery | Phase 3 |

**B. Purpose** — A single collapsible region with a header (one-item accordion with richer header).

Use cases: “Technical rider”; Extra policies. · Typical pages: Press kit, services.

Related: [Accordion](#accordion).

**C. Default appearance** — Bordered panel with title + icon; expands.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Title | Yes | — | Owner-entered |
| Content | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Default open
- Style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Any elements.

**G. Interactions** — Toggle.

**H. Visitor experience** — Opens on demand.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “expandable panel” or browse **Interactive components → Disclosure**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — <details>/<summary>. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Remembers no state (fresh each visit)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Multi-step interface
<a id="multi-step-interface"></a>

![Multi-step interface — wireframe illustration](../wireframes/elements/multi-step-interface.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `multi-step-interface` |
| Category | 9. Interactive components › Progress |
| Type | Container |
| Renderer family | `interactive` |
| Delivery | Phase 4 |

**B. Purpose** — Guided wizard of screens (quiz: “Which service do you need?” → recommendation).

Use cases: Service finder quiz. · Typical pages: Services.

Related: [Multi-step form](#multi-step-form), [Step indicator](#step-indicator).

**C. Default appearance** — Card with step indicator, question, options, Next/Back.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Steps (question, options → next step or result) | Yes | Yes | Owner-entered |
| Results (content + CTA) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Show progress
- Restart
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Step panels.

**G. Interactions** — Option choice moves to next step.

**H. Visitor experience** — Gets a tailored recommendation.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “multi-step interface” or browse **Interactive components → Progress**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Focus moves to each new step heading. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — No personal data collected unless a form step is added. Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Branching logic follows configured paths
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Scroll-triggered content
<a id="scroll-triggered-content"></a>

![Scroll-triggered content — wireframe illustration](../wireframes/elements/scroll-triggered-content.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `scroll-triggered-content` |
| Category | 9. Interactive components › Motion |
| Type | Container |
| Renderer family | `interactive` |
| Delivery | Phase 3 |

**B. Purpose** — Container whose children animate in when scrolled into view (generic entrance wrapper).

Use cases: Section entrances. · Typical pages: All.

Related: [Scroll animation](#scroll-animation).

**C. Default appearance** — Children start hidden/offset and animate to place.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Effect
- Stagger
- Threshold
- Once/every time
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — Any elements.

**G. Interactions** — IntersectionObserver.

**H. Visitor experience** — Sees content arrive smoothly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “scroll-triggered content” or browse **Interactive components → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Content visible without JS; reduced motion disables. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Visible without JavaScript
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Interactive comparison
<a id="interactive-comparison"></a>

![Interactive comparison — wireframe illustration](../wireframes/elements/interactive-comparison.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `interactive-comparison` |
| Category | 9. Interactive components › Choosers |
| Type | Element |
| Renderer family | `interactive` |
| Delivery | Phase 4 |

**B. Purpose** — Choose two options from dropdowns to compare their attributes side by side.

Use cases: Compare two services or memberships. · Typical pages: Services.

Related: [Comparison table](#comparison-table), [Service comparison](#service-comparison).

**C. Default appearance** — Two selects on top, aligned attribute rows below.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items (name, attributes) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Attributes shown
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — None.

**G. Interactions** — Selection updates columns.

**H. Visitor experience** — Compares exactly what they care about.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “interactive comparison” or browse **Interactive components → Choosers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Table updates announced. Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Works with bound service records
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Repeater component
<a id="repeater"></a>

![Repeater component — wireframe illustration](../wireframes/elements/repeater.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `repeater` |
| Category | 9. Interactive components › Data |
| Type | Container |
| Renderer family | `repeater` |
| Delivery | Phase 3 |

**B. Purpose** — Repeats a designed template for each row of a list (manual rows or a data source).

Use cases: Custom lists of anything (credits, equipment, perks). · Typical pages: All.

Related: [Dynamic content list](#dynamic-content-list).

**C. Default appearance** — Template rendered N times in a grid/list layout.

Category defaults: Neutral surfaces (white, light grey #f6f7fa dividers), accent colour for the active state, 10 px radius.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Rows (fields defined by the template) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Layout (list/grid)
- Columns
- Gap
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Interactive category.

**F. Children / nesting** — One template (any elements with bound fields).

**G. Interactions** — None.

**H. Visitor experience** — Sees consistent repeated items.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “repeater component” or browse **Interactive components → Data**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Design the first item; mark fields as “row fields”; add rows in a table editor.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Triggers highlight with the accent tint. |
| Selected | Editor: outline; panels/items are children in the navigator and can be opened in the canvas for editing (“Show panel 2”). |
| Empty | Requires at least one item; editor blocks deleting the last item. |
| Loading | Only for data-driven types. |
| Error | Script failure degrades to static content (all panels visible). |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tabs may switch to an accordion (setting, default on); hover-only interactions become tap. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Follows WAI-ARIA Authoring Practices for the pattern (tabs, accordion, disclosure, dialog, tooltip, listbox, slider); full keyboard support; focus management on open/close. Motion: Open/close height or opacity transitions 200 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Static unless stated. Progressive enhancement: content is in the HTML, a small shared script adds behaviour.

Element-specific tests:
- [ ] Changing the template updates all rows
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
