# 2. Typography and text

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 34 element records · generated 2026-12-07

Category defaults — appearance: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Heading](#heading) | Headings | Element | P2 |
| [Subheading](#subheading) | Headings | Element | P2 |
| [Rich text](#rich-text) | Body text | Element | P2 |
| [Paragraph](#paragraph) | Body text | Element | P2 |
| [Eyebrow text](#eyebrow-text) | Labels | Element | P2 |
| [Display typography](#display-typography) | Headings | Element | P3 |
| [Large editorial typography](#large-editorial-typography) | Headings | Element | P3 |
| [Animated text](#animated-text) | Animated | Element | P4 |
| [Rotating text](#rotating-text) | Animated | Element | P4 |
| [Typewriter text](#typewriter-text) | Animated | Element | P4 |
| [Highlighted text](#highlighted-text) | Styled text | Element | P3 |
| [Gradient text](#gradient-text) | Styled text | Element | P3 |
| [Outlined text](#outlined-text) | Styled text | Element | P3 |
| [Vertical text](#vertical-text) | Styled text | Element | P4 |
| [Marquee text](#marquee-text) | Animated | Element | P3 |
| [Text ticker](#text-ticker) | Animated | Element | P4 |
| [Pull quote](#pull-quote) | Quotes | Element | P3 |
| [Blockquote (with citation)](#blockquote) | Quotes | Element | P2 |
| [Drop cap](#drop-cap) | Body text | Element | P4 |
| [Caption](#caption) | Labels | Element | P2 |
| [Image caption (with credit)](#image-caption) | Labels | Nested/attached element | P2 |
| [Label](#label) | Labels | Element | P2 |
| [Overline](#overline) | Labels | Element | P3 |
| [Bullet list](#unordered-list) | Lists | Element | P2 |
| [Numbered list](#numbered-list) | Lists | Element | P2 |
| [Icon list](#icon-list) | Lists | Element | P2 |
| [Rich text with media](#rich-text-with-media) | Body text | Element | P3 |
| [Expandable text](#expandable-text) | Disclosure | Element | P3 |
| [Read-more text](#read-more-text) | Disclosure | Element | P3 |
| [Text reveal](#text-reveal) | Animated | Element | P4 |
| [Text mask](#text-mask) | Styled text | Element | P4 |
| [Text on image](#text-on-image) | Styled text | Element | P2 |
| [Text path](#text-path) | Styled text | Element | P5 |
| [Code block](#code-block) | Body text | Element | P5 |

---

### Heading
<a id="heading"></a>

![Heading — wireframe illustration](../wireframes/elements/heading.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `heading` |
| Category | 2. Typography and text › Headings |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Titles a page or section; the backbone of the page outline.

Use cases: Section titles; Card titles; Page H1. · Typical pages: All.

Related: [Subheading](#subheading), [Display typography](#display-typography), [Eyebrow text](#eyebrow-text).

**C. Default appearance** — Heading font, scale step h2 by default (≈ 3.2 rem desktop / 2.4 rem mobile), ink colour, 0 top margin, 12 px bottom.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |
| Link (optional) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Level H1–H6 (independent of visual size)
- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Max lines with ellipsis (optional)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Inline formatting only (bold, italic, highlight, link).

**G. Interactions** — Optional link.

**H. Visitor experience** — Reads a clear title.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “heading” or browse **Typography and text → Headings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Real h1–h6; editor warns on skipped levels and multiple H1s. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Visual size and level change independently
- [ ] Spanish text edits only the ES page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Subheading
<a id="subheading"></a>

![Subheading — wireframe illustration](../wireframes/elements/subheading.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `subheading` |
| Category | 2. Typography and text › Headings |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A secondary line under a heading that frames it.

Use cases: Tagline under a hero heading; Section intro line. · Typical pages: All.

Related: [Heading](#heading), [Paragraph](#paragraph).

**C. Default appearance** — Body font, 1.25× body size, muted ink (70% opacity), max 60 ch.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Inline formatting.

**G. Interactions** — None.

**H. Visitor experience** — Reads a short supporting line.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “subheading” or browse **Typography and text → Headings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Renders <p> (not a heading) to keep the outline clean. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Muted colour still passes AA contrast
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Rich text
<a id="rich-text"></a>

![Rich text — wireframe illustration](../wireframes/elements/rich-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `rich-text` |
| Category | 2. Typography and text › Body text |
| Type | Element |
| Renderer family | `richtext` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Formatted body copy: paragraphs, lists, links, bold/italic, inline images.

Use cases: Service descriptions; About text; Policy pages. · Typical pages: All.

Related: [Paragraph](#paragraph), [Rich text with media](#rich-text-with-media), [Blockquote (with citation)](#blockquote).

**C. Default appearance** — Body font, 1.6 line height, 16 px paragraph spacing, links in the link colour, lists with 24 px indent.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (rich) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Column count (1–3) with gap
- Link style override
- Paragraph spacing
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Paragraphs, headings H2–H4, lists, links, inline images, quotes (formatting toolbar).

**G. Interactions** — Links.

**H. Visitor experience** — Reads well-formatted text.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “rich text” or browse **Typography and text → Body text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Type directly on the canvas; the floating toolbar offers bold, italic, link, lists, H2–H4, quote and clear; pasted content is cleaned (Word/Docs styles removed).
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Semantic markup only (no inline styles); headings inside rich text participate in the outline. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Pasting from Google Docs keeps bold/italic/links only
- [ ] Link inside rich text appears in the Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Paragraph
<a id="paragraph"></a>

![Paragraph — wireframe illustration](../wireframes/elements/paragraph.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `paragraph` |
| Category | 2. Typography and text › Body text |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A single plain paragraph with typography control.

Use cases: Short descriptions; Captions under sections. · Typical pages: All.

Related: [Rich text](#rich-text).

**C. Default appearance** — Body font and size, ink colour.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Inline formatting.

**G. Interactions** — None.

**H. Visitor experience** — Reads text.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “paragraph” or browse **Typography and text → Body text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <p>. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Line breaks preserved (Shift+Enter)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Eyebrow text
<a id="eyebrow-text"></a>

![Eyebrow text — wireframe illustration](../wireframes/elements/eyebrow-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `eyebrow-text` |
| Category | 2. Typography and text › Labels |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Small uppercase label above a heading to set context.

Use cases: “RECORDING STUDIO” above a hero title; Category above a card title. · Typical pages: All.

Related: [Overline](#overline), [Label](#label).

**C. Default appearance** — 12 px uppercase, 0.12 em letter spacing, accent colour, 8 px below.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a small category label.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “eyebrow text” or browse **Typography and text → Labels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <p>; uppercase via CSS so screen readers read normal case. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Uppercase applied by CSS, source text keeps its case
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Display typography
<a id="display-typography"></a>

![Display typography — wireframe illustration](../wireframes/elements/display-typography.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `display-typography` |
| Category | 2. Typography and text › Headings |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 3 |

**B. Purpose** — Very large statement type for heroes and posters.

Use cases: Home hero statement; Event title. · Typical pages: Home, events.

Related: [Large editorial typography](#large-editorial-typography), [Heading](#heading).

**C. Default appearance** — Clamp(4rem, 9vw, 11rem), tight line height 0.95, weight 700/heading token.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Fluid scaling min/max
- Balance line breaks
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Inline formatting.

**G. Interactions** — None.

**H. Visitor experience** — Sees bold poster-like type.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “display typography” or browse **Typography and text → Headings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Heading level chosen separately (default H1 when first on page). Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Never overflows at 320 px (fluid clamp)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Large editorial typography
<a id="large-editorial-typography"></a>

![Large editorial typography — wireframe illustration](../wireframes/elements/large-editorial-typography.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `large-editorial-typography` |
| Category | 2. Typography and text › Headings |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 3 |

**B. Purpose** — Magazine-style large text block mixing sizes and italic accents in one statement.

Use cases: Brand statements; About page manifesto. · Typical pages: About, home.

Related: [Display typography](#display-typography), [Pull quote](#pull-quote).

**C. Default appearance** — Multi-line statement at 3–5 rem with selected words styled differently (italic serif, accent colour, outlined).

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text with styled spans | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Accent span style (italic/colour/outline/highlight)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Styled inline spans.

**G. Interactions** — None.

**H. Visitor experience** — Reads a confident brand statement.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “large editorial typography” or browse **Typography and text → Headings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Styled spans are presentational (no meaning lost). Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Accent span style changes all spans in the block
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Animated text
<a id="animated-text"></a>

![Animated text — wireframe illustration](../wireframes/elements/animated-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `animated-text` |
| Category | 2. Typography and text › Animated |
| Type | Element |
| Renderer family | `text-anim` |
| Delivery | Phase 4 |

**B. Purpose** — Text that animates in (fade per word, slide, blur) when scrolled into view.

Use cases: Hero headlines; Section intros. · Typical pages: Home, landing.

Related: [Split-text animation](#split-text-animation), [Text reveal](#text-reveal).

**C. Default appearance** — Same as heading; animation plays once when 30% visible.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Animation (fade-words, slide-letters, blur-in)
- Duration, stagger, delay, easing
- Replay on re-enter
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Scroll-triggered.

**H. Visitor experience** — Sees the words animate in.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “animated text” or browse **Typography and text → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Full text present in the DOM from the start; aria-label not split per letter; reduced motion shows text instantly. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Screen reader reads the whole sentence once
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Rotating text
<a id="rotating-text"></a>

![Rotating text — wireframe illustration](../wireframes/elements/rotating-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `rotating-text` |
| Category | 2. Typography and text › Animated |
| Type | Element |
| Renderer family | `text-anim` |
| Delivery | Phase 4 |

**B. Purpose** — A sentence where one word cycles through options (“We record | mix | master”).

Use cases: Hero lines listing services. · Typical pages: Home, services.

Related: [Typewriter text](#typewriter-text).

**C. Default appearance** — Static prefix/suffix with a highlighted rotating word (accent colour) sliding up every 2.5 s.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Prefix | — | — | Owner-entered |
| Rotating words | Yes | Yes | Owner-entered |
| Suffix | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Interval
- Transition (slide, fade, flip)
- Pause on hover
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Timed loop; pauses when off-screen.

**H. Visitor experience** — Sees the key word change.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “rotating text” or browse **Typography and text → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Screen readers get the full list once (“record, mix, master”); pause control for > 5 s loops (WCAG 2.2.2). Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Pause button stops rotation
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Typewriter text
<a id="typewriter-text"></a>

![Typewriter text — wireframe illustration](../wireframes/elements/typewriter-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `typewriter-text` |
| Category | 2. Typography and text › Animated |
| Type | Element |
| Renderer family | `text-anim` |
| Delivery | Phase 4 |

**B. Purpose** — Types a phrase character by character with a blinking caret.

Use cases: Playful hero lines. · Typical pages: Home.

Related: [Rotating text](#rotating-text).

**C. Default appearance** — Monospace-friendly (matches the SF Mono theme), caret in accent.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Phrases | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Typing speed
- Delete speed
- Loop
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Timed.

**H. Visitor experience** — Watches the text type out.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “typewriter text” or browse **Typography and text → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Final text available to assistive tech; reduced motion shows final phrase. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Stops after one cycle with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Highlighted text
<a id="highlighted-text"></a>

![Highlighted text — wireframe illustration](../wireframes/elements/highlighted-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `highlighted-text` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 3 |

**B. Purpose** — Heading with a marker-style highlight behind chosen words.

Use cases: Emphasise “Book today”. · Typical pages: All.

Related: [Gradient text](#gradient-text).

**C. Default appearance** — Accent tint band behind the selected words (60% height), optional animated sweep.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text with highlighted span | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Highlight colour, height, angle
- Animate sweep on view
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Spans.

**G. Interactions** — None.

**H. Visitor experience** — Notices the key words.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “highlighted text” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Highlight is decorative; contrast measured on the highlight colour. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Highlight wraps across lines
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Gradient text
<a id="gradient-text"></a>

![Gradient text — wireframe illustration](../wireframes/elements/gradient-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `gradient-text` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 3 |

**B. Purpose** — Text filled with a colour gradient.

Use cases: Event titles; Disco-themed headlines. · Typical pages: Events, home.

Related: [Highlighted text](#highlighted-text), [Outlined text](#outlined-text).

**C. Default appearance** — background-clip:text with a 2–3 stop gradient (presets from the design system).

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Gradient preset or stops + angle
- Animated gradient shift
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees colourful type.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “gradient text” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Fallback solid colour for forced-colors mode; contrast checked against the darkest/lightest stop. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Windows High Contrast shows readable solid text
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Outlined text
<a id="outlined-text"></a>

![Outlined text — wireframe illustration](../wireframes/elements/outlined-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `outlined-text` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 3 |

**B. Purpose** — Hollow text with a stroke outline.

Use cases: Poster-style backgrounds words; Large decorative titles. · Typical pages: Events, record label.

Related: [Gradient text](#gradient-text).

**C. Default appearance** — Transparent fill, 1–3 px stroke in ink/accent.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Stroke width/colour
- Fill on hover
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Optional fill on hover.

**H. Visitor experience** — Sees bold outline type.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “outlined text” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Use only at large sizes (editor warns < 32 px). Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Warning shown below 32 px
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Vertical text
<a id="vertical-text"></a>

![Vertical text — wireframe illustration](../wireframes/elements/vertical-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `vertical-text` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 4 |

**B. Purpose** — Text rotated 90° along an edge, e.g. a section label on the side.

Use cases: Side labels on editorial layouts. · Typical pages: Projects, artist pages.

Related: [Eyebrow text](#eyebrow-text).

**C. Default appearance** — writing-mode vertical-rl, small caps, letter-spaced.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Direction (up/down)
- Hide on mobile (default)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a stylish side label.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “vertical text” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Readable text (not an image); hidden on mobile to avoid cramped layouts. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Renders horizontally if shown on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Marquee text
<a id="marquee-text"></a>

![Marquee text — wireframe illustration](../wireframes/elements/marquee-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `marquee-text` |
| Category | 2. Typography and text › Animated |
| Type | Element |
| Renderer family | `marquee` |
| Delivery | Phase 3 |

**B. Purpose** — A continuously scrolling line of text (announcements, artist names).

Use cases: “NOW BOOKING • MIXING • MASTERING •” band; Event line-up ticker. · Typical pages: Home, events.

Related: [Text ticker](#text-ticker), [Announcement bar](#announcement-bar).

**C. Default appearance** — Full-width band, items separated by a symbol, scrolling left at 40 px/s; duplicated seamlessly.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |
| Separator | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Speed
- Direction
- Pause on hover
- Background
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Hover pauses.

**H. Visitor experience** — Sees a moving ribbon of text.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “marquee text” or browse **Typography and text → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Duplicate copies aria-hidden; pause control; reduced motion stops scrolling and shows a static line. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] No jump at loop point
- [ ] Reduced motion: static
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text ticker
<a id="text-ticker"></a>

![Text ticker — wireframe illustration](../wireframes/elements/text-ticker.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-ticker` |
| Category | 2. Typography and text › Animated |
| Type | Element |
| Renderer family | `marquee` |
| Delivery | Phase 4 |

**B. Purpose** — Rotates short messages one at a time (news ticker style).

Use cases: Latest release / next event headlines. · Typical pages: Home.

Related: [Marquee text](#marquee-text).

**C. Default appearance** — Single line with a label chip (“NEW”) and messages sliding up every 4 s.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | — | — | Owner-entered |
| Messages (text + optional link) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Interval
- Transition
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Messages can link.

**H. Visitor experience** — Reads rotating short updates.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text ticker” or browse **Typography and text → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Pause control; messages are a list for screen readers. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Each message link appears in the Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Pull quote
<a id="pull-quote"></a>

![Pull quote — wireframe illustration](../wireframes/elements/pull-quote.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `pull-quote` |
| Category | 2. Typography and text › Quotes |
| Type | Element |
| Renderer family | `quote` |
| Delivery | Phase 3 |

**B. Purpose** — A short highlighted excerpt pulled out of an article for emphasis.

Use cases: Artist interview highlights. · Typical pages: Articles, artist pages.

Related: [Blockquote (with citation)](#blockquote), [Quote card](#quote-card).

**C. Default appearance** — Large italic text (1.6 rem) with accent bar on the left or large quotation mark; optional float left/right in rich text.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Quote | Yes | — | Owner-entered |
| Attribution | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Accent style (bar/quote mark/none)
- Float in text (desktop)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a memorable line called out.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “pull quote” or browse **Typography and text → Quotes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <figure><blockquote> + <figcaption>. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Float disabled on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Blockquote (with citation)
<a id="blockquote"></a>

![Blockquote (with citation) — wireframe illustration](../wireframes/elements/blockquote.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `blockquote` |
| Category | 2. Typography and text › Quotes |
| Type | Element |
| Renderer family | `quote` |
| Delivery | Phase 2 — first builder release |
| Also covers | Citation |

**B. Purpose** — Quotes an external source, with an optional citation line and link.

Use cases: Press quotes; Testimonials in text. · Typical pages: Articles, press kit.

Related: [Pull quote](#pull-quote), [Testimonial card](#testimonial-card).

**C. Default appearance** — Indented block with a 3 px left border, body size italic, citation below in small caps.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Quote | Yes | — | Owner-entered |
| Citation name | — | — | Owner-entered |
| Source title | — | — | Owner-entered |
| Source URL | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Border colour
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Inline formatting.

**G. Interactions** — Citation link.

**H. Visitor experience** — Reads a credited quote.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “blockquote (with citation)” or browse **Typography and text → Quotes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <blockquote cite> with <cite> in a <figcaption>. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Citation URL validated
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Drop cap
<a id="drop-cap"></a>

![Drop cap — wireframe illustration](../wireframes/elements/drop-cap.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `drop-cap` |
| Category | 2. Typography and text › Body text |
| Type | Element |
| Renderer family | `richtext` |
| Delivery | Phase 4 |

**B. Purpose** — Rich text whose first letter is a large decorative initial.

Use cases: Story intros, long-form articles. · Typical pages: Articles, about.

Related: [Rich text](#rich-text).

**C. Default appearance** — First letter 3 lines tall in the heading font/accent colour, text wrapping around it.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Lines tall (2–4)
- Initial colour/font
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Paragraph text.

**G. Interactions** — None.

**H. Visitor experience** — Sees an elegant opening letter.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “drop cap” or browse **Typography and text → Body text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Uses ::first-letter so the word is read normally. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Screen reader reads the first word intact
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Caption
<a id="caption"></a>

![Caption — wireframe illustration](../wireframes/elements/caption.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `caption` |
| Category | 2. Typography and text › Labels |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Small explanatory text under media or a table.

Use cases: Photo descriptions; Chart notes. · Typical pages: All.

Related: [Image caption (with credit)](#image-caption).

**C. Default appearance** — 13 px, muted ink, 6 px above.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Inline formatting/links.

**G. Interactions** — None.

**H. Visitor experience** — Reads small explanatory text.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “caption” or browse **Typography and text → Labels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Inside a figure → <figcaption>; else <p>. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Becomes figcaption when nested in an image figure
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image caption (with credit)
<a id="image-caption"></a>

![Image caption (with credit) — wireframe illustration](../wireframes/elements/image-caption.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-caption` |
| Category | 2. Typography and text › Labels |
| Type | Nested/attached element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Caption attached to an image element, with photographer credit.

Use cases: Event photos with photographer credit. · Typical pages: Gallery, articles.

Related: [Caption](#caption), [Image with caption](#image-with-caption), [Image with credits](#image-with-credits).

**C. Default appearance** — Under the image or overlaid on the bottom gradient; credit right-aligned in smaller text.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Caption | — | — | Owner-entered |
| Credit | — | — | Owner-entered |
| Credit link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Placement (below/overlay)
- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Child of an image only.

**G. Interactions** — Credit link.

**H. Visitor experience** — Sees who took the photo.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image caption (with credit)” or browse **Typography and text → Labels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <figcaption>; credit link labelled. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Defaults to the media item’s caption/credit; per-use override saved
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Label
<a id="label"></a>

![Label — wireframe illustration](../wireframes/elements/label.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `label` |
| Category | 2. Typography and text › Labels |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Short non-heading text tag, e.g. “Duration:” in a spec list.

Use cases: Key/value lines; Form-like displays. · Typical pages: Services, products.

Related: [Eyebrow text](#eyebrow-text).

**C. Default appearance** — 14 px semibold, ink.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Reads labelled information.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “label” or browse **Typography and text → Labels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <span>/<dt> when used in a description list. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Inside a list becomes a <dt>
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Overline
<a id="overline"></a>

![Overline — wireframe illustration](../wireframes/elements/overline.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `overline` |
| Category | 2. Typography and text › Labels |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 3 |

**B. Purpose** — A line with a short rule before the text, used above headings (variant of eyebrow with a rule).

Use cases: Section intros in editorial layouts. · Typical pages: About, projects.

Related: [Eyebrow text](#eyebrow-text).

**C. Default appearance** — 24 px accent rule + 12 px uppercase text.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Rule length/colour
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a refined label.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “overline” or browse **Typography and text → Labels**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Rule aria-hidden. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Rule colour follows accent token
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Bullet list
<a id="unordered-list"></a>

![Bullet list — wireframe illustration](../wireframes/elements/unordered-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `unordered-list` |
| Category | 2. Typography and text › Lists |
| Type | Element |
| Renderer family | `list` |
| Delivery | Phase 2 — first builder release |
| Also covers | List, Unordered list |

**B. Purpose** — Unordered list of points.

Use cases: What’s included in a session; Equipment lists. · Typical pages: Services, about.

Related: [Icon list](#icon-list), [Numbered list](#numbered-list).

**C. Default appearance** — Disc bullets in the accent colour, 8 px item gap, 24 px indent.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Bullet style (disc, dash, check, custom icon)
- Columns (1–3)
- Item gap
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Items with inline formatting; nested lists up to 2 levels.

**G. Interactions** — None.

**H. Visitor experience** — Scans a list.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “bullet list” or browse **Typography and text → Lists**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <ul>/<li>. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Nested list renders as nested <ul>
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Numbered list
<a id="numbered-list"></a>

![Numbered list — wireframe illustration](../wireframes/elements/numbered-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `numbered-list` |
| Category | 2. Typography and text › Lists |
| Type | Element |
| Renderer family | `list` |
| Delivery | Phase 2 — first builder release |
| Also covers | Ordered list |

**B. Purpose** — Ordered list for steps and rankings.

Use cases: How booking works; Top tracks. · Typical pages: Services, articles.

Related: [Process steps](#process-steps), [Bullet list](#unordered-list).

**C. Default appearance** — Decimal numbers; optional large circled numbers in the accent colour.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |
| Start at | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Number style (decimal, circled, roman, letters)
- Columns
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Items; nested lists.

**G. Interactions** — None.

**H. Visitor experience** — Follows steps in order.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “numbered list” or browse **Typography and text → Lists**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <ol start>. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Start number honoured
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Icon list
<a id="icon-list"></a>

![Icon list — wireframe illustration](../wireframes/elements/icon-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `icon-list` |
| Category | 2. Typography and text › Lists |
| Type | Element |
| Renderer family | `list` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — List where each item has its own icon (and optional link).

Use cases: Contact details (phone, email, address); Feature lists with ticks. · Typical pages: Contact, services, footer.

Related: [Bullet list](#unordered-list), [Contact information](#contact-information).

**C. Default appearance** — Icon (20 px, accent) + text per row, 12 px gap; inline or stacked.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items (icon, text, link) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Layout stacked/inline
- Icon size/colour
- Divider between items
- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Items.

**G. Interactions** — Per-item link.

**H. Visitor experience** — Scans icons and text quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “icon list” or browse **Typography and text → Lists**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Icons decorative (aria-hidden) unless meaningful (then labelled). Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Per-item link appears in the Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Rich text with media
<a id="rich-text-with-media"></a>

![Rich text with media — wireframe illustration](../wireframes/elements/rich-text-with-media.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `rich-text-with-media` |
| Category | 2. Typography and text › Body text |
| Type | Element |
| Renderer family | `richtext` |
| Delivery | Phase 3 |

**B. Purpose** — Article-style text with images, videos and embeds placed between paragraphs.

Use cases: Blog posts; Project write-ups. · Typical pages: Articles, projects.

Related: [Rich text](#rich-text), [Article body](#article-body).

**C. Default appearance** — Reading-width text; media blocks full width of the column or floated (desktop).

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content with media blocks | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Media width (column/wide/full)
- Float images (desktop)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Paragraphs, headings, lists, quotes, images, videos, embeds.

**G. Interactions** — Links, media.

**H. Visitor experience** — Reads a rich article.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “rich text with media” or browse **Typography and text → Body text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — All media have alt/captions; embeds titled. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Images inserted are tracked in Media “where used”
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Expandable text
<a id="expandable-text"></a>

![Expandable text — wireframe illustration](../wireframes/elements/expandable-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `expandable-text` |
| Category | 2. Typography and text › Disclosure |
| Type | Element |
| Renderer family | `disclosure` |
| Delivery | Phase 3 |

**B. Purpose** — Shows a summary with a “Show more” control revealing the full text.

Use cases: Long service descriptions; Artist bios. · Typical pages: Services, team.

Related: [Read-more text](#read-more-text), [Accordion](#accordion).

**C. Default appearance** — First N lines visible with a fade; “Show more ▾” link toggles.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |
| More label | — | — | Owner-entered |
| Less label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Collapsed lines (2–8)
- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Rich text.

**G. Interactions** — Toggle.

**H. Visitor experience** — Reads more only if interested.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “expandable text” or browse **Typography and text → Disclosure**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Button with aria-expanded; hidden text is in the DOM. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Content is indexable (present in HTML)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Read-more text
<a id="read-more-text"></a>

![Read-more text — wireframe illustration](../wireframes/elements/read-more-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `read-more-text` |
| Category | 2. Typography and text › Disclosure |
| Type | Element |
| Renderer family | `disclosure` |
| Delivery | Phase 3 |

**B. Purpose** — An excerpt with a link that goes to the full content on another page.

Use cases: News teasers; Service teasers linking to the detail page. · Typical pages: Home, blog lists.

Related: [Expandable text](#expandable-text), [Article card](#article-card).

**C. Default appearance** — Excerpt (3 lines) + “Read more →” link.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Excerpt | Yes | — | Owner-entered |
| Link | Yes | — | Owner-entered |
| Link label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Link.

**H. Visitor experience** — Clicks through to the full story.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “read-more text” or browse **Typography and text → Disclosure**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Link text includes the target title for screen readers. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Missing link blocks publishing
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text reveal
<a id="text-reveal"></a>

![Text reveal — wireframe illustration](../wireframes/elements/text-reveal.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-reveal` |
| Category | 2. Typography and text › Animated |
| Type | Element |
| Renderer family | `text-anim` |
| Delivery | Phase 4 |

**B. Purpose** — Text that brightens/fills word by word as the visitor scrolls through it.

Use cases: Mission statements. · Typical pages: About, home.

Related: [Animated text](#animated-text).

**C. Default appearance** — Large text starting at 20% opacity; each word reaches 100% as scroll progresses.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Start/end opacity
- Scroll distance
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Scroll-linked.

**H. Visitor experience** — Sees the statement light up as they scroll.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text reveal” or browse **Typography and text → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Text always in DOM; reduced motion shows full opacity; contrast of the start state does not block reading (full text available immediately on focus). Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Reduced motion: full opacity
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text mask
<a id="text-mask"></a>

![Text mask — wireframe illustration](../wireframes/elements/text-mask.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-mask` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `text` |
| Delivery | Phase 4 |

**B. Purpose** — Large text filled with an image or video.

Use cases: “DISCO” filled with a studio photo. · Typical pages: Home, events.

Related: [Gradient text](#gradient-text), [Image mask](#image-mask).

**C. Default appearance** — Huge heading (8–14 rem) with background-clip:text using an image or muted looping video.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |
| Fill media | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Fill position/scale
- Animate fill
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Sees a striking image-filled word.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text mask” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Fallback solid colour for forced colours; heading readable as text. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Fallback colour in forced-colors mode
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text on image
<a id="text-on-image"></a>

![Text on image — wireframe illustration](../wireframes/elements/text-on-image.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-on-image` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `media-overlay` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Heading/text placed over an image with a readable overlay.

Use cases: Banner tiles; Category tiles. · Typical pages: Home, shop.

Related: [Image with title overlay](#image-with-title-overlay), [Hero CTA banner](#hero-banner).

**C. Default appearance** — Image with gradient overlay (bottom 60%) and white text bottom-left.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Heading | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Text position (9-point)
- Overlay type/colour/opacity
- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — Text elements.

**G. Interactions** — Optional link.

**H. Visitor experience** — Reads text clearly over a photo.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text on image” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — Contrast checked against the overlay. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Contrast warning when overlay < AA
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text path
<a id="text-path"></a>

![Text path — wireframe illustration](../wireframes/elements/text-path.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-path` |
| Category | 2. Typography and text › Styled text |
| Type | Element |
| Renderer family | `svg-text` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Text following a curve or circle (badges, rotating stamps).

Use cases: Circular “BOOK NOW • BOOK NOW” stamp. · Typical pages: Home, events.

Related: [Vertical text](#vertical-text).

**C. Default appearance** — SVG text along a circle/wave path; optional slow rotation.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Path (circle, arc, wave)
- Size
- Rotation animation
- Font family token
- Size (scale step or px, per breakpoint)
- Weight
- Line height
- Letter spacing
- Text transform
- Colour token
- Alignment (per breakpoint)
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None.

**G. Interactions** — Optional link.

**H. Visitor experience** — Sees playful curved text.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text path” or browse **Typography and text → Styled text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — SVG with <title>; rotation stops on reduced motion. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] Readable as text by screen readers
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Code block
<a id="code-block"></a>

![Code block — wireframe illustration](../wireframes/elements/code-block.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `code-block` |
| Category | 2. Typography and text › Body text |
| Type | Element |
| Renderer family | `code` |
| Delivery | Phase 5 — later / optional |
| Also covers | Preformatted text |

**B. Purpose** — Preformatted text or code shown as-is (monospace, preserved spacing).

Use cases: Technical specs; Lyrics with exact line breaks. · Typical pages: Articles.

Related: [Rich text](#rich-text).

**C. Default appearance** — Dark panel, monospace (SF Mono token), horizontal scroll, optional copy button.

Category defaults: Uses the site’s heading and body type tokens; dark ink (#000 base text) on white, accent #2346b6 for links. Left-aligned by default; centred when inserted inside a centred section.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |
| Language label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Typography · Style · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Theme light/dark
- Wrap lines
- Show copy button
- Plus the common Typography, Style, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Text category.

**F. Children / nesting** — None (plain text, never executed).

**G. Interactions** — Copy button.

**H. Visitor experience** — Reads exact formatting; can copy.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “code block” or browse **Typography and text → Body text**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Links inside text underline on hover; colour follows the link-style token. |
| Selected | Editor: outline + inline toolbar (bold, italic, link, list, clear formatting). |
| Empty | Editor shows placeholder text in grey; an empty element is not output on the public site. |
| Loading | None. |
| Error | Text longer than the optional limit shows a warning in the panel, never truncated silently. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Desktop size from the type scale. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Fluid scale: size interpolates between desktop and mobile values (CSS clamp). |
| Mobile (390–749 px) | Mobile size from the type scale (headings ~70% of desktop); line length ≤ 40 characters for display sizes. |
| Small mobile (< 390 px) | Minimum body size 15 px; long words wrap (overflow-wrap: anywhere). |

**L. Accessibility and motion** — <pre><code>; region labelled; copy announces success. Semantic tags (h1–h6, p, blockquote, ul/ol, figcaption). Editor warns about skipped heading levels and more than one H1 per page. Contrast checked against its background (WCAG AA 4.5:1 body, 3:1 large text). Motion: Entrance: none / fade / slide / blur-in / per-word or per-letter reveal (split-text, staggered 20–80 ms). Reduced motion: text appears immediately.

**M. Data, integrations and acceptance** — Static text, per language (EN and ES stored separately). Optional binding to a field of a dynamic source (service name, article title…).

Element-specific tests:
- [ ] HTML in the content is shown as text, never rendered
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
