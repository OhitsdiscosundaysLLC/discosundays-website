# 14. Social and community

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 14 element records · generated 2026-12-07

Category defaults — appearance: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Social icon group](#social-icon-group) | Profiles | Element | P2 |
| [Social profile card](#social-profile-card) | Profiles | Element | P4 |
| [Social link list](#social-link-list) | Profiles | Element | P3 |
| [Social sharing](#social-sharing) | Sharing | Element | P3 |
| [Social content embed](#social-content-embed) | Embeds | Element | P4 |
| [Instagram-style media grid](#instagram-style-media-grid) | Feeds | Element | P3 |
| [Community CTA](#community-cta) | Community | Element | P3 |
| [Member feature card](#member-feature-card) | Community | Element | P4 |
| [Artist community showcase](#artist-community-showcase) | Community | Element | P4 |
| [Partner showcase](#partner-showcase) | Organisations | Element | P3 |
| [Social proof strip](#social-proof-section) | Proof | Element | P3 |
| [Contact links](#contact-links) | Profiles | Element | P2 |
| [External platform link](#external-platform-link) | Profiles | Element | P2 |
| [Community announcement](#community-announcement) | Community | Element | P3 |

---

### Social icon group
<a id="social-icon-group"></a>

![Social icon group — wireframe illustration](../wireframes/elements/social-icon-group.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-icon-group` |
| Category | 14. Social and community › Profiles |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 2 — first builder release |
| Also covers | Social icons |

**B. Purpose** — Icons linking to the studio’s social profiles.

Use cases: Footer, contact, about. · Typical pages: All.

Related: [Social navigation](#social-navigation), [Social link list](#social-link-list).

**C. Default appearance** — Row of monochrome icons 24 px, 12 px gap.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Profiles (global) | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Size
- Shape (none/circle/square)
- Colour/brand colours
- Which profiles
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Links (new tab).

**H. Visitor experience** — Follows the studio.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social icon group” or browse **Social and community → Profiles**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Profile URL change in settings updates all groups
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social profile card
<a id="social-profile-card"></a>

![Social profile card — wireframe illustration](../wireframes/elements/social-profile-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-profile-card` |
| Category | 14. Social and community › Profiles |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 4 |

**B. Purpose** — Card for one social profile with handle, short description and follow button.

Use cases: “Follow us on Instagram” cards. · Typical pages: Home, about.

Related: [External platform link](#external-platform-link).

**C. Default appearance** — Platform icon, @handle, line, Follow button.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Profile | Yes | — | Bound to site data |
| Description | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Follow link.

**H. Visitor experience** — Follows a channel.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social profile card” or browse **Social and community → Profiles**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Handle from global profiles
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social link list
<a id="social-link-list"></a>

![Social link list — wireframe illustration](../wireframes/elements/social-link-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-link-list` |
| Category | 14. Social and community › Profiles |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 3 |

**B. Purpose** — Text list of profiles (icon + platform + handle), link-in-bio style.

Use cases: Link-in-bio page. · Typical pages: Links page.

Related: [Social icon group](#social-icon-group).

**C. Default appearance** — Stacked full-width buttons per profile.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Links (profiles + custom links) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Icon
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Links.

**H. Visitor experience** — Picks a platform.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social link list” or browse **Social and community → Profiles**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Custom links allowed
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social sharing
<a id="social-sharing"></a>

![Social sharing — wireframe illustration](../wireframes/elements/social-sharing.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-sharing` |
| Category | 14. Social and community › Sharing |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 3 |

**B. Purpose** — Share bar for the current page (copy link, X, Facebook, WhatsApp, email).

Use cases: Articles, events. · Typical pages: Articles, events.

Related: [Social sharing button](#social-sharing-button), [Article share controls](#article-share-controls).

**C. Default appearance** — Row of share icons with label “Share”.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Networks | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Native share on mobile
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Share URLs (no SDKs).

**H. Visitor experience** — Shares the page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social sharing” or browse **Social and community → Sharing**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] No third-party scripts
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social content embed
<a id="social-content-embed"></a>

![Social content embed — wireframe illustration](../wireframes/elements/social-content-embed.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-content-embed` |
| Category | 14. Social and community › Embeds |
| Type | Element |
| Renderer family | `embed` |
| Delivery | Phase 4 |
| Also covers | Facebook embed |

**B. Purpose** — Embed a specific post (Instagram, TikTok, X, Facebook) via the provider’s embed, behind consent.

Use cases: Feature a specific post. · Typical pages: Articles, home.

Related: [Approved external embed](#approved-external-embed).

**C. Default appearance** — Facade card “View post on Instagram” until consent/click, then the provider embed.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Post URL | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Max width
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Click to load.

**H. Visitor experience** — Sees the post.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social content embed” or browse **Social and community → Embeds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Provider scripts load only after click; allowlisted providers only. Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] No provider script before click
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Instagram-style media grid
<a id="instagram-style-media-grid"></a>

![Instagram-style media grid — wireframe illustration](../wireframes/elements/instagram-style-media-grid.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `instagram-style-media-grid` |
| Category | 14. Social and community › Feeds |
| Type | Element |
| Renderer family | `gallery` |
| Delivery | Phase 3 |
| Also covers | Instagram gallery, Social media feed |

**B. Purpose** — Square grid styled like an Instagram profile, from a curated Media Library collection (or a live feed when the Instagram API is connected).

Use cases: Footer feed; Social section. · Typical pages: Home, footer.

Related: [Standard grid gallery](#standard-grid-gallery).

**C. Default appearance** — 3/6 columns of square tiles, hover shows icon; “Follow @discosundays” button.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Collection (curated) or Instagram connection | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Columns
- Rows
- Link each tile to the post or lightbox
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — Items.

**G. Interactions** — Lightbox/link.

**H. Visitor experience** — Sees the studio’s social presence.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “instagram-style media grid” or browse **Social and community → Feeds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Existing site uses an Elfsight Instagram widget (kept). Live feed needs an Instagram Graph API token; otherwise curated. Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Existing Elfsight widget untouched
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Community CTA
<a id="community-cta"></a>

![Community CTA — wireframe illustration](../wireframes/elements/community-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `community-cta` |
| Category | 14. Social and community › Community |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 3 |

**B. Purpose** — Invites visitors to join the community (Discord/Instagram/membership).

Use cases: “Join the Disco Sundays community”. · Typical pages: Home, about.

Related: [Membership CTA](#membership-cta-button), [Community announcement](#community-announcement).

**C. Default appearance** — Band with avatars stack, heading, Join button.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Heading | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — Text, button.

**G. Interactions** — Link.

**H. Visitor experience** — Joins the community.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “community cta” or browse **Social and community → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Avatar stack decorative. Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Destination required
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Member feature card
<a id="member-feature-card"></a>

![Member feature card — wireframe illustration](../wireframes/elements/member-feature-card.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `member-feature-card` |
| Category | 14. Social and community › Community |
| Type | Element |
| Renderer family | `card` |
| Delivery | Phase 4 |

**B. Purpose** — Spotlights a member/artist of the community with photo, quote and link.

Use cases: Member of the month. · Typical pages: Home, community.

Related: [Profile card](#profile-card), [Artist card](#artist-card).

**C. Default appearance** — Photo left, “Member spotlight” eyebrow, name, quote, link.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Member name | Yes | — | Owner-entered |
| Photo | Yes | — | Owner-entered |
| Quote | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link.

**H. Visitor experience** — Meets community members.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “member feature card” or browse **Social and community → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Owner-entered with member consent. Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Consent note required
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist community showcase
<a id="artist-community-showcase"></a>

![Artist community showcase — wireframe illustration](../wireframes/elements/artist-community-showcase.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-community-showcase` |
| Category | 14. Social and community › Community |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 4 |
| Also covers | Member directory, Member profile |

**B. Purpose** — Grid of community artists with names linking to their profiles/socials.

Use cases: Community page. · Typical pages: Community.

Related: Artist directory (section).

**C. Default appearance** — Circular avatars grid with names.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Artists | Yes | Yes | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Columns
- Show social links
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Explores the community.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist community showcase” or browse **Social and community → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Directory sorts A–Z
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Partner showcase
<a id="partner-showcase"></a>

![Partner showcase — wireframe illustration](../wireframes/elements/partner-showcase.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `partner-showcase` |
| Category | 14. Social and community › Organisations |
| Type | Element |
| Renderer family | `logo-wall` |
| Delivery | Phase 3 |
| Also covers | Partner logo grid, Sponsor logo grid |

**B. Purpose** — Partner logos with names/descriptions in a grid.

Use cases: Partners page. · Typical pages: About.

Related: [Logo wall](#logo-wall), [Partner card](#partner-card).

**C. Default appearance** — Logo cards 4/2 columns.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Partners | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Columns
- Greyscale
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — Partner items.

**G. Interactions** — Links.

**H. Visitor experience** — Sees partners.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “partner showcase” or browse **Social and community → Organisations**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Logos alt = names
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social proof strip
<a id="social-proof-section"></a>

![Social proof strip — wireframe illustration](../wireframes/elements/social-proof-section.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-proof-section` |
| Category | 14. Social and community › Proof |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 3 |

**B. Purpose** — Compact strip: real review rating + count (Judge.me), follower count (owner-entered), press logos.

Use cases: Under hero. · Typical pages: Home.

Related: [Trust indicators](#trust-indicator), [Reviews (Judge.me)](#reviews).

**C. Default appearance** — Row: ★ 4.9 (120 reviews) · 25k followers · As seen in logos.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Rating source (Judge.me) | — | — | Bound to site data |
| Other proof items | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Items shown
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Links.

**H. Visitor experience** — Trusts the studio.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social proof strip” or browse **Social and community → Proof**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Ratings only from real review data (Judge.me existing integration); counts owner-entered with “as of” date. Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] No rating shown without review data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Contact links
<a id="contact-links"></a>

![Contact links — wireframe illustration](../wireframes/elements/contact-links.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `contact-links` |
| Category | 14. Social and community › Profiles |
| Type | Element |
| Renderer family | `list` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Quick contact actions (call, email, WhatsApp/text, directions).

Use cases: Footer, contact. · Typical pages: Contact, footer.

Related: [Contact card](#contact-card), [Icon list](#icon-list).

**C. Default appearance** — Icon buttons row with labels.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Channels (business settings) | — | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Which channels
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — tel:/mailto:/sms:/maps.

**H. Visitor experience** — Contacts in one tap.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “contact links” or browse **Social and community → Profiles**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Uses global contact data
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### External platform link
<a id="external-platform-link"></a>

![External platform link — wireframe illustration](../wireframes/elements/external-platform-link.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `external-platform-link` |
| Category | 14. Social and community › Profiles |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |
| Also covers | Follow button |

**B. Purpose** — Branded link button to a platform (Spotify, Apple Music, YouTube, Bandcamp…).

Use cases: “Listen on Spotify”. · Typical pages: Music.

Related: [External link button](#external-link-button).

**C. Default appearance** — Platform icon + “Listen on …” in platform-neutral style (brand colours optional).

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Platform | Yes | — | Owner-entered |
| URL | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style (brand/mono)
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — None.

**G. Interactions** — Opens platform.

**H. Visitor experience** — Goes to their platform.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “external platform link” or browse **Social and community → Profiles**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Platform auto-detected from URL
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Community announcement
<a id="community-announcement"></a>

![Community announcement — wireframe illustration](../wireframes/elements/community-announcement.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `community-announcement` |
| Category | 14. Social and community › Community |
| Type | Element |
| Renderer family | `social` |
| Delivery | Phase 3 |

**B. Purpose** — Dated announcement card for community news (open mic, workshop, studio news).

Use cases: News on the home page. · Typical pages: Home.

Related: [Announcement bar](#announcement-bar), [Event promotion](#event-promotion).

**C. Default appearance** — Card with date chip, title, text, link; “New” badge for 7 days.

Category defaults: Monochrome brand icons (current site: black icons), 24 px, 12 px gaps.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Title | Yes | — | Owner-entered |
| Date | Yes | — | Owner-entered |
| Text | — | — | Owner-entered |
| Link | — | — | Owner-entered |
| Expires on | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Spacing · Link & destination · Responsive · Animation · Visibility · Accessibility · Data · Advanced)

- Style
- Plus the common Layout, Style, Border, Spacing, Link & destination, Responsive, Animation, Visibility, Accessibility, Data, Advanced controls of the Social category.

**F. Children / nesting** — Slots.

**G. Interactions** — Link.

**H. Visitor experience** — Hears community news.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “community announcement” or browse **Social and community → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Icon colour → accent or brand colour (setting). |
| Selected | Editor: outline; profiles edited in the panel. |
| Empty | Not output publicly. |
| Loading | Embeds show a click-to-load facade. |
| Error | Embed blocked/unavailable → link to the profile instead. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Inline. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Wraps; larger touch targets (44 px). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Each icon link has an accessible name (“Disco Sundays on Instagram”); external links announce new tab. Motion: Hover scale 1.1. Reduced motion: colour only.

**M. Data, integrations and acceptance** — Profiles from global settings (shared by header/footer/social elements). Third-party feeds require the provider’s API token and are cached server-side; without it, a curated media grid from the Media Library is used instead.

Element-specific tests:
- [ ] Hidden after expiry date
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
