# 5. Video and motion

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 22 element records · generated 2026-12-07

Category defaults — appearance: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Video player](#video-player) | Players | Element | P2 |
| [Background video](#background-video) | Backgrounds | Element | P3 |
| [Full-screen video](#full-screen-video) | Large format | Section-level element | P4 |
| [Hero video](#hero-video) | Large format | Element | P3 |
| [Video with poster](#video-with-poster) | Players | Element | P2 |
| [Video with caption](#video-with-caption) | Players | Element | P3 |
| [Video gallery item](#video-gallery-item) | Collections | Nested/attached element | P3 |
| [Video carousel](#video-carousel) | Collections | Element | P3 |
| [Video lightbox](#video-lightbox) | Players | Element | P3 |
| [Video playlist](#video-playlist) | Collections | Element | P4 |
| [Video thumbnail](#video-thumbnail) | Collections | Element | P3 |
| [Video with overlay](#video-with-overlay) | Players | Element | P3 |
| [Video with CTA](#video-with-cta) | Players | Element | P3 |
| [Video testimonials](#video-testimonials) | Collections | Element | P4 |
| [Video background with text](#video-background-with-text) | Backgrounds | Element | P3 |
| [Short-form video feed](#short-form-video-feed) | Collections | Element | P4 |
| [Embedded video (YouTube / Vimeo)](#embedded-video) | Embeds | Element | P2 |
| [Self-hosted video](#self-hosted-video) | Embeds | Element | P2 |
| [External video embed (other providers)](#external-video-embed) | Embeds | Element | P4 |
| [Cinematic video section](#cinematic-video-section) | Large format | Section-level element | P4 |
| [Video reveal](#video-reveal) | Motion | Element | P5 |
| [Scroll-controlled video](#scroll-controlled-video) | Motion | Element | P5 |

---

### Video player
<a id="video-player"></a>

![Video player — wireframe illustration](../wireframes/elements/video-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-player` |
| Category | 5. Video and motion › Players |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Plays a self-hosted or embedded video with controls.

Use cases: Studio tour; Session recaps. · Typical pages: Home, services.

Related: [Self-hosted video](#self-hosted-video), [Embedded video (YouTube / Vimeo)](#embedded-video).

**C. Default appearance** — 16:9 box, poster with centred play button; native controls after play.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Poster | — | — | Owner-entered |
| Title | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Play/pause, scrub, fullscreen.

**H. Visitor experience** — Watches a video.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video player” or browse **Video and motion → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Captions selectable
- [ ] Embed loads only after click
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Background video
<a id="background-video"></a>

![Background video — wireframe illustration](../wireframes/elements/background-video.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `background-video` |
| Category | 5. Video and motion › Backgrounds |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Muted looping video behind a section’s content.

Use cases: Atmospheric hero; Event recap band. · Typical pages: Home, events.

Related: [Hero video](#hero-video), [Video background with text](#video-background-with-text).

**C. Default appearance** — Covers the parent, muted, loop, playsinline, overlay for text contrast; poster on mobile/data-saver.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video file | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Overlay
- Mobile behaviour (poster / play)
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Parent content.

**G. Interactions** — Pause button (auto-inserted).

**H. Visitor experience** — Sees motion behind text.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “background video” or browse **Video and motion → Backgrounds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Pause control; decorative (aria-hidden). Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Poster shown with prefers-reduced-data and reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full-screen video
<a id="full-screen-video"></a>

![Full-screen video — wireframe illustration](../wireframes/elements/full-screen-video.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-screen-video` |
| Category | 5. Video and motion › Large format |
| Type | Section-level element |
| Renderer family | `video` |
| Delivery | Phase 4 |

**B. Purpose** — A video that fills the viewport height (100svh) as a cinematic moment.

Use cases: Launch videos. · Typical pages: Home, landing.

Related: [Cinematic video section](#cinematic-video-section).

**C. Default appearance** — 100svh, cover fit, optional title and scroll cue.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |
| Title | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Scroll cue
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Text, buttons.

**G. Interactions** — Play/pause.

**H. Visitor experience** — Experiences an immersive video.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full-screen video” or browse **Video and motion → Large format**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Uses svh so mobile browser bars do not cut it off
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Hero video
<a id="hero-video"></a>

![Hero video — wireframe illustration](../wireframes/elements/hero-video.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `hero-video` |
| Category | 5. Video and motion › Large format |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Video as the hero media with heading/CTA over it (element form of the cinematic hero).

Use cases: Home hero. · Typical pages: Home.

Related: Cinematic video hero (section).

**C. Default appearance** — 16:9 or 70vh background video with overlay, heading, subtitle, buttons bottom-left.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |
| Heading | Yes | — | Owner-entered |
| Subtitle | — | — | Owner-entered |
| Buttons | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Overlay
- Content position
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Text, buttons.

**G. Interactions** — Buttons; pause.

**H. Visitor experience** — Gets the brand feel instantly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “hero video” or browse **Video and motion → Large format**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Poster is the LCP image
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video with poster
<a id="video-with-poster"></a>

![Video with poster — wireframe illustration](../wireframes/elements/video-with-poster.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-with-poster` |
| Category | 5. Video and motion › Players |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Click-to-play video whose poster frame is a designed image.

Use cases: Any video where first impression matters. · Typical pages: All.

Related: [Video player](#video-player).

**C. Default appearance** — Poster image with play button and optional duration chip.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |
| Duration label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Click plays inline.

**H. Visitor experience** — Sees an inviting preview.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video with poster” or browse **Video and motion → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] No video bytes downloaded before click
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video with caption
<a id="video-with-caption"></a>

![Video with caption — wireframe illustration](../wireframes/elements/video-with-caption.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-with-caption` |
| Category | 5. Video and motion › Players |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Video with a caption/description below.

Use cases: Session clips with context. · Typical pages: Projects, articles.

Related: [Video player](#video-player).

**C. Default appearance** — Player + caption 8 px below.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Caption | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Caption.

**G. Interactions** — Play.

**H. Visitor experience** — Understands the clip.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video with caption” or browse **Video and motion → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — <figure>/<figcaption>. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Caption per language
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video gallery item
<a id="video-gallery-item"></a>

![Video gallery item — wireframe illustration](../wireframes/elements/video-gallery-item.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-gallery-item` |
| Category | 5. Video and motion › Collections |
| Type | Nested/attached element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — A single video entry inside a video gallery (thumbnail, title, duration).

Use cases: Items of a video gallery. · Typical pages: Gallery.

Related: [Video gallery](#video-gallery).

**C. Default appearance** — 16:9 thumbnail with play icon, title below, duration chip.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Thumbnail | — | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Duration | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Open inline / lightbox
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Child of video gallery/carousel/playlist only.

**G. Interactions** — Plays in lightbox or inline.

**H. Visitor experience** — Picks a video to watch.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video gallery item” or browse **Video and motion → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Only insertable inside a video collection
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video carousel
<a id="video-carousel"></a>

![Video carousel — wireframe illustration](../wireframes/elements/video-carousel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-carousel` |
| Category | 5. Video and motion › Collections |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 3 |

**B. Purpose** — Swipeable row of video cards.

Use cases: Latest session clips. · Typical pages: Home, music.

Related: [Video playlist](#video-playlist), [Video gallery](#video-gallery).

**C. Default appearance** — 3.2 cards visible desktop / 1.2 mobile, arrows.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Videos | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Cards visible
- Arrows
- Open in lightbox
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Video gallery items.

**G. Interactions** — Swipe/arrows; click plays.

**H. Visitor experience** — Browses videos.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video carousel” or browse **Video and motion → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Carousel pattern. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Only one video plays at a time
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video lightbox
<a id="video-lightbox"></a>

![Video lightbox — wireframe illustration](../wireframes/elements/video-lightbox.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-lightbox` |
| Category | 5. Video and motion › Players |
| Type | Element |
| Renderer family | `lightbox` |
| Delivery | Phase 3 |

**B. Purpose** — A trigger (image/button) that opens a video in a modal player.

Use cases: “Watch the trailer” buttons. · Typical pages: Home, events.

Related: [Play button](#play-button), [Video player](#video-player).

**C. Default appearance** — Trigger as configured; modal 16:9 player centred on dark backdrop.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Trigger (image or button) | Yes | — | Owner-entered |
| Video | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Close on backdrop click
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Trigger content.

**G. Interactions** — Opens modal; Esc/close stops playback.

**H. Visitor experience** — Watches without leaving the page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video lightbox” or browse **Video and motion → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Dialog with focus trap; video stops when closed. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Playback stops on close
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video playlist
<a id="video-playlist"></a>

![Video playlist — wireframe illustration](../wireframes/elements/video-playlist.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-playlist` |
| Category | 5. Video and motion › Collections |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 4 |

**B. Purpose** — Main player with a list of videos beside/below to switch between.

Use cases: Interview series; Course videos. · Typical pages: Music, articles.

Related: [Video carousel](#video-carousel).

**C. Default appearance** — Large player (2/3 width) + scrollable list (1/3) with thumbnails; stacks on mobile.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Videos (title, thumbnail) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- List position
- Autoplay next
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Video gallery items.

**G. Interactions** — Select from list; next/previous.

**H. Visitor experience** — Binge-watches a series.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video playlist” or browse **Video and motion → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — List is a listbox; current item aria-current. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Selecting an item swaps the player without reload
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video thumbnail
<a id="video-thumbnail"></a>

![Video thumbnail — wireframe illustration](../wireframes/elements/video-thumbnail.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-thumbnail` |
| Category | 5. Video and motion › Collections |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Small preview that plays a short muted hover preview, linking to the full video.

Use cases: Video index pages. · Typical pages: Music, gallery.

Related: [Video card](#video-card).

**C. Default appearance** — 16:9 thumbnail, hover plays 3 s muted preview.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Preview clip | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Hover preview on/off
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Hover preview; click opens.

**H. Visitor experience** — Previews before watching.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video thumbnail” or browse **Video and motion → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Hover preview never plays sound
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video with overlay
<a id="video-with-overlay"></a>

![Video with overlay — wireframe illustration](../wireframes/elements/video-with-overlay.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-with-overlay` |
| Category | 5. Video and motion › Players |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Video with a coloured overlay and text on top before it is played.

Use cases: Branded intros. · Typical pages: Home.

Related: [Video with CTA](#video-with-cta).

**C. Default appearance** — Poster + brand-tint overlay (accent 40%) + title; overlay fades when playing.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Overlay title | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Overlay colour/opacity
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Text.

**G. Interactions** — Click plays; overlay fades.

**H. Visitor experience** — Sees a branded video frame.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video with overlay” or browse **Video and motion → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Overlay removed on play
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video with CTA
<a id="video-with-cta"></a>

![Video with CTA — wireframe illustration](../wireframes/elements/video-with-cta.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-with-cta` |
| Category | 5. Video and motion › Players |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Video followed (or overlaid at the end) by a call to action.

Use cases: “Book this room” after the tour. · Typical pages: Services.

Related: [Booking CTA](#booking-cta).

**C. Default appearance** — Player; at the end an end-card with heading and button appears over the last frame.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| CTA heading | — | — | Owner-entered |
| CTA button | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Show CTA: always below / end card
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Button.

**G. Interactions** — End-card on ended event.

**H. Visitor experience** — Is invited to act after watching.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video with cta” or browse **Video and motion → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] End card appears on ended event
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video testimonials
<a id="video-testimonials"></a>

![Video testimonials — wireframe illustration](../wireframes/elements/video-testimonials.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-testimonials` |
| Category | 5. Video and motion › Collections |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 4 |

**B. Purpose** — Short vertical client testimonial videos with names.

Use cases: Artist reviews of sessions. · Typical pages: Home, services.

Related: [Testimonials](#testimonial-section), [Short-form video feed](#short-form-video-feed).

**C. Default appearance** — 9:16 cards in a row, name + project below, play in place.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Videos (person, project, consent confirmed) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Cards visible
- Captions
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Video items.

**G. Interactions** — Tap plays with sound.

**H. Visitor experience** — Hears real clients.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video testimonials” or browse **Video and motion → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Only real testimonials; consent checkbox required per video. Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Publishing blocked without consent confirmation
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video background with text
<a id="video-background-with-text"></a>

![Video background with text — wireframe illustration](../wireframes/elements/video-background-with-text.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-background-with-text` |
| Category | 5. Video and motion › Backgrounds |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 3 |

**B. Purpose** — Text block over a muted looping video (a smaller, inline background video).

Use cases: Section intros with motion. · Typical pages: Home, about.

Related: [Background video](#background-video).

**C. Default appearance** — Container with background video, overlay and centred text.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |
| Heading | — | — | Owner-entered |
| Text | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Overlay
- Text alignment
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Text, buttons.

**G. Interactions** — Pause.

**H. Visitor experience** — Reads text over motion.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video background with text” or browse **Video and motion → Backgrounds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Contrast checked against overlay
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Short-form video feed
<a id="short-form-video-feed"></a>

![Short-form video feed — wireframe illustration](../wireframes/elements/short-form-video-feed.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `short-form-video-feed` |
| Category | 5. Video and motion › Collections |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 4 |

**B. Purpose** — Vertical 9:16 clips (reels-style) in a swipeable row.

Use cases: Reels from sessions; Behind the scenes. · Typical pages: Home, social.

Related: [Instagram-style media grid](#instagram-style-media-grid).

**C. Default appearance** — 9:16 tiles, autoplay muted when visible (setting), swipe.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Clips (Media Library videos) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Autoplay visible clip (muted)
- Tile width
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Video items.

**G. Interactions** — Swipe; tap for sound.

**H. Visitor experience** — Swipes through short clips.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “short-form video feed” or browse **Video and motion → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted clips (not a live Instagram feed unless the Instagram integration is configured). Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Only the visible clip plays
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Embedded video (YouTube / Vimeo)
<a id="embedded-video"></a>

![Embedded video (YouTube / Vimeo) — wireframe illustration](../wireframes/elements/embedded-video.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `embedded-video` |
| Category | 5. Video and motion › Embeds |
| Type | Element |
| Renderer family | `embed` |
| Delivery | Phase 2 — first builder release |
| Also covers | YouTube embed, Vimeo embed |

**B. Purpose** — YouTube or Vimeo video behind a privacy facade.

Use cases: Music videos; Interviews. · Typical pages: All.

Related: [External video embed (other providers)](#external-video-embed), [Video player](#video-player).

**C. Default appearance** — Provider thumbnail with play button; iframe loads after click (youtube-nocookie / Vimeo dnt).

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video URL | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Start time
- Aspect ratio
- Show related videos (YouTube: same channel)
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Click loads the player.

**H. Visitor experience** — Watches without tracking until they choose to.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “embedded video (youtube / vimeo)” or browse **Video and motion → Embeds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — iframe title required. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] No request to youtube.com before click
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Self-hosted video
<a id="self-hosted-video"></a>

![Self-hosted video — wireframe illustration](../wireframes/elements/self-hosted-video.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `self-hosted-video` |
| Category | 5. Video and motion › Embeds |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Plays an MP4/WebM from the Media Library (Vercel Blob) with native controls.

Use cases: Owned footage. · Typical pages: All.

Related: [Video player](#video-player).

**C. Default appearance** — Native <video> with poster.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video file | Yes | — | Owner-entered |
| Poster | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Native controls.

**H. Visitor experience** — Watches without third-party players.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “self-hosted video” or browse **Video and motion → Embeds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] WebM + MP4 sources when both exist
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### External video embed (other providers)
<a id="external-video-embed"></a>

![External video embed (other providers) — wireframe illustration](../wireframes/elements/external-video-embed.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `external-video-embed` |
| Category | 5. Video and motion › Embeds |
| Type | Element |
| Renderer family | `embed` |
| Delivery | Phase 4 |

**B. Purpose** — Video from another approved provider (Twitch, Facebook, Loom, Wistia) via allowlisted iframe.

Use cases: Livestream replays. · Typical pages: Events.

Related: [Approved external embed](#approved-external-embed).

**C. Default appearance** — Facade + iframe, 16:9.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Embed URL | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Aspect ratio
- Provider (auto-detected)
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Click to load.

**H. Visitor experience** — Watches embedded content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “external video embed (other providers)” or browse **Video and motion → Embeds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — iframe title. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Only domains on the approved-embed list; others rejected with a message. Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Non-allowlisted domain rejected
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Cinematic video section
<a id="cinematic-video-section"></a>

![Cinematic video section — wireframe illustration](../wireframes/elements/cinematic-video-section.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `cinematic-video-section` |
| Category | 5. Video and motion › Large format |
| Type | Section-level element |
| Renderer family | `video` |
| Delivery | Phase 4 |

**B. Purpose** — Letterboxed (2.39:1) video band with title card and soundtrack-style typography.

Use cases: Launch films; Documentary trailers. · Typical pages: Home, projects.

Related: [Full-screen video](#full-screen-video).

**C. Default appearance** — Black band, 2.39:1 video, title in display type above, credits line below.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Title | — | — | Owner-entered |
| Credits | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Source (Media Library file or approved embed URL)
- Poster image
- Aspect ratio
- Autoplay (muted only) / loop / controls / playsinline
- Captions file (VTT, per language)
- Start/end time
- Preload
- Pause off-screen
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — Text.

**G. Interactions** — Play.

**H. Visitor experience** — Feels like a film premiere.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “cinematic video section” or browse **Video and motion → Large format**; the card shows its preview and a one-line description.
2. Click **Insert** (adds below the selected section) or drag it between sections; a blue insertion line shows where it lands.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Letterbox ratio preserved on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Video reveal
<a id="video-reveal"></a>

![Video reveal — wireframe illustration](../wireframes/elements/video-reveal.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `video-reveal` |
| Category | 5. Video and motion › Motion |
| Type | Element |
| Renderer family | `reveal` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Video that expands from a small frame to full width as the visitor scrolls.

Use cases: Showreel moments. · Typical pages: Home.

Related: [Image reveal](#image-reveal).

**C. Default appearance** — Starts at 60% width with radius, grows to 100% width and 0 radius over a scroll distance.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Scroll distance
- Start scale
- Radius
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Scroll-linked.

**H. Visitor experience** — Sees the video open up dramatically.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “video reveal” or browse **Video and motion → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Reduced motion: shown full width immediately. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] CLS 0 during the effect
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Scroll-controlled video
<a id="scroll-controlled-video"></a>

![Scroll-controlled video — wireframe illustration](../wireframes/elements/scroll-controlled-video.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `scroll-controlled-video` |
| Category | 5. Video and motion › Motion |
| Type | Element |
| Renderer family | `video` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Video whose playback position follows the scroll (product-reveal style), for short, encoded-for-scrubbing clips.

Use cases: Equipment reveal; Vinyl spin. · Typical pages: Landing pages.

Related: [Scroll animation](#scroll-animation).

**C. Default appearance** — Sticky frame; scrolling scrubs through the clip.

Category defaults: Video in a 16:9 box (configurable) with the theme media radius; poster image shown until play.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Video (all-keyframe MP4, ≤ 10 s) | Yes | — | Owner-entered |
| Poster | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Border · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Scroll length
- Sticky offset
- Plus the common Layout, Style, Border, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Video category.

**F. Children / nesting** — None.

**G. Interactions** — Scroll-linked currentTime.

**H. Visitor experience** — Controls the animation by scrolling.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “scroll-controlled video” or browse **Video and motion → Motion**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Play button scales 1.06; controls fade in. |
| Selected | Editor: outline + “Replace video / poster / captions”. |
| Empty | Editor: dark placeholder with a play icon and “Choose video”. |
| Loading | Poster first; video preload=metadata; spinner while buffering. |
| Error | Unplayable source shows the poster with “Video unavailable” and a link to the original if external. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Autoplay background video replaced by the poster when data-saver is on or below 750 px (setting); controls always visible. |
| Small mobile (< 390 px) | Same as mobile. |

**L. Accessibility and motion** — Reduced motion → static poster with caption. Captions (WebVTT) and optional transcript link; autoplay only muted; pause control always reachable by keyboard; no flashing content > 3 per second. Motion: Entrance: fade / scale. Background video pauses when off-screen. Reduced motion: no autoplay; poster shown with a play button.

**M. Data, integrations and acceptance** — Feasible only with short clips encoded with frequent keyframes; the uploader warns otherwise. Self-hosted file from the Media Library (MP4/WebM) or an approved embed provider (YouTube via youtube-nocookie, Vimeo with dnt=1). Third-party embeds load only after the visitor clicks (privacy facade).

Element-specific tests:
- [ ] Smooth on desktop Chrome/Safari; falls back to poster on low-end mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
