# 7. Cards and content components

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 35 element records · generated 2026-12-07

Category defaults — appearance: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Basic card](#basic-card) | General | Container | P2 |
| [Image card](#image-card) | General | Container | P2 |
| [Video card](#video-card) | Media | Container | P3 |
| [Editorial card](#editorial-card) | Content | Container | P3 |
| [Artist card](#artist-card) | People | Container | P3 |
| [Event card](#event-card) | Events | Container | P3 |
| [Project card](#project-card) | Portfolio | Container | P3 |
| [Service card](#service-card) | Business | Container | P2 |
| [Product card](#product-card) | Business | Container | P2 |
| [Membership card](#membership-card) | Business | Container | P3 |
| [Testimonial card](#testimonial-card) | Social proof | Container | P2 |
| [Quote card](#quote-card) | Content | Container | P3 |
| [Team member card](#team-member-card) | People | Container | P2 |
| [Partner card](#partner-card) | Organisations | Container | P4 |
| [Sponsor card](#sponsor-card) | Organisations | Container | P4 |
| [Article card](#article-card) | Content | Container | P2 |
| [Blog card (compact)](#blog-card) | Content | Container | P3 |
| [Podcast card](#podcast-card) | Media | Container | P4 |
| [Album card](#album-card) | Media | Container | P3 |
| [Playlist card](#playlist-card) | Media | Container | P4 |
| [Pricing card](#pricing-card) | Business | Container | P2 |
| [Statistic card](#statistic-card) | Data | Container | P3 |
| [Feature card](#feature-card) | General | Container | P2 |
| [Icon card](#icon-card) | General | Container | P3 |
| [Glass card](#glass-card) | Styled | Container | P4 |
| [Floating card](#floating-card) | Styled | Container | P4 |
| [Horizontal card](#horizontal-card) | Layout variants | Container | P2 |
| [Vertical card](#vertical-card) | Layout variants | Container | P2 |
| [Expandable card](#expandable-card) | Interactive | Container | P3 |
| [Flip card](#flip-card) | Interactive | Container | P3 |
| [Interactive hover card](#interactive-hover-card) | Interactive | Container | P3 |
| [Comparison card](#comparison-card) | Business | Container | P4 |
| [Profile card](#profile-card) | People | Container | P3 |
| [Contact card](#contact-card) | Business | Container | P2 |
| [Location card](#location-card) | Business | Container | P3 |

---

### Basic card
<a id="basic-card"></a>

![Basic card — wireframe illustration](../wireframes/elements/basic-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `basic-card` |
| Category | 7. Cards and content components › General |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A surface holding a title, text and an optional button — the generic building block.

Use cases: Info blocks; Feature summaries. · Typical pages: All.

Related: [Feature card](#feature-card), [Icon card](#icon-card).

**C. Default appearance** — White, 10 px radius, 24 px padding, title + text + text button.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Title | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Button | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Any elements (slot: body).

**G. Interactions** — Optional whole-card link.

**H. Visitor experience** — Reads a tidy content block.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “basic card” or browse **Cards and content components → General**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Nested elements editable inside
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Image card
<a id="image-card"></a>

![Image card — wireframe illustration](../wireframes/elements/image-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `image-card` |
| Category | 7. Cards and content components › General |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Card with an image on top, then title and text.

Use cases: Feature tiles; Simple listings. · Typical pages: All.

Related: [Basic card](#basic-card), [Editorial card](#editorial-card).

**C. Default appearance** — Image 4:3 top, 16 px content padding.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots: media, body.

**G. Interactions** — Link.

**H. Visitor experience** — Scans an image and title.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “image card” or browse **Cards and content components → General**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Media position left on desktop renders horizontal
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video card
<a id="video-card"></a>

![Video card — wireframe illustration](../wireframes/elements/video-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-card` |
| Category | 7. Cards and content components › Media |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Card whose media is a video (plays inline or in a lightbox).

Use cases: Session clips with descriptions. · Typical pages: Music, services.

Related: [Video gallery item](#video-gallery-item).

**C. Default appearance** — Poster with play button, title, duration.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Description | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Play inline / lightbox
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Play.

**H. Visitor experience** — Watches a clip from a card.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video card” or browse **Cards and content components → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Only one card video plays at once
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Editorial card
<a id="editorial-card"></a>

![Editorial card — wireframe illustration](../wireframes/elements/editorial-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `editorial-card` |
| Category | 7. Cards and content components › Content |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Magazine-style card: large image, category, serif-feel headline, excerpt, byline.

Use cases: Features, interviews. · Typical pages: Home, blog.

Related: [Article card](#article-card).

**C. Default appearance** — Image 3:2, eyebrow, 1.5 rem headline, 2-line excerpt, small byline.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Category | — | — | Owner-entered |
| Headline | Yes | — | Owner-entered |
| Excerpt | — | — | Owner-entered |
| Byline | — | — | Owner-entered |
| Link | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link.

**H. Visitor experience** — Is drawn into a story.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “editorial card” or browse **Cards and content components → Content**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Headline clamps at 3 lines
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist card
<a id="artist-card"></a>

![Artist card — wireframe illustration](../wireframes/elements/artist-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-card` |
| Category | 7. Cards and content components › People |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Artist photo, name, genre, short bio and social/streaming links.

Use cases: Roster pages. · Typical pages: Record label.

Related: [Artist portrait](#artist-portrait), [Profile card](#profile-card).

**C. Default appearance** — Portrait 4:5, name, genre chip, 2-line bio, icon row.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Artist | Yes | — | Bound to site data |
| Photo | — | — | Owner-entered |
| Name | — | — | Owner-entered |
| Genre | — | — | Owner-entered |
| Bio | — | — | Owner-entered |
| Links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link to profile; icon links.

**H. Visitor experience** — Meets an artist.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist card” or browse **Cards and content components → People**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Artist record (new) — one place to update name/photo/links. Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Record change updates all artist cards
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Event card
<a id="event-card"></a>

![Event card — wireframe illustration](../wireframes/elements/event-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `event-card` |
| Category | 7. Cards and content components › Events |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Event with date block, title, venue, time and ticket/RSVP button.

Use cases: Upcoming events list. · Typical pages: Events, home.

Related: [Event poster](#event-poster), Upcoming events (section).

**C. Default appearance** — Date block (day large, month small) left; title, venue · time; button right; past events greyed.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Event | Yes | — | Bound to site data |
| Title | — | — | Owner-entered |
| Date/time | Yes | — | Owner-entered |
| Venue | — | — | Owner-entered |
| Ticket link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Past-event behaviour (hide/grey/badge)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Ticket link; add-to-calendar (.ics).

**H. Visitor experience** — Knows when and where.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “event card” or browse **Cards and content components → Events**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — Date in <time>. <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Event records (new). Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Past events auto-marked by date
- [ ] .ics download valid
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Project card
<a id="project-card"></a>

![Project card — wireframe illustration](../wireframes/elements/project-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `project-card` |
| Category | 7. Cards and content components › Portfolio |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — A production/project with cover, artist/client, services delivered and link.

Use cases: Credits/portfolio. · Typical pages: Projects.

Related: [Project showcase gallery](#project-showcase-gallery).

**C. Default appearance** — Cover 1:1, title, artist, service chips (Recording · Mixing).

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Cover | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Artist/client | — | — | Owner-entered |
| Services | — | Yes | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link.

**H. Visitor experience** — Sees what the studio produced.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “project card” or browse **Cards and content components → Portfolio**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Service chips link to service pages (optional)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service card
<a id="service-card"></a>

![Service card — wireframe illustration](../wireframes/elements/service-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |
| Also covers | Service card (services category) |
| Also listed under | Services and Square bookings |

**B. Purpose** — A website service with image, name, price line and a Book button bound to its Square destination.

Use cases: Services grid; Home featured services. · Typical pages: Services, home.

Related: [Service grid](#service-grid), [Booking button](#booking-button).

**C. Default appearance** — Matches the existing Services page cards: image, uppercase name, price, “Book now”.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |
| Override image/name/description (presentation only) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Show price/duration
- Button label
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots (fixed bound fields + optional extra text).

**G. Interactions** — Book → Square in a new tab; card → service page.

**H. Visitor experience** — Understands and books a service.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Website service record + booking destination (Square Booking Manager). Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Price shown is the website display price; Square price shown in admin only
- [ ] Hidden service → card not output
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Product card
<a id="product-card"></a>

![Product card — wireframe illustration](../wireframes/elements/product-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `product-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `product` |
| Delivery | Phase 2 — first builder release |
| Also listed under | Products and Shopify |

**B. Purpose** — A Shopify product with image, title, price/sale price and link or add-to-cart.

Use cases: Featured merch. · Typical pages: Shop, home.

Related: [Product grid](#product-grid), [Add-to-cart button](#add-to-cart-button).

**C. Default appearance** — Matches the Shop page product cards (square image, title, price, Sale badge).

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Show compare-at price
- Quick add
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Link to product page / quick add.

**H. Visitor experience** — Browses merch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “product card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Shopify product (authoritative). Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Sold-out state from Shopify data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Membership card
<a id="membership-card"></a>

![Membership card — wireframe illustration](../wireframes/elements/membership-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `membership-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `service` |
| Delivery | Phase 3 |
| Also listed under | Services and Square bookings |

**B. Purpose** — Membership plan with price per period, benefit list and join button.

Use cases: Creator / Unlimited memberships. · Typical pages: Services.

Related: [Pricing card](#pricing-card), [Membership comparison](#membership-comparison).

**C. Default appearance** — Plan name, big price + “/month”, tick list, primary button; optional “Most popular” ribbon.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Membership | Yes | — | Bound to site data |
| Benefits | — | Yes | Owner-entered |
| Ribbon | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Highlight
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Join → Square membership page.

**H. Visitor experience** — Compares and joins a plan.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “membership card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Membership destination (Square); price shown is website presentation, verified against Square in admin. Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Ribbon toggle
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Testimonial card
<a id="testimonial-card"></a>

![Testimonial card — wireframe illustration](../wireframes/elements/testimonial-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `testimonial-card` |
| Category | 7. Cards and content components › Social proof |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A quote from a real client with name, project and optional photo/rating.

Use cases: Client feedback. · Typical pages: Home, services.

Related: [Quote card](#quote-card), [Testimonials](#testimonial-section).

**C. Default appearance** — Quote text, small avatar + name + project, optional stars.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Quote | Yes | — | Owner-entered |
| Name | Yes | — | Owner-entered |
| Project/role | — | — | Owner-entered |
| Photo | — | — | Owner-entered |
| Rating | — | — | Owner-entered |
| Source (manual / Judge.me) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — None.

**H. Visitor experience** — Trusts real feedback.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “testimonial card” or browse **Cards and content components → Social proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Real testimonials only; Judge.me reviews can be imported. Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Publishing requires a name
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Quote card
<a id="quote-card"></a>

![Quote card — wireframe illustration](../wireframes/elements/quote-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `quote-card` |
| Category | 7. Cards and content components › Content |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Card featuring a short quote/lyric/statement in large type.

Use cases: Artist statements; Mission quotes. · Typical pages: About, artist pages.

Related: [Pull quote](#pull-quote).

**C. Default appearance** — Tinted surface, large quote mark, 1.4 rem italic text, attribution.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Quote | Yes | — | Owner-entered |
| Attribution | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Reads a memorable line.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “quote card” or browse **Cards and content components → Content**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Lyrics copyright notice in editor tip
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Team member card
<a id="team-member-card"></a>

![Team member card — wireframe illustration](../wireframes/elements/team-member-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `team-member-card` |
| Category | 7. Cards and content components › People |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Staff/engineer with photo, name, role and contact/social links.

Use cases: Team page. · Typical pages: Team, about.

Related: [Profile card](#profile-card).

**C. Default appearance** — Circular or 4:5 photo, name, role, icons.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Photo | Yes | — | Owner-entered |
| Name | Yes | — | Owner-entered |
| Role | — | — | Owner-entered |
| Bio | — | — | Owner-entered |
| Links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Links; bio expand.

**H. Visitor experience** — Meets the team.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “team member card” or browse **Cards and content components → People**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Bio expands inline
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Partner card
<a id="partner-card"></a>

![Partner card — wireframe illustration](../wireframes/elements/partner-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `partner-card` |
| Category | 7. Cards and content components › Organisations |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Partner organisation with logo, name, one-line description and link.

Use cases: Partners page. · Typical pages: About.

Related: [Partner showcase](#partner-showcase), [Sponsor card](#sponsor-card).

**C. Default appearance** — Logo centred on light surface, name, line, link.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Logo | Yes | — | Owner-entered |
| Name | Yes | — | Owner-entered |
| Description | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link.

**H. Visitor experience** — Learns about partners.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “partner card” or browse **Cards and content components → Organisations**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Logo greyscale option
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Sponsor card
<a id="sponsor-card"></a>

![Sponsor card — wireframe illustration](../wireframes/elements/sponsor-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `sponsor-card` |
| Category | 7. Cards and content components › Organisations |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Sponsor with tier badge (Gold/Silver) and logo.

Use cases: Event sponsors. · Typical pages: Events.

Related: [Partner card](#partner-card), Event sponsors (section).

**C. Default appearance** — Logo, sponsor name, tier chip.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Logo | Yes | — | Owner-entered |
| Name | Yes | — | Owner-entered |
| Tier | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link (rel=sponsored).

**H. Visitor experience** — Sees supporters.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “sponsor card” or browse **Cards and content components → Organisations**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Links use rel=sponsored
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Article card
<a id="article-card"></a>

![Article card — wireframe illustration](../wireframes/elements/article-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `article-card` |
| Category | 7. Cards and content components › Content |
| Type | Container |
| Renderer family | `article` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Blog/news article card bound to a News post.

Use cases: News lists; Related articles. · Typical pages: Blog, home.

Related: [Blog card (compact)](#blog-card), [Editorial card](#editorial-card).

**C. Default appearance** — Matches existing blog cards: image, centred title, date, excerpt.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Article | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Show date/excerpt/author
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Link.

**H. Visitor experience** — Chooses an article.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “article card” or browse **Cards and content components → Content**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — News articles (EN/ES). Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Title/date from the article page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Blog card (compact)
<a id="blog-card"></a>

![Blog card (compact) — wireframe illustration](../wireframes/elements/blog-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `blog-card` |
| Category | 7. Cards and content components › Content |
| Type | Container |
| Renderer family | `article` |
| Delivery | Phase 3 |

**B. Purpose** — Compact horizontal article card (thumbnail left) for sidebars and lists.

Use cases: Latest posts sidebar. · Typical pages: Blog.

Related: [Article card](#article-card).

**C. Default appearance** — Square thumbnail 80 px left, title + date right.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Article | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Link.

**H. Visitor experience** — Finds related reads.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “blog card (compact)” or browse **Cards and content components → Content**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Stays horizontal on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Podcast card
<a id="podcast-card"></a>

![Podcast card — wireframe illustration](../wireframes/elements/podcast-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `podcast-card` |
| Category | 7. Cards and content components › Media |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Podcast episode with cover, title, episode number, duration and inline play.

Use cases: Podcast pages. · Typical pages: Music, podcasting service.

Related: [Podcast episode](#podcast-episode), [Podcast player](#podcast-player).

**C. Default appearance** — Cover left, title, “Ep. 12 · 48 min”, mini play button.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Episode (audio, cover, title, number, duration) | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Inline play.

**H. Visitor experience** — Listens to an episode.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “podcast card” or browse **Cards and content components → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Inline play uses shared audio coordinator
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Album card
<a id="album-card"></a>

![Album card — wireframe illustration](../wireframes/elements/album-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `album-card` |
| Category | 7. Cards and content components › Media |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Release card with cover, title, artist, year and streaming buttons.

Use cases: Releases. · Typical pages: Record label.

Related: [Album artwork](#album-artwork), Featured release (section).

**C. Default appearance** — Cover 1:1, title, artist · year, row of streaming icons.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Cover | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Artist | — | — | Owner-entered |
| Year | — | — | Owner-entered |
| Streaming links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Links.

**H. Visitor experience** — Streams a release.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “album card” or browse **Cards and content components → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Streaming links in Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Playlist card
<a id="playlist-card"></a>

![Playlist card — wireframe illustration](../wireframes/elements/playlist-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `playlist-card` |
| Category | 7. Cards and content components › Media |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Curated playlist with mosaic cover (4 covers), track count and link/embed.

Use cases: Label playlists. · Typical pages: Music.

Related: [Music playlist](#music-playlist).

**C. Default appearance** — 2×2 cover mosaic, title, “24 tracks”.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Title | Yes | — | Owner-entered |
| Covers (4) | — | — | Owner-entered |
| Track count | — | — | Owner-entered |
| Link/embed | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link/open player.

**H. Visitor experience** — Opens a playlist.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “playlist card” or browse **Cards and content components → Media**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Mosaic fills with 1–4 covers
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Pricing card
<a id="pricing-card"></a>

![Pricing card — wireframe illustration](../wireframes/elements/pricing-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `pricing-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A price option with feature list and CTA (used in pricing tables).

Use cases: Session packages. · Typical pages: Services.

Related: [Pricing table](#pricing-table), [Membership card](#membership-card).

**C. Default appearance** — Name, price large, unit, features list with ticks/crosses, button; highlighted variant with accent border.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | Yes | — | Owner-entered |
| Price | Yes | — | Owner-entered |
| Unit | — | — | Owner-entered |
| Features | — | Yes | Owner-entered |
| CTA | Yes | — | Owner-entered |
| Linked service | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Highlighted
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — CTA.

**H. Visitor experience** — Compares options.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “pricing card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Price is display text; if linked to a service, shows the website display price and warns when Square differs. Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Mismatch warning vs Square price in editor
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Statistic card
<a id="statistic-card"></a>

![Statistic card — wireframe illustration](../wireframes/elements/statistic-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `statistic-card` |
| Category | 7. Cards and content components › Data |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — One number with label and context (owner-entered).

Use cases: “1,200+ sessions recorded”. · Typical pages: About, home.

Related: [Statistics](#statistics), [Animated counter](#animated-counter).

**C. Default appearance** — Big number (3 rem), label, small context line.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Number | Yes | — | Owner-entered |
| Prefix/suffix | — | — | Owner-entered |
| Label | Yes | — | Owner-entered |
| Context/source | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Count-up animation
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — None.

**G. Interactions** — Count-up on view.

**H. Visitor experience** — Understands scale quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “statistic card” or browse **Cards and content components → Data**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Owner-entered only (no invented numbers); optional source note. Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Count-up ends exactly on the entered number
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Feature card
<a id="feature-card"></a>

![Feature card — wireframe illustration](../wireframes/elements/feature-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `feature-card` |
| Category | 7. Cards and content components › General |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Icon + title + text describing a feature/benefit.

Use cases: “Why record with us”. · Typical pages: Services, home.

Related: [Icon card](#icon-card).

**C. Default appearance** — Icon 32 px in accent circle, title, 2–3 lines text.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Icon | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Optional link.

**H. Visitor experience** — Grasps a benefit.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “feature card” or browse **Cards and content components → General**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Icon library searchable
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Icon card
<a id="icon-card"></a>

![Icon card — wireframe illustration](../wireframes/elements/icon-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `icon-card` |
| Category | 7. Cards and content components › General |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Compact centred icon with a short label (category shortcuts).

Use cases: Service shortcuts. · Typical pages: Home.

Related: [Feature card](#feature-card).

**C. Default appearance** — Centred 40 px icon, label below, hover tint.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Icon | Yes | — | Owner-entered |
| Label | Yes | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — None.

**G. Interactions** — Link.

**H. Visitor experience** — Jumps to a category.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “icon card” or browse **Cards and content components → General**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Whole card is one link
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Glass card
<a id="glass-card"></a>

![Glass card — wireframe illustration](../wireframes/elements/glass-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `glass-card` |
| Category | 7. Cards and content components › Styled |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Frosted translucent card for use over images/video.

Use cases: Overlays on heroes. · Typical pages: Home, events.

Related: [Glassmorphism container](#glassmorphism-container), [Glass button](#glass-button).

**C. Default appearance** — rgba(255,255,255,.12), blur 16 px, 1 px light border, white text.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (slot) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Blur
- Tint
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Any elements.

**G. Interactions** — None.

**H. Visitor experience** — Reads content over imagery.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “glass card” or browse **Cards and content components → Styled**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — Contrast check; fallback solid tint. <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Fallback without backdrop-filter
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Floating card
<a id="floating-card"></a>

![Floating card — wireframe illustration](../wireframes/elements/floating-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `floating-card` |
| Category | 7. Cards and content components › Styled |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Card with a strong shadow that overlaps the section edge or an image.

Use cases: Contact details over a map; Booking summary over a hero. · Typical pages: Contact, home.

Related: [Overlapping layout](#overlapping-layout).

**C. Default appearance** — White, radius 16, shadow 0 24px 48px rgba(0,0,0,.18), negative margin to overlap.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (slot) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Overlap amount
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Any elements.

**G. Interactions** — None.

**H. Visitor experience** — Sees a lifted, important panel.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “floating card” or browse **Cards and content components → Styled**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Overlap removed on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Horizontal card
<a id="horizontal-card"></a>

![Horizontal card — wireframe illustration](../wireframes/elements/horizontal-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `horizontal-card` |
| Category | 7. Cards and content components › Layout variants |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Media left, content right (list-style card).

Use cases: Lists of services, events, articles. · Typical pages: All.

Related: [Vertical card](#vertical-card).

**C. Default appearance** — Media 40% left, content 60% right, vertically centred.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Media | — | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link.

**H. Visitor experience** — Scans a list.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “horizontal card” or browse **Cards and content components → Layout variants**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Stacks on mobile (setting)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Vertical card
<a id="vertical-card"></a>

![Vertical card — wireframe illustration](../wireframes/elements/vertical-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `vertical-card` |
| Category | 7. Cards and content components › Layout variants |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Media top, content below; the standard card orientation with equal-height alignment in grids.

Use cases: Card grids. · Typical pages: All.

Related: [Horizontal card](#horizontal-card), [Image card](#image-card).

**C. Default appearance** — Media top; button pinned to card bottom so buttons align across a row.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Media | — | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Button | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link/button.

**H. Visitor experience** — Compares aligned cards.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “vertical card” or browse **Cards and content components → Layout variants**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Buttons align across a grid row
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Expandable card
<a id="expandable-card"></a>

![Expandable card — wireframe illustration](../wireframes/elements/expandable-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `expandable-card` |
| Category | 7. Cards and content components › Interactive |
| Type | Container |
| Renderer family | `disclosure` |
| Delivery | Phase 3 |

**B. Purpose** — Card showing a summary that expands to reveal details.

Use cases: Service details; FAQ-style info. · Typical pages: Services.

Related: [Expandable text](#expandable-text), [Accordion](#accordion).

**C. Default appearance** — Summary + “Details ▾”; expands height smoothly.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Summary | Yes | — | Owner-entered |
| Details | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots (summary, details).

**G. Interactions** — Toggle.

**H. Visitor experience** — Opens details when wanted.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “expandable card” or browse **Cards and content components → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — Disclosure button aria-expanded. <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Details indexable
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Flip card
<a id="flip-card"></a>

![Flip card — wireframe illustration](../wireframes/elements/flip-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `flip-card` |
| Category | 7. Cards and content components › Interactive |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Card with front and back faces; flips on hover/click.

Use cases: Service front (image) / back (details + Book). · Typical pages: Services, team.

Related: [Interactive hover card](#interactive-hover-card).

**C. Default appearance** — Front: image + title; back: text + button; 3D flip 500 ms.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Front content | Yes | — | Owner-entered |
| Back content | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Trigger hover/click
- Flip direction
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Two slots.

**G. Interactions** — Flip.

**H. Visitor experience** — Discovers details playfully.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “flip card” or browse **Cards and content components → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — Back content reachable by keyboard (focus flips); reduced motion swaps without 3D; both faces in DOM. <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Keyboard focus flips
- [ ] No 3D with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Interactive hover card
<a id="interactive-hover-card"></a>

![Interactive hover card — wireframe illustration](../wireframes/elements/interactive-hover-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `interactive-hover-card` |
| Category | 7. Cards and content components › Interactive |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Card where hover tilts it slightly and moves a light/gloss across it.

Use cases: Featured releases; Membership highlight. · Typical pages: Home, record label.

Related: [Flip card](#flip-card).

**C. Default appearance** — Tilt up to 6°, gloss gradient following the pointer.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (slot) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Tilt amount
- Gloss
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Any elements.

**G. Interactions** — Pointer move.

**H. Visitor experience** — Enjoys a tactile effect.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “interactive hover card” or browse **Cards and content components → Interactive**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — Off on touch and reduced motion. <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Inert on touch
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Comparison card
<a id="comparison-card"></a>

![Comparison card — wireframe illustration](../wireframes/elements/comparison-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `comparison-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Two options side by side in one card with a “vs” divider.

Use cases: Session vs membership. · Typical pages: Services.

Related: [Service comparison](#service-comparison), [Comparison table](#comparison-table).

**C. Default appearance** — Two columns, centred “VS” chip, feature rows with ticks.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Option A | Yes | — | Owner-entered |
| Option B | Yes | — | Owner-entered |
| Rows | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — CTAs per option.

**H. Visitor experience** — Decides between two choices.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “comparison card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Stacks on mobile with labels
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Profile card
<a id="profile-card"></a>

![Profile card — wireframe illustration](../wireframes/elements/profile-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `profile-card` |
| Category | 7. Cards and content components › People |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Person summary with cover band, avatar, name, stats and follow/contact.

Use cases: Member features; Engineer profiles. · Typical pages: Team, community.

Related: [Team member card](#team-member-card), [Member feature card](#member-feature-card).

**C. Default appearance** — Cover band, avatar overlapping it, name, role, 2–3 stats, buttons.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Cover | — | — | Owner-entered |
| Avatar | Yes | — | Owner-entered |
| Name | Yes | — | Owner-entered |
| Role | — | — | Owner-entered |
| Stats | — | Yes | Owner-entered |
| Links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Links.

**H. Visitor experience** — Gets to know someone.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “profile card” or browse **Cards and content components → People**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Stats are owner-entered text
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Contact card
<a id="contact-card"></a>

![Contact card — wireframe illustration](../wireframes/elements/contact-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `contact-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Contact details (phone, email, address, hours) with action buttons.

Use cases: Contact page, footer. · Typical pages: Contact.

Related: [Contact information](#contact-information), [Location card](#location-card).

**C. Default appearance** — Icon list of details + Call/Email/Directions buttons.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Details from business settings | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — tel:, mailto:, maps link.

**H. Visitor experience** — Reaches the studio easily.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “contact card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Global business settings (single source for NAP data). Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Changing business phone updates every contact card
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Location card
<a id="location-card"></a>

![Location card — wireframe illustration](../wireframes/elements/location-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `location-card` |
| Category | 7. Cards and content components › Business |
| Type | Container |
| Renderer family | `card` |
| Delivery | Phase 3 |

**B. Purpose** — Address with a small map and Directions button.

Use cases: Studio location. · Typical pages: Contact, events.

Related: [Map](#map), [Address block](#address-block).

**C. Default appearance** — Map thumbnail top, address, hours, “Get directions”.

Category defaults: White surface, 10 px radius (theme card radius), no border or shadow by default (matches the existing site), 16–24 px inner padding, media on top.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Location | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Effects · Link & destination · Interactions · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Variant (visual presets for this card)
- Media position (top/left/right/background)
- Media ratio
- Padding
- Surface colour, border, radius, shadow
- Hover effect
- Whole-card link
- Text alignment
- Optional fields on/off
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Effects, Link & destination, Interactions, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Cards category.

**F. Children / nesting** — Slots.

**G. Interactions** — Directions opens Google Maps.

**H. Visitor experience** — Finds the studio.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “location card” or browse **Cards and content components → Business**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Optional lift + shadow, image zoom, or border accent. |
| Selected | Editor: card outline; inner elements individually selectable. |
| Empty | Optional fields left empty are not output; required fields show editor warnings. |
| Loading | Dynamic cards show a skeleton. |
| Error | Dynamic source missing (deleted service/product) → card hidden publicly and flagged in the editor. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inside a grid/carousel as configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same; horizontal cards may stack (setting). |
| Mobile (390–749 px) | Full width of the column; horizontal cards stack image-on-top. |
| Small mobile (< 390 px) | Same; padding reduces to 12 px. |

**L. Accessibility and motion** — Address as text, map decorative/static image. <article> with a heading; when the whole card is a link, one link wraps the title and the card uses a pseudo-element click area (no nested interactive elements inside a link). Motion: Entrance: fade-up; hover lift; flip/expand types have their own interaction. Reduced motion: no lift/flip animation (flip shows back side via button).

**M. Data, integrations and acceptance** — Static or bound to a record (service, product, article, gallery item, team member) — bound fields update when the record changes.

Element-specific tests:
- [ ] Static map image (no API key required) with link
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
