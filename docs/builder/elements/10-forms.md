# 10. Forms and lead generation

[← Element catalogue index](../ELEMENT_CATALOGUE.md) · 37 element records · generated 2026-12-07

Category defaults — appearance: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

| Element | Sub-group | Type | Delivery |
|---|---|---|---|
| [Contact form](#contact-form) | Business forms | Container | P2 |
| [General inquiry form](#general-inquiry-form) | Business forms | Container | P3 |
| [Booking inquiry form](#booking-inquiry-form) | Business forms | Container | P3 |
| [Artist submission form](#artist-submission-form) | Community | Container | P4 |
| [Event inquiry form](#event-inquiry-form) | Business forms | Container | P4 |
| [Partnership form](#partnership-form) | Business forms | Container | P4 |
| [Sponsorship form](#sponsorship-form) | Business forms | Container | P4 |
| [Newsletter form](#newsletter-form) | Lists | Container | P3 |
| [Membership inquiry form](#membership-inquiry-form) | Business forms | Container | P4 |
| [Studio inquiry form](#studio-inquiry-form) | Business forms | Container | P3 |
| [Project submission form](#project-submission-form) | Community | Container | P4 |
| [File upload form](#file-upload-form) | Building blocks | Container | P4 |
| [Multi-step form](#multi-step-form) | Building blocks | Container | P4 |
| [Conditional form](#conditional-form) | Building blocks | Container | P4 |
| [Search form](#search-form) | Building blocks | Container | P3 |
| [Feedback form](#feedback-form) | Community | Container | P4 |
| [Testimonial submission form](#testimonial-submission-form) | Community | Container | P4 |
| [Registration form](#registration-form) | Lists | Container | P5 |
| [Custom form builder](#custom-form-builder) | Building blocks | Container | P3 |
| [Consent and preference form](#consent-preference-form) | Lists | Container | P4 |
| [Text field](#text-field) | Fields | Nested/attached element | P2 |
| [Text area](#textarea-field) | Fields | Nested/attached element | P2 |
| [Email field](#email-field) | Fields | Nested/attached element | P2 |
| [Telephone field](#telephone-field) | Fields | Nested/attached element | P2 |
| [Number field](#number-field) | Fields | Nested/attached element | P3 |
| [Date picker](#date-field) | Fields | Nested/attached element | P3 |
| [Time picker](#time-field) | Fields | Nested/attached element | P3 |
| [Select dropdown](#select-dropdown) | Fields | Nested/attached element | P2 |
| [Multi-select](#multi-select) | Fields | Nested/attached element | P3 |
| [Checkbox](#checkbox-field) | Fields | Nested/attached element | P2 |
| [Radio buttons](#radio-buttons) | Fields | Nested/attached element | P2 |
| [Range slider (field)](#range-slider-field) | Fields | Nested/attached element | P4 |
| [Consent checkbox](#consent-checkbox) | Fields | Nested/attached element | P2 |
| [Hidden field](#hidden-field) | Fields | Nested/attached element | P3 |
| [Form success message](#form-success-message) | Fields | Nested/attached element | P2 |
| [Form error message](#form-error-message) | Fields | Nested/attached element | P2 |
| [Form submission summary](#form-submission-summary) | Fields | Nested/attached element | P4 |

---

### Contact form
<a id="contact-form"></a>

![Contact form — wireframe illustration](../wireframes/elements/contact-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `contact-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The existing contact form (name, email, phone, message) as a builder element.

Use cases: Contact page; Footer. · Typical pages: Contact.

Related: [General inquiry form](#general-inquiry-form).

**C. Default appearance** — Matches the current contact form styling.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields (preset) | — | — | Owner-entered |
| Submit label | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Form fields, consent, submit.

**G. Interactions** — Validates, submits to /api/contact, shows success.

**H. Visitor experience** — Sends a message reliably.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “contact form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Submission reaches Resend recipients
- [ ] Stored submission visible in admin
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### General inquiry form
<a id="general-inquiry-form"></a>

![General inquiry form — wireframe illustration](../wireframes/elements/general-inquiry-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `general-inquiry-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 3 |

**B. Purpose** — Inquiry with a topic select (bookings, press, partnerships, other) routing to different recipients.

Use cases: Contact page alternative. · Typical pages: Contact.

Related: [Contact form](#contact-form).

**C. Default appearance** — Topic select first, then fields.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Topics (label, recipient) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Routing by topic.

**H. Visitor experience** — Reaches the right person.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “general inquiry form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Topic routes to the configured recipient
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Booking inquiry form
<a id="booking-inquiry-form"></a>

![Booking inquiry form — wireframe illustration](../wireframes/elements/booking-inquiry-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `booking-inquiry-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 3 |

**B. Purpose** — For requests that cannot be booked directly on Square (custom projects, long sessions).

Use cases: 9–10 hour sessions; Custom production. · Typical pages: Services.

Related: [Booking button](#booking-button).

**C. Default appearance** — Service select (from service records), preferred dates, details.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Service options | — | — | Bound to site data |
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Requests a custom booking.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “booking inquiry form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Date fields native. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Does not create Square bookings; it emails the studio. Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Clearly labelled as a request, not a confirmed booking
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Artist submission form
<a id="artist-submission-form"></a>

![Artist submission form — wireframe illustration](../wireframes/elements/artist-submission-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `artist-submission-form` |
| Category | 10. Forms and lead generation › Community |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Artists submit music/links for the label or features.

Use cases: Record label submissions. · Typical pages: Record label.

Related: [Project submission form](#project-submission-form).

**C. Default appearance** — Name, artist name, genre, links (Spotify/SoundCloud), message, optional file upload.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- File upload limits
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Shares their music.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “artist submission form” or browse **Forms and lead generation → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Uploads go to private Blob storage, not the public library. Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Uploaded files not publicly listed
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Event inquiry form
<a id="event-inquiry-form"></a>

![Event inquiry form — wireframe illustration](../wireframes/elements/event-inquiry-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `event-inquiry-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Venue/event booking inquiries (date, guests, type).

Use cases: Disco Sundays events; Private events. · Typical pages: Events.

Related: [General inquiry form](#general-inquiry-form).

**C. Default appearance** — Event type, date, guest count, budget, details.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Plans an event.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “event inquiry form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Guest count numeric validation
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Partnership form
<a id="partnership-form"></a>

![Partnership form — wireframe illustration](../wireframes/elements/partnership-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `partnership-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Brands/organisations propose partnerships.

Use cases: Partners page. · Typical pages: About.

Related: [Sponsorship form](#sponsorship-form).

**C. Default appearance** — Company, contact, website, proposal.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Proposes a collaboration.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “partnership form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Website URL validated
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Sponsorship form
<a id="sponsorship-form"></a>

![Sponsorship form — wireframe illustration](../wireframes/elements/sponsorship-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `sponsorship-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Sponsors choose a tier and contact the team.

Use cases: Event sponsorship. · Typical pages: Events.

Related: [Partnership form](#partnership-form).

**C. Default appearance** — Tier radio cards + fields.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Tiers | — | Yes | Owner-entered |
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Sponsors an event.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “sponsorship form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Tier stored with submission
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Newsletter form
<a id="newsletter-form"></a>

![Newsletter form — wireframe illustration](../wireframes/elements/newsletter-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `newsletter-form` |
| Category | 10. Forms and lead generation › Lists |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 3 |

**B. Purpose** — Email signup for updates (requires a list destination).

Use cases: Release updates. · Typical pages: Home, footer.

Related: [Newsletter banner](#newsletter-banner), [Newsletter CTA](#newsletter-cta-button).

**C. Default appearance** — Inline email field + button; consent line.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Email | Yes | — | Owner-entered |
| Consent text | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- List destination (Shopify customer marketing / Resend audience / built-in list)
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Double opt-in email (setting).

**H. Visitor experience** — Subscribes.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “newsletter form” or browse **Forms and lead generation → Lists**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Blocked until a destination is chosen; no silent data collection. Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Cannot publish without destination
- [ ] Unsubscribe link in emails
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Membership inquiry form
<a id="membership-inquiry-form"></a>

![Membership inquiry form — wireframe illustration](../wireframes/elements/membership-inquiry-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `membership-inquiry-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Questions about memberships before joining on Square.

Use cases: Membership page. · Typical pages: Services.

Related: [Membership card](#membership-card).

**C. Default appearance** — Plan select, goals, contact fields.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Asks before committing.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “membership inquiry form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Plan options from membership records
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Studio inquiry form
<a id="studio-inquiry-form"></a>

![Studio inquiry form — wireframe illustration](../wireframes/elements/studio-inquiry-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `studio-inquiry-form` |
| Category | 10. Forms and lead generation › Business forms |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 3 |

**B. Purpose** — Asks about rooms, gear and availability.

Use cases: Studio pages. · Typical pages: Services.

Related: [Booking inquiry form](#booking-inquiry-form).

**C. Default appearance** — Room select, date range, project type, message.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Gets studio info.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “studio inquiry form” or browse **Forms and lead generation → Business forms**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Room list editable
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Project submission form
<a id="project-submission-form"></a>

![Project submission form — wireframe illustration](../wireframes/elements/project-submission-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `project-submission-form` |
| Category | 10. Forms and lead generation › Community |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Clients send project briefs/files for mixing/mastering (complements Remote Mixing).

Use cases: Remote mixing intake. · Typical pages: Remote mixing.

Related: [File upload form](#file-upload-form), [Artist submission form](#artist-submission-form).

**C. Default appearance** — Project details, deadline, stems upload/link.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- File limits
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Starts a project remotely.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “project submission form” or browse **Forms and lead generation → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Large files via link field (no >500 MB uploads)
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### File upload form
<a id="file-upload-form"></a>

![File upload form — wireframe illustration](../wireframes/elements/file-upload-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `file-upload-form` |
| Category | 10. Forms and lead generation › Building blocks |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |
| Also covers | File upload, Image upload |

**B. Purpose** — Form centred on uploading files securely with progress.

Use cases: Stems/references. · Typical pages: Remote mixing.

Related: [Project submission form](#project-submission-form).

**C. Default appearance** — Drop zone, file list with progress bars.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Allowed types | Yes | — | Owner-entered |
| Max size | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Drag/drop, progress, remove file.

**H. Visitor experience** — Uploads files easily.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “file upload form” or browse **Forms and lead generation → Building blocks**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Drop zone is also a button; progress announced. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Private storage; signed URLs in the notification email; auto-deletion after N days (setting). Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Rejects disallowed types server-side
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Multi-step form
<a id="multi-step-form"></a>

![Multi-step form — wireframe illustration](../wireframes/elements/multi-step-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `multi-step-form` |
| Category | 10. Forms and lead generation › Building blocks |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |
| Also covers | Form steps |

**B. Purpose** — Long forms split into steps with progress and validation per step.

Use cases: Detailed project briefs. · Typical pages: Services.

Related: [Step indicator](#step-indicator), [Multi-step interface](#multi-step-interface).

**C. Default appearance** — Step indicator, one step visible, Back/Next, final Submit.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Steps (fields) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Save progress locally
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Steps with fields.

**G. Interactions** — Per-step validation.

**H. Visitor experience** — Completes a long form comfortably.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “multi-step form” or browse **Forms and lead generation → Building blocks**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Focus to step heading; errors per step. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Cannot advance with invalid fields
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Conditional form
<a id="conditional-form"></a>

![Conditional form — wireframe illustration](../wireframes/elements/conditional-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `conditional-form` |
| Category | 10. Forms and lead generation › Building blocks |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |
| Also covers | Conditional form fields |

**B. Purpose** — Fields appear/disappear based on earlier answers.

Use cases: Show “Number of songs” only for Mixing. · Typical pages: Services.

Related: [Multi-step form](#multi-step-form).

**C. Default appearance** — Like a normal form; hidden fields collapse.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Rules (if field = value → show fields) | — | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Live show/hide.

**H. Visitor experience** — Only sees relevant questions.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “conditional form” or browse **Forms and lead generation → Building blocks**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Hidden fields removed from tab order and not required. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Hidden required fields do not block submit
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Search form
<a id="search-form"></a>

![Search form — wireframe illustration](../wireframes/elements/search-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `search-form` |
| Category | 10. Forms and lead generation › Building blocks |
| Type | Container |
| Renderer family | `search` |
| Delivery | Phase 3 |

**B. Purpose** — A form wrapper around the search field submitting to the results page.

Use cases: 404 page. · Typical pages: 404, blog.

Related: [Search field](#search-field).

**C. Default appearance** — Input + button.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Placeholder | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Scope
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Search field + button.

**G. Interactions** — Submit → /search?q=.

**H. Visitor experience** — Searches.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “search form” or browse **Forms and lead generation → Building blocks**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — role=search. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] GET request, shareable URL
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Feedback form
<a id="feedback-form"></a>

![Feedback form — wireframe illustration](../wireframes/elements/feedback-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `feedback-form` |
| Category | 10. Forms and lead generation › Community |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Quick rating + comment after a session.

Use cases: Post-session feedback page. · Typical pages: Hidden page linked from emails.

Related: [Testimonial submission form](#testimonial-submission-form).

**C. Default appearance** — Star/emoji rating, comment, optional name.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit.

**H. Visitor experience** — Shares feedback.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “feedback form” or browse **Forms and lead generation → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Rating stored with submission
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Testimonial submission form
<a id="testimonial-submission-form"></a>

![Testimonial submission form — wireframe illustration](../wireframes/elements/testimonial-submission-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `testimonial-submission-form` |
| Category | 10. Forms and lead generation › Community |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Clients submit a testimonial with explicit permission to publish.

Use cases: Collect real testimonials. · Typical pages: Hidden page.

Related: [Testimonial card](#testimonial-card).

**C. Default appearance** — Quote, name, project, photo upload, permission checkbox (required).

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | — | — | Owner-entered |
| Permission checkbox | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit → pending approval in admin.

**H. Visitor experience** — Shares praise.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “testimonial submission form” or browse **Forms and lead generation → Community**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Never auto-published; owner approves in admin. Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Submissions require approval before display
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Registration form
<a id="registration-form"></a>

![Registration form — wireframe illustration](../wireframes/elements/registration-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `registration-form` |
| Category | 10. Forms and lead generation › Lists |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 5 — later / optional |

**B. Purpose** — Event/workshop registration (RSVP) where no ticketing provider is used.

Use cases: Free workshops. · Typical pages: Events.

Related: Event registration (section).

**C. Default appearance** — Event, name, email, attendees.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Event | Yes | — | Bound to site data |
| Capacity | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Capacity limit
- Confirmation email
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Fields.

**G. Interactions** — Submit; closes at capacity.

**H. Visitor experience** — Registers.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “registration form” or browse **Forms and lead generation → Lists**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Stores registrations; paid tickets go to Square/Shopify instead. Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Closes automatically at capacity
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Custom form builder
<a id="custom-form-builder"></a>

![Custom form builder — wireframe illustration](../wireframes/elements/custom-form-builder.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `custom-form-builder` |
| Category | 10. Forms and lead generation › Building blocks |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 3 |

**B. Purpose** — Blank form where the owner composes any fields.

Use cases: Anything not covered by presets. · Typical pages: All.

Related: [Contact form](#contact-form).

**C. Default appearance** — Starts with Name, Email, Message, Submit.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Fields (add/reorder/configure)
- Layout (1/2 columns)
- Submit label
- Success message (EN/ES)
- Recipients (Forms & Integrations)
- Store submissions
- Spam protection (honeypot, rate limit)
- Redirect after submit
- Consent text
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Field elements (text, textarea, email, tel, number, date, time, select, multi-select, checkbox, radio, range, file, consent, hidden).

**G. Interactions** — Submit.

**H. Visitor experience** — Fills a tailored form.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “custom form builder” or browse **Forms and lead generation → Building blocks**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Drag field elements in from **Forms › Fields**; each field has label, placeholder, help text, required, validation and width.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Every field type validates server-side
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Consent and preference form
<a id="consent-preference-form"></a>

![Consent and preference form — wireframe illustration](../wireframes/elements/consent-preference-form.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `consent-preference-form` |
| Category | 10. Forms and lead generation › Lists |
| Type | Container |
| Renderer family | `form` |
| Delivery | Phase 4 |

**B. Purpose** — Lets visitors manage analytics/marketing consent and newsletter preferences.

Use cases: Privacy page. · Typical pages: Privacy.

Related: [Consent checkbox](#consent-checkbox).

**C. Default appearance** — Toggles per category with descriptions; Save.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Categories (from consent settings) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Labels
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Switches.

**G. Interactions** — Saves choices (cookie) and applies immediately.

**H. Visitor experience** — Controls their privacy.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “consent and preference form” or browse **Forms and lead generation → Lists**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Switches labelled. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Ties into the site consent manager (only needed if non-essential analytics are enabled). Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Withdrawing consent stops analytics immediately
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text field
<a id="text-field"></a>

![Text field — wireframe illustration](../wireframes/elements/text-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `text-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Single-line text input.

Use cases: Names, titles. · Typical pages: Forms.

Related: [Text area](#textarea-field).

**C. Default appearance** — Full-width input, label above.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Min/max length
- Pattern
- Autocomplete token
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Typing; validation on blur.

**H. Visitor experience** — Types an answer.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text field” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — <label for>, autocomplete attribute. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Max length enforced client and server
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Text area
<a id="textarea-field"></a>

![Text area — wireframe illustration](../wireframes/elements/textarea-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `textarea-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Multi-line text input.

Use cases: Messages, project details. · Typical pages: Forms.

Related: [Text field](#text-field).

**C. Default appearance** — 4 rows, resizable vertically.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Rows
- Max length + counter
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Typing.

**H. Visitor experience** — Writes a message.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “text area” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Character counter announced politely. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Counter updates
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Email field
<a id="email-field"></a>

![Email field — wireframe illustration](../wireframes/elements/email-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `email-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Email address input with validation.

Use cases: Contact email. · Typical pages: Forms.

Related: [Text field](#text-field).

**C. Default appearance** — Input type=email.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Confirm field
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Validation.

**H. Visitor experience** — Enters email (mobile shows @ keyboard).

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “email field” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — autocomplete=email. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Server rejects invalid emails
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Telephone field
<a id="telephone-field"></a>

![Telephone field — wireframe illustration](../wireframes/elements/telephone-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `telephone-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Phone input.

Use cases: Contact phone. · Typical pages: Forms.

Related: [Text field](#text-field).

**C. Default appearance** — type=tel.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Format hint
- Country default (US)
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Validation (lenient).

**H. Visitor experience** — Enters phone (numeric keypad).

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “telephone field” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — autocomplete=tel. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Accepts +1 and local formats
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Number field
<a id="number-field"></a>

![Number field — wireframe illustration](../wireframes/elements/number-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `number-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 3 |

**B. Purpose** — Numeric input with min/max/step.

Use cases: Number of songs; Guests. · Typical pages: Forms.

Related: [Range slider (field)](#range-slider-field).

**C. Default appearance** — type=number with steppers.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Min
- Max
- Step
- Unit label
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Typing/steppers.

**H. Visitor experience** — Enters a number.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “number field” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — inputmode=numeric. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Out-of-range rejected
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Date picker
<a id="date-field"></a>

![Date picker — wireframe illustration](../wireframes/elements/date-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `date-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 3 |

**B. Purpose** — Date selection.

Use cases: Preferred session date. · Typical pages: Forms.

Related: [Time picker](#time-field).

**C. Default appearance** — Native date input (consistent, accessible).

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Min/max date
- Disable past dates
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Native picker.

**H. Visitor experience** — Picks a date.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “date picker” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native control. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Past dates disabled when set
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Time picker
<a id="time-field"></a>

![Time picker — wireframe illustration](../wireframes/elements/time-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `time-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 3 |

**B. Purpose** — Time selection.

Use cases: Preferred start time. · Typical pages: Forms.

Related: [Date picker](#date-field).

**C. Default appearance** — Native time input.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Min/max
- Step (15 min)
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Native picker.

**H. Visitor experience** — Picks a time.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “time picker” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native control. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Step respected
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Select dropdown
<a id="select-dropdown"></a>

![Select dropdown — wireframe illustration](../wireframes/elements/select-dropdown.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `select-dropdown` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Choose one option from a list.

Use cases: Service type. · Typical pages: Forms.

Related: [Radio buttons](#radio-buttons), [Multi-select](#multi-select).

**C. Default appearance** — Native select styled.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |
| Options (or bind to services/products) | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Placeholder option
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Choose.

**H. Visitor experience** — Selects an option.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “select dropdown” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native select. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Bound options update with records
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Multi-select
<a id="multi-select"></a>

![Multi-select — wireframe illustration](../wireframes/elements/multi-select.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `multi-select` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 3 |

**B. Purpose** — Choose several options (checkbox list styled as chips).

Use cases: Services interested in. · Typical pages: Forms.

Related: [Checkbox](#checkbox-field).

**C. Default appearance** — Chips that toggle or checkbox list.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |
| Options | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Min/max selections
- Style
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Toggle options.

**H. Visitor experience** — Picks several.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “multi-select” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Fieldset + checkboxes. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Min/max enforced
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Checkbox
<a id="checkbox-field"></a>

![Checkbox — wireframe illustration](../wireframes/elements/checkbox-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `checkbox-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — A single yes/no checkbox or a group of checkboxes.

Use cases: “I have stems ready”. · Typical pages: Forms.

Related: [Consent checkbox](#consent-checkbox), [Multi-select](#multi-select).

**C. Default appearance** — Box + label.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |
| Options (for groups) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Toggle.

**H. Visitor experience** — Ticks options.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “checkbox” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Fieldset/legend for groups. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Group values submitted as list
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Radio buttons
<a id="radio-buttons"></a>

![Radio buttons — wireframe illustration](../wireframes/elements/radio-buttons.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `radio-buttons` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Choose exactly one option, options visible.

Use cases: Preferred contact method. · Typical pages: Forms.

Related: [Select dropdown](#select-dropdown).

**C. Default appearance** — Vertical list or card-style options.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |
| Options | Yes | Yes | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Style (list/cards)
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Choose.

**H. Visitor experience** — Picks one.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “radio buttons” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Fieldset/legend; arrow keys. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Card style keyboard accessible
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Range slider (field)
<a id="range-slider-field"></a>

![Range slider (field) — wireframe illustration](../wireframes/elements/range-slider-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `range-slider-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 4 |

**B. Purpose** — Slider input submitting a value (budget, hours).

Use cases: Budget range. · Typical pages: Forms.

Related: [Range slider (display)](#range-slider).

**C. Default appearance** — Track + value label.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Label | Yes | — | Owner-entered |
| Name (submission key) | — | — | Owner-entered |
| Placeholder | — | — | Owner-entered |
| Help text | — | — | Owner-entered |
| Required | — | — | Owner-entered |
| Width (full/half) | — | — | Owner-entered |
| Default value | — | — | Owner-entered |
| Min/max/step | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Show value
- Dual handle (range)
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Drag/keys.

**H. Visitor experience** — Chooses a value.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “range slider (field)” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Native input range with aria-valuetext. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Value submitted
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Consent checkbox
<a id="consent-checkbox"></a>

![Consent checkbox — wireframe illustration](../wireframes/elements/consent-checkbox.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `consent-checkbox` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Required agreement (privacy policy, marketing permission) with linked text.

Use cases: Privacy consent; Newsletter opt-in. · Typical pages: Forms.

Related: [Consent and preference form](#consent-preference-form).

**C. Default appearance** — Checkbox + text with link.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Consent text (EN/ES) | Yes | — | Owner-entered |
| Required | — | — | Owner-entered |
| Link | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Purpose tag (privacy/marketing)
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — Toggle.

**H. Visitor experience** — Agrees knowingly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “consent checkbox” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Unticked by default (never pre-ticked for marketing). Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Consent text and time stored with submission
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Hidden field
<a id="hidden-field"></a>

![Hidden field — wireframe illustration](../wireframes/elements/hidden-field.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `hidden-field` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 3 |

**B. Purpose** — Adds context to submissions (page, service, campaign UTM) without showing a field.

Use cases: Which page the form was sent from. · Typical pages: Forms.

**C. Default appearance** — Not visible.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Name | Yes | — | Owner-entered |
| Value (static or {page}, {utm_source}, {service}) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None. Must be inside a form.

**G. Interactions** — None.

**H. Visitor experience** — Sees nothing.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “hidden field” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Not exposed to assistive tech. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Template variables resolved server-side
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Form success message
<a id="form-success-message"></a>

![Form success message — wireframe illustration](../wireframes/elements/form-success-message.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `form-success-message` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — The confirmation shown after a successful submission (rich content, can include a CTA).

Use cases: “Thanks! We reply within 24 h” + Book link. · Typical pages: Forms.

**C. Default appearance** — Replaces the form with a green-tick panel.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Content (EN/ES) | Yes | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Replace form / show above
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Text, buttons.

**G. Interactions** — Shown on success.

**H. Visitor experience** — Knows it worked.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “form success message” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Focus moves to the message; role=status. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Announced to screen readers
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Form error message
<a id="form-error-message"></a>

![Form error message — wireframe illustration](../wireframes/elements/form-error-message.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `form-error-message` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 2 — first builder release |

**B. Purpose** — Error summary and per-field messages styling/text.

Use cases: Validation feedback. · Typical pages: Forms.

**C. Default appearance** — Red-outlined summary at top listing errors with links to fields.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Summary heading | — | — | Owner-entered |
| Messages per rule (EN/ES) | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Style
- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — Text.

**G. Interactions** — Links jump to fields.

**H. Visitor experience** — Fixes mistakes quickly.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “form error message” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — role=alert summary; aria-invalid on fields. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Each error links to its field
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---

### Form submission summary
<a id="form-submission-summary"></a>

![Form submission summary — wireframe illustration](../wireframes/elements/form-submission-summary.svg)

*Wireframe illustration of the specified design — not a screenshot of an implemented feature.*

**A. Identity**

| | |
|---|---|
| ID | `form-submission-summary` |
| Category | 10. Forms and lead generation › Fields |
| Type | Nested/attached element |
| Renderer family | `field` |
| Delivery | Phase 4 |

**B. Purpose** — Shows the visitor a recap of what they sent (and emails it to them if auto-reply is on).

Use cases: Long inquiries. · Typical pages: Forms.

Related: [Form success message](#form-success-message).

**C. Default appearance** — Key/value list under the success message.

Category defaults: Matches the existing contact form: full-width fields, 1 px grey border, 4 px radius, labels above fields, primary submit button.

**D. Content fields**

| Field | Required | Repeatable | Source |
|---|---|---|---|
| Fields to include | — | — | Owner-entered |

**E. Settings** (property panel tabs: Content · Layout · Style · Typography · Border · Spacing · Data · Interactions · Responsive · Visibility · Accessibility · Advanced)

- Plus the common Layout, Style, Typography, Border, Spacing, Data, Interactions, Responsive, Visibility, Accessibility, Advanced controls of the Forms category.

**F. Children / nesting** — None.

**G. Interactions** — None.

**H. Visitor experience** — Has a record of their request.

**I. Owner workflow**

1. Open the editor → **Add** (+) → search “form submission summary” or browse **Forms and lead generation → Fields**; the card shows its preview and a one-line description.
2. Drag it onto the canvas or into the navigator; valid drop targets highlight, invalid ones show a “not allowed here” cursor. Or select a container and click **Insert inside**.
3. Select it by clicking on the canvas or its row in the navigator (breadcrumb shows Page › Section › … › element).
4. Edit its content in place (double-click text) or in the **Content** tab; change appearance in **Style/Layout**; settings show Basic first, then **Design** and **Advanced**.
5. Reorder by dragging (canvas handle or navigator); duplicate with Ctrl/⌘+D; copy/paste with Ctrl/⌘+C/V; hide with the eye icon; lock to prevent accidental edits.
6. Changes autosave to the draft (status “Saved”); Ctrl/⌘+Z / ⇧Z undo/redo; **Preview** shows the draft at any device width; **Publish** makes it live.
7. Remove with Delete (confirmation when it has children); recover with undo, the page History, or a backup.

**J. States**

| State | Behaviour |
|---|---|
| Hover | Field border darkens. |
| Selected | Editor: outline; fields are children (add, reorder, configure). |
| Empty | A form needs at least one field and a submit button (editor enforced). |
| Loading | Submit shows a spinner and disables the button. |
| Error | Per-field messages under the field (aria-describedby) + summary at the top; server errors show a retry message and keep the typed data. |

**K. Responsive**

| Breakpoint | Behaviour |
|---|---|
| Desktop (≥ 1280 px) | Two-column field rows allowed. |
| Laptop (1024–1279 px) | Same. |
| Tablet (750–1023 px) | Same. |
| Mobile (390–749 px) | One column; inputs 16 px font (prevents iOS zoom); submit full width. |
| Small mobile (< 390 px) | Same. |

**L. Accessibility and motion** — Description list. Every field has a <label>; required fields marked in text, not colour only; errors announced via aria-live; correct input types and autocomplete attributes; no CAPTCHA puzzle — honeypot + time check + rate limit for spam. Motion: Success message fades in; multi-step forms slide between steps. Reduced motion: instant.

**M. Data, integrations and acceptance** — Submits to the existing /api/contact pipeline (Resend email to the recipients set in Forms & Integrations). Submissions are also stored in a form_submissions table (new) so leads are visible in the admin. No new data collection is activated without the owner enabling it per form.

Element-specific tests:
- [ ] Excludes hidden and file fields
- [ ] Plus the 12 common element tests (see ACCEPTANCE_TEST_PLAN.md §2).

---
