# 3. Buttons and actions

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 30 element records · generated 2026-12-07

Category defaults — appearance: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Primary button](#primary-button) | Standard buttons | Element | P2 |
| [Secondary button](#secondary-button) | Standard buttons | Element | P2 |
| [Outline button](#outline-button) | Standard buttons | Element | P2 |
| [Ghost button](#ghost-button) | Standard buttons | Element | P3 |
| [Text button (link with arrow)](#text-button) | Standard buttons | Element | P2 |
| [Icon button](#icon-button) | Icon buttons | Element | P2 |
| [Icon-and-text button](#icon-and-text-button) | Icon buttons | Element | P2 |
| [Circular button](#circular-button) | Icon buttons | Element | P3 |
| [Floating action button](#floating-action-button) | Floating | Element | P3 |
| [Magnetic button](#magnetic-button) | Animated | Element | P4 |
| [Animated button](#animated-button) | Animated | Element | P3 |
| [Gradient button](#gradient-button) | Styled | Element | P3 |
| [Glass button](#glass-button) | Styled | Element | P4 |
| [Download button](#download-button) | Utility | Element | P3 |
| [External link button](#external-link-button) | Utility | Element | P2 |
| [Booking button](#booking-button) | Business actions | Element | P2 |
| [Contact button](#contact-button) | Business actions | Element | P2 |
| [Email button](#email-button) | Business actions | Element | P2 |
| [Phone button](#phone-button) | Business actions | Element | P2 |
| [Social sharing button](#social-sharing-button) | Utility | Element | P3 |
| [Play button](#play-button) | Media controls | Element | P3 |
| [Pause button](#pause-button) | Media controls | Element | P4 |
| [Scroll-to-section button](#scroll-to-section-button) | Utility | Element | P2 |
| [Back-to-top button](#back-to-top-button) | Utility | Element | P3 |
| [Copy-to-clipboard button](#copy-to-clipboard-button) | Utility | Element | P4 |
| [Load-more button](#load-more-button) | Utility | Nested/attached element | P3 |
| [Add-to-cart button](#add-to-cart-button) | Business actions | Element | P3 |
| [Membership CTA](#membership-cta-button) | Business actions | Element | P3 |
| [Newsletter CTA](#newsletter-cta-button) | Business actions | Element | P4 |
| [Multi-action button group](#multi-action-button-group) | Groups | Container | P2 |

---

### Primary button
<a id="primary-button"></a>

![Primary button — wireframe illustration](../wireframes/elements/primary-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `primary-button` |
| Category | 3. Buttons and actions › Standard buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The main call to action of a block.

Use cases: Book now; Shop merch; Contact us. · Typical pages: All.

Related: [Secondary button](#secondary-button), [Booking button](#booking-button).

**C. Default appearance** — Solid accent (theme solid button colour) with white label, 44–52 px tall, 24 px side padding, theme radius.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates to the destination.

**H. Visitor experience** — Clicks the obvious next step.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “primary button” or browse **Buttons and actions → Standard buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Hover/focus colours from tokens
- [ ] Destination change updates the Link Manager
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Secondary button
<a id="secondary-button"></a>

![Secondary button — wireframe illustration](../wireframes/elements/secondary-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `secondary-button` |
| Category | 3. Buttons and actions › Standard buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A less prominent action next to a primary one.

Use cases: “Learn more” beside “Book now”. · Typical pages: All.

Related: [Primary button](#primary-button), [Outline button](#outline-button).

**C. Default appearance** — Light accent tint fill with accent label.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Sees an alternative action.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “secondary button” or browse **Buttons and actions → Standard buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Distinct from primary in contrast checker
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Outline button
<a id="outline-button"></a>

![Outline button — wireframe illustration](../wireframes/elements/outline-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `outline-button` |
| Category | 3. Buttons and actions › Standard buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Bordered transparent button (matches the theme’s outline button labels).

Use cases: On image backgrounds; Tertiary actions. · Typical pages: All.

Related: [Ghost button](#ghost-button).

**C. Default appearance** — 1.5 px border in label colour, transparent fill; fills on hover.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Border width
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates; fill-on-hover.

**H. Visitor experience** — Sees a light-weight action.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “outline button” or browse **Buttons and actions → Standard buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Fill-on-hover colour from tokens
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Ghost button
<a id="ghost-button"></a>

![Ghost button — wireframe illustration](../wireframes/elements/ghost-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `ghost-button` |
| Category | 3. Buttons and actions › Standard buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — No border or fill until hovered, for low-emphasis actions in toolbars or cards.

Use cases: “View details” in cards. · Typical pages: All.

Related: [Text button (link with arrow)](#text-button).

**C. Default appearance** — Label only with padding; light tint background on hover.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Sees a subtle action.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “ghost button” or browse **Buttons and actions → Standard buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Focus ring still visible. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Focus ring visible though no border
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text button (link with arrow)
<a id="text-button"></a>

![Text button (link with arrow) — wireframe illustration](../wireframes/elements/text-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-button` |
| Category | 3. Buttons and actions › Standard buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A text link styled as an action, often with an arrow.

Use cases: “See all services →”. · Typical pages: All.

Related: [Ghost button](#ghost-button), [Read-more text](#read-more-text).

**C. Default appearance** — Accent text, underline on hover, arrow nudges 3 px on hover.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Arrow on/off
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Follows a simple link.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text button (link with arrow)” or browse **Buttons and actions → Standard buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Arrow animation disabled with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Icon button
<a id="icon-button"></a>

![Icon button — wireframe illustration](../wireframes/elements/icon-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `icon-button` |
| Category | 3. Buttons and actions › Icon buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Icon-only action (share, close, play, menu).

Use cases: Social share; Close panel. · Typical pages: All.

Related: [Icon-and-text button](#icon-and-text-button), [Circular button](#circular-button).

**C. Default appearance** — 44×44 px square or circle, centred 20 px icon.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Icon | Yes | — | Owner-entered |
| Accessible label | Yes | — | Owner-entered |
| Destination or action | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Icon
- Size
- Shape (square/circle)
- Colours per state
- Tooltip
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates or triggers an action.

**H. Visitor experience** — Recognises a familiar icon.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “icon button” or browse **Buttons and actions → Icon buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — aria-label required (publishing blocked without it); tooltip mirrors the label. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Publishing blocked without accessible label
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Icon-and-text button
<a id="icon-and-text-button"></a>

![Icon-and-text button — wireframe illustration](../wireframes/elements/icon-and-text-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `icon-and-text-button` |
| Category | 3. Buttons and actions › Icon buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Button with an icon beside its label for faster recognition.

Use cases: “▶ Watch the session”; “✉ Email us”. · Typical pages: All.

Related: [Primary button](#primary-button), [Icon button](#icon-button).

**C. Default appearance** — Primary/secondary style with a 18 px icon 8 px from the label.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Icon | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Understands the action at a glance.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “icon-and-text button” or browse **Buttons and actions → Icon buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Icon aria-hidden. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Icon position left/right flips correctly in RTL-safe CSS
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Circular button
<a id="circular-button"></a>

![Circular button — wireframe illustration](../wireframes/elements/circular-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `circular-button` |
| Category | 3. Buttons and actions › Icon buttons |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Round button, often with an icon or very short label, used as a visual accent.

Use cases: Big round “PLAY” on a hero; Scroll-down cue. · Typical pages: Home, music.

Related: [Play button](#play-button), [Icon button](#icon-button).

**C. Default appearance** — 64–120 px circle, accent fill, centred icon/label.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Icon or short label | Yes | — | Owner-entered |
| Destination or action | Yes | — | Owner-entered |
| Accessible label | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Diameter per breakpoint
- Colours
- Pulse ring animation
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates or plays.

**H. Visitor experience** — Taps a bold round control.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “circular button” or browse **Buttons and actions → Icon buttons**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Pulse disabled with reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Floating action button
<a id="floating-action-button"></a>

![Floating action button — wireframe illustration](../wireframes/elements/floating-action-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `floating-action-button` |
| Category | 3. Buttons and actions › Floating |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — A fixed button in a screen corner that stays visible (e.g. “Book” or WhatsApp-style contact).

Use cases: Mobile booking shortcut; Contact shortcut. · Typical pages: Service pages, site-wide.

Related: [Fixed container](#fixed-container), [Back-to-top button](#back-to-top-button).

**C. Default appearance** — 56 px circle or pill, bottom-right, shadow, 16 px from the edges (safe-area aware).

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label/icon | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |
| Accessible label | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Corner
- Show after scroll
- Visible on breakpoints
- Expand label on hover
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Always has a quick way to act.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “floating action button” or browse **Buttons and actions → Floating**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Does not cover content; page gets bottom padding. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Never overlaps the cookie banner
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Magnetic button
<a id="magnetic-button"></a>

![Magnetic button — wireframe illustration](../wireframes/elements/magnetic-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `magnetic-button` |
| Category | 3. Buttons and actions › Animated |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 4 |

**B. Purpose** — Button that drifts toward the cursor when it gets close, for playful hero CTAs.

Use cases: Hero “Book a session”. · Typical pages: Home.

Related: [Animated button](#animated-button).

**C. Default appearance** — Primary button; follows the cursor up to 12 px within a 80 px radius.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Strength
- Radius
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Pointer proximity (desktop only).

**H. Visitor experience** — Feels a playful tug toward the button.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “magnetic button” or browse **Buttons and actions → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Disabled on touch devices and with reduced motion; click target never moves under the pointer while pressing. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Inert on touch and reduced motion
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Animated button
<a id="animated-button"></a>

![Animated button — wireframe illustration](../wireframes/elements/animated-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `animated-button` |
| Category | 3. Buttons and actions › Animated |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Button with a hover animation preset (fill sweep, shine, border draw, arrow slide).

Use cases: Distinctive CTAs on landing pages. · Typical pages: Home, events.

Related: [Magnetic button](#magnetic-button), [Gradient button](#gradient-button).

**C. Default appearance** — Primary button + chosen animation (250 ms).

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Animation preset
- Duration
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Hover/focus animation.

**H. Visitor experience** — Sees a lively hover effect.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “animated button” or browse **Buttons and actions → Animated**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Focus triggers the same visual as hover; reduced motion → colour change only. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Keyboard focus triggers the effect
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Gradient button
<a id="gradient-button"></a>

![Gradient button — wireframe illustration](../wireframes/elements/gradient-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `gradient-button` |
| Category | 3. Buttons and actions › Styled |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Button filled with a gradient (disco/neon look).

Use cases: Event ticket CTAs. · Typical pages: Events, home.

Related: [Gradient text](#gradient-text).

**C. Default appearance** — Gradient fill from the design system presets; gradient shifts on hover.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Gradient preset/stops
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Sees an eye-catching button.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “gradient button” or browse **Buttons and actions → Styled**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Label contrast checked against every stop. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Contrast check uses the weakest stop
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Glass button
<a id="glass-button"></a>

![Glass button — wireframe illustration](../wireframes/elements/glass-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `glass-button` |
| Category | 3. Buttons and actions › Styled |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 4 |

**B. Purpose** — Frosted translucent button for use over images and video.

Use cases: CTA over a hero video. · Typical pages: Home, events.

Related: [Glass card](#glass-card), [Outline button](#outline-button).

**C. Default appearance** — Semi-transparent white (15%), backdrop-filter blur 12 px, 1 px light border.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Destination | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Blur amount
- Tint opacity
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates.

**H. Visitor experience** — Sees a refined button over media.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “glass button” or browse **Buttons and actions → Styled**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Fallback solid background where backdrop-filter unsupported. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Fallback background on unsupported browsers
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Download button
<a id="download-button"></a>

![Download button — wireframe illustration](../wireframes/elements/download-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `download-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Downloads a file from the Media Library (press kit, rate card).

Use cases: EPK PDF; Price list. · Typical pages: Press kit, services.

Related: [Download offer](#download-offer).

**C. Default appearance** — Button with download icon and file type/size (“PDF · 2.4 MB”).

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| File | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Show file size/type
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Downloads (download attribute).

**H. Visitor experience** — Gets the file in one click.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “download button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Label includes file type and size. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] File type/size auto-filled from the media item
- [ ] Deleting the file warns that this button uses it
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### External link button
<a id="external-link-button"></a>

![External link button — wireframe illustration](../wireframes/elements/external-link-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `external-link-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Button to another website, opening in a new tab with an external-link icon.

Use cases: Spotify, YouTube, partner sites. · Typical pages: All.

Related: [Primary button](#primary-button).

**C. Default appearance** — Any button style + ↗ icon.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| URL | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Opens new tab with rel=noopener.

**H. Visitor experience** — Knows they’re leaving the site.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “external link button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Announces “opens in a new tab”. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] URL validated (https, reachable test in Link Manager)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Booking button
<a id="booking-button"></a>

![Booking button — wireframe illustration](../wireframes/elements/booking-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `booking-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `booking` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Opens the exact Square booking page for a chosen website service (and option) in a new tab.

Use cases: “Book Mixing Session”; Variant-aware booking on service pages. · Typical pages: Services, home, landing pages.

Related: [Booking CTA](#booking-cta), [Booking link selector](#booking-link-selector).

**C. Default appearance** — Primary button, label “Book now” (EN) / “Reservar ahora” (ES) by default.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service | Yes | — | Bound to site data |
| Option (when the service has options) | — | — | Bound to site data |
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Fallback when the destination is invalid: hide (default) / show disabled
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Opens Square in a new tab; records a “booking_click” event (service, option, page).

**H. Visitor experience** — Lands directly on the right Square service.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “booking button” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Accessible name includes the service (“Book Mixing Session, opens Square in a new tab”). <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Booking destination from the Square Booking Manager; never a free-typed URL (destinations are managed centrally so one change updates every button). Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Changing the service destination centrally updates this button after publish
- [ ] A failing destination never redirects to another service
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Contact button
<a id="contact-button"></a>

![Contact button — wireframe illustration](../wireframes/elements/contact-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `contact-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Goes to the contact page or opens the contact form modal.

Use cases: “Ask a question”. · Typical pages: All.

Related: [Email button](#email-button), [Phone button](#phone-button).

**C. Default appearance** — Secondary style with a chat icon.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Action: contact page / form modal | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Navigates or opens a modal form.

**H. Visitor experience** — Reaches the studio quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “contact button” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Modal form submits through /api/contact
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Email button
<a id="email-button"></a>

![Email button — wireframe illustration](../wireframes/elements/email-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `email-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Opens the visitor’s mail app with the address (and optional subject) filled in.

Use cases: “Email the studio”. · Typical pages: Contact, footer.

Related: [Contact button](#contact-button).

**C. Default appearance** — Button with envelope icon.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Email address | Yes | — | Owner-entered |
| Subject | — | — | Owner-entered |
| Body | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — mailto:.

**H. Visitor experience** — Starts an email.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “email button” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Address readable in the label or title. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Invalid email rejected
- [ ] Address taken from global contact settings by default
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Phone button
<a id="phone-button"></a>

![Phone button — wireframe illustration](../wireframes/elements/phone-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `phone-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Calls the studio (tel:) — essential on mobile.

Use cases: “Call us”. · Typical pages: Contact, footer, mobile bars.

Related: [Email button](#email-button).

**C. Default appearance** — Button with phone icon; on desktop optionally shows the number instead of the label.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Phone number | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Show number on desktop
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — tel:.

**H. Visitor experience** — Taps to call.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “phone button” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Number normalised to E.164 for tel:
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Social sharing button
<a id="social-sharing-button"></a>

![Social sharing button — wireframe illustration](../wireframes/elements/social-sharing-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `social-sharing-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Shares the current page (native share sheet on mobile; network links on desktop).

Use cases: Share an article or event. · Typical pages: Articles, events.

Related: [Social sharing](#social-sharing).

**C. Default appearance** — Icon or icon+text button; desktop opens a small menu (copy link, X, Facebook, WhatsApp, email).

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Networks
- Use native share when available
- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Web Share API / share URLs; no tracking scripts loaded.

**H. Visitor experience** — Shares easily.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “social sharing button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Menu is a labelled disclosure. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] No third-party script requests on page load
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Play button
<a id="play-button"></a>

![Play button — wireframe illustration](../wireframes/elements/play-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `play-button` |
| Category | 3. Buttons and actions › Media controls |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Starts a video/audio element or opens a video lightbox.

Use cases: Play the studio tour video. · Typical pages: Home, music.

Related: [Pause button](#pause-button), [Video lightbox](#video-lightbox).

**C. Default appearance** — Circular accent button with ▶ icon (state toggles to ❚❚).

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target media | Yes | — | Owner-entered |
| Accessible label | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Size
- Colours
- Behaviour: toggle play / open lightbox
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Controls the linked media element.

**H. Visitor experience** — Plays media.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “play button” or browse **Buttons and actions → Media controls**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <button aria-pressed> with label “Play studio tour”. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Target picker only lists media elements on the page
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Pause button
<a id="pause-button"></a>

![Pause button — wireframe illustration](../wireframes/elements/pause-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `pause-button` |
| Category | 3. Buttons and actions › Media controls |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 4 |

**B. Purpose** — Pauses background media or motion (accessibility requirement for autoplaying content).

Use cases: Pause hero background video; Pause marquee. · Typical pages: Home.

Related: [Play button](#play-button).

**C. Default appearance** — Small 32 px button ❚❚ in a corner of the media.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Target | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Position
- Style
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Pauses/resumes target.

**H. Visitor experience** — Can stop moving content.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “pause button” or browse **Buttons and actions → Media controls**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Required automatically for autoplay > 5 s (inserted by default). <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Auto-inserted on autoplay background video
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Scroll-to-section button
<a id="scroll-to-section-button"></a>

![Scroll-to-section button — wireframe illustration](../wireframes/elements/scroll-to-section-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `scroll-to-section-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Smoothly scrolls to a section on the same page.

Use cases: “See pricing ↓”. · Typical pages: Long pages.

Related: [Anchor navigation](#anchor-navigation).

**C. Default appearance** — Any button style, optional ↓ icon.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Target section | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Offset (header height)
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Smooth scroll (instant with reduced motion); moves focus to the target.

**H. Visitor experience** — Jumps to the relevant part.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “scroll-to-section button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Focus moves to the target heading. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Target picker lists sections with anchor ids
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Back-to-top button
<a id="back-to-top-button"></a>

![Back-to-top button — wireframe illustration](../wireframes/elements/back-to-top-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `back-to-top-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Floating button that appears after scrolling and returns to the top.

Use cases: Long pages, galleries. · Typical pages: Long pages.

Related: [Floating action button](#floating-action-button).

**C. Default appearance** — 44 px circle, bottom-right, appears after 600 px scroll.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Accessible label | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Show after (px)
- Corner
- Style
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Scrolls to top; focus to skip link.

**H. Visitor experience** — Returns to the top quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “back-to-top button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Hidden until threshold
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Copy-to-clipboard button
<a id="copy-to-clipboard-button"></a>

![Copy-to-clipboard button — wireframe illustration](../wireframes/elements/copy-to-clipboard-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `copy-to-clipboard-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 4 |

**B. Purpose** — Copies a value (address, promo code, email) to the clipboard.

Use cases: Copy studio address; Copy discount code. · Typical pages: Contact, promos.

**C. Default appearance** — Button with copy icon; label changes to “Copied ✓” for 2 s.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Value to copy | Yes | — | Owner-entered |
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Clipboard API with fallback.

**H. Visitor experience** — Copies in one tap.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “copy-to-clipboard button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Result announced via aria-live. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] “Copied” announced to screen readers
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Load-more button
<a id="load-more-button"></a>

![Load-more button — wireframe illustration](../wireframes/elements/load-more-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `load-more-button` |
| Category | 3. Buttons and actions › Utility |
| Type | Nested/attached element |
| Renderer family | `button` |
| Delivery | Phase 3 |

**B. Purpose** — Loads the next batch of items in a gallery/blog/product list without leaving the page.

Use cases: Blog listing; Big galleries. · Typical pages: Blog, gallery, shop.

Related: [Pagination](#pagination), [Infinite-scroll gallery](#infinite-scroll-gallery).

**C. Default appearance** — Centred outline button under the list; spinner while loading; hidden when nothing is left.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Items per load
- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — Child of a list element only.

**G. Interactions** — Fetches the next page (server-rendered HTML fragment).

**H. Visitor experience** — Sees more items appear.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “load-more button” or browse **Buttons and actions → Utility**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — Focus moves to the first new item; count announced. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Works without JS as a link to ?page=2
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Add-to-cart button
<a id="add-to-cart-button"></a>

![Add-to-cart button — wireframe illustration](../wireframes/elements/add-to-cart-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `add-to-cart-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `cart` |
| Delivery | Phase 3 |

**B. Purpose** — Adds a Shopify product variant to the existing cart (Shopify checkout stays authoritative).

Use cases: Merch on landing pages. · Typical pages: Shop, home, events.

Related: [Shopify checkout button](#shopify-checkout-button), [Product card](#product-card).

**C. Default appearance** — Primary button “Add to cart”; shows “Added ✓” and opens the cart drawer.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Product | Yes | — | Bound to site data |
| Variant | — | — | Bound to site data |
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- After add: open cart drawer / go to cart
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Uses the existing /cart/add flow.

**H. Visitor experience** — Adds merch without leaving the page.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “add-to-cart button” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — aria-live result; disabled + “Sold out” when unavailable. <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Shopify product/variant (merchandise only — services never go to the cart). Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Uses existing cart; Shopify checkout unchanged
- [ ] Service products cannot be selected
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Membership CTA
<a id="membership-cta-button"></a>

![Membership CTA — wireframe illustration](../wireframes/elements/membership-cta-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `membership-cta-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `booking` |
| Delivery | Phase 3 |
| Also covers | Membership CTA (social/community) |

**B. Purpose** — Button to the membership signup/checkout destination (Square membership link).

Use cases: “Join the Creator Membership”. · Typical pages: Services, memberships.

Related: [Membership card](#membership-card), [Membership offer](#membership-offer).

**C. Default appearance** — Primary button with optional price line under it.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Membership | Yes | — | Bound to site data |
| Label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Show price line
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Opens Square membership checkout in a new tab.

**H. Visitor experience** — Joins a membership.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “membership cta” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Membership destinations managed in the Square Booking Manager. Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Destination managed centrally
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Newsletter CTA
<a id="newsletter-cta-button"></a>

![Newsletter CTA — wireframe illustration](../wireframes/elements/newsletter-cta-button.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `newsletter-cta-button` |
| Category | 3. Buttons and actions › Business actions |
| Type | Element |
| Renderer family | `button` |
| Delivery | Phase 4 |

**B. Purpose** — Opens the newsletter signup (modal or scroll to form).

Use cases: “Get release updates”. · Typical pages: Home, footer.

Related: [Newsletter form](#newsletter-form), [Newsletter banner](#newsletter-banner).

**C. Default appearance** — Secondary button with envelope icon.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Target form | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Label
- Size (S/M/L)
- Icon + position
- Colours per state (default/hover/active/focus/disabled) from tokens
- Radius, border, shadow
- Full width per breakpoint
- Open in new tab
- rel=nofollow/sponsored
- Analytics event name
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — None.

**G. Interactions** — Opens modal / scrolls to form.

**H. Visitor experience** — Signs up for updates.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “newsletter cta” or browse **Buttons and actions → Business actions**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Requires a newsletter provider or the built-in list (see DATA_AND_INTEGRATIONS_SPEC). Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Blocked until a newsletter destination is configured
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Multi-action button group
<a id="multi-action-button-group"></a>

![Multi-action button group — wireframe illustration](../wireframes/elements/multi-action-button-group.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `multi-action-button-group` |
| Category | 3. Buttons and actions › Groups |
| Type | Container |
| Renderer family | `button` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Two or three related buttons laid out together with consistent spacing.

Use cases: Book now + Learn more; Spotify / Apple Music / YouTube. · Typical pages: All.

Related: [Horizontal stack](#horizontal-stack).

**C. Default appearance** — Row of buttons, 12 px gap, first is primary; stacks full-width on mobile.

Category defaults: Pill or rounded rectangle following the theme button token (solid accent with white label by default), 44 px minimum height, label in the body font, optional icon left or right.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Buttons | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Link & destination · Style · Typography · Border · Spacing · Effects · Interactions · Responsive · Animation · Visibility · Accessibility · Advanced)

- Alignment
- Gap
- Stack on mobile
- Equal widths
- Plus the common Link & destination, Style, Typography, Border, Spacing, Effects, Interactions, Responsive, Animation, Visibility, Accessibility, Advanced controls of the Buttons category.

**F. Children / nesting** — Button elements only (2–4).

**G. Interactions** — Each button independently.

**H. Visitor experience** — Chooses between related actions.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “multi-action button group” or browse **Buttons and actions → Groups**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Darken/lighten 8% or the hover colour token; 150 ms transition; optional lift (translateY -2 px). |
| Selected | Editor: outline; the link destination shows under the button. |
| Empty | A button without a destination shows a red “No destination” badge in the editor and is blocked from publishing. |
| Loading | Async actions (copy, load more, add to cart) show a spinner and aria-busy. |
| Error | Failed async actions show an inline message for 4 s; destination validation errors block publishing. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Auto width; inline with siblings. |
| Laptop (1024–1279 px) | Same as desktop. |
| Tablet (750–1023 px) | Same; button groups wrap. |
| Mobile (390–749 px) | Optional “Full width on mobile” (default on for primary CTAs); touch target ≥ 44×44 px. |
| Small mobile (< 390 px) | Full width; label wraps to two lines rather than overflowing. |

**L. Accessibility and motion** — <a> for navigation, <button> for actions. Accessible name = label (or aria-label for icon-only buttons, required). External links announce “opens in a new tab”. Visible focus ring (2 px accent outline, offset 2 px). Motion: Hover: lift / glow / fill sweep / arrow nudge. Entrance like text. Reduced motion: colour change only.

**M. Data, integrations and acceptance** — Destination from the Link Manager: internal page, URL, anchor, email, phone, file, Square booking destination, Shopify product/checkout. Click is recorded as a first-party analytics event (button id, page, destination type).

Element-specific tests:
- [ ] Rejects non-button children
- [ ] Stacks on mobile
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
