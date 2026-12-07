# 11. Services and Square bookings

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 26 element records · generated 2026-12-07

Category defaults — appearance: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Service grid](#service-grid) | Listings | Element | P2 |
| [Service category](#service-category) | Listings | Element | P3 |
| [Featured service](#featured-service) | Highlights | Element | P2 |
| [Service comparison](#service-comparison) | Decision | Element | P3 |
| [Service detail](#service-detail) | Detail | Element | P3 |
| [Service pricing](#service-pricing) | Detail | Element | P2 |
| [Service package](#service-package) | Packages | Element | P3 |
| [Service variation selector](#service-variation-selector) | Booking | Element | P2 |
| [Service duration](#service-duration) | Detail | Element | P3 |
| [Service availability display](#service-availability) | Detail | Element | P4 |
| [Booking CTA](#booking-cta) | Booking | Element | P2 |
| [Booking link selector](#booking-link-selector) | Booking | Element | P3 |
| [Booking information panel](#booking-information-panel) | Booking | Element | P3 |
| [Service FAQ](#service-faq) | Detail | Element | P3 |
| [Related services](#related-services) | Listings | Element | P2 |
| [Service feature list](#service-feature-list) | Detail | Element | P2 |
| [Membership offer](#membership-offer) | Memberships | Element | P3 |
| [Membership comparison](#membership-comparison) | Memberships | Element | P3 |
| [Studio service showcase](#studio-service-showcase) | Highlights | Element | P3 |
| [Recording package](#recording-package) | Disco Sundays presets | Element | P3 |
| [Mixing package](#mixing-package) | Disco Sundays presets | Element | P3 |
| [Mastering package](#mastering-package) | Disco Sundays presets | Element | P3 |
| [Podcasting service](#podcasting-service) | Disco Sundays presets | Element | P3 |
| [Voice-over service](#voice-over-service) | Disco Sundays presets | Element | P3 |
| [Artist Development Program](#artist-development-program) | Disco Sundays presets | Element | P4 |
| [RAP Program information component](#rap-program-info) | Disco Sundays presets | Element | P4 |

---

### Service grid
<a id="service-grid"></a>

![Service grid — wireframe illustration](../wireframes/elements/service-grid.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-grid` |
| Category | 11. Services and Square bookings › Listings |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Grid of service cards from a category or a manual selection.

Use cases: Services page; Home. · Typical pages: Services, home.

Related: [Service card](#service-card), [Service category](#service-category).

**C. Default appearance** — 3/2/1 columns of service cards (existing style).

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Services (manual or category) | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Sort (manual/price/name)
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Service cards (generated).

**G. Interactions** — Book buttons; card links.

**H. Visitor experience** — Sees what the studio offers.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service grid” or browse **Services and Square bookings → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Hidden services excluded
- [ ] Featured first option
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service category
<a id="service-category"></a>

![Service category — wireframe illustration](../wireframes/elements/service-category.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-category` |
| Category | 11. Services and Square bookings › Listings |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — A titled group of services (e.g. “Production”, “Memberships”) with intro text.

Use cases: Grouped services page. · Typical pages: Services.

Related: [Service grid](#service-grid).

**C. Default appearance** — Category heading + description + service grid.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Category | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Generated cards.

**G. Interactions** — As grid.

**H. Visitor experience** — Browses a type of service.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service category” or browse **Services and Square bookings → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Service categories (managed in Services). Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Category rename updates headings
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Featured service
<a id="featured-service"></a>

![Featured service — wireframe illustration](../wireframes/elements/featured-service.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `featured-service` |
| Category | 11. Services and Square bookings › Highlights |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — One service promoted with a large image, description, price and Book button.

Use cases: Highlight Mixing on the home page. · Typical pages: Home, landing.

Related: [Service detail](#service-detail).

**C. Default appearance** — Split layout: image 55%, content 45% with eyebrow “Featured”.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |
| Custom headline | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Is encouraged to book a key service.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “featured service” or browse **Services and Square bookings → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Uses featured flag when “auto” chosen
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service comparison
<a id="service-comparison"></a>

![Service comparison — wireframe illustration](../wireframes/elements/service-comparison.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-comparison` |
| Category | 11. Services and Square bookings › Decision |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Table comparing 2–4 services across attributes (price, duration, deliverables).

Use cases: Mixing vs Mixing+Mastering. · Typical pages: Services.

Related: [Comparison table](#comparison-table), [Interactive comparison](#interactive-comparison).

**C. Default appearance** — Columns per service, rows per attribute, Book button per column.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Services | Yes | Yes | Bound to site data |
| Attribute rows | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Highlight column
- Mobile: stacked cards
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — Book per service.

**H. Visitor experience** — Chooses the right service.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service comparison” or browse **Services and Square bookings → Decision**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Real table with column headers. Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Mobile stacked mode
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service detail
<a id="service-detail"></a>

![Service detail — wireframe illustration](../wireframes/elements/service-detail.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-detail` |
| Category | 11. Services and Square bookings › Detail |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Full presentation of one service: gallery, description, options, price, duration, Book.

Use cases: Builder-made service pages. · Typical pages: Service pages.

Related: [Service variation selector](#service-variation-selector), [Service pricing](#service-pricing).

**C. Default appearance** — Like the existing product (service) page: gallery left, info + option selector + Book right.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields + optional extra content.

**G. Interactions** — Option selection updates price/destination; Book.

**H. Visitor experience** — Books the exact option.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service detail” or browse **Services and Square bookings → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Each option opens its own mapped Square destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service pricing
<a id="service-pricing"></a>

![Service pricing — wireframe illustration](../wireframes/elements/service-pricing.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-pricing` |
| Category | 11. Services and Square bookings › Detail |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |
| Also covers | Price display |

**B. Purpose** — Displays a service’s price or price range and duration, with a “price set on Square” note.

Use cases: Price lines on pages. · Typical pages: Services.

Related: [Pricing table](#pricing-table).

**C. Default appearance** — “From $60 · 1 hr” in heading font; optional small note.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |
| Format (exact/from/range/varies) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Show duration
- Note text
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Knows the cost.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service pricing” or browse **Services and Square bookings → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website display price (presentation). Admin shows the Square price beside it and warns on mismatch; never writes to Square. Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Mismatch warning when Square price differs
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service package
<a id="service-package"></a>

![Service package — wireframe illustration](../wireframes/elements/service-package.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-package` |
| Category | 11. Services and Square bookings › Packages |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Bundle presentation (e.g. 3 songs mixing + mastering) linked to one or more booking destinations.

Use cases: Packages. · Typical pages: Services.

Related: [Recording package](#recording-package), [Pricing card](#pricing-card).

**C. Default appearance** — Card: package name, included items list, price, Book.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Package name | Yes | — | Owner-entered |
| Included services | — | Yes | Bound to site data |
| Display price | Yes | — | Owner-entered |
| Booking destination | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Buys a bundle.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service package” or browse **Services and Square bookings → Packages**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Destination must exist in Square Booking Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service variation selector
<a id="service-variation-selector"></a>

![Service variation selector — wireframe illustration](../wireframes/elements/service-variation-selector.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-variation-selector` |
| Category | 11. Services and Square bookings › Booking |
| Type | Element |
| Renderer family | `booking` |
| Delivery | Phase 2 — first builder release |
| Also covers | Service variation, Booking option selector |

**B. Purpose** — Lets the visitor pick an option (length, room) which changes price and the exact Square destination.

Use cases: Recording Session 1–8 hours. · Typical pages: Service pages.

Related: [Service detail](#service-detail).

**C. Default appearance** — Pill buttons or select (existing variant picker style).

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style (pills/select)
- Show price per option
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — Selection updates Book destination.

**H. Visitor experience** — Chooses exactly what they want.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service variation selector” or browse **Services and Square bookings → Booking**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Radio group. Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Variation → destination mapping from the Square Booking Manager; unmapped variations show “Choose on Square” (service page, no preselected option) — never another service. Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Every option maps to its own destination
- [ ] Unmapped option never routes to another service
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service duration
<a id="service-duration"></a>

![Service duration — wireframe illustration](../wireframes/elements/service-duration.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-duration` |
| Category | 11. Services and Square bookings › Detail |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |
| Also covers | Duration display |

**B. Purpose** — Duration display (“1 hr”, “2–5 hours”) with clock icon.

Use cases: Cards, detail pages. · Typical pages: Services.

Related: [Service pricing](#service-pricing).

**C. Default appearance** — Icon + text.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Format
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Knows how long it takes.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service duration” or browse **Services and Square bookings → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website presentation duration, verified against Square in admin. Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Shows “verified” badge in admin when matching Square
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service availability display
<a id="service-availability"></a>

![Service availability display — wireframe illustration](../wireframes/elements/service-availability.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-availability` |
| Category | 11. Services and Square bookings › Detail |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 4 |
| Also covers | Availability indicator |

**B. Purpose** — Shows availability status (Available, Limited, Waitlist, Paused) set by the owner.

Use cases: Paused services; Limited slots. · Typical pages: Services.

**C. Default appearance** — Coloured dot + label.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Labels
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Knows whether they can book.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service availability display” or browse **Services and Square bookings → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Owner-set status. Live slot availability needs the Square Bookings API (token) — otherwise not shown. Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Never claims live availability without Square API data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Booking CTA
<a id="booking-cta"></a>

![Booking CTA — wireframe illustration](../wireframes/elements/booking-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `booking-cta` |
| Category | 11. Services and Square bookings › Booking |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Text block + Book button for a chosen service.

Use cases: “Ready to record? Book now”. · Typical pages: All.

Related: [Booking button](#booking-button), [Booking conversion block](#booking-conversion-block).

**C. Default appearance** — Heading, one line, primary Book button; inline or boxed.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Heading | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Service | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Variant (inline/box/band)
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Text, booking button.

**G. Interactions** — Book.

**H. Visitor experience** — Is invited to book.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “booking cta” or browse **Services and Square bookings → Booking**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Destination from central mapping
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Booking link selector
<a id="booking-link-selector"></a>

![Booking link selector — wireframe illustration](../wireframes/elements/booking-link-selector.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `booking-link-selector` |
| Category | 11. Services and Square bookings › Booking |
| Type | Element |
| Renderer family | `booking` |
| Delivery | Phase 3 |

**B. Purpose** — Visitor chooses among several booking destinations (e.g. “Book a 1, 2 or 3 hour session”).

Use cases: Choose session length. · Typical pages: Services.

Related: [Service variation selector](#service-variation-selector).

**C. Default appearance** — Row of option buttons each opening its destination.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Destinations (label, destination) | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — Each opens Square in a new tab.

**H. Visitor experience** — Picks and books.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “booking link selector” or browse **Services and Square bookings → Booking**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Each option uses its own destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Booking information panel
<a id="booking-information-panel"></a>

![Booking information panel — wireframe illustration](../wireframes/elements/booking-information-panel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `booking-information-panel` |
| Category | 11. Services and Square bookings › Booking |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — What to know before booking: cancellation policy, what to bring, location, payment on Square.

Use cases: Service pages. · Typical pages: Services.

Related: [Service FAQ](#service-faq).

**C. Default appearance** — Box with icon list and policy link.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |
| Policy link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Icon list.

**G. Interactions** — Links.

**H. Visitor experience** — Books with confidence.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “booking information panel” or browse **Services and Square bookings → Booking**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Policy link points to the refunds page by default
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service FAQ
<a id="service-faq"></a>

![Service FAQ — wireframe illustration](../wireframes/elements/service-faq.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-faq` |
| Category | 11. Services and Square bookings › Detail |
| Type | Element |
| Renderer family | `accordion` |
| Delivery | Phase 3 |

**B. Purpose** — FAQ accordion attached to a service record (shown on every page that shows that service).

Use cases: Mixing FAQs. · Typical pages: Services.

Related: [FAQ accordion](#faq-accordion).

**C. Default appearance** — FAQ accordion.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service (FAQs stored on the service) | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Emit FAQPage JSON-LD
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Q&A items.

**G. Interactions** — Toggle.

**H. Visitor experience** — Gets service answers.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service faq” or browse **Services and Square bookings → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Editing FAQ on the service updates all pages
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Related services
<a id="related-services"></a>

![Related services — wireframe illustration](../wireframes/elements/related-services.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `related-services` |
| Category | 11. Services and Square bookings › Listings |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Shows services related to the current one (existing recommendations, now editable).

Use cases: Bottom of service pages. · Typical pages: Services.

Related: [Related products](#related-products).

**C. Default appearance** — Row of 3–4 service cards titled “You may also like”.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Source: manual / automatic (same category) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Generated cards.

**G. Interactions** — Links/Book.

**H. Visitor experience** — Discovers complementary services.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “related services” or browse **Services and Square bookings → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Related-services settings (existing). Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Manual list overrides automatic
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service feature list
<a id="service-feature-list"></a>

![Service feature list — wireframe illustration](../wireframes/elements/service-feature-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-feature-list` |
| Category | 11. Services and Square bookings › Detail |
| Type | Element |
| Renderer family | `list` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Included items list for a service (ticks).

Use cases: “Includes: engineer, 2 revisions…”. · Typical pages: Services.

Related: [Icon list](#icon-list).

**C. Default appearance** — Tick icon list in 1–2 columns.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service*@ (features stored on service) or manual | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Columns
- Icon
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Knows what they get.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service feature list” or browse **Services and Square bookings → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Per language
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Membership offer
<a id="membership-offer"></a>

![Membership offer — wireframe illustration](../wireframes/elements/membership-offer.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `membership-offer` |
| Category | 11. Services and Square bookings › Memberships |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Promotional band for a membership with benefits and join CTA.

Use cases: Creator Membership promo. · Typical pages: Home, services.

Related: [Membership card](#membership-card), [Membership promotion](#membership-promotion).

**C. Default appearance** — Accent band: plan name, price/month, 3 benefits, Join button.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Membership | Yes | — | Bound to site data |
| Benefits | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Join (Square).

**H. Visitor experience** — Considers a membership.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “membership offer” or browse **Services and Square bookings → Memberships**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Join opens Square membership in new tab
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Membership comparison
<a id="membership-comparison"></a>

![Membership comparison — wireframe illustration](../wireframes/elements/membership-comparison.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `membership-comparison` |
| Category | 11. Services and Square bookings › Memberships |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Compare membership plans side by side.

Use cases: Choose Creator vs Unlimited. · Typical pages: Services.

Related: [Pricing table](#pricing-table), [Membership card](#membership-card).

**C. Default appearance** — Membership cards in a row with a feature matrix below.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Memberships | Yes | Yes | Bound to site data |
| Feature rows | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Highlight plan
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Generated cards + table.

**G. Interactions** — Join buttons.

**H. Visitor experience** — Picks the right plan.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “membership comparison” or browse **Services and Square bookings → Memberships**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Matrix stacks on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Studio service showcase
<a id="studio-service-showcase"></a>

![Studio service showcase — wireframe illustration](../wireframes/elements/studio-service-showcase.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `studio-service-showcase` |
| Category | 11. Services and Square bookings › Highlights |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Visual showcase of all studio services as large image tiles with titles.

Use cases: Home “What we do”. · Typical pages: Home.

Related: [Service grid](#service-grid).

**C. Default appearance** — Large tiles with title overlays (2×2 / 3×2), link to service pages.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Services | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Generated tiles.

**G. Interactions** — Links.

**H. Visitor experience** — Explores services visually.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “studio service showcase” or browse **Services and Square bookings → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Tiles use service images
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Recording package
<a id="recording-package"></a>

![Recording package — wireframe illustration](../wireframes/elements/recording-package.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `recording-package` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Preset service package bound to Recording Session (1–8 hours), with hour selector and per-hour price.

Use cases: Recording promos. · Typical pages: Services, home.

Related: [Service package](#service-package), [Service variation selector](#service-variation-selector).

**C. Default appearance** — Package card with hour pills (1–8) and Book.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to Recording Session | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Hour selection → mapped Square destination.

**H. Visitor experience** — Books recording time.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “recording package” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Each hour option maps per Square Booking Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Mixing package
<a id="mixing-package"></a>

![Mixing package — wireframe illustration](../wireframes/elements/mixing-package.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `mixing-package` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Preset bound to Mixing Session with per-song info and Book.

Use cases: Mixing promos. · Typical pages: Services.

Related: [Service package](#service-package).

**C. Default appearance** — Package card, “per song” price line.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to Mixing Session | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Books mixing.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “mixing package” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Bound destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Mastering package
<a id="mastering-package"></a>

![Mastering package — wireframe illustration](../wireframes/elements/mastering-package.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `mastering-package` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Preset bound to Mastering.

Use cases: Mastering promos. · Typical pages: Services.

Related: [Service package](#service-package).

**C. Default appearance** — Package card.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to Mastering | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Books mastering.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “mastering package” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Bound destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Podcasting service
<a id="podcasting-service"></a>

![Podcasting service — wireframe illustration](../wireframes/elements/podcasting-service.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `podcasting-service` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Preset for Video Podcasting / Podcasting sessions with link to PriorityPodcasting.com info.

Use cases: Podcast page. · Typical pages: Services.

Related: [Service package](#service-package), Podcast showcase (section).

**C. Default appearance** — Featured service layout with podcast imagery.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to podcast services | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Books a podcast session.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “podcasting service” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Bound destinations
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Voice-over service
<a id="voice-over-service"></a>

![Voice-over service — wireframe illustration](../wireframes/elements/voice-over-service.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `voice-over-service` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Preset bound to Voice-Over Session.

Use cases: Voice-over promos. · Typical pages: Services.

Related: [Service package](#service-package).

**C. Default appearance** — Package card.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to Voice-Over Session | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Books voice-over.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “voice-over service” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Bound destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist Development Program
<a id="artist-development-program"></a>

![Artist Development Program — wireframe illustration](../wireframes/elements/artist-development-program.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-development-program` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 4 |

**B. Purpose** — Program presentation: phases, benefits, eligibility and apply/book CTA (Artist Development Sessions on Square).

Use cases: Artist development page. · Typical pages: Services, record label.

Related: [Process steps](#process-steps), [Membership offer](#membership-offer).

**C. Default appearance** — Intro, process steps, benefits grid, CTA.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Program content | Yes | — | Owner-entered |
| Destination | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Composite (steps, cards, CTA).

**G. Interactions** — CTA.

**H. Visitor experience** — Understands the programme.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist development program” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] CTA bound to Artist Development destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### RAP Program information component
<a id="rap-program-info"></a>

![RAP Program information component — wireframe illustration](../wireframes/elements/rap-program-info.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `rap-program-info` |
| Category | 11. Services and Square bookings › Disco Sundays presets |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 4 |

**B. Purpose** — Information block for the RAP Program: what it is, schedule, requirements, CTA (content provided by the owner).

Use cases: RAP Program page. · Typical pages: Services.

Related: [Artist Development Program](#artist-development-program).

**C. Default appearance** — Header band, info list, schedule table, CTA.

Category defaults: Uses the existing service-card style from the Services page (image, uppercase title, price line, “Book now” button).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Program details (owner-provided) | Yes | — | Owner-entered |
| Destination | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Service(s) / category binding*
- Fields shown (image, price, duration, description, Book button)
- Button label (EN/ES)
- Layout/columns
- Card variant
- Hide when unavailable
- Plus the common Data, Layout, Style, Typography, Background, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Services category.

**F. Children / nesting** — Composite.

**G. Interactions** — CTA.

**H. Visitor experience** — Learns about the RAP Program.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “rap program information component” or browse **Services and Square bookings → Disco Sundays presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift; Book button hover. |
| Selected | Editor: outline; panel shows the bound website service record and its Square destination. |
| Empty | Unbound service element shows “Choose a service”; not publishable. |
| Loading | None (server-rendered from service records). |
| Error | Service hidden, deleted, or its Square destination failing validation → the element is hidden publicly and flagged in the Improvement Center. Never falls back to another service’s booking page. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Grids 2 columns. |
| Mobile (390–749 px) | 1 column; Book button full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Prices are text (not images); Book links say which service (“Book Mixing Session”, visually “Book now”); new-tab notice for Square. Motion: Card entrance fade-up; no motion on prices.

**M. Data, integrations and acceptance** — Content must be supplied by the owner — no programme details are invented. Website service records (presentation: name, description, images, display price, duration, category, featured, visibility) + booking destinations (Square service ID/URL/option). Square catalog data (name, price, duration as published on the booking site; Square API when a token is configured) shown side by side and never overwritten.

Element-specific tests:
- [ ] Empty until owner content is entered
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
