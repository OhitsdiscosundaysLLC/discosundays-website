# 12. Products and Shopify

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 20 element records · generated 2026-12-07

Category defaults — appearance: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Product grid](#product-grid) | Listings | Element | P2 |
| [Featured product](#featured-product) | Highlights | Element | P2 |
| [Product detail](#product-detail) | Detail | Element | P3 |
| [Product image gallery](#product-image-gallery) | Detail | Element | P3 |
| [Product category](#product-category) | Listings | Element | P3 |
| [Product collection](#product-collection) | Listings | Element | P2 |
| [Product carousel](#product-carousel) | Listings | Element | P3 |
| [Product pricing](#product-pricing) | Detail | Element | P2 |
| [Product badge](#product-badge) | Detail | Nested/attached element | P3 |
| [Product availability](#product-availability) | Detail | Element | P3 |
| [Product CTA](#product-cta) | Actions | Element | P2 |
| [Shopify checkout button](#shopify-checkout-button) | Actions | Element | P3 |
| [Related products](#related-products) | Listings | Element | P2 |
| [Product comparison](#product-comparison) | Decision | Element | P4 |
| [Collection showcase](#collection-showcase) | Highlights | Element | P3 |
| [Merchandise feature](#merchandise-feature) | Highlights | Element | P3 |
| [Shopping CTA](#shopping-cta) | Actions | Element | P2 |
| [Product search](#product-search) | Finding | Element | P4 |
| [Product filter](#product-filter) | Finding | Element | P4 |
| [Product sorting](#product-sorting) | Finding | Element | P4 |

---

### Product grid
<a id="product-grid"></a>

![Product grid — wireframe illustration](../wireframes/elements/product-grid.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-grid` |
| Category | 12. Products and Shopify › Listings |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |
| Also covers | Product list |

**B. Purpose** — Grid of merchandise products from a collection or manual list.

Use cases: Shop sections; Merch on home. · Typical pages: Shop, home.

Related: [Product card](#product-card), [Product collection](#product-collection).

**C. Default appearance** — Existing product cards, 4/3/2 columns.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Products/collection | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Sort
- Limit
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Generated cards.

**G. Interactions** — Links; quick add.

**H. Visitor experience** — Browses merch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product grid” or browse **Products and Shopify → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Services never appear in product grids
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Featured product
<a id="featured-product"></a>

![Featured product — wireframe illustration](../wireframes/elements/featured-product.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `featured-product` |
| Category | 12. Products and Shopify › Highlights |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — One product presented large with image gallery, price, variant picker and add to cart.

Use cases: New merch drop. · Typical pages: Home, shop.

Related: [Product detail](#product-detail), [Merchandise feature](#merchandise-feature).

**C. Default appearance** — Split: gallery left, details right.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Variant pick; add to cart.

**H. Visitor experience** — Buys the featured item.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “featured product” or browse **Products and Shopify → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Variant sold out disables add
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product detail
<a id="product-detail"></a>

![Product detail — wireframe illustration](../wireframes/elements/product-detail.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-detail` |
| Category | 12. Products and Shopify › Detail |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 3 |

**B. Purpose** — Full product presentation for builder-made product pages.

Use cases: Landing page for a product. · Typical pages: Landing.

Related: [Featured product](#featured-product).

**C. Default appearance** — As the existing product page template.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Bound fields + extra content.

**G. Interactions** — Add to cart.

**H. Visitor experience** — Reads full product info.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product detail” or browse **Products and Shopify → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Description from Shopify unless overridden (presentation only)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product image gallery
<a id="product-image-gallery"></a>

![Product image gallery — wireframe illustration](../wireframes/elements/product-image-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-image-gallery` |
| Category | 12. Products and Shopify › Detail |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — The product’s Shopify images in a thumbnail gallery with zoom.

Use cases: Product detail. · Typical pages: Shop.

Related: [Thumbnail gallery](#thumbnail-gallery).

**C. Default appearance** — Main image + thumbnails; variant image switches.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Thumbnail position
- Zoom
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Thumbnails; zoom; variant sync.

**H. Visitor experience** — Inspects the product.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product image gallery” or browse **Products and Shopify → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Selecting a variant shows its image
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product category
<a id="product-category"></a>

![Product category — wireframe illustration](../wireframes/elements/product-category.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-category` |
| Category | 12. Products and Shopify › Listings |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 3 |

**B. Purpose** — Titled group of products by type/tag.

Use cases: Tees / Hoodies / Accessories. · Typical pages: Shop.

Related: [Product collection](#product-collection).

**C. Default appearance** — Heading + grid.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Type/tag | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Browses a category.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product category” or browse **Products and Shopify → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Empty categories hidden
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product collection
<a id="product-collection"></a>

![Product collection — wireframe illustration](../wireframes/elements/product-collection.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-collection` |
| Category | 12. Products and Shopify › Listings |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Shows a Shopify collection (existing collections).

Use cases: Collection pages. · Typical pages: Shop.

Related: [Collection showcase](#collection-showcase).

**C. Default appearance** — Collection title, description, product grid.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Browses a collection.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product collection” or browse **Products and Shopify → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Matches Shopify collection membership
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product carousel
<a id="product-carousel"></a>

![Product carousel — wireframe illustration](../wireframes/elements/product-carousel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-carousel` |
| Category | 12. Products and Shopify › Listings |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 3 |

**B. Purpose** — Swipeable row of product cards.

Use cases: Merch strip on home. · Typical pages: Home.

Related: [Product grid](#product-grid).

**C. Default appearance** — 4.3 visible desktop / 1.8 mobile.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Products/collection | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Visible per breakpoint
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Generated.

**G. Interactions** — Swipe/arrows.

**H. Visitor experience** — Swipes through merch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product carousel” or browse **Products and Shopify → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Carousel a11y pattern
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product pricing
<a id="product-pricing"></a>

![Product pricing — wireframe illustration](../wireframes/elements/product-pricing.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-pricing` |
| Category | 12. Products and Shopify › Detail |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |
| Also covers | Product price |

**B. Purpose** — Price with compare-at (sale) price and savings.

Use cases: Price displays. · Typical pages: Shop.

Related: [Product badge](#product-badge).

**C. Default appearance** — $35.00 bold; $45.00 struck through; “Save 22%” chip.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product/variant | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Show savings
- Currency format
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Knows the price.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product pricing” or browse **Products and Shopify → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — From Shopify; promotional prices set in Shopify (compare-at). Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Sale price from Shopify compare-at
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product badge
<a id="product-badge"></a>

![Product badge — wireframe illustration](../wireframes/elements/product-badge.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-badge` |
| Category | 12. Products and Shopify › Detail |
| Type | Nested/attached element |
| Renderer family | `product` |
| Delivery | Phase 3 |
| Also covers | Sale badge |

**B. Purpose** — Sale/New/Sold out/Limited badge on product cards.

Use cases: Card corners. · Typical pages: Shop.

**C. Default appearance** — Pill in corner, colour per type.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Type (auto from Shopify / manual) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Labels
- Colours
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Spots deals.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product badge” or browse **Products and Shopify → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] “Sold out” automatic
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product availability
<a id="product-availability"></a>

![Product availability — wireframe illustration](../wireframes/elements/product-availability.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-availability` |
| Category | 12. Products and Shopify › Detail |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 3 |

**B. Purpose** — In stock / low stock / sold out message.

Use cases: Product detail. · Typical pages: Shop.

Related: [Product badge](#product-badge).

**C. Default appearance** — Dot + text.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product/variant | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Low-stock threshold
- Labels
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Updates with variant.

**H. Visitor experience** — Knows if they can buy.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product availability” or browse **Products and Shopify → Detail**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Stock from Shopify (requires a Shopify API token for live counts; otherwise available/sold-out from the snapshot). Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Never shows counts without live data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product CTA
<a id="product-cta"></a>

![Product CTA — wireframe illustration](../wireframes/elements/product-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-cta` |
| Category | 12. Products and Shopify › Actions |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |
| Also covers | Shopify product link |

**B. Purpose** — Button linking to a product page or adding it to the cart.

Use cases: “Shop the hoodie”. · Typical pages: All.

Related: [Add-to-cart button](#add-to-cart-button), [Shopping CTA](#shopping-cta).

**C. Default appearance** — Primary button with product name.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product | Yes | — | Bound to site data |
| Action (view/add) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Button style
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Link/add.

**H. Visitor experience** — Goes to the product.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product cta” or browse **Products and Shopify → Actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Link updates if product handle changes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Shopify checkout button
<a id="shopify-checkout-button"></a>

![Shopify checkout button — wireframe illustration](../wireframes/elements/shopify-checkout-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `shopify-checkout-button` |
| Category | 12. Products and Shopify › Actions |
| Type | Element |
| Renderer family | `cart` |
| Delivery | Phase 3 |

**B. Purpose** — Sends the visitor to Shopify checkout with a prefilled cart (cart permalink) — e.g. “Buy the bundle”.

Use cases: One-click bundles. · Typical pages: Landing.

Related: [Add-to-cart button](#add-to-cart-button).

**C. Default appearance** — Primary button.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Variants + quantities | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Opens Shopify checkout (existing domain).

**H. Visitor experience** — Checks out on Shopify.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “shopify checkout button” or browse **Products and Shopify → Actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Existing Shopify checkout; no other checkout is created. Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Permalink valid for chosen variants
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Related products
<a id="related-products"></a>

![Related products — wireframe illustration](../wireframes/elements/related-products.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `related-products` |
| Category | 12. Products and Shopify › Listings |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Products related to the current product (existing recommendations, now editable).

Use cases: Product pages. · Typical pages: Shop.

Related: [Related services](#related-services).

**C. Default appearance** — Row of 4 product cards.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Source: manual/automatic | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Finds more merch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “related products” or browse **Products and Shopify → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Manual list saved per product
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product comparison
<a id="product-comparison"></a>

![Product comparison — wireframe illustration](../wireframes/elements/product-comparison.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-comparison` |
| Category | 12. Products and Shopify › Decision |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 4 |

**B. Purpose** — Compare 2–3 products (sizes, materials, prices).

Use cases: Hoodie vs tee. · Typical pages: Shop.

Related: [Comparison table](#comparison-table).

**C. Default appearance** — Columns per product with image header.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Products | Yes | Yes | Bound to site data |
| Attribute rows | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Mobile stacked
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Add to cart per product.

**H. Visitor experience** — Decides which to buy.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product comparison” or browse **Products and Shopify → Decision**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Attributes editable; prices from Shopify
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Collection showcase
<a id="collection-showcase"></a>

![Collection showcase — wireframe illustration](../wireframes/elements/collection-showcase.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `collection-showcase` |
| Category | 12. Products and Shopify › Highlights |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 3 |

**B. Purpose** — Collection tiles (image + name) linking to collections.

Use cases: Shop landing. · Typical pages: Shop, home.

Related: [Product collection](#product-collection).

**C. Default appearance** — Large tiles with overlay titles.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collections | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Columns
- Tile ratio
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Picks a collection.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “collection showcase” or browse **Products and Shopify → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Uses collection images
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Merchandise feature
<a id="merchandise-feature"></a>

![Merchandise feature — wireframe illustration](../wireframes/elements/merchandise-feature.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `merchandise-feature` |
| Category | 12. Products and Shopify › Highlights |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 3 |

**B. Purpose** — Editorial merch promo: lifestyle image, story text, featured products row.

Use cases: Merch launch. · Typical pages: Home, shop.

Related: [Featured product](#featured-product), [Promotional banner](#promotional-banner).

**C. Default appearance** — Image band with text + 3 product cards below.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Headline | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Products | — | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Product(s) / collection binding*
- Fields shown (price, compare-at, badge, vendor)
- Layout/columns
- Card variant
- Sold-out behaviour
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Text + generated cards.

**G. Interactions** — Links/add.

**H. Visitor experience** — Is drawn into the merch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “merchandise feature” or browse **Products and Shopify → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Products from Shopify
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Shopping CTA
<a id="shopping-cta"></a>

![Shopping CTA — wireframe illustration](../wireframes/elements/shopping-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `shopping-cta` |
| Category | 12. Products and Shopify › Actions |
| Type | Element |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Block inviting visitors to the shop (heading + button), optionally with product thumbnails.

Use cases: “Rep the brand” band. · Typical pages: All.

Related: [Product CTA](#product-cta).

**C. Default appearance** — Band with heading, line, “Shop now”.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Heading | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Destination (shop/collection) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — Text, button.

**G. Interactions** — Link.

**H. Visitor experience** — Goes shopping.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “shopping cta” or browse **Products and Shopify → Actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Destination picker lists collections
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product search
<a id="product-search"></a>

![Product search — wireframe illustration](../wireframes/elements/product-search.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-search` |
| Category | 12. Products and Shopify › Finding |
| Type | Element |
| Renderer family | `search` |
| Delivery | Phase 4 |

**B. Purpose** — Search limited to merchandise.

Use cases: Shop page. · Typical pages: Shop.

Related: [Search field](#search-field).

**C. Default appearance** — Search input with product suggestions (image + price).

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Placeholder | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Max suggestions
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Type-ahead.

**H. Visitor experience** — Finds merch fast.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product search” or browse **Products and Shopify → Finding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Only merchandise returned
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product filter
<a id="product-filter"></a>

![Product filter — wireframe illustration](../wireframes/elements/product-filter.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-filter` |
| Category | 12. Products and Shopify › Finding |
| Type | Element |
| Renderer family | `filter` |
| Delivery | Phase 4 |

**B. Purpose** — Filter products by type, size, price, availability.

Use cases: Shop with many items. · Typical pages: Shop.

Related: [Filter controls](#filter-controls).

**C. Default appearance** — Filter chips or sidebar facets.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target grid | Yes | — | Owner-entered |
| Facets | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Show counts
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Filters without reload.

**H. Visitor experience** — Narrows choices.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product filter” or browse **Products and Shopify → Finding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] URL keeps filter state
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product sorting
<a id="product-sorting"></a>

![Product sorting — wireframe illustration](../wireframes/elements/product-sorting.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-sorting` |
| Category | 12. Products and Shopify › Finding |
| Type | Element |
| Renderer family | `filter` |
| Delivery | Phase 4 |

**B. Purpose** — Sort products (featured, price, newest).

Use cases: Shop. · Typical pages: Shop.

Related: [Sort controls](#sort-controls).

**C. Default appearance** — “Sort by” select.

Category defaults: Uses the existing product-card style from the Shop page (square image, title, price, sale badge).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target grid | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Options
- Default
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Products category.

**F. Children / nesting** — None.

**G. Interactions** — Re-sorts.

**H. Visitor experience** — Orders products.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product sorting” or browse **Products and Shopify → Finding**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Second image on hover (if available), card lift. |
| Selected | Editor: outline; panel shows the bound Shopify product and sync status. |
| Empty | Unbound element shows “Choose a product”. |
| Loading | None (server-rendered from the product snapshot/sync). |
| Error | Product unavailable/unpublished in Shopify → shown as “Sold out” or hidden (setting); flagged in the admin. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured (default 4 columns). |
| Laptop (1024–1279 px) | 3 columns. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 2 columns (as today). |
| Small mobile (< 390 px) | 1–2 columns (setting). |

**L. Accessibility and motion** — Price, sale price and availability as text; add-to-cart buttons are <button>s announcing the result (aria-live). Motion: Entrance fade-up; image swap on hover.

**M. Data, integrations and acceptance** — Shopify is authoritative. Product data from the Shopify product snapshot (content/) today; with a Shopify Admin/Storefront token, synced on demand. Checkout always goes to Shopify (cart permalinks / checkout URL).

Element-specific tests:
- [ ] Matches Shopify sort orders
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
