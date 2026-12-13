# 17. Marketing and conversion

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 22 element records · generated 2026-12-07

Category defaults — appearance: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Hero CTA banner](#hero-banner) | Heroes | Element | P2 |
| [Inline CTA](#inline-cta) | CTAs | Element | P2 |
| [Full-width CTA](#full-width-cta) | CTAs | Element | P2 |
| [Split CTA](#split-cta) | CTAs | Element | P3 |
| [Newsletter banner](#newsletter-banner) | Lead capture | Element | P3 |
| [Announcement bar](#announcement-bar) | Banners | Element | P2 |
| [Promotional banner](#promotional-banner) | Banners | Element | P2 |
| [Membership promotion](#membership-promotion) | Promotions | Element | P3 |
| [Event promotion](#event-promotion) | Promotions | Element | P3 |
| [Service promotion](#service-promotion) | Promotions | Element | P2 |
| [Lead magnet](#lead-magnet) | Lead capture | Element | P4 |
| [Download offer](#download-offer) | Lead capture | Element | P3 |
| [Testimonials](#testimonial-section) | Proof | Element | P2 |
| [Reviews (Judge.me)](#reviews) | Proof | Element | P3 |
| [Trust indicators](#trust-indicator) | Proof | Element | P3 |
| [Logo wall](#logo-wall) | Proof | Element | P2 |
| [Partner strip](#partner-strip) | Proof | Element | P3 |
| [Awards and recognition](#awards-recognition) | Proof | Element | P4 |
| [Guarantee section](#guarantee-section) | Proof | Element | P4 |
| [FAQ conversion block](#faq-conversion-block) | CTAs | Element | P3 |
| [Contact conversion block](#contact-conversion-block) | CTAs | Element | P2 |
| [Booking conversion block](#booking-conversion-block) | CTAs | Element | P2 |

---

### Hero CTA banner
<a id="hero-banner"></a>

![Hero CTA banner — wireframe illustration](../wireframes/elements/hero-banner.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `hero-banner` |
| Category | 17. Marketing and conversion › Heroes |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 2 — first builder release |
| Also covers | Hero banner, Hero CTA |

**B. Purpose** — Element-level hero: headline, subtext and CTAs over image/colour (sections library has full hero sections).

Use cases: Page tops. · Typical pages: All.

Related: Cinematic video hero (section), Full-width image hero (section).

**C. Default appearance** — Large heading, sub, two buttons over background with overlay.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Headline | Yes | — | Owner-entered |
| Subtext | — | — | Owner-entered |
| CTAs | — | Yes | Owner-entered |
| Background | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Text, buttons.

**G. Interactions** — CTAs.

**H. Visitor experience** — Understands the page and next step.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “hero cta banner” or browse **Marketing and conversion → Heroes**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Background image is LCP
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Inline CTA
<a id="inline-cta"></a>

![Inline CTA — wireframe illustration](../wireframes/elements/inline-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `inline-cta` |
| Category | 17. Marketing and conversion › CTAs |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Small CTA line inside content (“Questions? Contact us →”).

Use cases: Within articles/service text. · Typical pages: All.

Related: [Text button (link with arrow)](#text-button).

**C. Default appearance** — Text + link button on one line.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Text | Yes | — | Owner-entered |
| Link | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — None.

**G. Interactions** — Link.

**H. Visitor experience** — Acts while reading.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “inline cta” or browse **Marketing and conversion → CTAs**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Single line on desktop
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full-width CTA
<a id="full-width-cta"></a>

![Full-width CTA — wireframe illustration](../wireframes/elements/full-width-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-width-cta` |
| Category | 17. Marketing and conversion › CTAs |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Bold full-width band with headline and CTA.

Use cases: End of pages: “Book your session”. · Typical pages: All.

Related: [Booking conversion block](#booking-conversion-block).

**C. Default appearance** — Accent band, centred heading and button, 64 px padding.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Headline | Yes | — | Owner-entered |
| CTA | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Text, buttons.

**G. Interactions** — CTA.

**H. Visitor experience** — Is prompted to act.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full-width cta” or browse **Marketing and conversion → CTAs**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Contrast on accent band
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Split CTA
<a id="split-cta"></a>

![Split CTA — wireframe illustration](../wireframes/elements/split-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `split-cta` |
| Category | 17. Marketing and conversion › CTAs |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 3 |

**B. Purpose** — Two-sided CTA: text + button on one side, image on the other (or two CTAs side by side).

Use cases: Book vs Shop. · Typical pages: Home.

Related: [Split layout](#split-layout).

**C. Default appearance** — 50/50 with image or two coloured panels.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Side A | Yes | — | Owner-entered |
| Side B | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Text, buttons, image.

**G. Interactions** — CTAs.

**H. Visitor experience** — Chooses a path.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “split cta” or browse **Marketing and conversion → CTAs**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Stacks on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Newsletter banner
<a id="newsletter-banner"></a>

![Newsletter banner — wireframe illustration](../wireframes/elements/newsletter-banner.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `newsletter-banner` |
| Category | 17. Marketing and conversion › Lead capture |
| Type | Element |
| Renderer family | `form` |
| Delivery | Phase 3 |

**B. Purpose** — Band with headline and inline email signup.

Use cases: Footer area. · Typical pages: Home.

Related: [Newsletter form](#newsletter-form).

**C. Default appearance** — Heading left, input+button right.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Headline | Yes | — | Owner-entered |
| Form (newsletter) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Newsletter form.

**G. Interactions** — Submit.

**H. Visitor experience** — Subscribes.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “newsletter banner” or browse **Marketing and conversion → Lead capture**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Requires a newsletter destination. Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Blocked without destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Announcement bar
<a id="announcement-bar"></a>

![Announcement bar — wireframe illustration](../wireframes/elements/announcement-bar.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `announcement-bar` |
| Category | 17. Marketing and conversion › Banners |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Thin bar at the very top of the site with a short message and link.

Use cases: “New: Creator Membership — learn more”. · Typical pages: Global or selected pages.

Related: [Marquee text](#marquee-text), [Promotional banner](#promotional-banner).

**C. Default appearance** — 36 px accent bar, centred text + link, optional close.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Message (EN/ES) | Yes | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Dismissible
- Rotate messages
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — None.

**G. Interactions** — Link; dismiss remembered.

**H. Visitor experience** — Sees timely news.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “announcement bar” or browse **Marketing and conversion → Banners**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Schedule start/end respected
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Promotional banner
<a id="promotional-banner"></a>

![Promotional banner — wireframe illustration](../wireframes/elements/promotional-banner.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `promotional-banner` |
| Category | 17. Marketing and conversion › Banners |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Image banner promoting an offer, service or product.

Use cases: Holiday merch promo. · Typical pages: Home, shop.

Related: [Image with button overlay](#image-with-button-overlay).

**C. Default appearance** — Wide image with overlay text and button.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Image | Yes | — | Owner-entered |
| Headline | Yes | — | Owner-entered |
| CTA | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Text, button.

**G. Interactions** — CTA.

**H. Visitor experience** — Notices an offer.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “promotional banner” or browse **Marketing and conversion → Banners**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Hidden after end date
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Membership promotion
<a id="membership-promotion"></a>

![Membership promotion — wireframe illustration](../wireframes/elements/membership-promotion.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `membership-promotion` |
| Category | 17. Marketing and conversion › Promotions |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 3 |

**B. Purpose** — Promotion block for memberships with plan highlights (binds to membership records).

Use cases: Promote memberships on service pages. · Typical pages: Services, home.

Related: [Membership offer](#membership-offer).

**C. Default appearance** — Band: “Become a member” + plan mini-cards + CTA.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Memberships | — | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Generated.

**G. Interactions** — Join.

**H. Visitor experience** — Considers membership.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “membership promotion” or browse **Marketing and conversion → Promotions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Prices from website presentation
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Event promotion
<a id="event-promotion"></a>

![Event promotion — wireframe illustration](../wireframes/elements/event-promotion.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `event-promotion` |
| Category | 17. Marketing and conversion › Promotions |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 3 |

**B. Purpose** — Promotes one event with poster, date, countdown and ticket CTA.

Use cases: Upcoming show. · Typical pages: Home, events.

Related: [Countdown](#countdown), Featured event (section).

**C. Default appearance** — Poster left, title, date, countdown, Tickets button.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Event | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Tickets link.

**H. Visitor experience** — Gets tickets.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “event promotion” or browse **Marketing and conversion → Promotions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Auto-hides after event date
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Service promotion
<a id="service-promotion"></a>

![Service promotion — wireframe illustration](../wireframes/elements/service-promotion.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `service-promotion` |
| Category | 17. Marketing and conversion › Promotions |
| Type | Element |
| Renderer family | `service` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Promotes a service with a short pitch and Book CTA.

Use cases: “Mixing — $75/hr — Book now”. · Typical pages: All.

Related: [Featured service](#featured-service), [Booking CTA](#booking-cta).

**C. Default appearance** — Compact band with service image thumb, pitch, price, Book.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |
| Pitch | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Bound fields.

**G. Interactions** — Book.

**H. Visitor experience** — Books a promoted service.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “service promotion” or browse **Marketing and conversion → Promotions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Destination central
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Lead magnet
<a id="lead-magnet"></a>

![Lead magnet — wireframe illustration](../wireframes/elements/lead-magnet.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `lead-magnet` |
| Category | 17. Marketing and conversion › Lead capture |
| Type | Element |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Offer a free resource (e.g. “Mix-ready checklist PDF”) in exchange for an email (explicit consent).

Use cases: Resource downloads. · Typical pages: Home, services.

Related: [Download offer](#download-offer), [Newsletter form](#newsletter-form).

**C. Default appearance** — Resource cover, title, bullet benefits, email form.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Resource file | Yes | — | Owner-entered |
| Headline | Yes | — | Owner-entered |
| Form | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Form.

**G. Interactions** — Submit → download link by email.

**H. Visitor experience** — Gets a useful resource.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “lead magnet” or browse **Marketing and conversion → Lead capture**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Consent checkbox required; stored with submission. Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] File link only sent after submit
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Download offer
<a id="download-offer"></a>

![Download offer — wireframe illustration](../wireframes/elements/download-offer.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `download-offer` |
| Category | 17. Marketing and conversion › Lead capture |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 3 |
| Also covers | Download card |

**B. Purpose** — Freely downloadable resource block (no email required).

Use cases: EPK, rate card. · Typical pages: Press kit.

Related: [Download button](#download-button).

**C. Default appearance** — Card: file icon, title, size/type, Download button.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| File | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Description | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Button.

**G. Interactions** — Download.

**H. Visitor experience** — Downloads a resource.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “download offer” or browse **Marketing and conversion → Lead capture**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] File size shown
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Testimonials
<a id="testimonial-section"></a>

![Testimonials — wireframe illustration](../wireframes/elements/testimonial-section.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `testimonial-section` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 2 — first builder release |
| Also covers | Testimonial section, Reviews (manual) |

**B. Purpose** — Multiple real testimonials as cards/carousel.

Use cases: Home, services. · Typical pages: Home, services.

Related: [Testimonial card](#testimonial-card), [Reviews (Judge.me)](#reviews).

**C. Default appearance** — Carousel of testimonial cards or 3-column grid.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Testimonials | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Layout (grid/carousel)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Testimonial cards.

**G. Interactions** — Carousel.

**H. Visitor experience** — Trusts the studio.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “testimonials” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Real testimonials only. Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Requires attribution per item
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Reviews (Judge.me)
<a id="reviews"></a>

![Reviews (Judge.me) — wireframe illustration](../wireframes/elements/reviews.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `reviews` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 3 |

**B. Purpose** — Displays real product/service reviews from the existing Judge.me integration (already on the site).

Use cases: Projects page reviews carousel; Service pages. · Typical pages: Projects, services.

Related: [Testimonials](#testimonial-section), [Social proof strip](#social-proof-section).

**C. Default appearance** — Existing Judge.me carousel/grid style with stars.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Source (all/product) | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Layout
- Min rating shown (default all — no cherry-picking without notice)
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Generated.

**G. Interactions** — Carousel.

**H. Visitor experience** — Reads verified reviews.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “reviews (judge.me)” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Judge.me data (existing); no review is created or edited by the builder. Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Matches Judge.me data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Trust indicators
<a id="trust-indicator"></a>

![Trust indicators — wireframe illustration](../wireframes/elements/trust-indicator.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `trust-indicator` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 3 |

**B. Purpose** — Row of trust signals (secure checkout via Square/Shopify, years in business, guarantee).

Use cases: Near booking buttons. · Typical pages: Services, shop.

Related: [Guarantee section](#guarantee-section), [Social proof strip](#social-proof-section).

**C. Default appearance** — Icon + short label items.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Items | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Items.

**G. Interactions** — None.

**H. Visitor experience** — Feels safe to book/buy.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “trust indicators” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Only true statements (editor tip). Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Icons decorative
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Logo wall
<a id="logo-wall"></a>

![Logo wall — wireframe illustration](../wireframes/elements/logo-wall.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `logo-wall` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `logo-wall` |
| Delivery | Phase 2 — first builder release |
| Also covers | Client logos, Press mentions |

**B. Purpose** — Grid or marquee of client/press logos.

Use cases: “Worked with”; “As seen in”. · Typical pages: Home, press kit.

Related: [Partner strip](#partner-strip), [Partner showcase](#partner-showcase).

**C. Default appearance** — Greyscale logos 6/3 columns or scrolling row.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Logos (image, name, link) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Grid/marquee
- Greyscale
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Logo items.

**G. Interactions** — Hover colour; links.

**H. Visitor experience** — Recognises names.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “logo wall” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Marquee pausable
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Partner strip
<a id="partner-strip"></a>

![Partner strip — wireframe illustration](../wireframes/elements/partner-strip.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `partner-strip` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `logo-wall` |
| Delivery | Phase 3 |

**B. Purpose** — Single-row logo strip (compact version of the logo wall).

Use cases: Under hero. · Typical pages: Home.

Related: [Logo wall](#logo-wall).

**C. Default appearance** — One row of 5–8 logos, small heading.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Logos | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Logos.

**G. Interactions** — None.

**H. Visitor experience** — Sees partners at a glance.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “partner strip” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Scrolls on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Awards and recognition
<a id="awards-recognition"></a>

![Awards and recognition — wireframe illustration](../wireframes/elements/awards-recognition.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `awards-recognition` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 4 |

**B. Purpose** — Laurel-style award badges with name, year and source.

Use cases: Awards, placements. · Typical pages: About, record label.

Related: [Milestones](#milestones).

**C. Default appearance** — Laurel wreath SVG around award text.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Awards (title, year, source link) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Items.

**G. Interactions** — Links.

**H. Visitor experience** — Sees credibility.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “awards and recognition” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Owner-entered, real awards only. Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Source link optional
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Guarantee section
<a id="guarantee-section"></a>

![Guarantee section — wireframe illustration](../wireframes/elements/guarantee-section.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `guarantee-section` |
| Category | 17. Marketing and conversion › Proof |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 4 |

**B. Purpose** — States a policy-backed guarantee (revisions included, satisfaction policy) linked to the policy page.

Use cases: Mixing revisions guarantee. · Typical pages: Services.

Related: [Trust indicators](#trust-indicator).

**C. Default appearance** — Badge icon, headline, text, policy link.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Headline | Yes | — | Owner-entered |
| Text | Yes | — | Owner-entered |
| Policy link | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Text.

**G. Interactions** — Link.

**H. Visitor experience** — Books with confidence.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “guarantee section” or browse **Marketing and conversion → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Must match the actual refunds/cancellation policy (editor reminder). Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Policy link required
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### FAQ conversion block
<a id="faq-conversion-block"></a>

![FAQ conversion block — wireframe illustration](../wireframes/elements/faq-conversion-block.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `faq-conversion-block` |
| Category | 17. Marketing and conversion › CTAs |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 3 |

**B. Purpose** — FAQ accordion followed by a CTA (“Still unsure? Talk to us / Book”).

Use cases: Bottom of service pages. · Typical pages: Services.

Related: [FAQ accordion](#faq-accordion), [Contact conversion block](#contact-conversion-block).

**C. Default appearance** — Two columns: FAQ left, CTA card right.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| FAQs | Yes | Yes | Owner-entered |
| CTA | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — FAQ + CTA.

**G. Interactions** — Toggle; CTA.

**H. Visitor experience** — Resolves doubts and acts.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “faq conversion block” or browse **Marketing and conversion → CTAs**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] FAQ JSON-LD
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Contact conversion block
<a id="contact-conversion-block"></a>

![Contact conversion block — wireframe illustration](../wireframes/elements/contact-conversion-block.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `contact-conversion-block` |
| Category | 17. Marketing and conversion › CTAs |
| Type | Element |
| Renderer family | `marketing` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Contact CTA with phone, email and short form.

Use cases: Page ends. · Typical pages: All.

Related: [Contact form](#contact-form).

**C. Default appearance** — Split: contact info left, short form right.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Heading | Yes | — | Owner-entered |
| Form | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Contact info + form.

**G. Interactions** — Submit.

**H. Visitor experience** — Gets in touch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “contact conversion block” or browse **Marketing and conversion → CTAs**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Form submits through existing pipeline
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Booking conversion block
<a id="booking-conversion-block"></a>

![Booking conversion block — wireframe illustration](../wireframes/elements/booking-conversion-block.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `booking-conversion-block` |
| Category | 17. Marketing and conversion › CTAs |
| Type | Element |
| Renderer family | `booking` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — End-of-page booking block: headline, service selector and Book button.

Use cases: Service pages; Home. · Typical pages: Services, home.

Related: [Booking CTA](#booking-cta), [Service variation selector](#service-variation-selector).

**C. Default appearance** — Accent band: heading, service dropdown, Book now.

Category defaults: Bold, high-contrast bands using the accent colour or an image background; one primary CTA per block.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Heading | Yes | — | Owner-entered |
| Services offered | — | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Background · Border · Spacing · Link & destination · Effects · Responsive · Animation · Visibility · Accessibility · Advanced)

- Headline/text
- Primary + secondary CTA
- Background (colour/gradient/image/video)
- Layout variant
- Alignment
- Padding
- Schedule (start/end date)
- Show on pages/devices
- Plus the common Layout, Style, Typography, Background, Border, Spacing, Link & destination, Effects, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Marketing category.

**F. Children / nesting** — Selector + booking button.

**G. Interactions** — Select → Book opens that service’s destination.

**H. Visitor experience** — Books from anywhere.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “booking conversion block” or browse **Marketing and conversion → CTAs**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | CTA hover. |
| Selected | Editor: outline. |
| Empty | Requires a headline and a CTA destination. |
| Loading | None. |
| Error | CTA without destination blocks publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Split layouts stack below 900 px (setting). |
| Mobile (390–749 px) | Stacked; CTA full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Announcement/promo bars are not live regions (no interruption); dismissible bars have a labelled close button and remember dismissal per visitor (cookie-free localStorage, non-essential). Motion: Entrance fade/slide; optional subtle background motion. Reduced motion: static.

**M. Data, integrations and acceptance** — Static content + link destinations; testimonials/reviews only from real sources (existing Judge.me reviews, owner-entered quotes with attribution).

Element-specific tests:
- [ ] Each selection opens its own destination
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
