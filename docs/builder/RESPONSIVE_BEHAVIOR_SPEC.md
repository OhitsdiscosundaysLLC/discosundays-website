# Responsive Behaviour Specification

Status: specification.

## 1. Breakpoints

| Key | Name | Range | Editor preview width | Matches theme |
|---|---|---|---|---|
| `d` | Desktop | ≥ 1280 px | 1440 | Theme desktop (≥ 990) |
| `l` | Laptop | 1024–1279 px | 1024 | Theme desktop |
| `t` | Tablet | 750–1023 px | 768 | Theme tablet starts at 750 |
| `m` | Mobile | 390–749 px | 390 | Theme mobile (< 750) |
| `s` | Small mobile | < 390 px | 360 (and 320 test width) | — |

The 750 px boundary is deliberately the theme’s own, so builder sections switch layouts at the same width as the existing sections around them.

## 2. Cascade

Desktop is the base. Each smaller breakpoint inherits from the one above unless overridden (`d → l → t → m → s`). Overrides are stored per breakpoint key in the node’s style map (ELEMENT_PROPERTY_SCHEMA §4) and compiled to `max-width` media queries. Content (text, images) is the same on all devices; device-specific content uses visibility rules (show/hide per breakpoint) or the *responsive picture* element for art-directed images.

## 3. Default responsive rules (no owner action needed)

| Pattern | Desktop | Tablet | Mobile |
|---|---|---|---|
| Columns / split layout | as set (e.g. 3 or 50/50) | 2 columns (3+) or as set | stack to 1 column; order setting decides which goes first (media first by default) |
| Grids (cards, galleries) | n columns | max(2, n−1) | 1 (cards) or 2 (galleries/logos) |
| Carousels | 3–4 slides visible | 2 | 1.15 (peek of next slide), swipe |
| Navigation | inline menu | inline or drawer (setting) | drawer (existing theme drawer behaviour) |
| Tables | full | horizontal scroll with sticky first column | scroll or “stacked cards” setting |
| Headings | type scale | ×0.9 for Display–H2 | ×0.8 for Display–H3, fluid between with `clamp()` |
| Section padding | 36 px | 32 px | 27 px (theme values) |
| Buttons in groups | inline | inline, wrap | full width stacked (setting) |
| Background video | plays | plays | poster image when `Save-Data`, reduced motion, or setting “Poster on mobile” (default on) |
| Parallax, particles, custom cursor, 3D | on | reduced | off |
| Hover-only interactions | hover | tap toggles | tap toggles; never the only way to reach content |
| Sticky elements | as set | as set | sticky booking bar allowed; sticky headers limited to 64 px height |

## 4. Images

- Every image renders as `<img srcset sizes>` (or `<picture>` for art direction) using Vercel image optimisation of Blob media, widths 360/640/828/1080/1440/1920/2560; `sizes` computed from the node’s width at each breakpoint.
- Focal point (from the media library) drives `object-position` for cropped aspect ratios.
- LCP image of the first section: `fetchpriority="high"`, not lazy; all others lazy.

## 5. Touch and input

- Minimum tap target 44×44 px on `m`/`s` (the validator warns on smaller interactive elements).
- Swipe supported on carousels, galleries, lightbox; never hijacks vertical scrolling.
- Form inputs use the right `type`/`inputmode`/`autocomplete` (tel, email, numeric).

## 6. Overflow guarantee

No builder section may cause horizontal scrolling at 320 px. The validator checks fixed widths larger than the viewport; the acceptance test renders every builder page at 320, 390, 768, 1024, 1440 and asserts `document.scrollingElement.scrollWidth <= innerWidth`.

## 7. Editor behaviour

Device buttons switch the canvas width; editing styles writes to the active breakpoint (indicator in panel); “Show overrides” lists every node with overrides on the current page; a node hidden on the current device is shown hatched in the canvas (editor only).
