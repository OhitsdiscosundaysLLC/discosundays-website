# 16. Data and information

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 21 element records · generated 2026-12-07

Category defaults — appearance: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Statistics](#statistics) | Numbers | Element | P2 |
| [Animated counter](#animated-counter) | Numbers | Element | P3 |
| [Number grid](#number-grid) | Numbers | Element | P4 |
| [Progress bar](#progress-indicator) | Progress | Element | P3 |
| [Progress ring](#progress-ring) | Progress | Element | P4 |
| [Comparison table](#comparison-table) | Tables | Element | P2 |
| [Pricing table](#pricing-table) | Tables | Element | P2 |
| [Feature comparison](#feature-comparison) | Tables | Element | P4 |
| [Data table](#data-table) | Tables | Element | P3 |
| [Chart (bar / line / pie)](#chart) | Charts | Element | P4 |
| [Timeline](#timeline) | Sequences | Element | P3 |
| [Process steps](#process-steps) | Sequences | Element | P2 |
| [Milestones](#milestones) | Sequences | Element | P4 |
| [Schedule](#schedule) | Time | Element | P4 |
| [Event calendar](#event-calendar) | Time | Element | P5 |
| [Location display](#location-display) | Places | Element | P3 |
| [Map](#map) | Places | Element | P2 |
| [Opening hours](#opening-hours) | Places | Element | P2 |
| [Contact information](#contact-information) | Places | Element | P2 |
| [Address block](#address-block) | Places | Element | P2 |
| [Information panel](#information-panel) | Notices | Element | P2 |

---

### Statistics
<a id="statistics"></a>

![Statistics — wireframe illustration](../wireframes/elements/statistics.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `statistics` |
| Category | 16. Data and information › Numbers |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Row of key numbers with labels (owner-entered).

Use cases: Years in business, sessions, releases. · Typical pages: About, home.

Related: [Statistic card](#statistic-card), [Animated counter](#animated-counter), [Number grid](#number-grid).

**C. Default appearance** — 3–4 big numbers in a row with labels; dividers between.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Stats (number, prefix/suffix, label, source note) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Optional count-up.

**H. Visitor experience** — Grasps the scale of the studio.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “statistics” or browse **Data and information → Numbers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] No default numbers are inserted
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Animated counter
<a id="animated-counter"></a>

![Animated counter — wireframe illustration](../wireframes/elements/animated-counter.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `animated-counter` |
| Category | 16. Data and information › Numbers |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 3 |
| Also covers | Counter |

**B. Purpose** — A number that counts up to its value when visible.

Use cases: Milestones. · Typical pages: Home, about.

Related: [Number ticker](#number-ticker), [Statistics](#statistics).

**C. Default appearance** — Big number counting from 0 over 1.5 s with easing.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Number | Yes | — | Owner-entered |
| Prefix/suffix | — | — | Owner-entered |
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Duration
- Separator
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — On view, once.

**H. Visitor experience** — Sees a lively stat.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “animated counter” or browse **Data and information → Numbers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Final value in DOM/aria-label. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Ends exactly on value
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Number grid
<a id="number-grid"></a>

![Number grid — wireframe illustration](../wireframes/elements/number-grid.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `number-grid` |
| Category | 16. Data and information › Numbers |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 4 |
| Also covers | Counter grid |

**B. Purpose** — Grid of statistic cards (2×2, 3×2) for many figures.

Use cases: Impact pages. · Typical pages: About.

Related: [Statistics](#statistics).

**C. Default appearance** — Grid of tinted cards with numbers.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Stats | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Columns
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Stat items.

**G. Interactions** — Count-up.

**H. Visitor experience** — Scans many numbers.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “number grid” or browse **Data and information → Numbers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Columns 3/2/1
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Progress bar
<a id="progress-indicator"></a>

![Progress bar — wireframe illustration](../wireframes/elements/progress-indicator.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `progress-indicator` |
| Category | 16. Data and information › Progress |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 3 |
| Also covers | Progress indicator, Progress bar (interactive) |

**B. Purpose** — Horizontal bar showing a percentage (skills, goals, campaign progress).

Use cases: Fundraising goal; Album production progress. · Typical pages: About, events.

Related: [Progress ring](#progress-ring).

**C. Default appearance** — Label + % on top, 8 px rounded bar.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Value | Yes | — | Owner-entered |
| Max | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Height
- Striped/animated
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Fill animates on view.

**H. Visitor experience** — Sees progress.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “progress bar” or browse **Data and information → Progress**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — role=progressbar with aria-valuenow. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Value clamped 0–max
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Progress ring
<a id="progress-ring"></a>

![Progress ring — wireframe illustration](../wireframes/elements/progress-ring.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `progress-ring` |
| Category | 16. Data and information › Progress |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 4 |
| Also covers | Circular progress |

**B. Purpose** — Circular progress with the percentage in the centre.

Use cases: Skill levels; Goal completion. · Typical pages: About.

Related: [Progress bar](#progress-indicator).

**C. Default appearance** — 96 px ring, accent stroke, % centred.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Value | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Size
- Thickness
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Animates on view.

**H. Visitor experience** — Sees a visual percentage.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “progress ring” or browse **Data and information → Progress**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — progressbar role; value text. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Value text visible
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Comparison table
<a id="comparison-table"></a>

![Comparison table — wireframe illustration](../wireframes/elements/comparison-table.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `comparison-table` |
| Category | 16. Data and information › Tables |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Feature matrix comparing options (ticks, crosses, text).

Use cases: Packages compared. · Typical pages: Services.

Related: [Feature comparison](#feature-comparison), [Pricing table](#pricing-table), [Service comparison](#service-comparison).

**C. Default appearance** — Sticky header row, ✓/✕ icons, highlighted column option.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Columns | Yes | Yes | Owner-entered |
| Rows | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Highlight column
- Sticky header
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Optional CTA row.

**H. Visitor experience** — Compares features easily.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “comparison table” or browse **Data and information → Tables**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real table; icons have text alternatives (“Included”). Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Mobile: horizontal scroll with sticky first column
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Pricing table
<a id="pricing-table"></a>

![Pricing table — wireframe illustration](../wireframes/elements/pricing-table.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `pricing-table` |
| Category | 16. Data and information › Tables |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Side-by-side pricing cards for packages/memberships.

Use cases: Studio packages; Memberships. · Typical pages: Services.

Related: [Pricing card](#pricing-card), [Membership comparison](#membership-comparison).

**C. Default appearance** — 2–4 pricing cards in a row, middle highlighted.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Plans (pricing cards) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Highlighted plan
- Toggle (monthly/yearly)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Pricing cards.

**G. Interactions** — CTAs.

**H. Visitor experience** — Chooses a plan.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “pricing table” or browse **Data and information → Tables**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Display prices; plans linked to services show Square mismatch warnings in the editor. Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Becomes a swipe row on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Feature comparison
<a id="feature-comparison"></a>

![Feature comparison — wireframe illustration](../wireframes/elements/feature-comparison.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `feature-comparison` |
| Category | 16. Data and information › Tables |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 4 |

**B. Purpose** — Grouped feature comparison with expandable categories (for detailed packages).

Use cases: Detailed membership comparison. · Typical pages: Services.

Related: [Comparison table](#comparison-table).

**C. Default appearance** — Grouped rows with group headers collapsible.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Groups (rows) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Expand groups.

**H. Visitor experience** — Digs into details.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “feature comparison” or browse **Data and information → Tables**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Group headers are buttons; table semantics kept. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Groups collapsible
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Data table
<a id="data-table"></a>

![Data table — wireframe illustration](../wireframes/elements/data-table.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `data-table` |
| Category | 16. Data and information › Tables |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 3 |

**B. Purpose** — General table with sorting (rates, schedules, equipment lists).

Use cases: Gear list; Rate card. · Typical pages: Services, press kit.

Related: [Comparison table](#comparison-table).

**C. Default appearance** — Zebra rows, header bold, sortable columns.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Columns | Yes | Yes | Owner-entered |
| Rows | Yes | Yes | Owner-entered |
| Caption | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Sortable columns
- Search box
- CSV import
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Sort; search.

**H. Visitor experience** — Finds information.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “data table” or browse **Data and information → Tables**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — <caption>, th scope, aria-sort. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] CSV import keeps data types
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Chart (bar / line / pie)
<a id="chart"></a>

![Chart (bar / line / pie) — wireframe illustration](../wireframes/elements/chart.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `chart` |
| Category | 16. Data and information › Charts |
| Type | Element |
| Renderer family | `chart` |
| Delivery | Phase 4 |
| Also covers | Bar chart, Line chart, Pie chart |

**B. Purpose** — Owner-data chart rendered as SVG (bar, line, pie/donut) with a data table alternative.

Use cases: Streaming growth; Session hours by month. · Typical pages: About, press kit.

Related: [Statistics](#statistics).

**C. Default appearance** — Clean SVG chart in brand colours, labelled axes, legend when > 1 series.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Type | Yes | — | Owner-entered |
| Data rows | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Units | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Series colours
- Axis options
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Hover tooltips.

**H. Visitor experience** — Understands trends.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “chart (bar / line / pie)” or browse **Data and information → Charts**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Text summary + data table toggle. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] SVG renders server-side; table alternative present
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Timeline
<a id="timeline"></a>

![Timeline — wireframe illustration](../wireframes/elements/timeline.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `timeline` |
| Category | 16. Data and information › Sequences |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 3 |

**B. Purpose** — Vertical list of dated milestones.

Use cases: Studio history; Artist journey. · Typical pages: About.

Related: [Interactive timeline](#interactive-timeline), [Milestones](#milestones), [Timeline gallery](#timeline-gallery).

**C. Default appearance** — Vertical line, dot per entry, date bold, text; alternating sides on desktop.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Entries (date, title, text, image) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Alternate sides
- Line style
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Entries.

**G. Interactions** — Entrance per entry.

**H. Visitor experience** — Follows a story over time.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “timeline” or browse **Data and information → Sequences**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Ordered list. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Sorted by date option
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Process steps
<a id="process-steps"></a>

![Process steps — wireframe illustration](../wireframes/elements/process-steps.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `process-steps` |
| Category | 16. Data and information › Sequences |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |
| Also covers | Process diagram |

**B. Purpose** — Numbered steps explaining a process (how booking works).

Use cases: Book → Record → Mix → Release. · Typical pages: Services, home.

Related: [Step indicator](#step-indicator), [Numbered list](#numbered-list).

**C. Default appearance** — 3–5 steps in a row with numbers/icons, connecting line; stacks on mobile.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Steps (title, text, icon) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Numbered/icon
- Connector
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Steps.

**G. Interactions** — None.

**H. Visitor experience** — Understands what happens next.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “process steps” or browse **Data and information → Sequences**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Ordered list. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Connector hidden when stacked
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Milestones
<a id="milestones"></a>

![Milestones — wireframe illustration](../wireframes/elements/milestones.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `milestones` |
| Category | 16. Data and information › Sequences |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 4 |

**B. Purpose** — Highlighted achievements with year and icon (awards, releases, firsts).

Use cases: About page. · Typical pages: About.

Related: [Timeline](#timeline), [Awards and recognition](#awards-recognition).

**C. Default appearance** — Cards with year badge, icon, title.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Milestones | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Items.

**G. Interactions** — None.

**H. Visitor experience** — Sees achievements.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “milestones” or browse **Data and information → Sequences**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Owner-entered only
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Schedule
<a id="schedule"></a>

![Schedule — wireframe illustration](../wireframes/elements/schedule.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `schedule` |
| Category | 16. Data and information › Time |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 4 |

**B. Purpose** — Day/time schedule (workshop schedule, event line-up).

Use cases: Event line-up; Weekly programs. · Typical pages: Events.

Related: [Event calendar](#event-calendar), [Opening hours](#opening-hours).

**C. Default appearance** — Time column + items, grouped by day tabs.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Days (slots: time, title, host) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Group by day
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Slots.

**G. Interactions** — Day tabs.

**H. Visitor experience** — Plans their time.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “schedule” or browse **Data and information → Time**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Table with time headers. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Times shown in venue time zone
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Event calendar
<a id="event-calendar"></a>

![Event calendar — wireframe illustration](../wireframes/elements/event-calendar.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `event-calendar` |
| Category | 16. Data and information › Time |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Month view of events with list fallback.

Use cases: Events page. · Typical pages: Events.

Related: Upcoming events (section), [Schedule](#schedule).

**C. Default appearance** — Month grid with event dots; list view toggle; mobile defaults to list.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Events source | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Default view
- Week start
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Navigate months; click event.

**H. Visitor experience** — Sees what’s on.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “event calendar” or browse **Data and information → Time**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Grid with proper labels; list view is the accessible default for screen readers. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Event records (new); optional iCal feed import. Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] List view on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Location display
<a id="location-display"></a>

![Location display — wireframe illustration](../wireframes/elements/location-display.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `location-display` |
| Category | 16. Data and information › Places |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 3 |

**B. Purpose** — Address + neighbourhood description + directions/parking notes.

Use cases: Contact page. · Typical pages: Contact.

Related: [Map](#map), [Address block](#address-block), [Location card](#location-card).

**C. Default appearance** — Heading, address, directions notes, “Open in Maps”.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Location | — | — | Bound to site data |
| Directions notes | — | — | Owner-entered |
| Parking | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Data (table editor in the panel)
- Number format/units
- Colours (tokens)
- Labels
- Animation on view
- Mobile mode
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Maps link.

**H. Visitor experience** — Knows how to get there.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “location display” or browse **Data and information → Places**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Uses business address
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Map
<a id="map"></a>

![Map — wireframe illustration](../wireframes/elements/map.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `map` |
| Category | 16. Data and information › Places |
| Type | Element |
| Renderer family | `map` |
| Delivery | Phase 2 — first builder release |
| Also covers | Interactive map |

**B. Purpose** — Shows the studio location: static map image by default, interactive Google map after click (consent).

Use cases: Contact page. · Typical pages: Contact, events.

Related: [Location card](#location-card).

**C. Default appearance** — Map 16:9 with pin; “Load interactive map” overlay.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Address/coordinates | Yes | — | Bound to site data |
| Zoom | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Height
- Style
- Interactive after click
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Click loads Google Maps embed (allowlisted).

**H. Visitor experience** — Sees where the studio is.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “map” or browse **Data and information → Places**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Address also as text; iframe titled. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Google Maps embed (no API key needed for basic embeds); no tracking before click. Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] No Google requests before click
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Opening hours
<a id="opening-hours"></a>

![Opening hours — wireframe illustration](../wireframes/elements/opening-hours.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `opening-hours` |
| Category | 16. Data and information › Places |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Weekly hours with today highlighted and “Open now/Closed”.

Use cases: Contact, footer. · Typical pages: Contact.

Related: [Contact information](#contact-information).

**C. Default appearance** — Day/hours list, today bold, status chip.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Hours (business settings) | — | — | Bound to site data |
| Special closures | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Format 12/24 h
- Show status
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Live status in studio time zone.

**H. Visitor experience** — Knows when to visit or call.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “opening hours” or browse **Data and information → Places**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Table/description list. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Business settings; also used in LocalBusiness JSON-LD. Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Status correct in America/New_York (studio time zone) regardless of visitor zone
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Contact information
<a id="contact-information"></a>

![Contact information — wireframe illustration](../wireframes/elements/contact-information.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `contact-information` |
| Category | 16. Data and information › Places |
| Type | Element |
| Renderer family | `list` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Phone, email, address and social in one block from business settings.

Use cases: Contact page, footer. · Typical pages: Contact, footer.

Related: [Contact card](#contact-card), [Address block](#address-block).

**C. Default appearance** — Icon list.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields shown | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Layout
- Icons
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — tel/mailto/maps.

**H. Visitor experience** — Contacts the studio.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “contact information” or browse **Data and information → Places**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] One edit updates everywhere
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Address block
<a id="address-block"></a>

![Address block — wireframe illustration](../wireframes/elements/address-block.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `address-block` |
| Category | 16. Data and information › Places |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Formatted postal address.

Use cases: Footer, contact. · Typical pages: Footer.

Related: [Contact information](#contact-information).

**C. Default appearance** — Multi-line address.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Address | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Show map link
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — None.

**G. Interactions** — Map link.

**H. Visitor experience** — Reads the address.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “address block” or browse **Data and information → Places**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — <address>. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Matches LocalBusiness schema
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Information panel
<a id="information-panel"></a>

![Information panel — wireframe illustration](../wireframes/elements/information-panel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `information-panel` |
| Category | 16. Data and information › Notices |
| Type | Element |
| Renderer family | `data` |
| Delivery | Phase 2 — first builder release |
| Also covers | Alert, Notification (static) |

**B. Purpose** — Highlighted note (info/success/warning) for important details.

Use cases: “Please arrive 10 minutes early”. · Typical pages: Services, policies.

Related: [Box](#box).

**C. Default appearance** — Tinted box with icon and text; variants info/success/warning/neutral.

Category defaults: Clean information design: large numbers in the heading font, labels in body text, accent highlights.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |
| Title | — | — | Owner-entered |
| Variant | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant
- Icon
- Dismissible
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Data category.

**F. Children / nesting** — Text, links.

**G. Interactions** — Optional dismiss.

**H. Visitor experience** — Notices important info.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “information panel” or browse **Data and information → Notices**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Rows/points highlight; tooltips on charts. |
| Selected | Editor: outline; data edited in a spreadsheet-like table in the panel. |
| Empty | Editor: sample-free empty state “Add your first row” (no fake numbers inserted). |
| Loading | None for static data. |
| Error | Invalid numbers rejected at input. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Tables scroll horizontally with a sticky first column or switch to stacked cards (setting); charts keep aspect ratio and simplify labels. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — role=note (static); not a live alert. Real <table> with <th scope>; charts have a text summary and an accessible data table alternative; colour is never the only encoding. Motion: Counters count up once when visible; chart bars grow. Reduced motion: final values shown.

**M. Data, integrations and acceptance** — Owner-entered data only. The editor never invents statistics; numbers that claim business results must be entered by the owner. Opening hours/address come from global business settings.

Element-specific tests:
- [ ] Variants meet contrast
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
