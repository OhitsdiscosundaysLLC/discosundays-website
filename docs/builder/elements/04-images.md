# 4. Images and photography

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 30 element records · generated 2026-12-07

Category defaults — appearance: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Single image](#single-image) | Basic | Element | P2 |
| [Image with caption](#image-with-caption) | Basic | Element | P2 |
| [Image with title overlay](#image-with-title-overlay) | Overlays | Element | P2 |
| [Image with description overlay](#image-with-description-overlay) | Overlays | Element | P3 |
| [Image with button overlay](#image-with-button-overlay) | Overlays | Element | P3 |
| [Circular image](#circular-image) | Shapes | Element | P2 |
| [Rounded image](#rounded-image) | Shapes | Element | P2 |
| [Full-bleed image](#full-bleed-image) | Large format | Element | P2 |
| [Background image](#background-image) | Large format | Element | P2 |
| [Image collage](#image-collage) | Multi-image | Element | P3 |
| [Overlapping images](#overlapping-images) | Multi-image | Element | P3 |
| [Image comparison (side by side)](#image-comparison) | Comparison | Element | P4 |
| [Before-and-after slider](#before-and-after-image) | Comparison | Element | P3 |
| [Interactive hotspot image](#image-hotspot) | Interactive | Element | P4 |
| [Image with hover reveal](#image-with-hover-reveal) | Interactive | Element | P3 |
| [Image with parallax](#image-parallax) | Motion | Element | P4 |
| [Image mask](#image-mask) | Shapes | Element | P4 |
| [Image with frame](#image-with-frame) | Shapes | Element | P4 |
| [Portrait image](#portrait-image) | Subject presets | Element | P2 |
| [Artist portrait](#artist-portrait) | Subject presets | Element | P3 |
| [Album artwork](#album-artwork) | Subject presets | Element | P3 |
| [Event poster](#event-poster) | Subject presets | Element | P3 |
| [Studio photograph](#studio-photograph) | Subject presets | Element | P3 |
| [Logo image](#logo-image) | Brand | Element | P2 |
| [Responsive picture (art direction)](#responsive-picture) | Basic | Element | P2 |
| [Image carousel](#image-carousel) | Multi-image | Element | P2 |
| [Image thumbnail](#image-thumbnail) | Basic | Element | P3 |
| [Image lightbox trigger](#image-lightbox-trigger) | Interactive | Element | P2 |
| [Image with metadata](#image-with-metadata) | Information | Element | P4 |
| [Image with credits](#image-with-credits) | Information | Element | P3 |

---

### Single image
<a id="single-image"></a>

![Single image — wireframe illustration](../wireframes/elements/single-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `single-image` |
| Category | 4. Images and photography › Basic |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |
| Also covers | Image |

**B. Purpose** — Shows one photo or graphic from the Media Library.

Use cases: Studio photos; Product shots; Inline illustrations. · Typical pages: All.

Related: [Responsive picture (art direction)](#responsive-picture), [Image with caption](#image-with-caption).

**C. Default appearance** — Image at 100% of its column, natural aspect ratio by default, theme media radius 10 px.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Optional caption (child).

**G. Interactions** — Optional link or lightbox.

**H. Visitor experience** — Sees a sharp, fast-loading image.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “single image” or browse **Images and photography → Basic**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] srcset contains widths up to the original size, never upscaled
- [ ] Replacing the media item everywhere updates this image
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with caption
<a id="image-with-caption"></a>

![Image with caption — wireframe illustration](../wireframes/elements/image-with-caption.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-caption` |
| Category | 4. Images and photography › Basic |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Image with a caption/credit line beneath it.

Use cases: Event photos; Press photos. · Typical pages: Gallery, articles.

Related: [Image caption (with credit)](#image-caption), [Image with credits](#image-with-credits).

**C. Default appearance** — Image + 13 px caption 8 px below, left aligned.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |
| Caption | — | — | Owner-entered |
| Credit | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Caption alignment
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Image caption.

**G. Interactions** — None.

**H. Visitor experience** — Understands the photo’s context.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with caption” or browse **Images and photography → Basic**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — <figure>/<figcaption>. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Caption defaults from the media item
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with title overlay
<a id="image-with-title-overlay"></a>

![Image with title overlay — wireframe illustration](../wireframes/elements/image-with-title-overlay.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-title-overlay` |
| Category | 4. Images and photography › Overlays |
| Type | Element |
| Renderer family | `media-overlay` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Image with a title over a dark gradient, often linking somewhere.

Use cases: Category tiles (Recording, Mixing…); Artist tiles. · Typical pages: Home, services.

Related: [Text on image](#text-on-image), [Image with description overlay](#image-with-description-overlay).

**C. Default appearance** — Image 4:3, bottom gradient 0→60% black, white title bottom-left 24 px inset.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Title position
- Overlay strength
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Optional link (whole tile).

**H. Visitor experience** — Taps a tile to explore.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with title overlay” or browse **Images and photography → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Whole tile clickable via single link
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with description overlay
<a id="image-with-description-overlay"></a>

![Image with description overlay — wireframe illustration](../wireframes/elements/image-with-description-overlay.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-description-overlay` |
| Category | 4. Images and photography › Overlays |
| Type | Element |
| Renderer family | `media-overlay` |
| Delivery | Phase 3 |

**B. Purpose** — Image that reveals a title and description over it (always or on hover).

Use cases: Project tiles; Service tiles with a one-line pitch. · Typical pages: Projects, services.

Related: [Image with hover reveal](#image-with-hover-reveal).

**C. Default appearance** — Title visible; description slides up on hover (desktop) or shown under the title (touch).

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Description | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Reveal: always / on hover
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Hover/focus reveal.

**H. Visitor experience** — Gets a quick summary over the photo.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with description overlay” or browse **Images and photography → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Description in DOM (not hover-only for keyboard users: focus reveals too). Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Keyboard focus reveals description
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with button overlay
<a id="image-with-button-overlay"></a>

![Image with button overlay — wireframe illustration](../wireframes/elements/image-with-button-overlay.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-button-overlay` |
| Category | 4. Images and photography › Overlays |
| Type | Element |
| Renderer family | `media-overlay` |
| Delivery | Phase 3 |

**B. Purpose** — Image with a centred call-to-action button.

Use cases: “Shop the collection” banners. · Typical pages: Shop, home.

Related: [Hero CTA banner](#hero-banner).

**C. Default appearance** — Image 16:9 with 30% dark overlay and a centred primary button.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Button label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Button style/position
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Button.

**G. Interactions** — Button click.

**H. Visitor experience** — Clicks a clear CTA over imagery.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with button overlay” or browse **Images and photography → Overlays**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Destination required
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Circular image
<a id="circular-image"></a>

![Circular image — wireframe illustration](../wireframes/elements/circular-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `circular-image` |
| Category | 4. Images and photography › Shapes |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Image cropped to a circle (avatars, artist faces).

Use cases: Team members; Testimonials. · Typical pages: Team, about.

Related: [Portrait image](#portrait-image), [Profile card](#profile-card).

**C. Default appearance** — 1:1 crop with 50% radius, optional ring border.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Size per breakpoint
- Ring border colour/width
- Focal point
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Optional link.

**H. Visitor experience** — Sees a friendly round portrait.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “circular image” or browse **Images and photography → Shapes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Focal point keeps the face centred
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Rounded image
<a id="rounded-image"></a>

![Rounded image — wireframe illustration](../wireframes/elements/rounded-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `rounded-image` |
| Category | 4. Images and photography › Shapes |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Image with a chosen corner radius (S/M/L/pill) from the radius scale.

Use cases: Soft-cornered content images. · Typical pages: All.

Related: [Single image](#single-image).

**C. Default appearance** — Radius from token (theme 10 px default).

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Radius token or per-corner
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Optional link.

**H. Visitor experience** — Sees a softened image.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “rounded image” or browse **Images and photography → Shapes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Changing the radius token updates all rounded images
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full-bleed image
<a id="full-bleed-image"></a>

![Full-bleed image — wireframe illustration](../wireframes/elements/full-bleed-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-bleed-image` |
| Category | 4. Images and photography › Large format |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Edge-to-edge image spanning the full viewport width.

Use cases: Studio panorama; Event crowd shot. · Typical pages: Home, events.

Related: [Full-width container](#full-width-container), [Background image](#background-image).

**C. Default appearance** — 100vw, height by ratio or fixed vh, no radius.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Height (ratio or vh)
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees an immersive photo.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full-bleed image” or browse **Images and photography → Large format**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Large hero images marked LCP (eager + fetchpriority=high) when first on page. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] First-on-page image gets fetchpriority=high
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Background image
<a id="background-image"></a>

![Background image — wireframe illustration](../wireframes/elements/background-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `background-image` |
| Category | 4. Images and photography › Large format |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Image used as a section/container background with overlay (setting of the parent, exposed as an element in the library for discoverability).

Use cases: Hero backgrounds. · Typical pages: All.

Related: [Background wrapper](#background-wrapper).

**C. Default appearance** — Covers the parent box, focal point, optional fixed attachment.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Focal point
- Size/repeat
- Overlay
- Mobile image
- Fixed attachment (desktop only)
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Parent content.

**G. Interactions** — None.

**H. Visitor experience** — Sees atmosphere behind content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “background image” or browse **Images and photography → Large format**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Decorative; important information never only in the background image. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Fixed attachment disabled on iOS (unsupported) automatically
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image collage
<a id="image-collage"></a>

![Image collage — wireframe illustration](../wireframes/elements/image-collage.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-collage` |
| Category | 4. Images and photography › Multi-image |
| Type | Element |
| Renderer family | `image-multi` |
| Delivery | Phase 3 |

**B. Purpose** — A designed arrangement of 3–5 images of different sizes.

Use cases: Studio vibe collage; Event recap. · Typical pages: About, events.

Related: [Collage gallery](#collage-gallery), [Overlapping images](#overlapping-images).

**C. Default appearance** — Preset arrangements (1 large + 2 small, 2×2 staggered, 3 overlapping); 8 px gaps.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Images (3–5) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Arrangement preset
- Gap
- Radius
- Mobile: keep / stack / 2-column
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Images (3–5).

**G. Interactions** — Optional lightbox.

**H. Visitor experience** — Sees a lively photo composition.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image collage” or browse **Images and photography → Multi-image**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Each preset renders with 3, 4 and 5 images
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Overlapping images
<a id="overlapping-images"></a>

![Overlapping images — wireframe illustration](../wireframes/elements/overlapping-images.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `overlapping-images` |
| Category | 4. Images and photography › Multi-image |
| Type | Element |
| Renderer family | `layers` |
| Delivery | Phase 3 |

**B. Purpose** — Two images layered with an offset for depth.

Use cases: About sections; Founder story. · Typical pages: About, team.

Related: [Overlapping layout](#overlapping-layout).

**C. Default appearance** — Back image 75% width; front image 55% width offset bottom-right with a white border and shadow.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Back image | Yes | — | Owner-entered |
| Front image | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Offset
- Front border/shadow
- Mobile: side by side / stacked
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Two images.

**G. Interactions** — None.

**H. Visitor experience** — Sees a layered, designed photo pair.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “overlapping images” or browse **Images and photography → Multi-image**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] No overlap on small mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image comparison (side by side)
<a id="image-comparison"></a>

![Image comparison (side by side) — wireframe illustration](../wireframes/elements/image-comparison.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-comparison` |
| Category | 4. Images and photography › Comparison |
| Type | Element |
| Renderer family | `image-multi` |
| Delivery | Phase 4 |

**B. Purpose** — Two images shown side by side with labels (e.g. raw vs edited cover art).

Use cases: Design options; Room setups. · Typical pages: Projects.

Related: [Before-and-after slider](#before-and-after-image).

**C. Default appearance** — Two equal columns with labels above each; stacks on mobile.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image A | Yes | — | Owner-entered |
| Label A | — | — | Owner-entered |
| Image B | Yes | — | Owner-entered |
| Label B | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Gap
- Ratio
- Labels position
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Compares two images at a glance.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image comparison (side by side)” or browse **Images and photography → Comparison**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Stacks on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Before-and-after slider
<a id="before-and-after-image"></a>

![Before-and-after slider — wireframe illustration](../wireframes/elements/before-and-after-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `before-and-after-image` |
| Category | 4. Images and photography › Comparison |
| Type | Element |
| Renderer family | `before-after` |
| Delivery | Phase 3 |
| Also covers | Before-and-after slider (interactive), Image comparison slider |

**B. Purpose** — One image over another with a draggable divider revealing the difference.

Use cases: Mixing/mastering visual (waveform before/after); Studio renovation. · Typical pages: Services, projects.

Related: [Before-and-after gallery](#before-and-after-gallery), [Image comparison (side by side)](#image-comparison).

**C. Default appearance** — Images stacked; vertical divider with a round handle at 50%; “Before/After” labels.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Before image | Yes | — | Owner-entered |
| After image | Yes | — | Owner-entered |
| Labels | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Start position
- Orientation (horizontal/vertical)
- Handle style
- Labels
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Drag/swipe handle; click to jump; keyboard arrows.

**H. Visitor experience** — Drags to see the change.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “before-and-after slider” or browse **Images and photography → Comparison**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Handle is a slider (role=slider, aria-valuenow, arrow keys). Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Arrow keys move the divider 5%
- [ ] Touch drag does not scroll the page horizontally
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Interactive hotspot image
<a id="image-hotspot"></a>

![Interactive hotspot image — wireframe illustration](../wireframes/elements/image-hotspot.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-hotspot` |
| Category | 4. Images and photography › Interactive |
| Type | Element |
| Renderer family | `hotspot` |
| Delivery | Phase 4 |
| Also covers | Image hotspot (interactive), Hotspot |

**B. Purpose** — Image with clickable markers that show a tooltip/card (gear in the studio, merch on a model).

Use cases: Studio equipment tour; Shoppable photo. · Typical pages: Studio, shop.

**C. Default appearance** — Pulsing accent dots positioned in %; card with title/text/link opens beside the dot.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Hotspots (x%, y%, title, text, link/product) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Marker style
- Open on hover/click
- Card position auto/fixed
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Hotspot items.

**G. Interactions** — Click/tap marker opens card; Esc closes.

**H. Visitor experience** — Explores details by tapping points.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “interactive hotspot image” or browse **Images and photography → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Markers are buttons with labels; card is a dialog/popover; list fallback for screen readers. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Positions stay correct at every width
- [ ] Keyboard reaches every marker
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with hover reveal
<a id="image-with-hover-reveal"></a>

![Image with hover reveal — wireframe illustration](../wireframes/elements/image-with-hover-reveal.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-hover-reveal` |
| Category | 4. Images and photography › Interactive |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Shows a second image or overlay content when hovered.

Use cases: Before/after on hover; Product alternate view. · Typical pages: Shop, projects.

Related: [Hover-reveal gallery](#hover-reveal-gallery).

**C. Default appearance** — Cross-fade to the second image (300 ms) or overlay slide-up.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Hover image or overlay content | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Transition
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Overlay content.

**G. Interactions** — Hover/focus; tap toggles on touch.

**H. Visitor experience** — Discovers extra content on hover.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with hover reveal” or browse **Images and photography → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Never hides essential info behind hover only. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Tap toggles on touch devices
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with parallax
<a id="image-parallax"></a>

![Image with parallax — wireframe illustration](../wireframes/elements/image-parallax.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-parallax` |
| Category | 4. Images and photography › Motion |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 4 |

**B. Purpose** — Image that moves slower than the page while scrolling for depth.

Use cases: Hero images; Section breaks. · Typical pages: Home, about.

Related: [Parallax scene](#parallax-scene).

**C. Default appearance** — Image 120% tall inside a clipped box; translateY linked to scroll (speed 0.1–0.4).

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Speed
- Direction
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Scroll-linked (transform only, GPU).

**H. Visitor experience** — Feels depth while scrolling.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with parallax” or browse **Images and photography → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Disabled with reduced motion and on low-power devices. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] No layout shift (CLS 0)
- [ ] Off with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image mask
<a id="image-mask"></a>

![Image mask — wireframe illustration](../wireframes/elements/image-mask.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-mask` |
| Category | 4. Images and photography › Shapes |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 4 |

**B. Purpose** — Image clipped to a shape (blob, arch, circle, star, custom SVG).

Use cases: Artist portraits in arch shapes; Playful event visuals. · Typical pages: Artist pages, events.

Related: [Text mask](#text-mask), [Circular image](#circular-image).

**C. Default appearance** — CSS mask/clip-path with preset shapes.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Shape preset or SVG
- Mask scale/position
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a distinctive shaped image.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image mask” or browse **Images and photography → Shapes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Custom SVG mask sanitised
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with frame
<a id="image-with-frame"></a>

![Image with frame — wireframe illustration](../wireframes/elements/image-with-frame.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-frame` |
| Category | 4. Images and photography › Shapes |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 4 |

**B. Purpose** — Image inside a decorative frame (polaroid, vinyl sleeve, offset border).

Use cases: Throwback photos; Album art. · Typical pages: Record label, about.

Related: [Album artwork](#album-artwork).

**C. Default appearance** — Frame presets: polaroid (white border, caption area), offset outline (8 px offset accent border), vinyl (record peeking out).

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |
| Frame caption | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Frame preset
- Frame colour
- Rotation (−6° to 6°)
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a playful framed photo.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with frame” or browse **Images and photography → Shapes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Rotation reset on mobile (setting)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Portrait image
<a id="portrait-image"></a>

![Portrait image — wireframe illustration](../wireframes/elements/portrait-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `portrait-image` |
| Category | 4. Images and photography › Subject presets |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Tall 3:4/4:5 image preset with focal point on faces.

Use cases: Team, artists. · Typical pages: Team, artist pages.

Related: [Artist portrait](#artist-portrait), [Circular image](#circular-image).

**C. Default appearance** — 4:5 ratio, cover crop, focal point upper third.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Caption.

**G. Interactions** — Optional link.

**H. Visitor experience** — Sees well-framed people.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “portrait image” or browse **Images and photography → Subject presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Ratio 4:5 at all breakpoints unless overridden
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist portrait
<a id="artist-portrait"></a>

![Artist portrait — wireframe illustration](../wireframes/elements/artist-portrait.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-portrait` |
| Category | 4. Images and photography › Subject presets |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Portrait with the artist’s name and role overlaid, linking to their profile.

Use cases: Record label roster. · Typical pages: Record label, team.

Related: [Artist card](#artist-card), [Portrait image](#portrait-image).

**C. Default appearance** — 4:5 image, name in display type bottom-left, role eyebrow above.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Artist name | Yes | — | Owner-entered |
| Role/genre | — | — | Owner-entered |
| Profile link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Name typography
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Link to profile.

**H. Visitor experience** — Identifies an artist instantly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist portrait” or browse **Images and photography → Subject presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Optionally bound to an Artist record (Artist directory). Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Bound artist updates name/photo everywhere
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Album artwork
<a id="album-artwork"></a>

![Album artwork — wireframe illustration](../wireframes/elements/album-artwork.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `album-artwork` |
| Category | 4. Images and photography › Subject presets |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Square cover art with optional vinyl peek and streaming link.

Use cases: Releases; Discography. · Typical pages: Record label, music.

Related: [Album card](#album-card), [Album artwork gallery](#album-artwork-gallery).

**C. Default appearance** — 1:1 cover, 4 px radius, optional vinyl disc sliding out on hover.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Cover | Yes | — | Owner-entered |
| Release title | Yes | — | Owner-entered |
| Streaming link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Vinyl peek on hover
- Shadow
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Hover vinyl; link.

**H. Visitor experience** — Sees the release art.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “album artwork” or browse **Images and photography → Subject presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Vinyl animation off with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Event poster
<a id="event-poster"></a>

![Event poster — wireframe illustration](../wireframes/elements/event-poster.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `event-poster` |
| Category | 4. Images and photography › Subject presets |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Poster-ratio (2:3) image for event flyers, with date badge.

Use cases: Upcoming shows; Event archives. · Typical pages: Events.

Related: [Event card](#event-card).

**C. Default appearance** — 2:3 image, date badge top-left (day/month).

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Poster | Yes | — | Owner-entered |
| Event date | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Badge style
- Hover zoom
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Link/lightbox.

**H. Visitor experience** — Sees the flyer with the date.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “event poster” or browse **Images and photography → Subject presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Past events can auto-show a “Past” badge
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Studio photograph
<a id="studio-photograph"></a>

![Studio photograph — wireframe illustration](../wireframes/elements/studio-photograph.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `studio-photograph` |
| Category | 4. Images and photography › Subject presets |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Landscape 3:2 preset for room/equipment photos with optional gear caption.

Use cases: Studio rooms; Equipment. · Typical pages: Services, about.

Related: [Studio portfolio gallery](#studio-portfolio-gallery).

**C. Default appearance** — 3:2 ratio, caption chip bottom-right (e.g. “Room A · Neve console”).

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |
| Caption chip | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Optional lightbox.

**H. Visitor experience** — Sees the studio space.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “studio photograph” or browse **Images and photography → Subject presets**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Chip hidden when empty
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Logo image
<a id="logo-image"></a>

![Logo image — wireframe illustration](../wireframes/elements/logo-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `logo-image` |
| Category | 4. Images and photography › Brand |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Logo (SVG/PNG) at a fixed height, optionally greyscale until hover.

Use cases: Partner logos; Press logos; Site logo. · Typical pages: Home, press kit, footer.

Related: [Logo wall](#logo-wall).

**C. Default appearance** — Height 32–64 px, width auto, contained.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Logo | Yes | — | Owner-entered |
| Company name (alt) | Yes | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Height per breakpoint
- Greyscale until hover
- Opacity
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Optional link.

**H. Visitor experience** — Recognises partners.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “logo image” or browse **Images and photography → Brand**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt = company name. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] SVG sanitised on upload
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Responsive picture (art direction)
<a id="responsive-picture"></a>

![Responsive picture (art direction) — wireframe illustration](../wireframes/elements/responsive-picture.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `responsive-picture` |
| Category | 4. Images and photography › Basic |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Different image crops/files per breakpoint (wide on desktop, square on mobile).

Use cases: Heroes needing a vertical mobile version. · Typical pages: Home, landing.

Related: [Single image](#single-image).

**C. Default appearance** — <picture> with sources per breakpoint.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Desktop image | Yes | — | Owner-entered |
| Tablet image | — | — | Owner-entered |
| Mobile image | — | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Ratio per breakpoint
- Focal point per image
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Always sees a well-cropped image.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “responsive picture (art direction)” or browse **Images and photography → Basic**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Mobile receives only the mobile file (network check)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image carousel
<a id="image-carousel"></a>

![Image carousel — wireframe illustration](../wireframes/elements/image-carousel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-carousel` |
| Category | 4. Images and photography › Multi-image |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 2 — first builder release |
| Also covers | Image slider |

**B. Purpose** — A slideshow of images with arrows/dots and optional autoplay.

Use cases: Studio photo slideshow; Testimonials with photos. · Typical pages: Home, services.

Related: [Carousel gallery](#carousel-gallery), [Slider gallery (one at a time)](#slider-gallery).

**C. Default appearance** — One slide visible (or N), arrows at sides, dots below, 16:9.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Slides (image, alt, caption, link) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Slides visible per breakpoint
- Autoplay + interval
- Loop
- Transition (slide/fade)
- Arrows/dots style
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — Slides (images; slide can contain text/button).

**G. Interactions** — Arrows, dots, swipe, keyboard.

**H. Visitor experience** — Browses photos.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image carousel” or browse **Images and photography → Multi-image**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Carousel pattern: labelled region, slide “x of n”, autoplay pauses on hover/focus and has a pause button. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Autoplay stops on focus
- [ ] Swipe works on iOS/Android
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image thumbnail
<a id="image-thumbnail"></a>

![Image thumbnail — wireframe illustration](../wireframes/elements/image-thumbnail.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-thumbnail` |
| Category | 4. Images and photography › Basic |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Small square image that opens the full image in a lightbox.

Use cases: Docs, small previews. · Typical pages: Articles.

Related: [Thumbnail gallery](#thumbnail-gallery).

**C. Default appearance** — 96–160 px square, cover crop.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Alt text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Size
- Radius
- Open full image in lightbox
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Lightbox.

**H. Visitor experience** — Taps to enlarge.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image thumbnail” or browse **Images and photography → Basic**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Lightbox loads the full-size image only on open
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image lightbox trigger
<a id="image-lightbox-trigger"></a>

![Image lightbox trigger — wireframe illustration](../wireframes/elements/image-lightbox-trigger.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-lightbox-trigger` |
| Category | 4. Images and photography › Interactive |
| Type | Element |
| Renderer family | `lightbox` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Any image (or button) that opens one or more images in a full-screen viewer.

Use cases: Enlarge photos; Open a gallery from a single cover image. · Typical pages: All.

Related: [Lightbox gallery](#lightbox-gallery).

**C. Default appearance** — Image with a zoom cursor/icon on hover.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Trigger image | Yes | — | Owner-entered |
| Images in viewer | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Viewer: captions, counter, thumbnails, zoom
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Opens modal viewer.

**H. Visitor experience** — Views images large.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image lightbox trigger” or browse **Images and photography → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Dialog with focus trap; Esc closes; arrows navigate. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Focus returns to the trigger on close
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with metadata
<a id="image-with-metadata"></a>

![Image with metadata — wireframe illustration](../wireframes/elements/image-with-metadata.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-metadata` |
| Category | 4. Images and photography › Information |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 4 |

**B. Purpose** — Image with structured details beside/below it (date, location, camera, tags).

Use cases: Photography portfolio entries. · Typical pages: Gallery, projects.

Related: [Image with credits](#image-with-credits).

**C. Default appearance** — Image + small two-column key/value list.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Metadata rows (label, value) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Metadata layout
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Learns about the photo.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with metadata” or browse **Images and photography → Information**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Metadata as <dl>. Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Rows render as a description list
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image with credits
<a id="image-with-credits"></a>

![Image with credits — wireframe illustration](../wireframes/elements/image-with-credits.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-with-credits` |
| Category | 4. Images and photography › Information |
| Type | Element |
| Renderer family | `image` |
| Delivery | Phase 3 |

**B. Purpose** — Image with photographer/artist credit always visible (overlay corner or below).

Use cases: Press-use photos; Collaborator work. · Typical pages: Press kit, gallery.

Related: [Image caption (with credit)](#image-caption).

**C. Default appearance** — Small credit text in the bottom-right corner on a translucent chip.

Category defaults: Image fills its box with object-fit cover and the theme media radius (10 px); focal point decides cropping. No border by default.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Credit | Yes | — | Owner-entered |
| Credit link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Effects · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Image (Media Library)
- Alt text / decorative
- Aspect ratio per breakpoint
- Object fit + focal point
- Radius, border, shadow
- Hover effect
- Link
- Lazy / eager (LCP) loading
- Mobile image (art direction)
- Credit position/style
- Plus the common Layout, Style, Border, Effects, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Images category.

**F. Children / nesting** — None.

**G. Interactions** — Credit link.

**H. Visitor experience** — Sees who to credit.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image with credits” or browse **Images and photography → Information**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional zoom (1.04), brightness or overlay reveal. |
| Selected | Editor: outline + “Replace / Edit crop / Alt text” toolbar. |
| Empty | Editor: grey placeholder with “Choose image”; not output publicly until an image is chosen. |
| Loading | Blurred low-quality placeholder or dominant colour until loaded; lazy-loaded below the fold. |
| Error | Broken source shows the alt text on a neutral box and is listed in the Improvement Center. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Width from layout; srcset widths 375–2400. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Optional tablet aspect ratio/focal point. |
| Mobile (390–749 px) | Optional mobile image (art direction) and mobile aspect ratio; full width of its column. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Alt text required unless marked decorative (alt=""). Linked images need an accessible name. Captions use <figure>/<figcaption>. Motion: Entrance: fade / scale-in / clip reveal (left, up, circle); hover zoom; parallax (0.1–0.4 speed). Reduced motion: static image.

**M. Data, integrations and acceptance** — Media Library item (Vercel Blob or site file). Responsive sizes via the image optimiser; alt/caption/credit stored on the media item with per-use overrides.

Element-specific tests:
- [ ] Credit pulled from media item by default
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
