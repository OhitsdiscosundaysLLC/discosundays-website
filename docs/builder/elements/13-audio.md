# 13. Audio and music

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 18 element records · generated 2026-12-07

Category defaults — appearance: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Audio player](#audio-player) | Players | Element | P2 |
| [Minimal audio player](#minimal-audio-player) | Players | Element | P3 |
| [Full audio player](#full-audio-player) | Players | Element | P3 |
| [Music playlist](#music-playlist) | Collections | Element | P3 |
| [Track list](#track-list) | Collections | Element | P3 |
| [Album player](#album-player) | Collections | Element | P4 |
| [Podcast player](#podcast-player) | Players | Element | P3 |
| [Podcast episode](#podcast-episode) | Collections | Element | P4 |
| [Audio waveform](#audio-waveform) | Visuals | Element | P4 |
| [Play/pause control](#play-pause-control) | Controls | Nested/attached element | P4 |
| [Volume control](#volume-control) | Controls | Nested/attached element | P5 |
| [Track progress](#track-progress) | Controls | Nested/attached element | P5 |
| [Audio cover](#audio-cover) | Visuals | Element | P4 |
| [Featured track](#featured-track) | Highlights | Element | P3 |
| [Artist discography](#artist-discography) | Collections | Element | P4 |
| [Radio player (live stream)](#radio-player) | Players | Element | P5 |
| [Audio embed (Spotify, SoundCloud, Apple Music)](#audio-embed) | Embeds | Element | P2 |
| [Audio playlist carousel](#audio-playlist-carousel) | Collections | Element | P4 |

---

### Audio player
<a id="audio-player"></a>

![Audio player — wireframe illustration](../wireframes/elements/audio-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `audio-player` |
| Category | 13. Audio and music › Players |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Plays one track with play/pause, progress, time and volume.

Use cases: Beat previews; Mix/master samples. · Typical pages: Services, music.

Related: [Minimal audio player](#minimal-audio-player), [Full audio player](#full-audio-player).

**C. Default appearance** — Rounded bar: accent play button, title, progress, time.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Audio | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Artist | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Play/pause, seek, volume.

**H. Visitor experience** — Listens to a track.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “audio player” or browse **Audio and music → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Only one site player plays at a time
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Minimal audio player
<a id="minimal-audio-player"></a>

![Minimal audio player — wireframe illustration](../wireframes/elements/minimal-audio-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `minimal-audio-player` |
| Category | 13. Audio and music › Players |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 3 |

**B. Purpose** — Just a play button and title, for inline use in lists/cards.

Use cases: Track rows. · Typical pages: Music.

Related: [Audio player](#audio-player).

**C. Default appearance** — 28 px circular play button + title.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Audio | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Play/pause.

**H. Visitor experience** — Previews quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “minimal audio player” or browse **Audio and music → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Keyboard Space toggles
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Full audio player
<a id="full-audio-player"></a>

![Full audio player — wireframe illustration](../wireframes/elements/full-audio-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `full-audio-player` |
| Category | 13. Audio and music › Players |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 3 |

**B. Purpose** — Large player with cover art, waveform, skip, shuffle and queue.

Use cases: Featured release. · Typical pages: Music, record label.

Related: [Album player](#album-player).

**C. Default appearance** — Cover left, title/artist, waveform with progress, controls row.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Tracks | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Track items.

**G. Interactions** — Full transport controls.

**H. Visitor experience** — Has a full listening experience.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “full audio player” or browse **Audio and music → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Waveform precomputed on upload (no runtime decode)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Music playlist
<a id="music-playlist"></a>

![Music playlist — wireframe illustration](../wireframes/elements/music-playlist.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `music-playlist` |
| Category | 13. Audio and music › Collections |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 3 |
| Also covers | Playlist, Audio playlist |

**B. Purpose** — List of tracks playable in sequence.

Use cases: Label sampler. · Typical pages: Music.

Related: [Track list](#track-list), [Audio playlist carousel](#audio-playlist-carousel).

**C. Default appearance** — Player on top + numbered track list with durations; current track highlighted.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Tracks | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Autoplay next
- Shuffle
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Track items.

**G. Interactions** — Click track to play; next/prev.

**H. Visitor experience** — Listens through a playlist.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “music playlist” or browse **Audio and music → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — List of buttons; current track aria-current. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Next track plays on end
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Track list
<a id="track-list"></a>

![Track list — wireframe illustration](../wireframes/elements/track-list.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `track-list` |
| Category | 13. Audio and music › Collections |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 3 |

**B. Purpose** — Album/EP tracklist with numbers, titles, durations, optional previews.

Use cases: Release pages. · Typical pages: Record label.

Related: [Music playlist](#music-playlist).

**C. Default appearance** — Table-like rows: #, title, featured artists, duration, play icon.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Tracks (title, duration, preview audio, credits) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Show credits
- Preview length
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Track items.

**G. Interactions** — Preview play.

**H. Visitor experience** — Sees what’s on the record.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “track list” or browse **Audio and music → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Ordered list. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Previews limited to set length
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Album player
<a id="album-player"></a>

![Album player — wireframe illustration](../wireframes/elements/album-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `album-player` |
| Category | 13. Audio and music › Collections |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 4 |

**B. Purpose** — Album presentation: cover, details, full tracklist player, streaming links.

Use cases: Release pages. · Typical pages: Record label.

Related: [Full audio player](#full-audio-player), Featured release (section).

**C. Default appearance** — Cover large left; title, artist, year, tracklist + player right.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Release | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Tracks.

**G. Interactions** — Play album.

**H. Visitor experience** — Listens to the album.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “album player” or browse **Audio and music → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Streaming links in Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Podcast player
<a id="podcast-player"></a>

![Podcast player — wireframe illustration](../wireframes/elements/podcast-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `podcast-player` |
| Category | 13. Audio and music › Players |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 3 |

**B. Purpose** — Episode player with speed control, 15 s skip and chapters.

Use cases: Podcast episodes. · Typical pages: Music, podcasting.

Related: [Podcast episode](#podcast-episode), [Podcast card](#podcast-card).

**C. Default appearance** — Cover, episode title, controls with −15/+30, speed 1×–2×.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Episode audio | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |
| Chapters | — | Yes | Owner-entered |
| Transcript | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Transport + speed + chapters.

**H. Visitor experience** — Listens comfortably.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “podcast player” or browse **Audio and music → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Transcript link required for accessibility (warning if missing). Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Speed persists during session
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Podcast episode
<a id="podcast-episode"></a>

![Podcast episode — wireframe illustration](../wireframes/elements/podcast-episode.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `podcast-episode` |
| Category | 13. Audio and music › Collections |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 4 |

**B. Purpose** — Episode block with title, show notes, guests and player.

Use cases: Episode pages. · Typical pages: Music.

Related: [Podcast player](#podcast-player).

**C. Default appearance** — Episode number, title, date, player, show notes rich text.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Episode | Yes | — | Owner-entered |
| Show notes | — | — | Owner-entered |
| Guests | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Player + text.

**G. Interactions** — Play.

**H. Visitor experience** — Reads and listens.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “podcast episode” or browse **Audio and music → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Episode JSON-LD (PodcastEpisode)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Audio waveform
<a id="audio-waveform"></a>

![Audio waveform — wireframe illustration](../wireframes/elements/audio-waveform.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `audio-waveform` |
| Category | 13. Audio and music › Visuals |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 4 |

**B. Purpose** — Clickable waveform visual of a track (seek by clicking).

Use cases: Before/after mastering demos. · Typical pages: Services.

Related: [Audio player](#audio-player).

**C. Default appearance** — Bars waveform; played portion accent.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Audio | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Bar width/gap
- Colours
- Height
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Click to seek.

**H. Visitor experience** — Sees and scrubs the sound.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “audio waveform” or browse **Audio and music → Visuals**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Slider semantics. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Peaks generated server-side on upload
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Play/pause control
<a id="play-pause-control"></a>

![Play/pause control — wireframe illustration](../wireframes/elements/play-pause-control.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `play-pause-control` |
| Category | 13. Audio and music › Controls |
| Type | Nested/attached element |
| Renderer family | `audio` |
| Delivery | Phase 4 |

**B. Purpose** — Standalone play/pause bound to an audio element placed elsewhere (custom layouts).

Use cases: Custom-designed players. · Typical pages: Music.

Related: [Play button](#play-button).

**C. Default appearance** — Icon button.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target audio | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Style
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Toggles target.

**H. Visitor experience** — Controls playback.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “play/pause control” or browse **Audio and music → Controls**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — aria-pressed + label. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Targets only audio elements on the page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Volume control
<a id="volume-control"></a>

![Volume control — wireframe illustration](../wireframes/elements/volume-control.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `volume-control` |
| Category | 13. Audio and music › Controls |
| Type | Nested/attached element |
| Renderer family | `audio` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Volume slider bound to an audio element (hidden on mobile).

Use cases: Custom players. · Typical pages: Music.

Related: [Play/pause control](#play-pause-control).

**C. Default appearance** — Speaker icon + slider.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target audio | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Style
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Drag/keys.

**H. Visitor experience** — Adjusts volume.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “volume control” or browse **Audio and music → Controls**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Slider semantics. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Hidden on iOS (system volume only)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Track progress
<a id="track-progress"></a>

![Track progress — wireframe illustration](../wireframes/elements/track-progress.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `track-progress` |
| Category | 13. Audio and music › Controls |
| Type | Nested/attached element |
| Renderer family | `audio` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Seek bar + times bound to an audio element.

Use cases: Custom players. · Typical pages: Music.

Related: [Audio waveform](#audio-waveform).

**C. Default appearance** — Thin bar with handle, times either side.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target audio | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Style
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Seek.

**H. Visitor experience** — Sees progress.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “track progress” or browse **Audio and music → Controls**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Slider with valuetext “1:23 of 3:45”. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Valuetext updates
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Audio cover
<a id="audio-cover"></a>

![Audio cover — wireframe illustration](../wireframes/elements/audio-cover.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `audio-cover` |
| Category | 13. Audio and music › Visuals |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 4 |

**B. Purpose** — Cover art that spins/pulses while its track plays (vinyl style).

Use cases: Now playing visuals. · Typical pages: Music.

Related: [Album artwork](#album-artwork).

**C. Default appearance** — Circular cover with centre hole; rotates while playing.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Cover | Yes | — | Owner-entered |
| Target audio | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Spin speed
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Click toggles playback.

**H. Visitor experience** — Sees what’s playing.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “audio cover” or browse **Audio and music → Visuals**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Spin off with reduced motion. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Stops spinning on pause
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Featured track
<a id="featured-track"></a>

![Featured track — wireframe illustration](../wireframes/elements/featured-track.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `featured-track` |
| Category | 13. Audio and music › Highlights |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 3 |

**B. Purpose** — One track highlighted with cover, story text, player and streaming links.

Use cases: New single. · Typical pages: Home, record label.

Related: Featured release (section).

**C. Default appearance** — Split: cover | title, text, player, streaming icons.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Track | Yes | — | Owner-entered |
| Story | — | — | Owner-entered |
| Streaming links | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Player + text.

**G. Interactions** — Play; links.

**H. Visitor experience** — Hears the latest single.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “featured track” or browse **Audio and music → Highlights**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Links tracked as outbound clicks
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist discography
<a id="artist-discography"></a>

![Artist discography — wireframe illustration](../wireframes/elements/artist-discography.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-discography` |
| Category | 13. Audio and music › Collections |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 4 |

**B. Purpose** — All releases of an artist sorted by year.

Use cases: Artist pages. · Typical pages: Record label.

Related: [Album artwork gallery](#album-artwork-gallery).

**C. Default appearance** — Year headings with release cards.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Artist | Yes | — | Bound to site data |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Layout
- Sort
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Generated.

**G. Interactions** — Links.

**H. Visitor experience** — Explores an artist’s work.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist discography” or browse **Audio and music → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Release records linked to an artist. Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] New release appears automatically
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Radio player (live stream)
<a id="radio-player"></a>

![Radio player (live stream) — wireframe illustration](../wireframes/elements/radio-player.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `radio-player` |
| Category | 13. Audio and music › Players |
| Type | Element |
| Renderer family | `audio` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Plays a live audio stream URL (internet radio) with now-playing info if provided.

Use cases: Disco Sundays radio/live sets. · Typical pages: Music.

Related: [Audio player](#audio-player).

**C. Default appearance** — Live badge, play button, station name, now playing text.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Stream URL (https) | Yes | — | Owner-entered |
| Station name | Yes | — | Owner-entered |
| Now-playing metadata URL | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Source (Media Library audio or approved embed)
- Title/artist/cover
- Player style (light/dark/minimal)
- Accent colour
- Show waveform/progress/time
- Download allowed (off by default)
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Play/stop.

**H. Visitor experience** — Tunes in live.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “radio player (live stream)” or browse **Audio and music → Players**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Requires an external streaming provider. Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Handles stream offline gracefully
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Audio embed (Spotify, SoundCloud, Apple Music)
<a id="audio-embed"></a>

![Audio embed (Spotify, SoundCloud, Apple Music) — wireframe illustration](../wireframes/elements/audio-embed.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `audio-embed` |
| Category | 13. Audio and music › Embeds |
| Type | Element |
| Renderer family | `embed` |
| Delivery | Phase 2 — first builder release |
| Also covers | Embedded audio |

**B. Purpose** — Provider player embed behind a click-to-load facade.

Use cases: Spotify album; SoundCloud track. · Typical pages: Music, record label.

Related: [Approved external embed](#approved-external-embed).

**C. Default appearance** — Facade with cover + provider logo; real embed after click.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Provider URL | Yes | — | Owner-entered |
| Title | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Compact/large
- Theme
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — None.

**G. Interactions** — Click loads embed.

**H. Visitor experience** — Listens on their preferred platform.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “audio embed (spotify, soundcloud, apple music)” or browse **Audio and music → Embeds**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — iframe title. Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] No provider requests before click
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Audio playlist carousel
<a id="audio-playlist-carousel"></a>

![Audio playlist carousel — wireframe illustration](../wireframes/elements/audio-playlist-carousel.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `audio-playlist-carousel` |
| Category | 13. Audio and music › Collections |
| Type | Element |
| Renderer family | `carousel` |
| Delivery | Phase 4 |
| Also covers | Music collection |

**B. Purpose** — Carousel of playlist/release covers, each playable from the card.

Use cases: Featured playlists. · Typical pages: Music.

Related: [Music playlist](#music-playlist), [Playlist card](#playlist-card).

**C. Default appearance** — Cards with cover and hover play button.

Category defaults: Dark or light player bar with circular play button in the accent colour, track title, progress bar and time.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Playlists/releases | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Visible per breakpoint
- Plus the common Layout, Style, Typography, Border, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Audio category.

**F. Children / nesting** — Cards.

**G. Interactions** — Swipe; play.

**H. Visitor experience** — Samples several playlists.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “audio playlist carousel” or browse **Audio and music → Collections**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Controls highlight. |
| Selected | Editor: outline; tracks listed in the panel. |
| Empty | Editor: “Add audio”. |
| Loading | Spinner on the play button while buffering. |
| Error | “Track unavailable” with the next track still playable. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | As configured. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | Compact layout; volume slider hidden (system volume used). |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native <audio> semantics with custom controls as buttons/sliders with labels; keyboard: Space play/pause, arrows seek; transcripts for podcasts (optional field). Motion: Waveform/progress updates; equaliser animation optional. Reduced motion: no equaliser animation.

**M. Data, integrations and acceptance** — Audio files from the Media Library (MP3/AAC/OGG) or approved embeds (Spotify, SoundCloud, Apple Music, YouTube Music) behind a click-to-load facade. Only one site player plays at a time (shared playback coordinator).

Element-specific tests:
- [ ] Playing one stops another
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
