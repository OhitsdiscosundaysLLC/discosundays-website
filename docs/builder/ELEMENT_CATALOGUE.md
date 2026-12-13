# Element catalogue — Disco Sundays visual builder

Generated 2026-12-07 from `scripts/builder-catalogue/` (edit the records there and re-run `node scripts/builder-catalogue/build.mjs`). **Specification only — nothing in this catalogue is implemented yet.** Wireframes are illustrations of the specified design.

## Honest counts

| Measure | Count |
|---|---|
| Distinct element records (each with its own spec A–M and wireframe) | **466** |
| Categories | 18 |
| Additional names merged into existing records (aliases, not counted) | 100 |
| Cross-listings into a second category (not counted twice) | 3 |
| Renderer families (shared code that renders the records) | 62 |
| Section templates (compositions of elements, separate catalogue) | 103 |

Why these numbers differ from a “1,000 elements” headline: many requested names are variants of one element (for example *Counter*, *Animated counter* and *Number ticker* settings), so they are merged as aliases rather than inflated into separate entries. Every record below is a genuinely different thing an owner can add, with different content fields or behaviour.

**By type:** Element 333 · Nested/attached element 27 · Container 97 · Section-level element 7 · Component 2

**By delivery phase:** Phase 2 — first builder release: 141 · Phase 3: 189 · Phase 4: 116 · Phase 5 — later / optional: 20

**Renderer families:** `accordion`, `advanced`, `article`, `audio`, `before-after`, `booking`, `breadcrumbs`, `button`, `card`, `carousel`, `cart`, `chart`, `code`, `columns`, `component`, `data`, `dialog`, `disclosure`, `divider`, `embed`, `field`, `filter`, `filter-gallery`, `flex`, `form`, `gallery`, `grid`, `hotspot`, `image`, `image-multi`, `interactive`, `lang`, `layers`, `lightbox`, `list`, `logo-wall`, `map`, `marketing`, `marquee`, `masonry`, `media-overlay`, `nav`, `pagination`, `product`, `quote`, `repeater`, `reveal`, `richtext`, `scroll`, `search`, `section`, `select`, `service`, `shape-divider`, `social`, `spacer`, `svg-text`, `tabs`, `text`, `text-anim`, `video`, `visibility`

## Categories

| # | Category | Records | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|---|
| 1 | [Structure and layout](elements/01-structure.md) | 30 | 12 | 12 | 6 | 0 |
| 2 | [Typography and text](elements/02-text.md) | 34 | 13 | 11 | 8 | 2 |
| 3 | [Buttons and actions](elements/03-buttons.md) | 30 | 13 | 12 | 5 | 0 |
| 4 | [Images and photography](elements/04-images.md) | 30 | 12 | 12 | 6 | 0 |
| 5 | [Video and motion](elements/05-video.md) | 22 | 4 | 10 | 6 | 2 |
| 6 | [Galleries and portfolio](elements/06-gallery.md) | 36 | 5 | 19 | 11 | 1 |
| 7 | [Cards and content components](elements/07-cards.md) | 35 | 12 | 16 | 7 | 0 |
| 8 | [Navigation](elements/08-nav.md) | 24 | 11 | 5 | 7 | 1 |
| 9 | [Interactive components](elements/09-interactive.md) | 29 | 4 | 16 | 8 | 1 |
| 10 | [Forms and lead generation](elements/10-forms.md) | 37 | 11 | 11 | 14 | 1 |
| 11 | [Services and Square bookings](elements/11-services.md) | 26 | 7 | 16 | 3 | 0 |
| 12 | [Products and Shopify](elements/12-products.md) | 20 | 7 | 9 | 4 | 0 |
| 13 | [Audio and music](elements/13-audio.md) | 18 | 2 | 6 | 7 | 3 |
| 14 | [Social and community](elements/14-social.md) | 14 | 3 | 7 | 4 | 0 |
| 15 | [Blog and dynamic content](elements/15-blog.md) | 19 | 5 | 7 | 5 | 2 |
| 16 | [Data and information](elements/16-data.md) | 21 | 9 | 5 | 6 | 1 |
| 17 | [Marketing and conversion](elements/17-marketing.md) | 22 | 10 | 9 | 3 | 0 |
| 18 | [Advanced and custom](elements/18-advanced.md) | 19 | 1 | 6 | 6 | 6 |
| | **Total** | **466** | 141 | 189 | 116 | 20 |

## How each record is structured

A Identity · B Purpose, use cases, related elements · C Default appearance · D Content fields (required / repeatable / bound) · E Settings by property-panel tab · F Children and nesting rules · G Interactions · H Visitor experience · I Owner workflow (find → add → select → edit → reorder → save/preview/publish → remove) · J States (hover, selected, empty, loading, error) · K Responsive behaviour at 5 breakpoints · L Accessibility and motion · M Data/integrations and acceptance tests.

Field flags in the source records: `*` required · `+` repeatable · `@` bound to site data (services, products, business settings) · `#` automatic.

## Full alphabetical index

