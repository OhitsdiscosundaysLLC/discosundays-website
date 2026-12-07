# Accessibility Specification

Status: specification. Target: **WCAG 2.2 level AA** for everything the builder outputs, and for the editor itself where feasible (the canvas drag-and-drop has keyboard alternatives).

## 1. Output rules built into renderers (owners cannot turn them off)

| Area | Rule |
|---|---|
| Semantics | Sections render `<section>` with an accessible name when they have a heading; landmarks (`header`, `nav`, `main`, `footer`) come from the theme and are not duplicated |
| Headings | One H1 per page (the page title or hero heading); the outline checker warns on skipped levels and multiple H1s |
| Images | `alt` required unless marked decorative (`alt=""`); text-in-image warning; logos default alt “<name> logo” |
| Links & buttons | Links navigate, buttons act — chosen by the renderer from the link type; accessible names required; “Click here / Read more” warning unless an aria-label adds context; external/new-tab links announce “(opens in new tab)” |
| Focus | Visible focus ring on every interactive element (2 px accent outline, 3:1 contrast against adjacent colours — WCAG 2.4.11/2.4.13 guidance); focus never hidden behind sticky headers (scroll-padding) |
| Keyboard | Every interaction operable by keyboard; widgets follow WAI-ARIA APG patterns (tabs: arrows; accordion: Enter/Space; menu: arrows/Esc; modal: focus trap + Esc + return focus; carousel: buttons + no keyboard trap) |
| Colour | Text contrast ≥ 4.5:1 (≥ 3:1 large text); UI components and focus indicators ≥ 3:1; information never by colour alone |
| Motion | `prefers-reduced-motion` respected; pause control for auto-moving content > 5 s; no flashing (INTERACTIONS spec §3) |
| Media | Videos support captions (.vtt); autoplay only muted; audio never autoplays; transcripts field for podcasts/audio |
| Forms | Visible labels (placeholder is not a label); required marked in text; errors listed in a summary and next to fields with `aria-describedby`; `autocomplete` attributes; success message announced (`role=status`) |
| Targets | Interactive targets ≥ 24×24 CSS px (WCAG 2.5.8), 44×44 recommended on mobile |
| Language | `lang` on the page; mixed-language spans marked; ES pages `lang="es"` |
| Tables | `<th scope>`, captions; comparison icons have text alternatives |
| Dynamic content | Live regions only for status messages; countdown not announced every second |
| Zoom / reflow | Usable at 200% zoom and 320 px width without loss (1.4.10); text spacing overrides don’t break layout (1.4.12) |

## 2. Editor checks (accessibility lint)

Runs on every save; shown as a panel with “Go to element”. **Errors** (publish asks for confirmation): missing alt, empty link/button name, form field without label, text contrast failure, heading level skip in builder content, auto-playing content without pause. **Warnings**: vague link text, very long alt, small tap targets, many animations, low-contrast placeholder text.

## 3. Testing

- Automated: axe-core run (Playwright) on every builder page at 390 and 1440 px in CI/acceptance — no serious or critical violations.
- Manual per release: keyboard-only walkthrough of each new interactive element; VoiceOver (macOS/iOS) and NVDA spot checks of tabs, accordion, modal, carousel, forms, audio player; 200% zoom and 320 px reflow checks.
- The existing theme’s own accessibility issues (outside builder sections) are reported separately in an audit list, not silently changed.

## 4. Editor accessibility

Property panel and navigator fully keyboard operable with labels; canvas selection by keyboard (VISUAL_EDITOR_UX §3); move/reorder by keyboard shortcuts as an alternative to drag; colour pickers include hex input; the editor respects reduced motion.
