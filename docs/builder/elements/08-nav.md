# 8. Navigation

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 24 element records · generated 2026-12-07

Category defaults — appearance: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Header](#header) | Headers | Section-level element | P2 |
| [Main navigation](#main-navigation) | Menus | Element | P2 |
| [Transparent header](#transparent-header) | Headers | Section-level element | P3 |
| [Sticky header](#sticky-header) | Headers | Section-level element | P2 |
| [Fixed header](#fixed-header) | Headers | Section-level element | P4 |
| [Minimal header](#minimal-header) | Headers | Section-level element | P3 |
| [Mega menu](#mega-menu) | Menus | Element | P4 |
| [Dropdown menu](#dropdown-menu) | Menus | Element | P2 |
| [Multi-level menu](#multi-level-menu) | Menus | Element | P4 |
| [Mobile navigation](#mobile-navigation) | Mobile | Element | P2 |
| [Mobile drawer](#mobile-drawer) | Mobile | Element | P2 |
| [Full-screen navigation](#full-screen-navigation) | Mobile | Element | P4 |
| [Sidebar navigation](#sidebar-navigation) | Menus | Element | P4 |
| [Breadcrumbs](#breadcrumbs) | Wayfinding | Element | P2 |
| [Pagination](#pagination) | Wayfinding | Element | P2 |
| [Tab navigation (page tabs)](#tab-navigation) | Wayfinding | Element | P3 |
| [Anchor navigation](#anchor-navigation) | Wayfinding | Element | P3 |
| [Footer navigation](#footer-navigation) | Footers | Element | P2 |
| [Social navigation](#social-navigation) | Menus | Element | P2 |
| [Floating navigation](#floating-navigation) | Menus | Element | P4 |
| [Section navigation (dots)](#section-navigation) | Wayfinding | Element | P4 |
| [Search navigation](#search-navigation) | Search | Element | P3 |
| [Language selector](#language-selector) | Utility | Element | P2 |
| [Account navigation](#account-navigation) | Utility | Element | P5 |

---

### Header
<a id="header"></a>

![Header — wireframe illustration](../wireframes/elements/header.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `header` |
| Category | 8. Navigation › Headers |
| Type | Section-level element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The site header (logo, main menu, utility icons) — the existing shared header, editable as a global element.

Use cases: Every page. · Typical pages: Global.

Related: [Main navigation](#main-navigation), [Sticky header](#sticky-header).

**C. Default appearance** — Existing Disco Sundays header: logo left, menu centre/right, cart/search icons; white.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Logo | Yes | — | Owner-entered |
| Menu | Yes | — | Bound to site data |
| Utility items | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Variant (standard/transparent/minimal/centred)
- Sticky/fixed
- Height
- Background
- Mobile breakpoint
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Global slots.

**G. Interactions** — Menus, search, cart.

**H. Visitor experience** — Navigates the site.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “header” or browse **Navigation → Headers**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edited globally in Navigation & Footer (marked “Global · used on every page”); page-level overrides allowed (e.g. transparent on home).
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Global edit updates all pages after publish
- [ ] Page override affects only that page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Main navigation
<a id="main-navigation"></a>

![Main navigation — wireframe illustration](../wireframes/elements/main-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `main-navigation` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |
| Also covers | Horizontal menu |

**B. Purpose** — The primary menu bound to a managed menu.

Use cases: Header menu. · Typical pages: Global.

Related: [Dropdown menu](#dropdown-menu), [Mega menu](#mega-menu).

**C. Default appearance** — Uppercase items with 24 px gaps; active page highlighted (current behaviour).

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Menu | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Item spacing
- Typography
- Active style
- Dropdown behaviour
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Menu items (from the menu manager).

**G. Interactions** — Hover/click dropdowns.

**H. Visitor experience** — Finds sections of the site.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “main navigation” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Active item follows current page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Transparent header
<a id="transparent-header"></a>

![Transparent header — wireframe illustration](../wireframes/elements/transparent-header.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `transparent-header` |
| Category | 8. Navigation › Headers |
| Type | Section-level element |
| Renderer family | `nav` |
| Delivery | Phase 3 |

**B. Purpose** — Header variant overlaying the hero with transparent background that turns solid on scroll.

Use cases: Home page over a video hero. · Typical pages: Home, landing.

Related: [Header](#header), [Sticky header](#sticky-header).

**C. Default appearance** — White logo/menu over the hero; becomes white with dark text after 80 px scroll.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Light logo variant | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Switch point
- Overlay gradient
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Header slots.

**G. Interactions** — Scroll-based switch.

**H. Visitor experience** — Sees an immersive top of page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “transparent header” or browse **Navigation → Headers**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Contrast checked in both states. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Solid state after scroll
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Sticky header
<a id="sticky-header"></a>

![Sticky header — wireframe illustration](../wireframes/elements/sticky-header.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `sticky-header` |
| Category | 8. Navigation › Headers |
| Type | Section-level element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Header that stays at the top when scrolling (optionally hiding on scroll down, showing on scroll up).

Use cases: Long pages. · Typical pages: Global.

Related: [Fixed header](#fixed-header).

**C. Default appearance** — Shrinks to 60 px with a subtle shadow when stuck.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Hide on scroll down
- Shrink
- Shadow
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Header.

**G. Interactions** — Scroll.

**H. Visitor experience** — Always can navigate.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “sticky header” or browse **Navigation → Headers**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Anchor scroll offsets account for header height
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Fixed header
<a id="fixed-header"></a>

![Fixed header — wireframe illustration](../wireframes/elements/fixed-header.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `fixed-header` |
| Category | 8. Navigation › Headers |
| Type | Section-level element |
| Renderer family | `nav` |
| Delivery | Phase 4 |

**B. Purpose** — Header permanently fixed over content (content starts below it).

Use cases: App-like pages. · Typical pages: Landing.

Related: [Sticky header](#sticky-header).

**C. Default appearance** — position:fixed, body padding-top = header height.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Height
- Background
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Header.

**G. Interactions** — None.

**H. Visitor experience** — Navigation always visible.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “fixed header” or browse **Navigation → Headers**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] No content hidden under it
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Minimal header
<a id="minimal-header"></a>

![Minimal header — wireframe illustration](../wireframes/elements/minimal-header.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `minimal-header` |
| Category | 8. Navigation › Headers |
| Type | Section-level element |
| Renderer family | `nav` |
| Delivery | Phase 3 |

**B. Purpose** — Logo + one CTA only (for landing pages with focused conversion).

Use cases: Campaign landing pages. · Typical pages: Landing.

Related: [Header](#header).

**C. Default appearance** — Logo left, Book button right, no menu.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| CTA | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Show menu toggle
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Logo, button.

**G. Interactions** — CTA.

**H. Visitor experience** — Focuses on the offer.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “minimal header” or browse **Navigation → Headers**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Page-level override only
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Mega menu
<a id="mega-menu"></a>

![Mega menu — wireframe illustration](../wireframes/elements/mega-menu.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `mega-menu` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 4 |

**B. Purpose** — Large dropdown panel with columns of links, images and a featured CTA.

Use cases: Services menu with categories. · Typical pages: Global.

Related: [Dropdown menu](#dropdown-menu).

**C. Default appearance** — Full-width panel below the header: 3–4 link columns + feature card.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Columns (heading, links) | — | Yes | Owner-entered |
| Feature card | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Columns
- Open on hover/click
- Width
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Link columns, a card.

**G. Interactions** — Hover/click; Esc closes.

**H. Visitor experience** — Sees all options at once.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “mega menu” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Disclosure navigation pattern (not ARIA menu); focus order logical. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Keyboard can open, traverse, close
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Dropdown menu
<a id="dropdown-menu"></a>

![Dropdown menu — wireframe illustration](../wireframes/elements/dropdown-menu.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `dropdown-menu` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Submenu under a top-level item (exists today).

Use cases: Services submenu. · Typical pages: Global.

Related: [Multi-level menu](#multi-level-menu).

**C. Default appearance** — White panel, 1 px border, items 12 px padding.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Open on hover/click
- Alignment
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Menu items.

**G. Interactions** — Hover/click.

**H. Visitor experience** — Reaches sub-pages.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “dropdown menu” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Opens with Enter/Space; Esc closes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Multi-level menu
<a id="multi-level-menu"></a>

![Multi-level menu — wireframe illustration](../wireframes/elements/multi-level-menu.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `multi-level-menu` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 4 |

**B. Purpose** — Menus nested 3 levels deep (flyouts).

Use cases: Large catalogues. · Typical pages: Global.

Related: [Dropdown menu](#dropdown-menu).

**C. Default appearance** — Second-level panel with flyout third level to the right.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items (3 levels) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Flyout direction
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Menu items.

**G. Interactions** — Hover/click/keys.

**H. Visitor experience** — Navigates deep structures.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “multi-level menu” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Max 3 levels enforced. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Fourth level refused
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Mobile navigation
<a id="mobile-navigation"></a>

![Mobile navigation — wireframe illustration](../wireframes/elements/mobile-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `mobile-navigation` |
| Category | 8. Navigation › Mobile |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The hamburger menu used below the mobile breakpoint (exists today).

Use cases: All pages on phones. · Typical pages: Global.

Related: [Mobile drawer](#mobile-drawer), [Full-screen navigation](#full-screen-navigation).

**C. Default appearance** — Hamburger button; opens the drawer.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Menu | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Breakpoint
- Drawer style (side/full-screen)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Menu.

**G. Interactions** — Toggle.

**H. Visitor experience** — Navigates on a phone.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “mobile navigation” or browse **Navigation → Mobile**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Body scroll locked while open
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Mobile drawer
<a id="mobile-drawer"></a>

![Mobile drawer — wireframe illustration](../wireframes/elements/mobile-drawer.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `mobile-drawer` |
| Category | 8. Navigation › Mobile |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Side panel containing the menu, social links and contact on mobile.

Use cases: Mobile menu. · Typical pages: Global.

**C. Default appearance** — Slides from left, 85% width, accordion submenus.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Menu | Yes | — | Bound to site data |
| Extra content (slot) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Side
- Width
- Overlay
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Menu + extras.

**G. Interactions** — Swipe/close/Esc.

**H. Visitor experience** — Uses a familiar mobile menu.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “mobile drawer” or browse **Navigation → Mobile**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Dialog with focus trap. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Focus trapped; Esc closes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full-screen navigation
<a id="full-screen-navigation"></a>

![Full-screen navigation — wireframe illustration](../wireframes/elements/full-screen-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-screen-navigation` |
| Category | 8. Navigation › Mobile |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 4 |

**B. Purpose** — Overlay menu covering the whole screen with large type (stylish alternative).

Use cases: Brand-forward menus. · Typical pages: Global.

Related: [Mobile drawer](#mobile-drawer).

**C. Default appearance** — Black overlay, large white items, staggered fade-in.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Menu | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Background
- Typography
- Animation
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Menu.

**G. Interactions** — Toggle.

**H. Visitor experience** — Enjoys a bold menu.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full-screen navigation” or browse **Navigation → Mobile**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Dialog pattern. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Reduced motion: no stagger
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Sidebar navigation
<a id="sidebar-navigation"></a>

![Sidebar navigation — wireframe illustration](../wireframes/elements/sidebar-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `sidebar-navigation` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 4 |
| Also covers | Vertical navigation, Vertical menu |

**B. Purpose** — Vertical list of links in a side column (e.g. for policy pages or long guides).

Use cases: Policies; Documentation-like pages. · Typical pages: Policies.

Related: [Section navigation (dots)](#section-navigation).

**C. Default appearance** — Stacked links, active one with accent bar; sticky optional.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Menu*@ or links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Sticky
- Active style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Links.

**G. Interactions** — Links.

**H. Visitor experience** — Navigates within a section.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “sidebar navigation” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Collapses to a select on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Breadcrumbs
<a id="breadcrumbs"></a>

![Breadcrumbs — wireframe illustration](../wireframes/elements/breadcrumbs.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `breadcrumbs` |
| Category | 8. Navigation › Wayfinding |
| Type | Element |
| Renderer family | `breadcrumbs` |
| Delivery | Phase 2 — first builder release |
| Also covers | Breadcrumb navigation |

**B. Purpose** — Shows the path to the current page (Home › Services › Mixing).

Use cases: Service and article pages. · Typical pages: Services, blog, products.

**C. Default appearance** — Small text links separated by ›, current page not linked.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Auto from URL / manual items | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Separator
- Show home
- Emit BreadcrumbList structured data
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — None.

**G. Interactions** — Links.

**H. Visitor experience** — Knows where they are.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “breadcrumbs” or browse **Navigation → Wayfinding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label="Breadcrumb"> + aria-current. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Structured data valid
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Pagination
<a id="pagination"></a>

![Pagination — wireframe illustration](../wireframes/elements/pagination.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `pagination` |
| Category | 8. Navigation › Wayfinding |
| Type | Element |
| Renderer family | `pagination` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Page number navigation for lists (blog, galleries, products).

Use cases: Blog listing. · Typical pages: Blog, gallery, shop.

Related: [Load-more button](#load-more-button).

**C. Default appearance** — ‹ 1 2 3 … 8 ›, current page filled accent.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to a list element | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Show first/last
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — None.

**G. Interactions** — Links with ?page=n.

**H. Visitor experience** — Moves through pages.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “pagination” or browse **Navigation → Wayfinding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label="Pagination">, aria-current="page". <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] rel=prev/next and canonical per page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Tab navigation (page tabs)
<a id="tab-navigation"></a>

![Tab navigation (page tabs) — wireframe illustration](../wireframes/elements/tab-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `tab-navigation` |
| Category | 8. Navigation › Wayfinding |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 3 |

**B. Purpose** — Row of tab-styled links between related pages (Recording / Mixing / Mastering).

Use cases: Related service pages. · Typical pages: Services.

Related: [Tabs](#tabs).

**C. Default appearance** — Tabs with underline on active page.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Links | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Scroll on mobile
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Links.

**G. Interactions** — Navigates pages (not in-page tabs).

**H. Visitor experience** — Switches between related pages.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “tab navigation (page tabs)” or browse **Navigation → Wayfinding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Links with aria-current (not role=tab). <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Active tab = current page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Anchor navigation
<a id="anchor-navigation"></a>

![Anchor navigation — wireframe illustration](../wireframes/elements/anchor-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `anchor-navigation` |
| Category | 8. Navigation › Wayfinding |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 3 |

**B. Purpose** — In-page links to sections, highlighting the section in view (scrollspy).

Use cases: Long service pages. · Typical pages: Services, about.

Related: [Section navigation (dots)](#section-navigation), [Table of contents](#table-of-contents).

**C. Default appearance** — Horizontal pill bar, sticky under the header.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Sections (auto from anchors) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Sticky
- Style
- Offset
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Links.

**G. Interactions** — Smooth scroll; active state follows scroll.

**H. Visitor experience** — Jumps around a long page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “anchor navigation” or browse **Navigation → Wayfinding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Active pill updates on scroll
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Footer navigation
<a id="footer-navigation"></a>

![Footer navigation — wireframe illustration](../wireframes/elements/footer-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `footer-navigation` |
| Category | 8. Navigation › Footers |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Footer link columns (exists today), managed in Navigation & Footer.

Use cases: Footer. · Typical pages: Global.

Related: Standard footer (section).

**C. Default appearance** — Columns of links under headings.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Menus | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Columns
- Typography
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Links.

**G. Interactions** — Links.

**H. Visitor experience** — Finds policies and info.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “footer navigation” or browse **Navigation → Footers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Per-language footer menus
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social navigation
<a id="social-navigation"></a>

![Social navigation — wireframe illustration](../wireframes/elements/social-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-navigation` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Row of social profile icons from global settings.

Use cases: Header/footer socials. · Typical pages: Global.

Related: [Social icon group](#social-icon-group).

**C. Default appearance** — Monochrome icons 24 px.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Profiles | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Size
- Colour
- Brand colours on hover
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — None.

**G. Interactions** — Links.

**H. Visitor experience** — Follows the brand.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social navigation” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Profiles from global settings
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Floating navigation
<a id="floating-navigation"></a>

![Floating navigation — wireframe illustration](../wireframes/elements/floating-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `floating-navigation` |
| Category | 8. Navigation › Menus |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 4 |

**B. Purpose** — A pill-shaped nav bar floating at the bottom/top of the viewport.

Use cases: Landing pages; Mobile quick actions. · Typical pages: Landing.

Related: [Fixed container](#fixed-container).

**C. Default appearance** — Centered pill with 3–5 icon+label items, shadow, blur background.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Position
- Show after scroll
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Links/buttons.

**G. Interactions** — Links.

**H. Visitor experience** — Has quick access to key pages.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “floating navigation” or browse **Navigation → Menus**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Does not cover page content
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Section navigation (dots)
<a id="section-navigation"></a>

![Section navigation (dots) — wireframe illustration](../wireframes/elements/section-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `section-navigation` |
| Category | 8. Navigation › Wayfinding |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 4 |

**B. Purpose** — Vertical dot indicators on the side showing which section is in view.

Use cases: Storytelling pages. · Typical pages: About, landing.

Related: [Anchor navigation](#anchor-navigation).

**C. Default appearance** — Dots right edge; active dot larger/accent; labels on hover.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Sections (auto) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Side
- Labels
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — None.

**G. Interactions** — Click to scroll.

**H. Visitor experience** — Tracks progress through sections.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “section navigation (dots)” or browse **Navigation → Wayfinding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Links with labels; hidden on mobile. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Hidden on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Search navigation
<a id="search-navigation"></a>

![Search navigation — wireframe illustration](../wireframes/elements/search-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `search-navigation` |
| Category | 8. Navigation › Search |
| Type | Element |
| Renderer family | `search` |
| Delivery | Phase 3 |

**B. Purpose** — Search icon in the header opening the site search (existing /search page or overlay).

Use cases: Header. · Typical pages: Global.

Related: [Search overlay](#search-overlay), [Search field](#search-field).

**C. Default appearance** — Magnifier icon; opens overlay/inline field.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Open mode (overlay/inline/page)
- Scope (pages, products, articles)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — None.

**G. Interactions** — Opens search.

**H. Visitor experience** — Searches the site.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “search navigation” or browse **Navigation → Search**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Existing /search page continues to work
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Language selector
<a id="language-selector"></a>

![Language selector — wireframe illustration](../wireframes/elements/language-selector.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `language-selector` |
| Category | 8. Navigation › Utility |
| Type | Element |
| Renderer family | `lang` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Switch between English and Spanish versions of the current page.

Use cases: Header/footer. · Typical pages: Global.

**C. Default appearance** — EN | ES text toggle or dropdown with flags off by default.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style (toggle/dropdown)
- Show flags
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates to the counterpart page (falls back to the language home if no translation).

**H. Visitor experience** — Reads in their language.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “language selector” or browse **Navigation → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — Links with hreflang and lang attributes. <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] Goes to /es counterpart
- [ ] Missing translation → /es home with notice
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Account navigation
<a id="account-navigation"></a>

![Account navigation — wireframe illustration](../wireframes/elements/account-navigation.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `account-navigation` |
| Category | 8. Navigation › Utility |
| Type | Element |
| Renderer family | `nav` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Customer account links (Shopify customer account, Square bookings) where those systems provide them.

Use cases: “My orders”, “My bookings” links. · Typical pages: Global.

**C. Default appearance** — Person icon with dropdown of external account links.

Category defaults: Matches the existing Disco Sundays header: logo left, uppercase menu items, black text on white, active item marked.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Icon
- Labels
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Navigation category.

**F. Children / nesting** — Links.

**G. Interactions** — Links to Shopify/Square account pages.

**H. Visitor experience** — Reaches their accounts.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “account navigation” or browse **Navigation → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Menu items underline / colour token; dropdowns open on hover (desktop) after 120 ms. |
| Selected | Editor: outline; menu items edited in the Navigation manager panel. |
| Empty | A menu with no items is not output. |
| Loading | None (server-rendered). |
| Error | Links to unpublished pages are flagged and hidden publicly. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Horizontal. |
| Laptop (1024–1279 px) | Horizontal; items may compress. |
| Tablet (750–1023 px) | Collapses to a hamburger below the configured breakpoint (default 990 px, as today). |
| Mobile (390–749 px) | Hamburger + drawer. |
| Small mobile (< 390 px) | Same; drawer is full width. |

**L. Accessibility and motion** — <nav aria-label>, current page aria-current="page", disclosure buttons with aria-expanded, Esc closes menus, focus returns to the trigger; skip-to-content link kept. Motion: Dropdown fade/slide 150 ms; drawer slide 250 ms. Reduced motion: instant.

**M. Data, integrations and acceptance** — No website login is created; links go to Shopify/Square-hosted account pages. Menus from the Navigation manager (per language).

Element-specific tests:
- [ ] No visitor accounts stored by the website
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
