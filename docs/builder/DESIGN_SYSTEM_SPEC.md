# Design System Specification

Status: specification. The values below are **read from the live theme** (`:root` variables in the current page HTML and `public/theme/base.css`), so the builder’s defaults match today’s site exactly. Changing a token later is an owner action with preview.

## 1. Principles

1. **Tokens, not raw values.** Every colour, font, size, radius, shadow, spacing and duration an element uses is a token reference (`{color.accent}`), so a brand change is one edit.
2. **The existing look is the default.** Tokens start at the theme’s current values; legacy sections keep using the theme CSS directly and are unaffected by token edits until the owner opts in (“Apply tokens to theme sections” — Phase 3, previewed first).
3. **Small, named scales.** Owners pick from S/M/L-style presets; a custom value is allowed in *Advanced* and flagged in the design-consistency report.
4. **Contrast is enforced.** Colour pairs used for text are checked (WCAG AA 4.5:1 normal text, 3:1 large text/UI). The editor warns; publishing a failing text pair needs explicit confirmation.

## 2. Token set (initial values = current theme)

### Colour

| Token | CSS variable emitted | Initial value | Source variable |
|---|---|---|---|
| color.text | `--ds-color-text` | rgb(0 0 0) | `--color-base-text: 0,0,0` |
| color.background | `--ds-color-bg` | rgb(255 255 255) | `--color-base-background-1` |
| color.background-alt | `--ds-color-bg-alt` | rgb(255 255 255) | `--color-base-background-2` |
| color.accent | `--ds-color-accent` | rgb(35 70 182) · #2346b6 | `--color-base-accent-2` |
| color.ink | `--ds-color-ink` | rgb(0 0 0) | `--color-base-accent-1` |
| color.on-solid-button | `--ds-color-on-solid` | rgb(255 255 255) | `--color-base-solid-button-labels` |
| color.on-outline-button | `--ds-color-on-outline` | rgb(255 255 255) | `--color-base-outline-button-labels` |
| color.review-star | `--ds-color-star` | #f60 | Judge.me `--jdgm-star-color` |
| color.success / warning / danger / info | `--ds-color-*` | #1f7a3d / #8a5a00 / #b3261e / #2346b6 | New (no theme equivalent); AA on white |
| color.overlay | `--ds-color-overlay` | rgb(0 0 0 / .45) | New |

Colour schemes (as the theme’s `color-background-1/2`, `color-inverse`, `color-accent-1/2`): exposed as 5 **scheme tokens** — Light, Light alt, Inverse, Accent, Ink — each a set of background/text/button/link colours. Sections choose a scheme; elements inherit.

### Typography

| Token | Initial | Note |
|---|---|---|
| font.body | theme body family (Inter stack), weight 400, bold 700, scale 1.0 | `--font-body-*` |
| font.heading | theme heading family (Montserrat stack), weight 400, scale 1.3 | `--font-heading-*` |
| font.mono | "SF Mono", ui-monospace, Menlo, monospace | Theme fallback |
| type.scale | Display 7.2 / H1 5.2 / H2 4.0 / H3 3.0 / H4 2.4 / H5 1.8 / Body 1.6 / Small 1.4 / Caption 1.2 rem (desktop); mobile ×0.8 for Display–H3 | Matches theme heading sizes (`h0–h5` classes) to be confirmed per class during Phase 2 |
| type.line-height | Heading 1.3 · Body 1.8 · Tight 1.1 | Theme values |
| type.letter-spacing | Heading .06rem · Body .06rem · Caps .1em | Theme values |

Fonts are self-hosted/the ones already loaded; adding a Google font is allowed only from a curated list, loaded with `font-display: swap` and subset, and counted in the performance budget.

### Shape and depth

| Token | Initial | Source |
|---|---|---|
| radius.media | 10px | `--media-radius` |
| radius.text-box | 10px | `--text-boxes-radius` |
| radius.button | 6px | `--buttons-radius` |
| radius.input | 10px | `--inputs-radius` |
| radius.card | 1rem (10px) | `--product-card-corner-radius` |
| radius.badge | 4rem (pill) | `--badge-corner-radius` |
| radius.popup | 10px | `--popup-corner-radius` |
| border.button | 1px, opacity 1 | `--buttons-border-*` |
| border.input | 1px, opacity 1 | `--inputs-border-*` |
| border.card / media | 0, opacity .1 | `--*-border-*` |
| shadow.none / sm / md / lg | none / 0 4px 5px rgb(0 0 0/.1) / 0 8px 24px rgb(0 0 0/.12) / 0 18px 40px rgb(0 0 0/.16) | Theme shadows are off (opacity 0); presets are new and off by default |

### Layout and spacing

| Token | Initial | Source |
|---|---|---|
| layout.page-width | 160rem | `--page-width` |
| layout.narrow-width | 72rem | Theme rich-text width |
| space scale | 0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px | New (4-px grid) |
| section.padding | desktop 36px, mobile 27px | Theme section padding |
| section.gap | desktop 0, mobile 0 | `--spacing-sections-*` |
| grid.gap | desktop 4px, mobile 2px | `--grid-*-spacing` (galleries); element grids default 24/16px |

### Motion

| Token | Initial | Source |
|---|---|---|
| duration.short / default / long | 100 / 200 / 500 ms | `--duration-*` |
| easing.standard / enter / exit | cubic-bezier(.2,0,0,1) / (0,0,0,1) / (.3,0,1,1) | New |

## 3. Token storage and output

- Stored in `settings` key `design.tokens` as draft/published like globals (`global:tokens`), versioned and restorable.
- Rendered once per page as `:root{--ds-…}` in a small stylesheet (cached, < 2 KB). Element CSS references only `var(--ds-…)`.
- Token edits show a **live preview across sample pages** before publish, plus a list of pages/components affected.

## 4. Text and component styles

- **Text styles** (Display, H1–H6, Lead, Body, Small, Caption, Eyebrow, Quote, Button label): each a named combination of font/size/weight/line-height/letter-spacing/case, per breakpoint. Text elements pick a style; overrides are allowed and flagged.
- **Button styles**: Primary (solid accent), Secondary (solid ink), Outline, Ghost/Tertiary, Link — states default/hover/focus/active/disabled/loading defined once.
- **Card styles**, **input styles**, **badge styles**: same pattern.
- **Global classes** (Phase 3): a reusable bundle of style values the owner can apply to many nodes (like Elementor global classes); editing the class updates all.

## 5. Components and variants

A component (see ELEMENT_PROPERTY_SCHEMA §6) can define **variants** (e.g. Card: default / featured / compact) as named sets of style and prop overrides. Instances pick a variant; the component editor shows all variants side by side.

## 6. Design-consistency report (Phase 3)

Lists: custom (non-token) values in use, text-colour pairs failing contrast, fonts loaded, components detached from their master, unused tokens/components. Read-only report; nothing is changed automatically.
