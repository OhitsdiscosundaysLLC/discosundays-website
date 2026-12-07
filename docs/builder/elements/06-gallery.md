# 6. Galleries and portfolio

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 36 element records · generated 2026-12-07

Category defaults — appearance: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Standard grid gallery](#standard-grid-gallery) | Grids | Element | P2 |
| [Masonry gallery](#masonry-gallery) | Grids | Element | P2 |
| [Editorial gallery](#editorial-gallery) | Editorial | Element | P3 |
| [Justified gallery](#justified-gallery) | Grids | Element | P3 |
| [Asymmetric gallery](#asymmetric-gallery) | Editorial | Element | P4 |
| [Staggered gallery](#staggered-gallery) | Editorial | Element | P3 |
| [Full-width gallery](#full-width-gallery) | Large format | Element | P3 |
| [Horizontal scrolling gallery](#horizontal-scrolling-gallery) | Sliders | Element | P2 |
| [Carousel gallery](#carousel-gallery) | Sliders | Element | P2 |
| [Slider gallery (one at a time)](#slider-gallery) | Sliders | Element | P3 |
| [Thumbnail gallery](#thumbnail-gallery) | Viewers | Element | P3 |
| [Lightbox gallery](#lightbox-gallery) | Viewers | Element | P2 |
| [Filterable gallery](#filterable-gallery) | Organised | Element | P3 |
| [Categorized gallery](#categorized-gallery) | Organised | Element | P3 |
| [Artist portfolio gallery](#artist-portfolio-gallery) | Portfolio | Element | P3 |
| [Event gallery](#event-gallery) | Portfolio | Element | P3 |
| [Studio portfolio gallery](#studio-portfolio-gallery) | Portfolio | Element | P3 |
| [Album artwork gallery](#album-artwork-gallery) | Portfolio | Element | P3 |
| [Photography portfolio](#photography-portfolio) | Portfolio | Element | P3 |
| [Video gallery](#video-gallery) | Media | Element | P3 |
| [Mixed image/video gallery](#mixed-media-gallery) | Media | Element | P3 |
| [Before-and-after gallery](#before-and-after-gallery) | Media | Element | P4 |
| [Featured-image gallery](#featured-image-gallery) | Editorial | Element | P3 |
| [Storytelling gallery](#storytelling-gallery) | Editorial | Element | P4 |
| [Magazine gallery](#magazine-gallery) | Editorial | Element | P4 |
| [Split-screen gallery](#split-screen-gallery) | Editorial | Element | P4 |
| [Overlapping gallery](#overlapping-gallery) | Editorial | Element | P4 |
| [Hover-reveal gallery](#hover-reveal-gallery) | Interactive | Element | P4 |
| [Infinite-scroll gallery](#infinite-scroll-gallery) | Large sets | Element | P4 |
| [Paginated gallery](#paginated-gallery) | Large sets | Element | P3 |
| [Album collection](#album-collection) | Organised | Element | P3 |
| [Project showcase gallery](#project-showcase-gallery) | Portfolio | Element | P3 |
| [Timeline gallery](#timeline-gallery) | Organised | Element | P4 |
| [Image wall](#image-wall) | Large format | Element | P4 |
| [Collage gallery](#collage-gallery) | Editorial | Element | P4 |
| [3D-style card stack gallery](#card-stack-gallery) | Interactive | Element | P5 |

---

### Standard grid gallery
<a id="standard-grid-gallery"></a>

![Standard grid gallery — wireframe illustration](../wireframes/elements/standard-grid-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `standard-grid-gallery` |
| Category | 6. Galleries and portfolio › Grids |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 2 — first builder release |
| Also covers | Grid gallery |

**B. Purpose** — Uniform grid of equally cropped images — the workhorse gallery.

Use cases: Studio photos; Event photos. · Typical pages: Gallery, about.

Related: [Masonry gallery](#masonry-gallery), [Thumbnail gallery](#thumbnail-gallery).

**C. Default appearance** — Equal tiles, 1:1 (or chosen ratio) cover crop; 4 cols desktop / 3 tablet / 2 mobile; 4 px gaps like the current gallery page.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Click → lightbox.

**H. Visitor experience** — Sees a clean photo wall.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “standard grid gallery” or browse **Galleries and portfolio → Grids**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Columns 4/3/2
- [ ] Ratio change re-crops via focal points
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Masonry gallery
<a id="masonry-gallery"></a>

![Masonry gallery — wireframe illustration](../wireframes/elements/masonry-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `masonry-gallery` |
| Category | 6. Galleries and portfolio › Grids |
| Type | Element |
| Renderer family | `masonry` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Images keep their natural aspect ratios and pack into columns without gaps.

Use cases: Mixed portrait/landscape photo sets. · Typical pages: Gallery, projects.

Related: [Masonry layout](#masonry-layout), [Justified gallery](#justified-gallery).

**C. Default appearance** — Columns 3/2/1, natural heights, 8 px gaps, row-first ordering.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees full uncropped photos in a mosaic.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “masonry gallery” or browse **Galleries and portfolio → Grids**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] No cropping applied
- [ ] Order matches the manual sort row by row
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Editorial gallery
<a id="editorial-gallery"></a>

![Editorial gallery — wireframe illustration](../wireframes/elements/editorial-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `editorial-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Magazine-style mix of one large image and smaller images with captions in a repeating pattern.

Use cases: Session stories; Artist features. · Typical pages: Projects, articles.

Related: [Magazine gallery](#magazine-gallery), [Storytelling gallery](#storytelling-gallery).

**C. Default appearance** — Pattern of 12-column spans: large (8 cols) + two stacked (4 cols), then reverse; captions as text blocks beside images.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Pattern preset
- Caption style
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Reads a visual story.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “editorial gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Pattern repeats correctly with 7 or 13 items
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Justified gallery
<a id="justified-gallery"></a>

![Justified gallery — wireframe illustration](../wireframes/elements/justified-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `justified-gallery` |
| Category | 6. Galleries and portfolio › Grids |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Rows of equal height where image widths vary so each row fills the width exactly (Flickr-style).

Use cases: Photography portfolios. · Typical pages: Gallery.

Related: [Masonry gallery](#masonry-gallery).

**C. Default appearance** — Target row height 240 px desktop / 140 mobile; last row left-aligned.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Target row height per breakpoint
- Last row: align/justify/hide
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees photos at their true shapes in tidy rows.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “justified gallery” or browse **Galleries and portfolio → Grids**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Layout computed server-side from stored dimensions to avoid layout shift. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] CLS 0 (dimensions known)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Asymmetric gallery
<a id="asymmetric-gallery"></a>

![Asymmetric gallery — wireframe illustration](../wireframes/elements/asymmetric-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `asymmetric-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Deliberately unequal tile sizes and offsets for an art-directed look.

Use cases: Creative portfolios. · Typical pages: Projects.

Related: [Staggered gallery](#staggered-gallery), [Editorial gallery](#editorial-gallery).

**C. Default appearance** — Grid with alternating 2×2, 1×1, 1×2 spans and slight vertical offsets.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Span pattern
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees a dynamic composition.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “asymmetric gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Collapses to 2-column grid on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Staggered gallery
<a id="staggered-gallery"></a>

![Staggered gallery — wireframe illustration](../wireframes/elements/staggered-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `staggered-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Columns offset vertically from each other (every other column pushed down).

Use cases: Lookbooks; Artist photos. · Typical pages: Record label, gallery.

Related: [Asymmetric gallery](#asymmetric-gallery).

**C. Default appearance** — 3 columns; columns 2 is offset by 25% of a tile height; equal tiles.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Offset amount
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees a rhythmic layout.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “staggered gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Offset removed on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full-width gallery
<a id="full-width-gallery"></a>

![Full-width gallery — wireframe illustration](../wireframes/elements/full-width-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-width-gallery` |
| Category | 6. Galleries and portfolio › Large format |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Edge-to-edge image grid with no outer margins.

Use cases: Event recap walls. · Typical pages: Events, home.

Related: [Image wall](#image-wall).

**C. Default appearance** — 100vw, zero gaps or 2 px, 6 columns desktop.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees a bold wall of photos.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full-width gallery” or browse **Galleries and portfolio → Large format**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] No horizontal scroll
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Horizontal scrolling gallery
<a id="horizontal-scrolling-gallery"></a>

![Horizontal scrolling gallery — wireframe illustration](../wireframes/elements/horizontal-scrolling-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `horizontal-scrolling-gallery` |
| Category | 6. Galleries and portfolio › Sliders |
| Type | Element |
| Renderer family | `scroll` |
| Delivery | Phase 2 — first builder release |
| Also covers | Horizontal gallery |

**B. Purpose** — One row of images that scrolls sideways with snapping.

Use cases: Swipeable studio photos. · Typical pages: Home, services.

Related: [Horizontal overflow container](#horizontal-overflow-container), [Carousel gallery](#carousel-gallery).

**C. Default appearance** — Fixed height 360 px desktop / 240 mobile, images keep ratio, scroll-snap, peek of next image.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Row height per breakpoint
- Arrows
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Swipe/trackpad/arrows.

**H. Visitor experience** — Swipes through photos.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “horizontal scrolling gallery” or browse **Galleries and portfolio → Sliders**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Arrows hidden on touch
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Carousel gallery
<a id="carousel-gallery"></a>

![Carousel gallery — wireframe illustration](../wireframes/elements/carousel-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `carousel-gallery` |
| Category | 6. Galleries and portfolio › Sliders |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Gallery shown N images at a time with arrows and dots, looping.

Use cases: Featured photos. · Typical pages: Home.

Related: [Image carousel](#image-carousel), [Slider gallery (one at a time)](#slider-gallery).

**C. Default appearance** — 3 visible desktop / 1 mobile, 16 px gaps, dots below.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Visible per breakpoint
- Autoplay
- Loop
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Arrows/dots/swipe.

**H. Visitor experience** — Browses a curated set.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “carousel gallery” or browse **Galleries and portfolio → Sliders**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Carousel pattern with pause. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Loop wraps without jump
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Slider gallery (one at a time)
<a id="slider-gallery"></a>

![Slider gallery (one at a time) — wireframe illustration](../wireframes/elements/slider-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `slider-gallery` |
| Category | 6. Galleries and portfolio › Sliders |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 3 |

**B. Purpose** — Large single-image slider with captions, fade or slide transitions.

Use cases: Hero slideshows; Case-study images. · Typical pages: Home, projects.

Related: [Carousel gallery](#carousel-gallery).

**C. Default appearance** — One image 16:9, caption bar below, counter “3 / 12”.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Transition
- Autoplay
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Arrows/swipe/keys.

**H. Visitor experience** — Focuses on one photo at a time.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “slider gallery (one at a time)” or browse **Galleries and portfolio → Sliders**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Counter announced
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Thumbnail gallery
<a id="thumbnail-gallery"></a>

![Thumbnail gallery — wireframe illustration](../wireframes/elements/thumbnail-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `thumbnail-gallery` |
| Category | 6. Galleries and portfolio › Viewers |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Large main image with a strip of thumbnails to switch it.

Use cases: Product-style photo viewers; Room photos. · Typical pages: Services, shop.

Related: [Product image gallery](#product-image-gallery).

**C. Default appearance** — Main 4:3 image; thumbnails 64 px below (or left on desktop); active thumbnail outlined.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Thumbnail position
- Thumbnail size
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Click thumbnail swaps main; swipe main.

**H. Visitor experience** — Picks photos to view large.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “thumbnail gallery” or browse **Galleries and portfolio → Viewers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Thumbnails are buttons with aria-pressed. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Main image swap without reload
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Lightbox gallery
<a id="lightbox-gallery"></a>

![Lightbox gallery — wireframe illustration](../wireframes/elements/lightbox-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `lightbox-gallery` |
| Category | 6. Galleries and portfolio › Viewers |
| Type | Element |
| Renderer family | `lightbox` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Any gallery’s full-screen viewer with zoom, captions, counter and swipe (also usable standalone as a cover image that opens a set).

Use cases: Every gallery with enlarge. · Typical pages: All.

Related: [Image lightbox trigger](#image-lightbox-trigger).

**C. Default appearance** — Dark backdrop 95%, image contained, caption below, counter top-left, close top-right, thumbnails optional.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Captions
- Counter
- Thumbnails
- Zoom
- Download (off by default)
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Keyboard arrows, swipe, pinch-zoom, Esc.

**H. Visitor experience** — Views photos large and clean.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “lightbox gallery” or browse **Galleries and portfolio → Viewers**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Modal dialog; focus trap; announces position. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Focus returns to the clicked tile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Filterable gallery
<a id="filterable-gallery"></a>

![Filterable gallery — wireframe illustration](../wireframes/elements/filterable-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `filterable-gallery` |
| Category | 6. Galleries and portfolio › Organised |
| Type | Element |
| Renderer family | `filter-gallery` |
| Delivery | Phase 3 |
| Also covers | Category-filtered gallery |

**B. Purpose** — Gallery with category filter buttons (All, Studio, Events, Artists…).

Use cases: Portfolio by type; Events by year. · Typical pages: Gallery, projects.

Related: [Categorized gallery](#categorized-gallery), [Filter controls](#filter-controls).

**C. Default appearance** — Filter pills above the grid; active pill accent; items animate in/out (fade 200 ms).

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |
| Filter labels (from categories, EN/ES) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Filter style (pills/tabs/dropdown)
- Multi-select
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Filter without reload; URL hash keeps the filter (#studio).

**H. Visitor experience** — Narrows to what interests them.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “filterable gallery” or browse **Galleries and portfolio → Organised**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Filter buttons aria-pressed; result count announced. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Filter state in URL
- [ ] Works without JS (shows all)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Categorized gallery
<a id="categorized-gallery"></a>

![Categorized gallery — wireframe illustration](../wireframes/elements/categorized-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `categorized-gallery` |
| Category | 6. Galleries and portfolio › Organised |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Gallery split into headed groups per category (no filtering, all visible).

Use cases: Rooms: A / B / Vocal booth. · Typical pages: Services, gallery.

Related: [Filterable gallery](#filterable-gallery), [Album collection](#album-collection).

**C. Default appearance** — For each category: H3 + grid.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Category order
- Heading style
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox per group.

**H. Visitor experience** — Browses by group.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “categorized gallery” or browse **Galleries and portfolio → Organised**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Empty categories hidden
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist portfolio gallery
<a id="artist-portfolio-gallery"></a>

![Artist portfolio gallery — wireframe illustration](../wireframes/elements/artist-portfolio-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-portfolio-gallery` |
| Category | 6. Galleries and portfolio › Portfolio |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Grid of artists (portrait + name) linking to their profiles.

Use cases: Record label roster; Featured artists. · Typical pages: Record label, home.

Related: Artist directory (section), [Artist portrait](#artist-portrait).

**C. Default appearance** — 4:5 portraits with name/genre overlay on hover; 3/2/1 columns.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Artists (records or manual items) | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Artist items.

**G. Interactions** — Link to profile.

**H. Visitor experience** — Discovers the roster.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist portfolio gallery” or browse **Galleries and portfolio → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — Artist records (new) or gallery items. A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Bound artist record changes reflect
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Event gallery
<a id="event-gallery"></a>

![Event gallery — wireframe illustration](../wireframes/elements/event-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `event-gallery` |
| Category | 6. Galleries and portfolio › Portfolio |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Photos from one event with event title, date and venue header.

Use cases: Show recaps. · Typical pages: Events.

Related: Event recap (section).

**C. Default appearance** — Header (title, date, venue) + masonry grid; optional “Tag yourself / share” link.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |
| Event (record) | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Relives the event.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “event gallery” or browse **Galleries and portfolio → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Event date shown in visitor language format
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Studio portfolio gallery
<a id="studio-portfolio-gallery"></a>

![Studio portfolio gallery — wireframe illustration](../wireframes/elements/studio-portfolio-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `studio-portfolio-gallery` |
| Category | 6. Galleries and portfolio › Portfolio |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Studio rooms and equipment, with room labels and gear captions.

Use cases: Show the space to potential clients. · Typical pages: Services, about.

Related: [Studio photograph](#studio-photograph).

**C. Default appearance** — 3:2 tiles, room chip overlay, captions list key gear.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox with captions.

**H. Visitor experience** — Sees the facilities.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “studio portfolio gallery” or browse **Galleries and portfolio → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Room chip from item category
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Album artwork gallery
<a id="album-artwork-gallery"></a>

![Album artwork gallery — wireframe illustration](../wireframes/elements/album-artwork-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `album-artwork-gallery` |
| Category | 6. Galleries and portfolio › Portfolio |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |
| Also covers | Playlist artwork gallery |

**B. Purpose** — Grid of square release covers with title/artist and streaming link.

Use cases: Discography; Label releases. · Typical pages: Record label, music.

Related: [Album artwork](#album-artwork), [Artist discography](#artist-discography).

**C. Default appearance** — 1:1 covers, 5/3/2 columns, title + artist under each.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Releases (cover, title, artist, year, link) | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Release items.

**G. Interactions** — Link to streaming/release page.

**H. Visitor experience** — Browses releases.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “album artwork gallery” or browse **Galleries and portfolio → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Streaming links in the Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Photography portfolio
<a id="photography-portfolio"></a>

![Photography portfolio — wireframe illustration](../wireframes/elements/photography-portfolio.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `photography-portfolio` |
| Category | 6. Galleries and portfolio › Portfolio |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Minimal, large-image portfolio with generous white space and EXIF-style captions.

Use cases: Photographer collaborators. · Typical pages: Projects.

Related: [Justified gallery](#justified-gallery), [Image with metadata](#image-with-metadata).

**C. Default appearance** — 2 columns, large gaps (48 px), small captions; lightbox with metadata.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Appreciates the photography.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “photography portfolio” or browse **Galleries and portfolio → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Metadata shown in lightbox
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video gallery
<a id="video-gallery"></a>

![Video gallery — wireframe illustration](../wireframes/elements/video-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-gallery` |
| Category | 6. Galleries and portfolio › Media |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Grid of video thumbnails that play in a lightbox.

Use cases: Music videos; Session clips. · Typical pages: Music, gallery.

Related: [Video carousel](#video-carousel), [Video playlist](#video-playlist).

**C. Default appearance** — 16:9 thumbnails with play icon, title and duration; 3/2/1 columns.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Videos | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Video gallery items.

**G. Interactions** — Lightbox player.

**H. Visitor experience** — Picks videos to watch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video gallery” or browse **Galleries and portfolio → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Embeds load only on open
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Mixed image/video gallery
<a id="mixed-media-gallery"></a>

![Mixed image/video gallery — wireframe illustration](../wireframes/elements/mixed-media-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `mixed-media-gallery` |
| Category | 6. Galleries and portfolio › Media |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Images and videos in one gallery; video tiles marked with a play icon.

Use cases: Event recaps with clips. · Typical pages: Events, gallery.

Related: [Video gallery](#video-gallery), [Masonry gallery](#masonry-gallery).

**C. Default appearance** — Masonry or grid; video tiles show poster + play icon + duration.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items (image or video).

**G. Interactions** — Lightbox plays videos inline.

**H. Visitor experience** — Sees photos and clips together.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “mixed image/video gallery” or browse **Galleries and portfolio → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Video in lightbox stops when navigating away
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Before-and-after gallery
<a id="before-and-after-gallery"></a>

![Before-and-after gallery — wireframe illustration](../wireframes/elements/before-and-after-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `before-and-after-gallery` |
| Category | 6. Galleries and portfolio › Media |
| Type | Element |
| Renderer family | `before-after` |
| Delivery | Phase 4 |

**B. Purpose** — Several before/after pairs, each with a comparison slider.

Use cases: Cover art retouching; Room transformations. · Typical pages: Projects, services.

Related: [Before-and-after slider](#before-and-after-image).

**C. Default appearance** — Grid of before/after sliders (2/1 columns) with titles.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Pairs (before, after, title) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Columns
- Start position
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Pair items.

**G. Interactions** — Drag handles.

**H. Visitor experience** — Compares results.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “before-and-after gallery” or browse **Galleries and portfolio → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Each slider is labelled by its title. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Each slider independent
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Featured-image gallery
<a id="featured-image-gallery"></a>

![Featured-image gallery — wireframe illustration](../wireframes/elements/featured-image-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `featured-image-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — One hero image with a row of smaller images below.

Use cases: Highlight + supporting shots. · Typical pages: Home, events.

Related: [Thumbnail gallery](#thumbnail-gallery).

**C. Default appearance** — Large 16:9 first item + 4 small 1:1 items below.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees the best shot first.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “featured-image gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] First item is the featured one (manual order)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Storytelling gallery
<a id="storytelling-gallery"></a>

![Storytelling gallery — wireframe illustration](../wireframes/elements/storytelling-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `storytelling-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Images alternate with text blocks to tell a sequence (behind the scenes of a release).

Use cases: Making-of stories. · Typical pages: Projects, articles.

Related: Timeline story (section), [Editorial gallery](#editorial-gallery).

**C. Default appearance** — Vertical sequence: image (wide), text, image pair, text…

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |
| Text blocks between items | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items + text blocks.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Follows a visual narrative.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “storytelling gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Text blocks reorderable with items
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Magazine gallery
<a id="magazine-gallery"></a>

![Magazine gallery — wireframe illustration](../wireframes/elements/magazine-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `magazine-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Print-inspired spreads: big image with pull-quote and captions arranged like a magazine page.

Use cases: Artist interviews. · Typical pages: Articles.

Related: [Editorial gallery](#editorial-gallery).

**C. Default appearance** — Two-page spread layout (desktop) with a full-height image and a column of smaller images + quote.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |
| Pull quote | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items + quote.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Reads a stylish spread.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “magazine gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Becomes a single column on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Split-screen gallery
<a id="split-screen-gallery"></a>

![Split-screen gallery — wireframe illustration](../wireframes/elements/split-screen-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `split-screen-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Left half stays fixed with a title/text while the right half scrolls through images.

Use cases: Project case studies. · Typical pages: Projects.

Related: [Sticky container](#sticky-container).

**C. Default appearance** — Sticky text column (40%) + scrolling image column (60%).

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |
| Title | — | — | Owner-entered |
| Text | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Sticky side
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items + text.

**G. Interactions** — Scroll.

**H. Visitor experience** — Reads while images pass by.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “split-screen gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Not sticky on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Overlapping gallery
<a id="overlapping-gallery"></a>

![Overlapping gallery — wireframe illustration](../wireframes/elements/overlapping-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `overlapping-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `layers` |
| Delivery | Phase 4 |

**B. Purpose** — Images overlapping each other like scattered prints.

Use cases: Mood boards; Throwback photos. · Typical pages: About, events.

Related: [Collage gallery](#collage-gallery).

**C. Default appearance** — 3–6 images with rotation (−6° to 6°), overlapping by 20%, white borders.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Rotation range
- Overlap
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Gallery items (3–6).

**G. Interactions** — Hover brings an image to front; lightbox.

**H. Visitor experience** — Sees a playful pile of photos.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “overlapping gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Becomes a grid on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Hover-reveal gallery
<a id="hover-reveal-gallery"></a>

![Hover-reveal gallery — wireframe illustration](../wireframes/elements/hover-reveal-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `hover-reveal-gallery` |
| Category | 6. Galleries and portfolio › Interactive |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — A list of titles; hovering a title reveals its image following the cursor.

Use cases: Project index; Artist list. · Typical pages: Projects, record label.

Related: [Image with hover reveal](#image-with-hover-reveal).

**C. Default appearance** — Large text list (titles, year); image floats near cursor on hover; on touch, image shows inline.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Text size
- Image size
- Follow cursor
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items.

**G. Interactions** — Hover reveal; click → link.

**H. Visitor experience** — Explores a stylish index.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “hover-reveal gallery” or browse **Galleries and portfolio → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Titles are links; image decorative; touch fallback. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Touch shows image inline
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Infinite-scroll gallery
<a id="infinite-scroll-gallery"></a>

![Infinite-scroll gallery — wireframe illustration](../wireframes/elements/infinite-scroll-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `infinite-scroll-gallery` |
| Category | 6. Galleries and portfolio › Large sets |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Loads more items automatically as the visitor reaches the end (with a “Load more” fallback).

Use cases: Big photo archives. · Typical pages: Gallery.

Related: [Paginated gallery](#paginated-gallery), [Load-more button](#load-more-button).

**C. Default appearance** — Grid/masonry; sentinel near the end triggers the next page.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Page size
- Max auto-loads before showing a button
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items.

**G. Interactions** — Auto-load; keyboard users get a button.

**H. Visitor experience** — Keeps scrolling through photos.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “infinite-scroll gallery” or browse **Galleries and portfolio → Large sets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Footer stays reachable (stops after N loads); new items announced. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Footer reachable after 3 loads
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Paginated gallery
<a id="paginated-gallery"></a>

![Paginated gallery — wireframe illustration](../wireframes/elements/paginated-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `paginated-gallery` |
| Category | 6. Galleries and portfolio › Large sets |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Gallery split into numbered pages.

Use cases: Archives. · Typical pages: Gallery.

Related: [Pagination](#pagination).

**C. Default appearance** — Grid + pagination bar below.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Items per page
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items.

**G. Interactions** — Page links (?page=2, crawlable).

**H. Visitor experience** — Navigates pages.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “paginated gallery” or browse **Galleries and portfolio → Large sets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Each page has its own URL
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Album collection
<a id="album-collection"></a>

![Album collection — wireframe illustration](../wireframes/elements/album-collection.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `album-collection` |
| Category | 6. Galleries and portfolio › Organised |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |

**B. Purpose** — Shows several galleries as albums (cover + count); clicking opens the album.

Use cases: Events by date; Projects by artist. · Typical pages: Gallery.

Related: [Categorized gallery](#categorized-gallery).

**C. Default appearance** — Album cards with stacked-photo effect, title, photo count.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collections | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Columns
- Open as page / lightbox
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Collection references.

**G. Interactions** — Opens album.

**H. Visitor experience** — Chooses an album.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “album collection” or browse **Galleries and portfolio → Organised**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Count updates with the collection
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Project showcase gallery
<a id="project-showcase-gallery"></a>

![Project showcase gallery — wireframe illustration](../wireframes/elements/project-showcase-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `project-showcase-gallery` |
| Category | 6. Galleries and portfolio › Portfolio |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |
| Also covers | Client work gallery, Featured work gallery |

**B. Purpose** — Projects as large tiles with client, role and year, linking to case studies.

Use cases: Production credits. · Typical pages: Projects.

Related: [Project card](#project-card), Case study showcase (section).

**C. Default appearance** — 2-column large tiles; on hover overlay shows client/role.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Projects (image, title, client, role, year, link) | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Project items.

**G. Interactions** — Link.

**H. Visitor experience** — Sees the studio’s work.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “project showcase gallery” or browse **Galleries and portfolio → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Client field optional
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Timeline gallery
<a id="timeline-gallery"></a>

![Timeline gallery — wireframe illustration](../wireframes/elements/timeline-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `timeline-gallery` |
| Category | 6. Galleries and portfolio › Organised |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Images placed along a dated timeline (years/milestones).

Use cases: Studio history; Artist journey. · Typical pages: About.

Related: [Timeline](#timeline), [Milestones](#milestones).

**C. Default appearance** — Vertical line with year markers; images alternate left/right.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |
| Date per item | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Orientation
- Date format
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items with dates.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees history unfold.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “timeline gallery” or browse **Galleries and portfolio → Organised**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Sorted by date
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image wall
<a id="image-wall"></a>

![Image wall — wireframe illustration](../wireframes/elements/image-wall.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-wall` |
| Category | 6. Galleries and portfolio › Large format |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Dense tiled wall of many small images (crowd/fan walls), optionally slowly scrolling.

Use cases: Fan photos; Community. · Typical pages: Home, events.

Related: [Full-width gallery](#full-width-gallery).

**C. Default appearance** — 8 columns desktop, 0 gaps, optional slow vertical drift.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collection (or pick items)*
- Columns per breakpoint
- Gap
- Image ratio / crop
- Caption display (none/below/hover/lightbox only)
- Hover effect
- Lightbox on/off
- Sort (manual/newest/title)
- Items limit
- Drift animation
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items.

**G. Interactions** — Hover lift.

**H. Visitor experience** — Feels the community.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image wall” or browse **Galleries and portfolio → Large format**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Drift off with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Collage gallery
<a id="collage-gallery"></a>

![Collage gallery — wireframe illustration](../wireframes/elements/collage-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `collage-gallery` |
| Category | 6. Galleries and portfolio › Editorial |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 4 |

**B. Purpose** — Gallery rendered as a designed collage (presets), not a grid.

Use cases: Mood boards. · Typical pages: About, events.

Related: [Image collage](#image-collage), [Overlapping gallery](#overlapping-gallery).

**C. Default appearance** — Preset collage frames that fill with the collection’s first 5–9 items.

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Collage preset
- Gap
- Radius
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Sees an artistic arrangement.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “collage gallery” or browse **Galleries and portfolio → Editorial**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Presets valid for 5–9 items
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### 3D-style card stack gallery
<a id="card-stack-gallery"></a>

![3D-style card stack gallery — wireframe illustration](../wireframes/elements/card-stack-gallery.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `card-stack-gallery` |
| Category | 6. Galleries and portfolio › Interactive |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 5 — later / optional |
| Also covers | 3D-style visual gallery |

**B. Purpose** — Images shown as a perspective stack/coverflow the visitor swipes through (CSS 3D transforms, no WebGL).

Use cases: Album covers; Featured photos. · Typical pages: Music, home.

Related: [Carousel gallery](#carousel-gallery).

**C. Default appearance** — Centre image front, neighbours rotated ±35° and scaled 0.8 (coverflow).

Category defaults: Images from a Gallery collection laid out per type; 4 px gutters (theme grid spacing) by default; captions below or on hover.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |
| Per-item caption, alt*, credit, link, category, tags (in the collection) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Angle
- Depth
- Autoplay
- Plus the common Layout, Style, Border, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Galleries category.

**F. Children / nesting** — Items.

**G. Interactions** — Swipe/arrows/keys.

**H. Visitor experience** — Flicks through a 3D-looking stack.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “3d-style card stack gallery” or browse **Galleries and portfolio → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Per type (zoom, caption reveal, overlay). |
| Selected | Editor: gallery outline + item list in the panel (drag to reorder, edit caption/alt/link/category per item). |
| Empty | Editor: “Add images” drop zone. Public: the section is not output when the collection is empty. |
| Loading | Skeleton tiles with the dominant colour of each image; lazy-loaded beyond the first row. |
| Error | Missing items are skipped and reported in the gallery manager. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop columns as set (default 3–4). |
| Laptop (1024–1279 px) | Same or one fewer column. |
| Tablet (750–1023 px) | 2–3 columns. |
| Mobile (390–749 px) | 1–2 columns; horizontal types become swipeable. |
| Small mobile (< 390 px) | 1 column or 2 small columns (setting). |

**L. Accessibility and motion** — Falls back to a flat carousel with reduced motion. List semantics (<ul>/<li>) with figure/figcaption; every image needs alt text; lightbox is a modal <dialog> with focus trap, Esc to close, arrow keys to navigate, and position announced (“3 of 12”). Motion: Entrance: fade-up with 40 ms stagger per item. Lightbox opens with a 200 ms scale. Reduced motion: no stagger, instant lightbox.

**M. Data, integrations and acceptance** — Feasible with CSS transforms; true 3D scenes are out of scope for performance reasons. A Gallery collection (new table) — items reference Media Library assets with caption, alt, credit, link, category, tags, sort order. One collection can be used by several galleries.

Element-specific tests:
- [ ] Flat fallback with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
