# 15. Blog and dynamic content

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 19 element records · generated 2026-12-07

Category defaults — appearance: Uses the existing blog card style (image, centred title, date, excerpt).

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Blog listing](#blog-listing) | Listings | Element | P2 |
| [Blog grid](#blog-grid) | Listings | Element | P2 |
| [Blog masonry](#blog-masonry) | Listings | Element | P4 |
| [Featured article](#featured-article) | Highlights | Element | P2 |
| [Article header](#article-header) | Article templates | Element | P3 |
| [Article body](#article-body) | Article templates | Element | P3 |
| [Article metadata](#article-metadata) | Article templates | Element | P3 |
| [Author profile](#author-profile) | Article templates | Element | P4 |
| [Related articles](#related-articles) | Listings | Element | P2 |
| [Category archive](#category-archive) | Archives | Element | P4 |
| [Tag archive](#tag-archive) | Archives | Element | P4 |
| [Search results](#search-results) | Archives | Element | P3 |
| [Latest posts](#latest-posts) | Listings | Element | P2 |
| [Popular posts](#popular-posts) | Listings | Element | P5 |
| [Reading progress](#reading-progress) | Article templates | Element | P3 |
| [Table of contents](#table-of-contents) | Article templates | Element | P3 |
| [Article share controls](#article-share-controls) | Article templates | Element | P3 |
| [Dynamic content list](#dynamic-content-list) | Dynamic | Element | P4 |
| [CMS collection display](#cms-collection-display) | Dynamic | Element | P5 |

---

### Blog listing
<a id="blog-listing"></a>

![Blog listing — wireframe illustration](../wireframes/elements/blog-listing.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `blog-listing` |
| Category | 15. Blog and dynamic content › Listings |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 2 — first builder release |
| Also covers | Blog list |

**B. Purpose** — List of News articles with pagination (the existing /blogs/news, as an element).

Use cases: News page; Home news section. · Typical pages: Blog, home.

Related: [Blog grid](#blog-grid), [Latest posts](#latest-posts).

**C. Default appearance** — Stacked horizontal article cards.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Query | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated article cards.

**G. Interactions** — Links; pagination.

**H. Visitor experience** — Browses news.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “blog listing” or browse **Blog and dynamic content → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Existing news URLs unchanged
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Blog grid
<a id="blog-grid"></a>

![Blog grid — wireframe illustration](../wireframes/elements/blog-grid.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `blog-grid` |
| Category | 15. Blog and dynamic content › Listings |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Articles in a card grid.

Use cases: News page. · Typical pages: Blog.

Related: [Blog listing](#blog-listing), [Blog masonry](#blog-masonry).

**C. Default appearance** — Existing blog card grid 3/2/1.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Query | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Scans articles.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “blog grid” or browse **Blog and dynamic content → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Pagination crawlable
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Blog masonry
<a id="blog-masonry"></a>

![Blog masonry — wireframe illustration](../wireframes/elements/blog-masonry.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `blog-masonry` |
| Category | 15. Blog and dynamic content › Listings |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 4 |

**B. Purpose** — Articles in a masonry layout with mixed card heights.

Use cases: Editorial news. · Typical pages: Blog.

Related: [Blog grid](#blog-grid).

**C. Default appearance** — Masonry 3/2/1.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Query | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Browses a lively feed.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “blog masonry” or browse **Blog and dynamic content → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Row-first order matches date order
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Featured article
<a id="featured-article"></a>

![Featured article — wireframe illustration](../wireframes/elements/featured-article.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `featured-article` |
| Category | 15. Blog and dynamic content › Highlights |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — One article highlighted large (latest or chosen).

Use cases: Top of news page. · Typical pages: Blog, home.

Related: [Editorial card](#editorial-card).

**C. Default appearance** — Split hero: image | eyebrow, title, excerpt, Read more.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Article (latest/chosen) | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Link.

**H. Visitor experience** — Reads the main story.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “featured article” or browse **Blog and dynamic content → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] “Latest” updates automatically
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Article header
<a id="article-header"></a>

![Article header — wireframe illustration](../wireframes/elements/article-header.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `article-header` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 3 |

**B. Purpose** — Title, category, date, author and hero image block for article pages.

Use cases: Builder-made articles. · Typical pages: Articles.

Related: [Article metadata](#article-metadata).

**C. Default appearance** — Category eyebrow, H1, meta line, hero image.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound to current article | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Layout (stacked/overlay)
- Show author/date
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Category link.

**H. Visitor experience** — Knows what the article is.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “article header” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — H1; <time>. Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Article JSON-LD emitted
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Article body
<a id="article-body"></a>

![Article body — wireframe illustration](../wireframes/elements/article-body.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `article-body` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `richtext` |
| Delivery | Phase 3 |

**B. Purpose** — The article content area (rich text with media) at reading width.

Use cases: Articles. · Typical pages: Articles.

Related: [Rich text with media](#rich-text-with-media).

**C. Default appearance** — 65 ch column, 18 px text.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Width
- Typography
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Rich text blocks.

**G. Interactions** — Links.

**H. Visitor experience** — Reads comfortably.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “article body” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Headings feed the table of contents
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Article metadata
<a id="article-metadata"></a>

![Article metadata — wireframe illustration](../wireframes/elements/article-metadata.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `article-metadata` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 3 |

**B. Purpose** — Date, reading time, category and tags line.

Use cases: Articles, cards. · Typical pages: Articles.

Related: [Article header](#article-header).

**C. Default appearance** — Small muted text with separators.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Bound | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Fields
- Date format
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — None.

**G. Interactions** — Tag links.

**H. Visitor experience** — Sees context.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “article metadata” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — <time datetime>. Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Reading time auto-calculated
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Author profile
<a id="author-profile"></a>

![Author profile — wireframe illustration](../wireframes/elements/author-profile.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `author-profile` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 4 |

**B. Purpose** — Author box with photo, name, bio and links (bottom of articles).

Use cases: Articles. · Typical pages: Articles.

Related: [Team member card](#team-member-card).

**C. Default appearance** — Box: avatar left, name, short bio, links.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Author | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Style
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Links.

**H. Visitor experience** — Knows who wrote it.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “author profile” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Author records (team members). Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Author change updates boxes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Related articles
<a id="related-articles"></a>

![Related articles — wireframe illustration](../wireframes/elements/related-articles.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `related-articles` |
| Category | 15. Blog and dynamic content › Listings |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 2 — first builder release |
| Also covers | Related content |

**B. Purpose** — Articles related by category/tag, or chosen manually.

Use cases: End of articles. · Typical pages: Articles.

Related: [Related services](#related-services), [Latest posts](#latest-posts).

**C. Default appearance** — Row of 3 article cards.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Source (auto/manual) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Keeps reading.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “related articles” or browse **Blog and dynamic content → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Excludes the current article
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Category archive
<a id="category-archive"></a>

![Category archive — wireframe illustration](../wireframes/elements/category-archive.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `category-archive` |
| Category | 15. Blog and dynamic content › Archives |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 4 |
| Also covers | Category list |

**B. Purpose** — List of categories with counts, or a category’s article list.

Use cases: Blog sidebar; Category pages. · Typical pages: Blog.

Related: [Tag archive](#tag-archive).

**C. Default appearance** — Links with counts; or grid for one category.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Mode (list/category) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Browses by topic.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “category archive” or browse **Blog and dynamic content → Archives**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Counts correct per language
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Tag archive
<a id="tag-archive"></a>

![Tag archive — wireframe illustration](../wireframes/elements/tag-archive.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `tag-archive` |
| Category | 15. Blog and dynamic content › Archives |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 4 |
| Also covers | Tag list |

**B. Purpose** — Tag cloud/list or a tag’s article list.

Use cases: Blog sidebar. · Typical pages: Blog.

Related: [Category archive](#category-archive).

**C. Default appearance** — Chips.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Mode | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Browses by tag.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “tag archive” or browse **Blog and dynamic content → Archives**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Empty tags hidden
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Search results
<a id="search-results"></a>

![Search results — wireframe illustration](../wireframes/elements/search-results.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `search-results` |
| Category | 15. Blog and dynamic content › Archives |
| Type | Element |
| Renderer family | `search` |
| Delivery | Phase 3 |

**B. Purpose** — Results list for site search grouped by type.

Use cases: /search page. · Typical pages: Search.

Related: [Search field](#search-field).

**C. Default appearance** — Groups (Pages, Services, Products, News) with result rows.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Groups
- Per-page
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links; pagination.

**H. Visitor experience** — Finds what they searched.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “search results” or browse **Blog and dynamic content → Archives**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Results count in heading; role=status. Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Existing /search page preserved
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Latest posts
<a id="latest-posts"></a>

![Latest posts — wireframe illustration](../wireframes/elements/latest-posts.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `latest-posts` |
| Category | 15. Blog and dynamic content › Listings |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The N newest articles (compact list or cards).

Use cases: Home, footer. · Typical pages: Home.

Related: [Blog listing](#blog-listing).

**C. Default appearance** — 3 compact cards.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Count | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Sees what’s new.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “latest posts” or browse **Blog and dynamic content → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Updates when a new article publishes
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Popular posts
<a id="popular-posts"></a>

![Popular posts — wireframe illustration](../wireframes/elements/popular-posts.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `popular-posts` |
| Category | 15. Blog and dynamic content › Listings |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Most-viewed articles from first-party analytics.

Use cases: Sidebar. · Typical pages: Blog.

Related: [Latest posts](#latest-posts).

**C. Default appearance** — Numbered compact list.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Period (30/90 days) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source query (category/tag/author)
- Sort
- Limit/offset
- Columns per breakpoint
- Fields shown (image, date, excerpt, author, category)
- Card variant
- Empty-state text
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Reads what others read.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “popular posts” or browse **Blog and dynamic content → Listings**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Requires first-party analytics data; hidden (or falls back to latest) until enough data exists — never invented. Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Fallback to latest when no data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Reading progress
<a id="reading-progress"></a>

![Reading progress — wireframe illustration](../wireframes/elements/reading-progress.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `reading-progress` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 3 |

**B. Purpose** — Thin bar at the top showing how far through the article the reader is.

Use cases: Long articles. · Typical pages: Articles.

Related: [Table of contents](#table-of-contents).

**C. Default appearance** — 3 px accent bar under the header.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| (none — purely visual) | — | — | — |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Colour
- Position
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — None.

**G. Interactions** — Scroll-linked.

**H. Visitor experience** — Knows how much is left.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “reading progress” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — aria-hidden (decorative). Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] No layout shift
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Table of contents
<a id="table-of-contents"></a>

![Table of contents — wireframe illustration](../wireframes/elements/table-of-contents.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `table-of-contents` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `article` |
| Delivery | Phase 3 |

**B. Purpose** — Auto-generated list of the page’s headings with jump links and scrollspy.

Use cases: Articles; Long service pages; Policies. · Typical pages: Articles, policies.

Related: [Anchor navigation](#anchor-navigation), [Sticky container](#sticky-container).

**C. Default appearance** — Boxed list “On this page”, current heading highlighted; sticky on desktop.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Heading levels (H2–H3) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Sticky
- Numbering
- Collapsible on mobile
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — None.

**G. Interactions** — Jump + scrollspy.

**H. Visitor experience** — Navigates a long page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “table of contents” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — <nav aria-label="Table of contents">. Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Updates when headings change
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Article share controls
<a id="article-share-controls"></a>

![Article share controls — wireframe illustration](../wireframes/elements/article-share-controls.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `article-share-controls` |
| Category | 15. Blog and dynamic content › Article templates |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 3 |

**B. Purpose** — Share bar specialised for articles (title/excerpt prefilled).

Use cases: Articles. · Typical pages: Articles.

Related: [Social sharing](#social-sharing).

**C. Default appearance** — Vertical sticky share icons on desktop / row on mobile.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Networks | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Sticky side
- Style
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — None.

**G. Interactions** — Share.

**H. Visitor experience** — Shares the article.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “article share controls” or browse **Blog and dynamic content → Article templates**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Prefills title
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Dynamic content list
<a id="dynamic-content-list"></a>

![Dynamic content list — wireframe illustration](../wireframes/elements/dynamic-content-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `dynamic-content-list` |
| Category | 15. Blog and dynamic content › Dynamic |
| Type | Element |
| Renderer family | `repeater` |
| Delivery | Phase 4 |
| Also covers | Dynamic collection grid, Filterable content list |

**B. Purpose** — Lists records from any supported source (services, products, articles, events, artists, gallery items) using a chosen card template.

Use cases: Events list; Artist list. · Typical pages: All.

Related: [CMS collection display](#cms-collection-display), [Repeater component](#repeater).

**C. Default appearance** — Template repeated per record; optional filters.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Source | Yes | — | Owner-entered |
| Query (filters, sort, limit) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Template
- Layout
- Filters shown
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — One card template with bound fields.

**G. Interactions** — Links/filters.

**H. Visitor experience** — Sees an always-up-to-date list.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “dynamic content list” or browse **Blog and dynamic content → Dynamic**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] New record appears without editing the page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### CMS collection display
<a id="cms-collection-display"></a>

![CMS collection display — wireframe illustration](../wireframes/elements/cms-collection-display.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `cms-collection-display` |
| Category | 15. Blog and dynamic content › Dynamic |
| Type | Element |
| Renderer family | `repeater` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Displays an owner-defined content collection (custom types like “Equipment”, “Credits”).

Use cases: Gear list; Credits database. · Typical pages: Services, projects.

Related: [Dynamic content list](#dynamic-content-list).

**C. Default appearance** — Table or card list from the collection’s fields.

Category defaults: Uses the existing blog card style (image, centred title, date, excerpt).

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Data · Layout · Style · Typography · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Advanced)

- Display (table/cards)
- Fields
- Plus the common Data, Layout, Style, Typography, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Blog category.

**F. Children / nesting** — Template.

**G. Interactions** — Sort/filter.

**H. Visitor experience** — Browses structured info.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “cms collection display” or browse **Blog and dynamic content → Dynamic**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Card lift, title underline. |
| Selected | Editor: outline; query settings in the panel. |
| Empty | “No articles yet” message (editable) or hidden (setting). |
| Loading | None (server-rendered). |
| Error | Unavailable source → hidden + flagged. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Columns as set (default 3). |
| Laptop (1024–1279 px) | 3. |
| Tablet (750–1023 px) | 2. |
| Mobile (390–749 px) | 1. |
| Small mobile (< 390 px) | 1. |

**L. Accessibility and motion** — Article lists as <ul> of <article>; dates in <time datetime>; pagination is <nav aria-label="Pagination">. Motion: Entrance fade-up with stagger.

**M. Data, integrations and acceptance** — Custom collections (new: owner-defined fields). Articles from the existing News blog pages (content/ + CMS pages under /blogs/news), per language; query: category/tag, sort (newest, oldest, title), limit, offset.

Element-specific tests:
- [ ] Field changes in the collection reflect
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