| Element | Category | Type | Phase | Also covers |
|---|---|---|---|---|
| [3D visual element (model viewer)](elements/18-advanced.md#visual-3d-element) | Advanced and custom | Element | P5 | 3D visual element |
| [3D-style card stack gallery](elements/06-gallery.md#card-stack-gallery) | Galleries and portfolio | Element | P5 | 3D-style visual gallery |
| [Absolute-positioned container](elements/01-structure.md#absolute-container) | Structure and layout | Container | P4 |  |
| [Accordion](elements/09-interactive.md#accordion) | Interactive components | Container | P2 |  |
| [Account navigation](elements/08-nav.md#account-navigation) | Navigation | Element | P5 |  |
| [Add-to-cart button](elements/03-buttons.md#add-to-cart-button) | Buttons and actions | Element | P3 |  |
| [Address block](elements/16-data.md#address-block) | Data and information | Element | P2 |  |
| [Album artwork](elements/04-images.md#album-artwork) | Images and photography | Element | P3 |  |
| [Album artwork gallery](elements/06-gallery.md#album-artwork-gallery) | Galleries and portfolio | Element | P3 | Playlist artwork gallery |
| [Album card](elements/07-cards.md#album-card) | Cards and content components | Container | P3 |  |
| [Album collection](elements/06-gallery.md#album-collection) | Galleries and portfolio | Element | P3 |  |
| [Album player](elements/13-audio.md#album-player) | Audio and music | Element | P4 |  |
| [Anchor navigation](elements/08-nav.md#anchor-navigation) | Navigation | Element | P3 |  |
| [Animated button](elements/03-buttons.md#animated-button) | Buttons and actions | Element | P3 |  |
| [Animated counter](elements/16-data.md#animated-counter) | Data and information | Element | P3 | Counter |
| [Animated text](elements/02-text.md#animated-text) | Typography and text | Element | P4 |  |
| [Announcement bar](elements/17-marketing.md#announcement-bar) | Marketing and conversion | Element | P2 |  |
| [Approved external embed](elements/18-advanced.md#approved-external-embed) | Advanced and custom | Element | P2 | Iframe embed with domain restrictions, External widget |
| [Article body](elements/15-blog.md#article-body) | Blog and dynamic content | Element | P3 |  |
| [Article card](elements/07-cards.md#article-card) | Cards and content components | Container | P2 |  |
| [Article header](elements/15-blog.md#article-header) | Blog and dynamic content | Element | P3 |  |
| [Article metadata](elements/15-blog.md#article-metadata) | Blog and dynamic content | Element | P3 |  |
| [Article share controls](elements/15-blog.md#article-share-controls) | Blog and dynamic content | Element | P3 |  |
| [Artist card](elements/07-cards.md#artist-card) | Cards and content components | Container | P3 |  |
| [Artist community showcase](elements/14-social.md#artist-community-showcase) | Social and community | Element | P4 | Member directory, Member profile |
| [Artist Development Program](elements/11-services.md#artist-development-program) | Services and Square bookings | Element | P4 |  |
| [Artist discography](elements/13-audio.md#artist-discography) | Audio and music | Element | P4 |  |
| [Artist portfolio gallery](elements/06-gallery.md#artist-portfolio-gallery) | Galleries and portfolio | Element | P3 |  |
| [Artist portrait](elements/04-images.md#artist-portrait) | Images and photography | Element | P3 |  |
| [Artist submission form](elements/10-forms.md#artist-submission-form) | Forms and lead generation | Container | P4 |  |
| [Asymmetric columns](elements/01-structure.md#asymmetric-columns) | Structure and layout | Container | P4 |  |
| [Asymmetric gallery](elements/06-gallery.md#asymmetric-gallery) | Galleries and portfolio | Element | P4 |  |
| [Audio cover](elements/13-audio.md#audio-cover) | Audio and music | Element | P4 |  |
| [Audio embed (Spotify, SoundCloud, Apple Music)](elements/13-audio.md#audio-embed) | Audio and music | Element | P2 | Embedded audio |
| [Audio player](elements/13-audio.md#audio-player) | Audio and music | Element | P2 |  |
| [Audio playlist carousel](elements/13-audio.md#audio-playlist-carousel) | Audio and music | Element | P4 | Music collection |
| [Audio waveform](elements/13-audio.md#audio-waveform) | Audio and music | Element | P4 |  |
| [Author profile](elements/15-blog.md#author-profile) | Blog and dynamic content | Element | P4 |  |
| [Awards and recognition](elements/17-marketing.md#awards-recognition) | Marketing and conversion | Element | P4 |  |
| [Back-to-top button](elements/03-buttons.md#back-to-top-button) | Buttons and actions | Element | P3 |  |
| [Background image](elements/04-images.md#background-image) | Images and photography | Element | P2 |  |
| [Background video](elements/05-video.md#background-video) | Video and motion | Element | P3 |  |
| [Background wrapper](elements/01-structure.md#background-wrapper) | Structure and layout | Container | P3 |  |
| [Basic card](elements/07-cards.md#basic-card) | Cards and content components | Container | P2 |  |
| [Before-and-after gallery](elements/06-gallery.md#before-and-after-gallery) | Galleries and portfolio | Element | P4 |  |
| [Before-and-after slider](elements/04-images.md#before-and-after-image) | Images and photography | Element | P3 | Before-and-after slider (interactive), Image comparison slider |
| [Blockquote (with citation)](elements/02-text.md#blockquote) | Typography and text | Element | P2 | Citation |
| [Blog card (compact)](elements/07-cards.md#blog-card) | Cards and content components | Container | P3 |  |
| [Blog grid](elements/15-blog.md#blog-grid) | Blog and dynamic content | Element | P2 |  |
| [Blog listing](elements/15-blog.md#blog-listing) | Blog and dynamic content | Element | P2 | Blog list |
| [Blog masonry](elements/15-blog.md#blog-masonry) | Blog and dynamic content | Element | P4 |  |
| [Booking button](elements/03-buttons.md#booking-button) | Buttons and actions | Element | P2 |  |
| [Booking conversion block](elements/17-marketing.md#booking-conversion-block) | Marketing and conversion | Element | P2 |  |
| [Booking CTA](elements/11-services.md#booking-cta) | Services and Square bookings | Element | P2 |  |
| [Booking information panel](elements/11-services.md#booking-information-panel) | Services and Square bookings | Element | P3 |  |
| [Booking inquiry form](elements/10-forms.md#booking-inquiry-form) | Forms and lead generation | Container | P3 |  |
| [Booking link selector](elements/11-services.md#booking-link-selector) | Services and Square bookings | Element | P3 |  |
| [Box](elements/01-structure.md#box) | Structure and layout | Container | P2 |  |
| [Breadcrumbs](elements/08-nav.md#breadcrumbs) | Navigation | Element | P2 | Breadcrumb navigation |
| [Bullet list](elements/02-text.md#unordered-list) | Typography and text | Element | P2 | List, Unordered list |
| [Caption](elements/02-text.md#caption) | Typography and text | Element | P2 |  |
| [Carousel controls](elements/09-interactive.md#carousel-controls) | Interactive components | Nested/attached element | P3 |  |
| [Carousel gallery](elements/06-gallery.md#carousel-gallery) | Galleries and portfolio | Element | P2 |  |
| [Categorized gallery](elements/06-gallery.md#categorized-gallery) | Galleries and portfolio | Element | P3 |  |
| [Category archive](elements/15-blog.md#category-archive) | Blog and dynamic content | Element | P4 | Category list |
| [Chart (bar / line / pie)](elements/16-data.md#chart) | Data and information | Element | P4 | Bar chart, Line chart, Pie chart |
| [Checkbox](elements/10-forms.md#checkbox-field) | Forms and lead generation | Nested/attached element | P2 |  |
| [Cinematic video section](elements/05-video.md#cinematic-video-section) | Video and motion | Section-level element | P4 |  |
| [Circular button](elements/03-buttons.md#circular-button) | Buttons and actions | Element | P3 |  |
| [Circular image](elements/04-images.md#circular-image) | Images and photography | Element | P2 |  |
| [CMS collection display](elements/15-blog.md#cms-collection-display) | Blog and dynamic content | Element | P5 |  |
| [Code block](elements/02-text.md#code-block) | Typography and text | Element | P5 | Preformatted text |
| [Collage gallery](elements/06-gallery.md#collage-gallery) | Galleries and portfolio | Element | P4 |  |
| [Collection showcase](elements/12-products.md#collection-showcase) | Products and Shopify | Element | P3 |  |
| [Columns](elements/01-structure.md#columns) | Structure and layout | Container | P2 |  |
| [Command palette (visitor quick-jump)](elements/09-interactive.md#command-palette) | Interactive components | Element | P5 |  |
| [Community announcement](elements/14-social.md#community-announcement) | Social and community | Element | P3 |  |
| [Community CTA](elements/14-social.md#community-cta) | Social and community | Element | P3 |  |
| [Comparison card](elements/07-cards.md#comparison-card) | Cards and content components | Container | P4 |  |
| [Comparison table](elements/16-data.md#comparison-table) | Data and information | Element | P2 |  |
| [Conditional form](elements/10-forms.md#conditional-form) | Forms and lead generation | Container | P4 | Conditional form fields |
| [Consent and preference form](elements/10-forms.md#consent-preference-form) | Forms and lead generation | Container | P4 |  |
| [Consent checkbox](elements/10-forms.md#consent-checkbox) | Forms and lead generation | Nested/attached element | P2 |  |
| [Contact button](elements/03-buttons.md#contact-button) | Buttons and actions | Element | P2 |  |
| [Contact card](elements/07-cards.md#contact-card) | Cards and content components | Container | P2 |  |
| [Contact conversion block](elements/17-marketing.md#contact-conversion-block) | Marketing and conversion | Element | P2 |  |
| [Contact form](elements/10-forms.md#contact-form) | Forms and lead generation | Container | P2 |  |
| [Contact information](elements/16-data.md#contact-information) | Data and information | Element | P2 |  |
| [Contact links](elements/14-social.md#contact-links) | Social and community | Element | P2 |  |
| [Container](elements/01-structure.md#container) | Structure and layout | Container | P2 |  |
| [Content reveal](elements/09-interactive.md#content-reveal) | Interactive components | Container | P3 |  |
| [Content width wrapper](elements/01-structure.md#content-width-wrapper) | Structure and layout | Container | P3 |  |
| [Copy-to-clipboard button](elements/03-buttons.md#copy-to-clipboard-button) | Buttons and actions | Element | P4 |  |
| [Countdown](elements/09-interactive.md#countdown) | Interactive components | Element | P3 |  |
| [Custom code component (developer)](elements/18-advanced.md#custom-code-component) | Advanced and custom | Element | P5 | Custom code component with strict authorization, API-powered data block |
| [Custom cursor effect](elements/18-advanced.md#custom-cursor) | Advanced and custom | Element | P5 |  |
| [Custom form builder](elements/10-forms.md#custom-form-builder) | Forms and lead generation | Container | P3 |  |
| [Custom HTML embed (sanitised)](elements/18-advanced.md#custom-html-embed) | Advanced and custom | Element | P3 | HTML embed, Safe custom code block |
| [Custom reusable component](elements/18-advanced.md#custom-reusable-component) | Advanced and custom | Component | P3 | Custom layout template, Dynamic content block, Conditional visibility block |
| [Data table](elements/16-data.md#data-table) | Data and information | Element | P3 |  |
| [Date picker](elements/10-forms.md#date-field) | Forms and lead generation | Nested/attached element | P3 |  |
| [Decorative background](elements/18-advanced.md#decorative-background) | Advanced and custom | Element | P3 |  |
| [Display typography](elements/02-text.md#display-typography) | Typography and text | Element | P3 |  |
| [Divider](elements/01-structure.md#divider) | Structure and layout | Element | P2 |  |
| [Download button](elements/03-buttons.md#download-button) | Buttons and actions | Element | P3 |  |
| [Download offer](elements/17-marketing.md#download-offer) | Marketing and conversion | Element | P3 | Download card |
| [Drawer (off-canvas panel)](elements/09-interactive.md#drawer) | Interactive components | Container | P3 | Off-canvas panel |
| [Drop cap](elements/02-text.md#drop-cap) | Typography and text | Element | P4 |  |
| [Dropdown menu](elements/08-nav.md#dropdown-menu) | Navigation | Element | P2 |  |
| [Dropdown selector](elements/09-interactive.md#dropdown-selector) | Interactive components | Element | P3 |  |
| [Dynamic content list](elements/15-blog.md#dynamic-content-list) | Blog and dynamic content | Element | P4 | Dynamic collection grid, Filterable content list |
| [Editorial card](elements/07-cards.md#editorial-card) | Cards and content components | Container | P3 |  |
| [Editorial gallery](elements/06-gallery.md#editorial-gallery) | Galleries and portfolio | Element | P3 |  |
| [Email button](elements/03-buttons.md#email-button) | Buttons and actions | Element | P2 |  |
| [Email field](elements/10-forms.md#email-field) | Forms and lead generation | Nested/attached element | P2 |  |
| [Embedded video (YouTube / Vimeo)](elements/05-video.md#embedded-video) | Video and motion | Element | P2 | YouTube embed, Vimeo embed |
| [Event calendar](elements/16-data.md#event-calendar) | Data and information | Element | P5 |  |
| [Event card](elements/07-cards.md#event-card) | Cards and content components | Container | P3 |  |
| [Event gallery](elements/06-gallery.md#event-gallery) | Galleries and portfolio | Element | P3 |  |
| [Event inquiry form](elements/10-forms.md#event-inquiry-form) | Forms and lead generation | Container | P4 |  |
| [Event poster](elements/04-images.md#event-poster) | Images and photography | Element | P3 |  |
| [Event promotion](elements/17-marketing.md#event-promotion) | Marketing and conversion | Element | P3 |  |
| [Expandable card](elements/07-cards.md#expandable-card) | Cards and content components | Container | P3 |  |
| [Expandable panel](elements/09-interactive.md#expandable-panel) | Interactive components | Container | P3 |  |
| [Expandable text](elements/02-text.md#expandable-text) | Typography and text | Element | P3 |  |
| [External link button](elements/03-buttons.md#external-link-button) | Buttons and actions | Element | P2 |  |
| [External platform link](elements/14-social.md#external-platform-link) | Social and community | Element | P2 | Follow button |
| [External video embed (other providers)](elements/05-video.md#external-video-embed) | Video and motion | Element | P4 |  |
| [Eyebrow text](elements/02-text.md#eyebrow-text) | Typography and text | Element | P2 |  |
| [FAQ accordion](elements/09-interactive.md#faq-accordion) | Interactive components | Container | P2 | FAQ, Frequently asked questions |
| [FAQ conversion block](elements/17-marketing.md#faq-conversion-block) | Marketing and conversion | Element | P3 |  |
| [Feature card](elements/07-cards.md#feature-card) | Cards and content components | Container | P2 |  |
| [Feature comparison](elements/16-data.md#feature-comparison) | Data and information | Element | P4 |  |
| [Featured article](elements/15-blog.md#featured-article) | Blog and dynamic content | Element | P2 |  |
| [Featured product](elements/12-products.md#featured-product) | Products and Shopify | Element | P2 |  |
| [Featured service](elements/11-services.md#featured-service) | Services and Square bookings | Element | P2 |  |
| [Featured track](elements/13-audio.md#featured-track) | Audio and music | Element | P3 |  |
| [Featured-image gallery](elements/06-gallery.md#featured-image-gallery) | Galleries and portfolio | Element | P3 |  |
| [Feedback form](elements/10-forms.md#feedback-form) | Forms and lead generation | Container | P4 |  |
| [File upload form](elements/10-forms.md#file-upload-form) | Forms and lead generation | Container | P4 | File upload, Image upload |
| [Filter controls](elements/09-interactive.md#filter-controls) | Interactive components | Element | P3 | Filter panel |
| [Filterable gallery](elements/06-gallery.md#filterable-gallery) | Galleries and portfolio | Element | P3 | Category-filtered gallery |
| [Fixed container](elements/01-structure.md#fixed-container) | Structure and layout | Container | P4 |  |
| [Fixed header](elements/08-nav.md#fixed-header) | Navigation | Section-level element | P4 |  |
| [Flex container](elements/01-structure.md#flex-container) | Structure and layout | Container | P2 |  |
| [Flip card](elements/07-cards.md#flip-card) | Cards and content components | Container | P3 |  |
| [Floating action button](elements/03-buttons.md#floating-action-button) | Buttons and actions | Element | P3 |  |
| [Floating card](elements/07-cards.md#floating-card) | Cards and content components | Container | P4 |  |
| [Floating navigation](elements/08-nav.md#floating-navigation) | Navigation | Element | P4 |  |
| [Footer navigation](elements/08-nav.md#footer-navigation) | Navigation | Element | P2 |  |
| [Form error message](elements/10-forms.md#form-error-message) | Forms and lead generation | Nested/attached element | P2 |  |
| [Form submission summary](elements/10-forms.md#form-submission-summary) | Forms and lead generation | Nested/attached element | P4 |  |
| [Form success message](elements/10-forms.md#form-success-message) | Forms and lead generation | Nested/attached element | P2 |  |
| [Full audio player](elements/13-audio.md#full-audio-player) | Audio and music | Element | P3 |  |
| [Full-bleed image](elements/04-images.md#full-bleed-image) | Images and photography | Element | P2 |  |
| [Full-screen navigation](elements/08-nav.md#full-screen-navigation) | Navigation | Element | P4 |  |
| [Full-screen video](elements/05-video.md#full-screen-video) | Video and motion | Section-level element | P4 |  |
| [Full-width container](elements/01-structure.md#full-width-container) | Structure and layout | Container | P3 |  |
| [Full-width CTA](elements/17-marketing.md#full-width-cta) | Marketing and conversion | Element | P2 |  |
| [Full-width gallery](elements/06-gallery.md#full-width-gallery) | Galleries and portfolio | Element | P3 |  |
| [General inquiry form](elements/10-forms.md#general-inquiry-form) | Forms and lead generation | Container | P3 |  |
| [Ghost button](elements/03-buttons.md#ghost-button) | Buttons and actions | Element | P3 |  |
| [Glass button](elements/03-buttons.md#glass-button) | Buttons and actions | Element | P4 |  |
| [Glass card](elements/07-cards.md#glass-card) | Cards and content components | Container | P4 |  |
| [Glassmorphism container](elements/18-advanced.md#glassmorphism-container) | Advanced and custom | Container | P4 |  |
| [Gradient button](elements/03-buttons.md#gradient-button) | Buttons and actions | Element | P3 |  |
| [Gradient mesh](elements/18-advanced.md#gradient-mesh) | Advanced and custom | Element | P4 |  |
| [Gradient text](elements/02-text.md#gradient-text) | Typography and text | Element | P3 |  |
| [Grid container](elements/01-structure.md#grid-container) | Structure and layout | Container | P2 |  |
| [Guarantee section](elements/17-marketing.md#guarantee-section) | Marketing and conversion | Element | P4 |  |
| [Header](elements/08-nav.md#header) | Navigation | Section-level element | P2 |  |
| [Heading](elements/02-text.md#heading) | Typography and text | Element | P2 |  |
| [Hero CTA banner](elements/17-marketing.md#hero-banner) | Marketing and conversion | Element | P2 | Hero banner, Hero CTA |
| [Hero video](elements/05-video.md#hero-video) | Video and motion | Element | P3 |  |
| [Hidden field](elements/10-forms.md#hidden-field) | Forms and lead generation | Nested/attached element | P3 |  |
| [Highlighted text](elements/02-text.md#highlighted-text) | Typography and text | Element | P3 |  |
| [Horizontal card](elements/07-cards.md#horizontal-card) | Cards and content components | Container | P2 |  |
| [Horizontal overflow container](elements/01-structure.md#horizontal-overflow-container) | Structure and layout | Container | P3 |  |
| [Horizontal scrolling gallery](elements/06-gallery.md#horizontal-scrolling-gallery) | Galleries and portfolio | Element | P2 | Horizontal gallery |
| [Horizontal stack](elements/01-structure.md#horizontal-stack) | Structure and layout | Container | P2 |  |
| [Hover-reveal gallery](elements/06-gallery.md#hover-reveal-gallery) | Galleries and portfolio | Element | P4 |  |
| [Icon button](elements/03-buttons.md#icon-button) | Buttons and actions | Element | P2 |  |
| [Icon card](elements/07-cards.md#icon-card) | Cards and content components | Container | P3 |  |
| [Icon list](elements/02-text.md#icon-list) | Typography and text | Element | P2 |  |
| [Icon-and-text button](elements/03-buttons.md#icon-and-text-button) | Buttons and actions | Element | P2 |  |
| [Image caption (with credit)](elements/02-text.md#image-caption) | Typography and text | Nested/attached element | P2 |  |
| [Image card](elements/07-cards.md#image-card) | Cards and content components | Container | P2 |  |
| [Image carousel](elements/04-images.md#image-carousel) | Images and photography | Element | P2 | Image slider |
| [Image collage](elements/04-images.md#image-collage) | Images and photography | Element | P3 |  |
| [Image comparison (side by side)](elements/04-images.md#image-comparison) | Images and photography | Element | P4 |  |
| [Image lightbox trigger](elements/04-images.md#image-lightbox-trigger) | Images and photography | Element | P2 |  |
| [Image mask](elements/04-images.md#image-mask) | Images and photography | Element | P4 |  |
| [Image reveal](elements/18-advanced.md#image-reveal) | Advanced and custom | Element | P3 |  |
| [Image thumbnail](elements/04-images.md#image-thumbnail) | Images and photography | Element | P3 |  |
| [Image wall](elements/06-gallery.md#image-wall) | Galleries and portfolio | Element | P4 |  |
| [Image with button overlay](elements/04-images.md#image-with-button-overlay) | Images and photography | Element | P3 |  |
| [Image with caption](elements/04-images.md#image-with-caption) | Images and photography | Element | P2 |  |
| [Image with credits](elements/04-images.md#image-with-credits) | Images and photography | Element | P3 |  |
| [Image with description overlay](elements/04-images.md#image-with-description-overlay) | Images and photography | Element | P3 |  |
| [Image with frame](elements/04-images.md#image-with-frame) | Images and photography | Element | P4 |  |
| [Image with hover reveal](elements/04-images.md#image-with-hover-reveal) | Images and photography | Element | P3 |  |
| [Image with metadata](elements/04-images.md#image-with-metadata) | Images and photography | Element | P4 |  |
| [Image with parallax](elements/04-images.md#image-parallax) | Images and photography | Element | P4 |  |
| [Image with title overlay](elements/04-images.md#image-with-title-overlay) | Images and photography | Element | P2 |  |
| [Infinite-scroll gallery](elements/06-gallery.md#infinite-scroll-gallery) | Galleries and portfolio | Element | P4 |  |
| [Information panel](elements/16-data.md#information-panel) | Data and information | Element | P2 | Alert, Notification (static) |
| [Inline CTA](elements/17-marketing.md#inline-cta) | Marketing and conversion | Element | P2 |  |
| [Inner container](elements/01-structure.md#inner-container) | Structure and layout | Container | P3 |  |
| [Instagram-style media grid](elements/14-social.md#instagram-style-media-grid) | Social and community | Element | P3 | Instagram gallery, Social media feed |
| [Interactive canvas](elements/18-advanced.md#interactive-canvas) | Advanced and custom | Element | P5 |  |
| [Interactive comparison](elements/09-interactive.md#interactive-comparison) | Interactive components | Element | P4 |  |
| [Interactive hotspot image](elements/04-images.md#image-hotspot) | Images and photography | Element | P4 | Image hotspot (interactive), Hotspot |
| [Interactive hover card](elements/07-cards.md#interactive-hover-card) | Cards and content components | Container | P3 |  |
| [Interactive timeline](elements/09-interactive.md#interactive-timeline) | Interactive components | Element | P4 |  |
| [Justified gallery](elements/06-gallery.md#justified-gallery) | Galleries and portfolio | Element | P3 |  |
| [Label](elements/02-text.md#label) | Typography and text | Element | P2 |  |
| [Language selector](elements/08-nav.md#language-selector) | Navigation | Element | P2 |  |
| [Large editorial typography](elements/02-text.md#large-editorial-typography) | Typography and text | Element | P3 |  |
| [Latest posts](elements/15-blog.md#latest-posts) | Blog and dynamic content | Element | P2 |  |
| [Layered composition](elements/01-structure.md#layered-composition) | Structure and layout | Container | P4 |  |
| [Layered hero](elements/18-advanced.md#layered-hero) | Advanced and custom | Element | P4 |  |
| [Lead magnet](elements/17-marketing.md#lead-magnet) | Marketing and conversion | Element | P4 |  |
| [Lightbox gallery](elements/06-gallery.md#lightbox-gallery) | Galleries and portfolio | Element | P2 |  |
| [Load-more button](elements/03-buttons.md#load-more-button) | Buttons and actions | Nested/attached element | P3 |  |
| [Location card](elements/07-cards.md#location-card) | Cards and content components | Container | P3 |  |
| [Location display](elements/16-data.md#location-display) | Data and information | Element | P3 |  |
| [Logo image](elements/04-images.md#logo-image) | Images and photography | Element | P2 |  |
| [Logo wall](elements/17-marketing.md#logo-wall) | Marketing and conversion | Element | P2 | Client logos, Press mentions |
| [Lottie animation](elements/18-advanced.md#lottie-animation) | Advanced and custom | Element | P4 | Rive animation (via export), Motion graphic |
| [Magazine gallery](elements/06-gallery.md#magazine-gallery) | Galleries and portfolio | Element | P4 |  |
| [Magnetic button](elements/03-buttons.md#magnetic-button) | Buttons and actions | Element | P4 |  |
| [Main navigation](elements/08-nav.md#main-navigation) | Navigation | Element | P2 | Horizontal menu |
| [Map](elements/16-data.md#map) | Data and information | Element | P2 | Interactive map |
| [Marquee text](elements/02-text.md#marquee-text) | Typography and text | Element | P3 |  |
| [Masonry gallery](elements/06-gallery.md#masonry-gallery) | Galleries and portfolio | Element | P2 |  |
| [Masonry layout](elements/01-structure.md#masonry-layout) | Structure and layout | Container | P3 |  |
| [Mastering package](elements/11-services.md#mastering-package) | Services and Square bookings | Element | P3 |  |
| [Mega menu](elements/08-nav.md#mega-menu) | Navigation | Element | P4 |  |
| [Member feature card](elements/14-social.md#member-feature-card) | Social and community | Element | P4 |  |
| [Membership card](elements/07-cards.md#membership-card) | Cards and content components | Container | P3 |  |
| [Membership comparison](elements/11-services.md#membership-comparison) | Services and Square bookings | Element | P3 |  |
| [Membership CTA](elements/03-buttons.md#membership-cta-button) | Buttons and actions | Element | P3 | Membership CTA (social/community) |
| [Membership inquiry form](elements/10-forms.md#membership-inquiry-form) | Forms and lead generation | Container | P4 |  |
| [Membership offer](elements/11-services.md#membership-offer) | Services and Square bookings | Element | P3 |  |
| [Membership promotion](elements/17-marketing.md#membership-promotion) | Marketing and conversion | Element | P3 |  |
| [Merchandise feature](elements/12-products.md#merchandise-feature) | Products and Shopify | Element | P3 |  |
| [Milestones](elements/16-data.md#milestones) | Data and information | Element | P4 |  |
| [Minimal audio player](elements/13-audio.md#minimal-audio-player) | Audio and music | Element | P3 |  |
| [Minimal header](elements/08-nav.md#minimal-header) | Navigation | Section-level element | P3 |  |
| [Mixed image/video gallery](elements/06-gallery.md#mixed-media-gallery) | Galleries and portfolio | Element | P3 |  |
| [Mixing package](elements/11-services.md#mixing-package) | Services and Square bookings | Element | P3 |  |
| [Mobile drawer](elements/08-nav.md#mobile-drawer) | Navigation | Element | P2 |  |
| [Mobile navigation](elements/08-nav.md#mobile-navigation) | Navigation | Element | P2 |  |
| [Modal](elements/09-interactive.md#modal) | Interactive components | Container | P2 |  |
| [Motion sequence](elements/18-advanced.md#motion-sequence) | Advanced and custom | Container | P5 |  |
| [Multi-action button group](elements/03-buttons.md#multi-action-button-group) | Buttons and actions | Container | P2 |  |
| [Multi-level menu](elements/08-nav.md#multi-level-menu) | Navigation | Element | P4 |  |
| [Multi-select](elements/10-forms.md#multi-select) | Forms and lead generation | Nested/attached element | P3 |  |
| [Multi-step form](elements/10-forms.md#multi-step-form) | Forms and lead generation | Container | P4 | Form steps |
| [Multi-step interface](elements/09-interactive.md#multi-step-interface) | Interactive components | Container | P4 |  |
| [Music playlist](elements/13-audio.md#music-playlist) | Audio and music | Element | P3 | Playlist, Audio playlist |
| [Nested columns](elements/01-structure.md#nested-columns) | Structure and layout | Container | P3 |  |
| [Nested tabs](elements/09-interactive.md#nested-tabs) | Interactive components | Container | P4 |  |
| [Newsletter banner](elements/17-marketing.md#newsletter-banner) | Marketing and conversion | Element | P3 |  |
| [Newsletter CTA](elements/03-buttons.md#newsletter-cta-button) | Buttons and actions | Element | P4 |  |
| [Newsletter form](elements/10-forms.md#newsletter-form) | Forms and lead generation | Container | P3 |  |
| [Number field](elements/10-forms.md#number-field) | Forms and lead generation | Nested/attached element | P3 |  |
| [Number grid](elements/16-data.md#number-grid) | Data and information | Element | P4 | Counter grid |
| [Number ticker](elements/09-interactive.md#number-ticker) | Interactive components | Element | P4 |  |
| [Numbered list](elements/02-text.md#numbered-list) | Typography and text | Element | P2 | Ordered list |
| [Opening hours](elements/16-data.md#opening-hours) | Data and information | Element | P2 |  |
| [Outline button](elements/03-buttons.md#outline-button) | Buttons and actions | Element | P2 |  |
| [Outlined text](elements/02-text.md#outlined-text) | Typography and text | Element | P3 |  |
| [Overlapping gallery](elements/06-gallery.md#overlapping-gallery) | Galleries and portfolio | Element | P4 |  |
| [Overlapping images](elements/04-images.md#overlapping-images) | Images and photography | Element | P3 |  |
| [Overlapping layout](elements/01-structure.md#overlapping-layout) | Structure and layout | Container | P4 |  |
| [Overline](elements/02-text.md#overline) | Typography and text | Element | P3 |  |
| [Paginated gallery](elements/06-gallery.md#paginated-gallery) | Galleries and portfolio | Element | P3 |  |
| [Pagination](elements/08-nav.md#pagination) | Navigation | Element | P2 |  |
| [Paragraph](elements/02-text.md#paragraph) | Typography and text | Element | P2 |  |
| [Parallax scene](elements/18-advanced.md#parallax-scene) | Advanced and custom | Container | P4 | Parallax media |
| [Particle background](elements/18-advanced.md#particle-background) | Advanced and custom | Element | P5 |  |
| [Partner card](elements/07-cards.md#partner-card) | Cards and content components | Container | P4 |  |
| [Partner showcase](elements/14-social.md#partner-showcase) | Social and community | Element | P3 | Partner logo grid, Sponsor logo grid |
| [Partner strip](elements/17-marketing.md#partner-strip) | Marketing and conversion | Element | P3 |  |
| [Partnership form](elements/10-forms.md#partnership-form) | Forms and lead generation | Container | P4 |  |
| [Pause button](elements/03-buttons.md#pause-button) | Buttons and actions | Element | P4 |  |
| [Phone button](elements/03-buttons.md#phone-button) | Buttons and actions | Element | P2 |  |
| [Photography portfolio](elements/06-gallery.md#photography-portfolio) | Galleries and portfolio | Element | P3 |  |
| [Play button](elements/03-buttons.md#play-button) | Buttons and actions | Element | P3 |  |
| [Play/pause control](elements/13-audio.md#play-pause-control) | Audio and music | Nested/attached element | P4 |  |
| [Playlist card](elements/07-cards.md#playlist-card) | Cards and content components | Container | P4 |  |
| [Podcast card](elements/07-cards.md#podcast-card) | Cards and content components | Container | P4 |  |
| [Podcast episode](elements/13-audio.md#podcast-episode) | Audio and music | Element | P4 |  |
| [Podcast player](elements/13-audio.md#podcast-player) | Audio and music | Element | P3 |  |
| [Podcasting service](elements/11-services.md#podcasting-service) | Services and Square bookings | Element | P3 |  |
| [Popover](elements/09-interactive.md#popover) | Interactive components | Container | P3 |  |
| [Popular posts](elements/15-blog.md#popular-posts) | Blog and dynamic content | Element | P5 |  |
| [Popup](elements/09-interactive.md#popup) | Interactive components | Container | P4 |  |
| [Portrait image](elements/04-images.md#portrait-image) | Images and photography | Element | P2 |  |
| [Pricing card](elements/07-cards.md#pricing-card) | Cards and content components | Container | P2 |  |
| [Pricing table](elements/16-data.md#pricing-table) | Data and information | Element | P2 |  |
| [Primary button](elements/03-buttons.md#primary-button) | Buttons and actions | Element | P2 |  |
| [Process steps](elements/16-data.md#process-steps) | Data and information | Element | P2 | Process diagram |
| [Product availability](elements/12-products.md#product-availability) | Products and Shopify | Element | P3 |  |
| [Product badge](elements/12-products.md#product-badge) | Products and Shopify | Nested/attached element | P3 | Sale badge |
| [Product card](elements/07-cards.md#product-card) | Cards and content components | Container | P2 |  |
| [Product carousel](elements/12-products.md#product-carousel) | Products and Shopify | Element | P3 |  |
| [Product category](elements/12-products.md#product-category) | Products and Shopify | Element | P3 |  |
| [Product collection](elements/12-products.md#product-collection) | Products and Shopify | Element | P2 |  |
| [Product comparison](elements/12-products.md#product-comparison) | Products and Shopify | Element | P4 |  |
| [Product CTA](elements/12-products.md#product-cta) | Products and Shopify | Element | P2 | Shopify product link |
| [Product detail](elements/12-products.md#product-detail) | Products and Shopify | Element | P3 |  |
| [Product filter](elements/12-products.md#product-filter) | Products and Shopify | Element | P4 |  |
| [Product grid](elements/12-products.md#product-grid) | Products and Shopify | Element | P2 | Product list |
| [Product image gallery](elements/12-products.md#product-image-gallery) | Products and Shopify | Element | P3 |  |
| [Product pricing](elements/12-products.md#product-pricing) | Products and Shopify | Element | P2 | Product price |
| [Product search](elements/12-products.md#product-search) | Products and Shopify | Element | P4 |  |
| [Product sorting](elements/12-products.md#product-sorting) | Products and Shopify | Element | P4 |  |
| [Profile card](elements/07-cards.md#profile-card) | Cards and content components | Container | P3 |  |
| [Progress bar](elements/16-data.md#progress-indicator) | Data and information | Element | P3 | Progress indicator, Progress bar (interactive) |
| [Progress ring](elements/16-data.md#progress-ring) | Data and information | Element | P4 | Circular progress |
| [Project card](elements/07-cards.md#project-card) | Cards and content components | Container | P3 |  |
| [Project showcase gallery](elements/06-gallery.md#project-showcase-gallery) | Galleries and portfolio | Element | P3 | Client work gallery, Featured work gallery |
| [Project submission form](elements/10-forms.md#project-submission-form) | Forms and lead generation | Container | P4 |  |
| [Promotional banner](elements/17-marketing.md#promotional-banner) | Marketing and conversion | Element | P2 |  |
| [Pull quote](elements/02-text.md#pull-quote) | Typography and text | Element | P3 |  |
| [Quote card](elements/07-cards.md#quote-card) | Cards and content components | Container | P3 |  |
| [Radio buttons](elements/10-forms.md#radio-buttons) | Forms and lead generation | Nested/attached element | P2 |  |
| [Radio player (live stream)](elements/13-audio.md#radio-player) | Audio and music | Element | P5 |  |
| [Range slider (display)](elements/09-interactive.md#range-slider) | Interactive components | Element | P4 |  |
| [Range slider (field)](elements/10-forms.md#range-slider-field) | Forms and lead generation | Nested/attached element | P4 |  |
| [RAP Program information component](elements/11-services.md#rap-program-info) | Services and Square bookings | Element | P4 |  |
| [Read-more text](elements/02-text.md#read-more-text) | Typography and text | Element | P3 |  |
| [Reading progress](elements/15-blog.md#reading-progress) | Blog and dynamic content | Element | P3 |  |
| [Recording package](elements/11-services.md#recording-package) | Services and Square bookings | Element | P3 |  |
| [Registration form](elements/10-forms.md#registration-form) | Forms and lead generation | Container | P5 |  |
| [Related articles](elements/15-blog.md#related-articles) | Blog and dynamic content | Element | P2 | Related content |
| [Related products](elements/12-products.md#related-products) | Products and Shopify | Element | P2 |  |
| [Related services](elements/11-services.md#related-services) | Services and Square bookings | Element | P2 |  |
| [Repeater component](elements/09-interactive.md#repeater) | Interactive components | Container | P3 |  |
| [Responsive picture (art direction)](elements/04-images.md#responsive-picture) | Images and photography | Element | P2 |  |
| [Responsive visibility wrapper](elements/01-structure.md#responsive-visibility-wrapper) | Structure and layout | Container | P2 |  |
| [Reusable component container](elements/01-structure.md#component-container) | Structure and layout | Component | P3 |  |
| [Reviews (Judge.me)](elements/17-marketing.md#reviews) | Marketing and conversion | Element | P3 |  |
| [Rich text](elements/02-text.md#rich-text) | Typography and text | Element | P2 |  |
| [Rich text with media](elements/02-text.md#rich-text-with-media) | Typography and text | Element | P3 |  |
| [Rotating text](elements/02-text.md#rotating-text) | Typography and text | Element | P4 |  |
| [Rounded image](elements/04-images.md#rounded-image) | Images and photography | Element | P2 |  |
| [Schedule](elements/16-data.md#schedule) | Data and information | Element | P4 |  |
| [Scroll animation](elements/18-advanced.md#scroll-animation) | Advanced and custom | Nested/attached element | P3 | Scroll-triggered animation, Reveal animation |
| [Scroll container](elements/01-structure.md#scroll-container) | Structure and layout | Container | P4 |  |
| [Scroll-controlled video](elements/05-video.md#scroll-controlled-video) | Video and motion | Element | P5 |  |
| [Scroll-to-section button](elements/03-buttons.md#scroll-to-section-button) | Buttons and actions | Element | P2 |  |
| [Scroll-triggered content](elements/09-interactive.md#scroll-triggered-content) | Interactive components | Container | P3 |  |
| [Search field](elements/09-interactive.md#search-field) | Interactive components | Element | P3 |  |
| [Search form](elements/10-forms.md#search-form) | Forms and lead generation | Container | P3 |  |
| [Search navigation](elements/08-nav.md#search-navigation) | Navigation | Element | P3 |  |
| [Search overlay](elements/09-interactive.md#search-overlay) | Interactive components | Element | P3 |  |
| [Search results](elements/15-blog.md#search-results) | Blog and dynamic content | Element | P3 |  |
| [Secondary button](elements/03-buttons.md#secondary-button) | Buttons and actions | Element | P2 |  |
| [Section](elements/01-structure.md#section) | Structure and layout | Container | P2 |  |
| [Section navigation (dots)](elements/08-nav.md#section-navigation) | Navigation | Element | P4 |  |
| [Select dropdown](elements/10-forms.md#select-dropdown) | Forms and lead generation | Nested/attached element | P2 |  |
| [Self-hosted video](elements/05-video.md#self-hosted-video) | Video and motion | Element | P2 |  |
| [Separator](elements/01-structure.md#separator) | Structure and layout | Element | P3 |  |
| [Service availability display](elements/11-services.md#service-availability) | Services and Square bookings | Element | P4 | Availability indicator |
| [Service card](elements/07-cards.md#service-card) | Cards and content components | Container | P2 | Service card (services category) |
| [Service category](elements/11-services.md#service-category) | Services and Square bookings | Element | P3 |  |
| [Service comparison](elements/11-services.md#service-comparison) | Services and Square bookings | Element | P3 |  |
| [Service detail](elements/11-services.md#service-detail) | Services and Square bookings | Element | P3 |  |
| [Service duration](elements/11-services.md#service-duration) | Services and Square bookings | Element | P3 | Duration display |
| [Service FAQ](elements/11-services.md#service-faq) | Services and Square bookings | Element | P3 |  |
| [Service feature list](elements/11-services.md#service-feature-list) | Services and Square bookings | Element | P2 |  |
| [Service grid](elements/11-services.md#service-grid) | Services and Square bookings | Element | P2 |  |
| [Service package](elements/11-services.md#service-package) | Services and Square bookings | Element | P3 |  |
| [Service pricing](elements/11-services.md#service-pricing) | Services and Square bookings | Element | P2 | Price display |
| [Service promotion](elements/17-marketing.md#service-promotion) | Marketing and conversion | Element | P2 |  |
| [Service variation selector](elements/11-services.md#service-variation-selector) | Services and Square bookings | Element | P2 | Service variation, Booking option selector |
| [Shape divider](elements/01-structure.md#shape-divider) | Structure and layout | Element | P3 |  |
| [Shopify checkout button](elements/12-products.md#shopify-checkout-button) | Products and Shopify | Element | P3 |  |
| [Shopping CTA](elements/12-products.md#shopping-cta) | Products and Shopify | Element | P2 |  |
| [Short-form video feed](elements/05-video.md#short-form-video-feed) | Video and motion | Element | P4 |  |
| [Sidebar navigation](elements/08-nav.md#sidebar-navigation) | Navigation | Element | P4 | Vertical navigation, Vertical menu |
| [Single image](elements/04-images.md#single-image) | Images and photography | Element | P2 | Image |
| [Slider gallery (one at a time)](elements/06-gallery.md#slider-gallery) | Galleries and portfolio | Element | P3 |  |
| [Social content embed](elements/14-social.md#social-content-embed) | Social and community | Element | P4 | Facebook embed |
| [Social icon group](elements/14-social.md#social-icon-group) | Social and community | Element | P2 | Social icons |
| [Social link list](elements/14-social.md#social-link-list) | Social and community | Element | P3 |  |
| [Social navigation](elements/08-nav.md#social-navigation) | Navigation | Element | P2 |  |
| [Social profile card](elements/14-social.md#social-profile-card) | Social and community | Element | P4 |  |
| [Social proof strip](elements/14-social.md#social-proof-section) | Social and community | Element | P3 |  |
| [Social sharing](elements/14-social.md#social-sharing) | Social and community | Element | P3 |  |
| [Social sharing button](elements/03-buttons.md#social-sharing-button) | Buttons and actions | Element | P3 |  |
| [Sort controls](elements/09-interactive.md#sort-controls) | Interactive components | Element | P3 | Sort control |
| [Spacer](elements/01-structure.md#spacer) | Structure and layout | Element | P2 |  |
| [Split CTA](elements/17-marketing.md#split-cta) | Marketing and conversion | Element | P3 |  |
| [Split layout](elements/01-structure.md#split-layout) | Structure and layout | Container | P2 |  |
| [Split-screen gallery](elements/06-gallery.md#split-screen-gallery) | Galleries and portfolio | Element | P4 |  |
| [Split-text animation](elements/18-advanced.md#split-text-animation) | Advanced and custom | Element | P4 |  |
| [Sponsor card](elements/07-cards.md#sponsor-card) | Cards and content components | Container | P4 |  |
| [Sponsorship form](elements/10-forms.md#sponsorship-form) | Forms and lead generation | Container | P4 |  |
| [Staggered gallery](elements/06-gallery.md#staggered-gallery) | Galleries and portfolio | Element | P3 |  |
| [Standard grid gallery](elements/06-gallery.md#standard-grid-gallery) | Galleries and portfolio | Element | P2 | Grid gallery |
| [Statistic card](elements/07-cards.md#statistic-card) | Cards and content components | Container | P3 |  |
| [Statistics](elements/16-data.md#statistics) | Data and information | Element | P2 |  |
| [Step indicator](elements/09-interactive.md#step-indicator) | Interactive components | Element | P3 | Stepper |
| [Sticky container](elements/01-structure.md#sticky-container) | Structure and layout | Container | P3 |  |
| [Sticky header](elements/08-nav.md#sticky-header) | Navigation | Section-level element | P2 |  |
| [Storytelling gallery](elements/06-gallery.md#storytelling-gallery) | Galleries and portfolio | Element | P4 |  |
| [Studio inquiry form](elements/10-forms.md#studio-inquiry-form) | Forms and lead generation | Container | P3 |  |
| [Studio photograph](elements/04-images.md#studio-photograph) | Images and photography | Element | P3 |  |
| [Studio portfolio gallery](elements/06-gallery.md#studio-portfolio-gallery) | Galleries and portfolio | Element | P3 |  |
| [Studio service showcase](elements/11-services.md#studio-service-showcase) | Services and Square bookings | Element | P3 |  |
| [Subheading](elements/02-text.md#subheading) | Typography and text | Element | P2 |  |
| [SVG graphic](elements/18-advanced.md#svg-graphic) | Advanced and custom | Element | P3 | Custom SVG, Custom icon |
| [Switch](elements/09-interactive.md#switch) | Interactive components | Element | P4 |  |
| [Tab navigation (page tabs)](elements/08-nav.md#tab-navigation) | Navigation | Element | P3 |  |
| [Table of contents](elements/15-blog.md#table-of-contents) | Blog and dynamic content | Element | P3 |  |
| [Tabs](elements/09-interactive.md#tabs) | Interactive components | Container | P2 |  |
| [Tag archive](elements/15-blog.md#tag-archive) | Blog and dynamic content | Element | P4 | Tag list |
| [Team member card](elements/07-cards.md#team-member-card) | Cards and content components | Container | P2 |  |
| [Telephone field](elements/10-forms.md#telephone-field) | Forms and lead generation | Nested/attached element | P2 |  |
| [Testimonial card](elements/07-cards.md#testimonial-card) | Cards and content components | Container | P2 |  |
| [Testimonial submission form](elements/10-forms.md#testimonial-submission-form) | Forms and lead generation | Container | P4 |  |
| [Testimonials](elements/17-marketing.md#testimonial-section) | Marketing and conversion | Element | P2 | Testimonial section, Reviews (manual) |
| [Text area](elements/10-forms.md#textarea-field) | Forms and lead generation | Nested/attached element | P2 |  |
| [Text button (link with arrow)](elements/03-buttons.md#text-button) | Buttons and actions | Element | P2 |  |
| [Text field](elements/10-forms.md#text-field) | Forms and lead generation | Nested/attached element | P2 |  |
| [Text mask](elements/02-text.md#text-mask) | Typography and text | Element | P4 |  |
| [Text on image](elements/02-text.md#text-on-image) | Typography and text | Element | P2 |  |
| [Text path](elements/02-text.md#text-path) | Typography and text | Element | P5 |  |
| [Text reveal](elements/02-text.md#text-reveal) | Typography and text | Element | P4 |  |
| [Text ticker](elements/02-text.md#text-ticker) | Typography and text | Element | P4 |  |
| [Thumbnail gallery](elements/06-gallery.md#thumbnail-gallery) | Galleries and portfolio | Element | P3 |  |
| [Time picker](elements/10-forms.md#time-field) | Forms and lead generation | Nested/attached element | P3 |  |
| [Timeline](elements/16-data.md#timeline) | Data and information | Element | P3 |  |
| [Timeline gallery](elements/06-gallery.md#timeline-gallery) | Galleries and portfolio | Element | P4 |  |
| [Toggle (content switcher)](elements/09-interactive.md#toggle) | Interactive components | Container | P3 |  |
| [Tooltip](elements/09-interactive.md#tooltip) | Interactive components | Nested/attached element | P3 |  |
| [Track list](elements/13-audio.md#track-list) | Audio and music | Element | P3 |  |
| [Track progress](elements/13-audio.md#track-progress) | Audio and music | Nested/attached element | P5 |  |
| [Transparent header](elements/08-nav.md#transparent-header) | Navigation | Section-level element | P3 |  |
| [Trust indicators](elements/17-marketing.md#trust-indicator) | Marketing and conversion | Element | P3 |  |
| [Typewriter text](elements/02-text.md#typewriter-text) | Typography and text | Element | P4 |  |
| [Vertical card](elements/07-cards.md#vertical-card) | Cards and content components | Container | P2 |  |
| [Vertical divider](elements/01-structure.md#vertical-divider) | Structure and layout | Element | P3 |  |
| [Vertical stack](elements/01-structure.md#vertical-stack) | Structure and layout | Container | P2 |  |
| [Vertical text](elements/02-text.md#vertical-text) | Typography and text | Element | P4 |  |
| [Video background with text](elements/05-video.md#video-background-with-text) | Video and motion | Element | P3 |  |
| [Video card](elements/07-cards.md#video-card) | Cards and content components | Container | P3 |  |
| [Video carousel](elements/05-video.md#video-carousel) | Video and motion | Element | P3 |  |
| [Video gallery](elements/06-gallery.md#video-gallery) | Galleries and portfolio | Element | P3 |  |
| [Video gallery item](elements/05-video.md#video-gallery-item) | Video and motion | Nested/attached element | P3 |  |
| [Video lightbox](elements/05-video.md#video-lightbox) | Video and motion | Element | P3 |  |
| [Video player](elements/05-video.md#video-player) | Video and motion | Element | P2 |  |
| [Video playlist](elements/05-video.md#video-playlist) | Video and motion | Element | P4 |  |
| [Video reveal](elements/05-video.md#video-reveal) | Video and motion | Element | P5 |  |
| [Video testimonials](elements/05-video.md#video-testimonials) | Video and motion | Element | P4 |  |
| [Video thumbnail](elements/05-video.md#video-thumbnail) | Video and motion | Element | P3 |  |
| [Video with caption](elements/05-video.md#video-with-caption) | Video and motion | Element | P3 |  |
| [Video with CTA](elements/05-video.md#video-with-cta) | Video and motion | Element | P3 |  |
| [Video with overlay](elements/05-video.md#video-with-overlay) | Video and motion | Element | P3 |  |
| [Video with poster](elements/05-video.md#video-with-poster) | Video and motion | Element | P2 |  |
| [Voice-over service](elements/11-services.md#voice-over-service) | Services and Square bookings | Element | P3 |  |
| [Volume control](elements/13-audio.md#volume-control) | Audio and music | Nested/attached element | P5 |  |
