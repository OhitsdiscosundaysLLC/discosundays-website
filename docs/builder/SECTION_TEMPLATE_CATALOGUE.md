# Section template catalogue

Generated 2026-12-07. **103 section templates** in 9 families. A section template is a pre-arranged composition of catalogue elements the owner inserts as a starting point and then edits like any other content (it is not a separate element type and is not counted in the element total). Wireframes are illustrations.

| Family | Templates |
|---|---|
| A. Hero sections | 20 |
| B. About and brand | 10 |
| C. Gallery and portfolio | 12 |
| D. Services | 11 |
| E. Artist and music | 11 |
| F. Events | 9 |
| G. Content and editorial | 11 |
| H. Marketing and conversion | 11 |
| I. Footer and navigation | 8 |
| **Total** | **103** |

Common rules for every template: inserted as a **builder section** in the page draft (never directly live); every text is a placeholder the editor flags until replaced (publishing with placeholder text is blocked); images use the owner’s media library (empty image placeholders until chosen); booking buttons resolve through the central booking configuration; templates follow the design tokens so they match the current site automatically.

## A. Hero sections

### Cinematic video hero
<a id="cinematic-video-hero"></a>

![Cinematic video hero — wireframe illustration](wireframes/sections/cinematic-video-hero.svg)

**Purpose:** Full-viewport muted background video with headline, subline and two CTAs — the brand moment.

**Element tree:** `section › background-video › inner-container › [eyebrow-text, display-typography, subheading, multi-action-button-group(primary-button→booking, outline-button)] + pause-button`

**Built from:** [Section](elements/01-structure.md#section), [Background video](elements/05-video.md#background-video), [Inner container](elements/01-structure.md#inner-container), [Eyebrow text](elements/02-text.md#eyebrow-text), [Display typography](elements/02-text.md#display-typography), [Multi-action button group](elements/03-buttons.md#multi-action-button-group), [Primary button](elements/03-buttons.md#primary-button), [Outline button](elements/03-buttons.md#outline-button), [Pause button](elements/03-buttons.md#pause-button)

**Layout variants:** Content bottom-left · Centred · With scroll cue

**Owner edits:** Video, Poster, Eyebrow, Headline, Subline, CTAs

**Responsive:** Mobile: poster replaces video when data-saver/reduced motion; headline 70% size; buttons full width.

---

### Full-width image hero
<a id="full-width-image-hero"></a>

![Full-width image hero — wireframe illustration](wireframes/sections/full-width-image-hero.svg)

**Purpose:** Large photo with overlay, headline and CTA.

**Element tree:** `section(bg image + overlay) › inner-container › [heading(H1), paragraph, primary-button]`

**Built from:** [Section](elements/01-structure.md#section), [Inner container](elements/01-structure.md#inner-container), [Primary button](elements/03-buttons.md#primary-button)

**Layout variants:** Left aligned · Centred · Bottom gradient

**Owner edits:** Image (+mobile image), Headline, Text, CTA

**Responsive:** Mobile image art direction; min-height 70svh.

---

### Split-screen hero
<a id="split-screen-hero"></a>

![Split-screen hero — wireframe illustration](wireframes/sections/split-screen-hero.svg)

**Purpose:** Image one half, message + CTAs the other half.

**Element tree:** `section › split-layout › [media: single-image | content: eyebrow, heading, rich-text, multi-action-button-group]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Single image](elements/04-images.md#single-image), [Rich text](elements/02-text.md#rich-text), [Multi-action button group](elements/03-buttons.md#multi-action-button-group)

**Layout variants:** Image right · Image left · 60/40

**Owner edits:** Image, Eyebrow, Headline, Text, CTAs

**Responsive:** Stacks, image first.

---

### Editorial typography hero
<a id="editorial-typography-hero"></a>

![Editorial typography hero — wireframe illustration](wireframes/sections/editorial-typography-hero.svg)

**Purpose:** Type-led hero with a large statement and small image accents.

**Element tree:** `section › asymmetric-columns › [large-editorial-typography | rounded-image + caption]`

**Built from:** [Section](elements/01-structure.md#section), [Asymmetric columns](elements/01-structure.md#asymmetric-columns), [Large editorial typography](elements/02-text.md#large-editorial-typography), [Rounded image](elements/04-images.md#rounded-image)

**Layout variants:** With image accent · Type only

**Owner edits:** Statement, Accent words, Image

**Responsive:** Image accent moves below text.

---

### Minimal hero
<a id="minimal-hero"></a>

![Minimal hero — wireframe illustration](wireframes/sections/minimal-hero.svg)

**Purpose:** Simple centred heading and line on white — for utility pages.

**Element tree:** `section › content-width-wrapper › [eyebrow-text, heading, subheading]`

**Built from:** [Section](elements/01-structure.md#section), [Content width wrapper](elements/01-structure.md#content-width-wrapper), [Eyebrow text](elements/02-text.md#eyebrow-text)

**Layout variants:** With breadcrumb · Plain

**Owner edits:** Eyebrow, Title, Subtitle

**Responsive:** Same.

---

### Artist hero
<a id="artist-hero"></a>

![Artist hero — wireframe illustration](wireframes/sections/artist-hero.svg)

**Purpose:** Artist name huge, portrait, genre, streaming buttons.

**Element tree:** `section › layered-hero(background, display-typography, artist cutout image) + external-platform-link ×3`

**Built from:** [Section](elements/01-structure.md#section), [Layered hero](elements/18-advanced.md#layered-hero), [Display typography](elements/02-text.md#display-typography), [External platform link](elements/14-social.md#external-platform-link)

**Layout variants:** Cut-out layered · Portrait split

**Owner edits:** Name, Portrait/cut-out, Genre, Platform links

**Responsive:** Layers simplify to stacked portrait + name.

---

### Studio hero
<a id="studio-hero"></a>

![Studio hero — wireframe illustration](wireframes/sections/studio-hero.svg)

**Purpose:** Studio photo carousel with “Book a session” CTA and key facts.

**Element tree:** `section › columns(2) › [heading, icon-list(facts), booking-button | image-carousel]`

**Built from:** [Section](elements/01-structure.md#section), [Icon list](elements/02-text.md#icon-list), [Booking button](elements/03-buttons.md#booking-button), [Image carousel](elements/04-images.md#image-carousel)

**Layout variants:** Carousel · Single image

**Owner edits:** Headline, Facts, Photos, Service to book

**Responsive:** Carousel on top.

---

### Event hero
<a id="event-hero"></a>

![Event hero — wireframe illustration](wireframes/sections/event-hero.svg)

**Purpose:** Event poster, date, venue, countdown and ticket CTA.

**Element tree:** `section(bg blur of poster) › split-layout › [event-poster | eyebrow(date), heading, location-display, countdown, primary-button(tickets)]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Event poster](elements/04-images.md#event-poster), [Location display](elements/16-data.md#location-display), [Countdown](elements/09-interactive.md#countdown), [Primary button](elements/03-buttons.md#primary-button)

**Layout variants:** Poster left · Full-bleed poster background

**Owner edits:** Event (record), Ticket link

**Responsive:** Poster first, countdown compact.

---

### Portfolio hero
<a id="portfolio-hero"></a>

![Portfolio hero — wireframe illustration](wireframes/sections/portfolio-hero.svg)

**Purpose:** Headline with a row of featured project thumbnails.

**Element tree:** `section › [heading, subheading, horizontal-overflow-container(project-card ×4)]`

**Built from:** [Section](elements/01-structure.md#section), [Horizontal overflow container](elements/01-structure.md#horizontal-overflow-container), [Project card](elements/07-cards.md#project-card)

**Layout variants:** Thumbnails row · Thumbnails grid

**Owner edits:** Headline, Projects

**Responsive:** Row swipes.

---

### Gallery hero
<a id="gallery-hero"></a>

![Gallery hero — wireframe illustration](wireframes/sections/gallery-hero.svg)

**Purpose:** Mosaic of photos with title overlay.

**Element tree:** `section › ov(image-collage) › [heading, text-button]`

**Built from:** [Section](elements/01-structure.md#section), [Image collage](elements/04-images.md#image-collage), [Text button (link with arrow)](elements/03-buttons.md#text-button)

**Layout variants:** Collage · Masonry strip

**Owner edits:** Images, Title, Link

**Responsive:** Collage → 2×2.

---

### Booking hero
<a id="booking-hero"></a>

![Booking hero — wireframe illustration](wireframes/sections/booking-hero.svg)

**Purpose:** Hero focused on booking: headline, service selector and Book button.

**Element tree:** `section › inner-container › [heading, paragraph, booking-conversion-block(service-variation-selector, booking-button), trust-indicator]`

**Built from:** [Section](elements/01-structure.md#section), [Inner container](elements/01-structure.md#inner-container), [Booking conversion block](elements/17-marketing.md#booking-conversion-block), [Service variation selector](elements/11-services.md#service-variation-selector), [Booking button](elements/03-buttons.md#booking-button), [Trust indicators](elements/17-marketing.md#trust-indicator)

**Layout variants:** Light · Image background

**Owner edits:** Headline, Services, Trust items

**Responsive:** Selector full width.

---

### Membership hero
<a id="membership-hero"></a>

![Membership hero — wireframe illustration](wireframes/sections/membership-hero.svg)

**Purpose:** Membership pitch with plan highlight and Join CTA.

**Element tree:** `section › split-layout › [eyebrow, heading, unordered-list(benefits), membership-cta-button | membership-card(highlighted)]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Bullet list](elements/02-text.md#unordered-list), [Membership CTA](elements/03-buttons.md#membership-cta-button), [Membership card](elements/07-cards.md#membership-card)

**Layout variants:** Card right · Centred

**Owner edits:** Headline, Benefits, Membership

**Responsive:** Card below.

---

### Product hero
<a id="product-hero"></a>

![Product hero — wireframe illustration](wireframes/sections/product-hero.svg)

**Purpose:** Merch launch hero with product image and Add to cart.

**Element tree:** `section › split-layout › [product-image-gallery | eyebrow(new), heading, product-pricing, add-to-cart-button]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Product image gallery](elements/12-products.md#product-image-gallery), [Product pricing](elements/12-products.md#product-pricing), [Add-to-cart button](elements/03-buttons.md#add-to-cart-button)

**Layout variants:** Image left · Lifestyle background

**Owner edits:** Product

**Responsive:** Image first.

---

### Layered image hero
<a id="layered-image-hero"></a>

![Layered image hero — wireframe illustration](wireframes/sections/layered-image-hero.svg)

**Purpose:** Overlapping images with headline.

**Element tree:** `section › columns › [heading, paragraph, primary-button | overlapping-images]`

**Built from:** [Section](elements/01-structure.md#section), [Primary button](elements/03-buttons.md#primary-button), [Overlapping images](elements/04-images.md#overlapping-images)

**Layout variants:** Two images · Three images

**Owner edits:** Images, Headline, Text, CTA

**Responsive:** Images side by side small.

---

### Collage hero
<a id="collage-hero"></a>

![Collage hero — wireframe illustration](wireframes/sections/collage-hero.svg)

**Purpose:** Scattered rotated photos around a centred headline.

**Element tree:** `section › layered-composition › [image ×5 (rotated), heading, primary-button]`

**Built from:** [Section](elements/01-structure.md#section), [Layered composition](elements/01-structure.md#layered-composition), [Primary button](elements/03-buttons.md#primary-button)

**Layout variants:** Scattered · Grid collage

**Owner edits:** Images, Headline, CTA

**Responsive:** Photos reduce to 3.

---

### Video-and-text hero
<a id="video-and-text-hero"></a>

![Video-and-text hero — wireframe illustration](wireframes/sections/video-and-text-hero.svg)

**Purpose:** Text left, playable video right (not background).

**Element tree:** `section › split-layout › [heading, rich-text, multi-action-button-group | video-with-poster]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Rich text](elements/02-text.md#rich-text), [Multi-action button group](elements/03-buttons.md#multi-action-button-group), [Video with poster](elements/05-video.md#video-with-poster)

**Layout variants:** Video right · Video left

**Owner edits:** Headline, Text, Video

**Responsive:** Video below text.

---

### Large typography hero
<a id="large-typography-hero"></a>

![Large typography hero — wireframe illustration](wireframes/sections/large-typography-hero.svg)

**Purpose:** Giant headline filling the width, small CTA below.

**Element tree:** `section › [display-typography, subheading, text-button]`

**Built from:** [Section](elements/01-structure.md#section), [Display typography](elements/02-text.md#display-typography), [Text button (link with arrow)](elements/03-buttons.md#text-button)

**Layout variants:** Outlined word · Gradient word · Plain

**Owner edits:** Headline, Styled word, Subline, Link

**Responsive:** Fluid type.

---

### Asymmetric hero
<a id="asymmetric-hero"></a>

![Asymmetric hero — wireframe illustration](wireframes/sections/asymmetric-hero.svg)

**Purpose:** Off-grid composition: tall image offset, text block overlapping its edge.

**Element tree:** `section › overlapping-layout › [portrait-image | floating-card(eyebrow, heading, button)]`

**Built from:** [Section](elements/01-structure.md#section), [Overlapping layout](elements/01-structure.md#overlapping-layout), [Portrait image](elements/04-images.md#portrait-image), [Floating card](elements/07-cards.md#floating-card)

**Layout variants:** Card right · Card left

**Owner edits:** Image, Headline, CTA

**Responsive:** Overlap removed.

---

### Multi-column hero
<a id="multi-column-hero"></a>

![Multi-column hero — wireframe illustration](wireframes/sections/multi-column-hero.svg)

**Purpose:** Headline on top, three service entry columns below.

**Element tree:** `section › [heading, grid-container(3) › image-with-title-overlay ×3]`

**Built from:** [Section](elements/01-structure.md#section), [Grid container](elements/01-structure.md#grid-container), [Image with title overlay](elements/04-images.md#image-with-title-overlay)

**Layout variants:** 3 columns · 4 columns

**Owner edits:** Headline, Tiles

**Responsive:** Tiles stack.

---

### Background animation hero
<a id="background-animation-hero"></a>

![Background animation hero — wireframe illustration](wireframes/sections/background-animation-hero.svg)

**Purpose:** Headline over a gradient mesh or particle background.

**Element tree:** `section › background-wrapper(gradient-mesh | particle-background) › [display-typography, subheading, multi-action-button-group]`

**Built from:** [Section](elements/01-structure.md#section), [Background wrapper](elements/01-structure.md#background-wrapper), [Gradient mesh](elements/18-advanced.md#gradient-mesh), [Particle background](elements/18-advanced.md#particle-background), [Display typography](elements/02-text.md#display-typography), [Multi-action button group](elements/03-buttons.md#multi-action-button-group)

**Layout variants:** Gradient mesh · Particles · Pattern

**Owner edits:** Headline, Subline, CTAs, Colours

**Responsive:** Particles off on mobile.

---

## B. About and brand

### About introduction
<a id="about-introduction"></a>

![About introduction — wireframe illustration](wireframes/sections/about-introduction.svg)

**Purpose:** Who Disco Sundays is, in a heading, paragraphs and a photo.

**Element tree:** `section › split-layout › [eyebrow, heading, rich-text, text-button | single-image]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Rich text](elements/02-text.md#rich-text), [Text button (link with arrow)](elements/03-buttons.md#text-button), [Single image](elements/04-images.md#single-image)

**Layout variants:** Image right · Image left · Full-width text

**Owner edits:** Heading, Text, Image

**Responsive:** Stacked.

---

### Brand story
<a id="brand-story"></a>

![Brand story — wireframe illustration](wireframes/sections/brand-story.svg)

**Purpose:** Narrative with pull quote and image breaks.

**Element tree:** `section › content-width-wrapper › [heading, drop-cap, pull-quote, rich-text-with-media]`

**Built from:** [Section](elements/01-structure.md#section), [Content width wrapper](elements/01-structure.md#content-width-wrapper), [Drop cap](elements/02-text.md#drop-cap), [Pull quote](elements/02-text.md#pull-quote), [Rich text with media](elements/02-text.md#rich-text-with-media)

**Layout variants:** Single column · With side images

**Owner edits:** Story, Quote, Images

**Responsive:** Same.

---

### Mission and values
<a id="mission-values"></a>

![Mission and values — wireframe illustration](wireframes/sections/mission-values.svg)

**Purpose:** Mission statement + values as icon cards.

**Element tree:** `section › [large-editorial-typography(mission), grid-container(3) › feature-card ×3–6]`

**Built from:** [Section](elements/01-structure.md#section), [Large editorial typography](elements/02-text.md#large-editorial-typography), [Grid container](elements/01-structure.md#grid-container), [Feature card](elements/07-cards.md#feature-card)

**Layout variants:** 3 values · 6 values · List

**Owner edits:** Mission, Values

**Responsive:** Grid 1 column.

---

### Creative philosophy
<a id="creative-philosophy"></a>

![Creative philosophy — wireframe illustration](wireframes/sections/creative-philosophy.svg)

**Purpose:** Text reveal statement with supporting image collage.

**Element tree:** `section › [text-reveal, image-collage]`

**Built from:** [Section](elements/01-structure.md#section), [Text reveal](elements/02-text.md#text-reveal), [Image collage](elements/04-images.md#image-collage)

**Layout variants:** Reveal + collage · Statement only

**Owner edits:** Statement, Images

**Responsive:** Same.

---

### Team introduction
<a id="team-introduction"></a>

![Team introduction — wireframe illustration](wireframes/sections/team-introduction.svg)

**Purpose:** Heading + team member cards.

**Element tree:** `section › [heading, paragraph, grid-container(4) › team-member-card ×n]`

**Built from:** [Section](elements/01-structure.md#section), [Grid container](elements/01-structure.md#grid-container), [Team member card](elements/07-cards.md#team-member-card)

**Layout variants:** Circular photos · Portrait cards

**Owner edits:** Heading, Members

**Responsive:** 2 then 1 column.

---

### Founder introduction
<a id="founder-introduction"></a>

![Founder introduction — wireframe illustration](wireframes/sections/founder-introduction.svg)

**Purpose:** Founder portrait, quote and story with signature.

**Element tree:** `section › split-layout › [portrait-image | eyebrow, heading, blockquote, rich-text, svg-graphic(signature)]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Portrait image](elements/04-images.md#portrait-image), [Rich text](elements/02-text.md#rich-text), [SVG graphic](elements/18-advanced.md#svg-graphic)

**Layout variants:** Portrait left · Overlapping

**Owner edits:** Portrait, Name, Quote, Story

**Responsive:** Portrait first.

---

### Studio introduction
<a id="studio-introduction"></a>

![Studio introduction — wireframe illustration](wireframes/sections/studio-introduction.svg)

**Purpose:** Studio facilities: photos, gear list and Book CTA.

**Element tree:** `section › columns › [heading, icon-list(gear), booking-cta | studio-portfolio-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Icon list](elements/02-text.md#icon-list), [Booking CTA](elements/11-services.md#booking-cta), [Studio portfolio gallery](elements/06-gallery.md#studio-portfolio-gallery)

**Layout variants:** Gallery right · Tabs per room

**Owner edits:** Heading, Gear, Photos, Service

**Responsive:** Gallery below.

---

### Company history
<a id="company-history"></a>

![Company history — wireframe illustration](wireframes/sections/company-history.svg)

**Purpose:** Milestones on a timeline.

**Element tree:** `section › [heading, timeline | interactive-timeline]`

**Built from:** [Section](elements/01-structure.md#section), [Timeline](elements/16-data.md#timeline), [Interactive timeline](elements/09-interactive.md#interactive-timeline)

**Layout variants:** Vertical timeline · Interactive horizontal

**Owner edits:** Milestones

**Responsive:** Vertical on mobile.

---

### Brand identity
<a id="brand-identity"></a>

![Brand identity — wireframe illustration](wireframes/sections/brand-identity.svg)

**Purpose:** Logo, colours and assets for press (brand kit).

**Element tree:** `section › [heading, logo-image ×2, data-table(colours), download-offer(brand kit)]`

**Built from:** [Section](elements/01-structure.md#section), [Logo image](elements/04-images.md#logo-image), [Data table](elements/16-data.md#data-table), [Download offer](elements/17-marketing.md#download-offer)

**Layout variants:** With colour swatches · Logos only

**Owner edits:** Logos, Colours, Kit file

**Responsive:** Stacked.

---

### Partner introduction
<a id="partner-introduction"></a>

![Partner introduction — wireframe illustration](wireframes/sections/partner-introduction.svg)

**Purpose:** Intro to partners with logo grid.

**Element tree:** `section › [heading, paragraph, partner-showcase]`

**Built from:** [Section](elements/01-structure.md#section), [Partner showcase](elements/14-social.md#partner-showcase)

**Layout variants:** Grid · Strip

**Owner edits:** Heading, Partners

**Responsive:** 2 columns.

---

## C. Gallery and portfolio

### Featured portfolio
<a id="featured-portfolio"></a>

![Featured portfolio — wireframe illustration](wireframes/sections/featured-portfolio.svg)

**Purpose:** Heading + featured project showcase + “See all”.

**Element tree:** `section › [heading, project-showcase-gallery, text-button]`

**Built from:** [Section](elements/01-structure.md#section), [Project showcase gallery](elements/06-gallery.md#project-showcase-gallery), [Text button (link with arrow)](elements/03-buttons.md#text-button)

**Layout variants:** 2 large · 3 cards

**Owner edits:** Heading, Projects

**Responsive:** 1 column.

---

### Masonry portfolio
<a id="masonry-portfolio"></a>

![Masonry portfolio — wireframe illustration](wireframes/sections/masonry-portfolio.svg)

**Purpose:** Filterable masonry of work.

**Element tree:** `section › [heading, filter-controls, masonry-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Filter controls](elements/09-interactive.md#filter-controls), [Masonry gallery](elements/06-gallery.md#masonry-gallery)

**Layout variants:** With filters · Plain

**Owner edits:** Heading, Collection

**Responsive:** 2/1 columns.

---

### Editorial portfolio
<a id="editorial-portfolio"></a>

![Editorial portfolio — wireframe illustration](wireframes/sections/editorial-portfolio.svg)

**Purpose:** Editorial gallery with story text.

**Element tree:** `section › [eyebrow, heading, editorial-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Editorial gallery](elements/06-gallery.md#editorial-gallery)

**Layout variants:** Pattern A · Pattern B

**Owner edits:** Heading, Collection

**Responsive:** Single column.

---

### Artist portfolio
<a id="artist-portfolio-section"></a>

![Artist portfolio — wireframe illustration](wireframes/sections/artist-portfolio-section.svg)

**Purpose:** Roster grid with filter by genre.

**Element tree:** `section › [heading, filter-controls, artist-portfolio-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Filter controls](elements/09-interactive.md#filter-controls), [Artist portfolio gallery](elements/06-gallery.md#artist-portfolio-gallery)

**Layout variants:** Overlay names · Names below

**Owner edits:** Heading, Artists

**Responsive:** 2 columns.

---

### Event recap
<a id="event-recap"></a>

![Event recap — wireframe illustration](wireframes/sections/event-recap.svg)

**Purpose:** Event title/date, highlight video and photo gallery.

**Element tree:** `section › [heading, article-metadata(date, venue), video-with-poster, mixed-media-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Article metadata](elements/15-blog.md#article-metadata), [Video with poster](elements/05-video.md#video-with-poster), [Mixed image/video gallery](elements/06-gallery.md#mixed-media-gallery)

**Layout variants:** Video first · Photos only

**Owner edits:** Event, Video, Photos

**Responsive:** Stacked.

---

### Studio gallery
<a id="studio-gallery-section"></a>

![Studio gallery — wireframe illustration](wireframes/sections/studio-gallery-section.svg)

**Purpose:** Rooms and gear gallery with room tabs.

**Element tree:** `section › [heading, tabs › studio-portfolio-gallery per room]`

**Built from:** [Section](elements/01-structure.md#section), [Tabs](elements/09-interactive.md#tabs), [Studio portfolio gallery](elements/06-gallery.md#studio-portfolio-gallery)

**Layout variants:** Tabs · Categorized

**Owner edits:** Rooms, Photos

**Responsive:** Tabs → accordion.

---

### Project gallery
<a id="project-gallery-section"></a>

![Project gallery — wireframe illustration](wireframes/sections/project-gallery-section.svg)

**Purpose:** Grid of project cards with paginated list.

**Element tree:** `section › [heading, grid-container › project-card ×n, pagination]`

**Built from:** [Section](elements/01-structure.md#section), [Grid container](elements/01-structure.md#grid-container), [Project card](elements/07-cards.md#project-card)

**Layout variants:** Grid · List

**Owner edits:** Projects

**Responsive:** 1 column.

---

### Album artwork showcase
<a id="album-artwork-showcase"></a>

![Album artwork showcase — wireframe illustration](wireframes/sections/album-artwork-showcase.svg)

**Purpose:** Release covers with vinyl hover and streaming links.

**Element tree:** `section › [heading, album-artwork-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Album artwork gallery](elements/06-gallery.md#album-artwork-gallery)

**Layout variants:** Grid · Coverflow (card-stack-gallery)

**Owner edits:** Releases

**Responsive:** 2 columns.

---

### Photography showcase
<a id="photography-showcase"></a>

![Photography showcase — wireframe illustration](wireframes/sections/photography-showcase.svg)

**Purpose:** Justified gallery with photographer credits.

**Element tree:** `section › [heading, justified-gallery, image-with-credits in lightbox]`

**Built from:** [Section](elements/01-structure.md#section), [Justified gallery](elements/06-gallery.md#justified-gallery), [Image with credits](elements/04-images.md#image-with-credits)

**Layout variants:** Justified · Photography portfolio

**Owner edits:** Collection, Credits

**Responsive:** Row height smaller.

---

### Mixed media gallery
<a id="mixed-media-gallery-section"></a>

![Mixed media gallery — wireframe illustration](wireframes/sections/mixed-media-gallery-section.svg)

**Purpose:** Photos and clips together with filters (Photos / Videos).

**Element tree:** `section › [heading, filter-controls, mixed-media-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Filter controls](elements/09-interactive.md#filter-controls), [Mixed image/video gallery](elements/06-gallery.md#mixed-media-gallery)

**Layout variants:** Grid · Masonry

**Owner edits:** Collection

**Responsive:** 2 columns.

---

### Featured project
<a id="featured-project"></a>

![Featured project — wireframe illustration](wireframes/sections/featured-project.svg)

**Purpose:** One project: hero image, story, credits, gallery.

**Element tree:** `section › [image-with-title-overlay, columns › [rich-text | data-table(credits)], featured-image-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Image with title overlay](elements/04-images.md#image-with-title-overlay), [Rich text](elements/02-text.md#rich-text), [Data table](elements/16-data.md#data-table), [Featured-image gallery](elements/06-gallery.md#featured-image-gallery)

**Layout variants:** Story + credits · Gallery-first

**Owner edits:** Project

**Responsive:** Stacked.

---

### Case study showcase
<a id="case-study-showcase"></a>

![Case study showcase — wireframe illustration](wireframes/sections/case-study-showcase.svg)

**Purpose:** Challenge → approach → result layout with before/after.

**Element tree:** `section › [heading, process-steps(challenge/approach/result), before-and-after-image, testimonial-card]`

**Built from:** [Section](elements/01-structure.md#section), [Process steps](elements/16-data.md#process-steps), [Before-and-after slider](elements/04-images.md#before-and-after-image), [Testimonial card](elements/07-cards.md#testimonial-card)

**Layout variants:** With audio before/after · Image before/after

**Owner edits:** Project details, Before/after, Quote

**Responsive:** Stacked.

---

## D. Services

### Service overview
<a id="service-overview"></a>

![Service overview — wireframe illustration](wireframes/sections/service-overview.svg)

**Purpose:** Intro + service grid of all bookable services.

**Element tree:** `section › [heading, paragraph, service-grid]`

**Built from:** [Section](elements/01-structure.md#section), [Service grid](elements/11-services.md#service-grid)

**Layout variants:** 3 columns · 4 columns · List

**Owner edits:** Heading, Services

**Responsive:** 2/1 columns.

---

### Service grid
<a id="service-grid-section"></a>

![Service grid — wireframe illustration](wireframes/sections/service-grid-section.svg)

**Purpose:** Services grouped by category with category intro.

**Element tree:** `section › [service-category ×n]`

**Built from:** [Section](elements/01-structure.md#section), [Service category](elements/11-services.md#service-category)

**Layout variants:** By category · Flat

**Owner edits:** Categories

**Responsive:** Stacked groups.

---

### Featured service
<a id="featured-service-section"></a>

![Featured service — wireframe illustration](wireframes/sections/featured-service-section.svg)

**Purpose:** One service highlighted with features and Book.

**Element tree:** `section › featured-service + service-feature-list + booking-information-panel`

**Built from:** [Section](elements/01-structure.md#section), [Featured service](elements/11-services.md#featured-service), [Service feature list](elements/11-services.md#service-feature-list), [Booking information panel](elements/11-services.md#booking-information-panel)

**Layout variants:** Image left · Image right

**Owner edits:** Service

**Responsive:** Stacked.

---

### Service categories
<a id="service-categories"></a>

![Service categories — wireframe illustration](wireframes/sections/service-categories.svg)

**Purpose:** Category tiles linking to filtered service lists.

**Element tree:** `section › [heading, grid-container › image-with-title-overlay(category) ×n]`

**Built from:** [Section](elements/01-structure.md#section), [Grid container](elements/01-structure.md#grid-container), [Image with title overlay](elements/04-images.md#image-with-title-overlay)

**Layout variants:** Tiles · Icon cards

**Owner edits:** Categories

**Responsive:** 2 columns.

---

### Service comparison
<a id="service-comparison-section"></a>

![Service comparison — wireframe illustration](wireframes/sections/service-comparison-section.svg)

**Purpose:** Compare services in a table with Book per column.

**Element tree:** `section › [heading, service-comparison]`

**Built from:** [Section](elements/01-structure.md#section), [Service comparison](elements/11-services.md#service-comparison)

**Layout variants:** Table · Interactive comparison

**Owner edits:** Services, Rows

**Responsive:** Stacked cards.

---

### Service detail
<a id="service-detail-section"></a>

![Service detail — wireframe illustration](wireframes/sections/service-detail-section.svg)

**Purpose:** Complete service presentation (gallery, options, price, Book, FAQ).

**Element tree:** `section › [service-detail, service-feature-list, service-faq, related-services]`

**Built from:** [Section](elements/01-structure.md#section), [Service detail](elements/11-services.md#service-detail), [Service feature list](elements/11-services.md#service-feature-list), [Service FAQ](elements/11-services.md#service-faq), [Related services](elements/11-services.md#related-services)

**Layout variants:** Gallery left · Gallery top

**Owner edits:** Service

**Responsive:** Stacked.

---

### Booking showcase
<a id="booking-showcase"></a>

![Booking showcase — wireframe illustration](wireframes/sections/booking-showcase.svg)

**Purpose:** How booking works + booking block.

**Element tree:** `section › [heading, process-steps(choose/book/session), booking-conversion-block]`

**Built from:** [Section](elements/01-structure.md#section), [Process steps](elements/16-data.md#process-steps), [Booking conversion block](elements/17-marketing.md#booking-conversion-block)

**Layout variants:** Steps + selector · Steps + cards

**Owner edits:** Steps, Services

**Responsive:** Stacked.

---

### Service pricing
<a id="service-pricing-section"></a>

![Service pricing — wireframe illustration](wireframes/sections/service-pricing-section.svg)

**Purpose:** Pricing table of packages bound to services.

**Element tree:** `section › [heading, toggle(optional), pricing-table › pricing-card(linked service) ×3]`

**Built from:** [Section](elements/01-structure.md#section), [Pricing table](elements/16-data.md#pricing-table), [Pricing card](elements/07-cards.md#pricing-card)

**Layout variants:** 3 cards · Table

**Owner edits:** Packages

**Responsive:** Swipe row.

---

### Studio packages
<a id="studio-packages"></a>

![Studio packages — wireframe illustration](wireframes/sections/studio-packages.svg)

**Purpose:** Recording/Mixing/Mastering package cards together.

**Element tree:** `section › [heading, grid-container › recording-package, mixing-package, mastering-package]`

**Built from:** [Section](elements/01-structure.md#section), [Grid container](elements/01-structure.md#grid-container), [Recording package](elements/11-services.md#recording-package), [Mixing package](elements/11-services.md#mixing-package), [Mastering package](elements/11-services.md#mastering-package)

**Layout variants:** 3 packages · + podcast

**Owner edits:** Packages

**Responsive:** Stacked.

---

### Membership comparison
<a id="membership-comparison-section"></a>

![Membership comparison — wireframe illustration](wireframes/sections/membership-comparison-section.svg)

**Purpose:** Compare memberships and join.

**Element tree:** `section › [heading, membership-comparison, faq-accordion]`

**Built from:** [Section](elements/01-structure.md#section), [Membership comparison](elements/11-services.md#membership-comparison), [FAQ accordion](elements/09-interactive.md#faq-accordion)

**Layout variants:** Cards + matrix · Cards only

**Owner edits:** Memberships, FAQs

**Responsive:** Stacked.

---

### Related services
<a id="related-services-section"></a>

![Related services — wireframe illustration](wireframes/sections/related-services-section.svg)

**Purpose:** “You may also like” row of services.

**Element tree:** `section › related-services`

**Built from:** [Section](elements/01-structure.md#section), [Related services](elements/11-services.md#related-services)

**Layout variants:** Cards · Compact list

**Owner edits:** Source

**Responsive:** Swipe row.

---

## E. Artist and music

### Artist spotlight
<a id="artist-spotlight"></a>

![Artist spotlight — wireframe illustration](wireframes/sections/artist-spotlight.svg)

**Purpose:** One artist: portrait, bio, featured track, links.

**Element tree:** `section › split-layout › [artist-portrait | eyebrow, heading, rich-text, featured-track, social-icon-group]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Artist portrait](elements/04-images.md#artist-portrait), [Rich text](elements/02-text.md#rich-text), [Featured track](elements/13-audio.md#featured-track), [Social icon group](elements/14-social.md#social-icon-group)

**Layout variants:** Portrait left · Layered

**Owner edits:** Artist, Track

**Responsive:** Stacked.

---

### Artist directory
<a id="artist-directory"></a>

![Artist directory — wireframe illustration](wireframes/sections/artist-directory.svg)

**Purpose:** Searchable roster of artists.

**Element tree:** `section › [heading, search-field, filter-controls(genre), artist-portfolio-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Search field](elements/09-interactive.md#search-field), [Filter controls](elements/09-interactive.md#filter-controls), [Artist portfolio gallery](elements/06-gallery.md#artist-portfolio-gallery)

**Layout variants:** Grid · Hover-reveal list

**Owner edits:** Artists

**Responsive:** 2 columns.

---

### Artist profile
<a id="artist-profile"></a>

![Artist profile — wireframe illustration](wireframes/sections/artist-profile.svg)

**Purpose:** Full artist page body: header, bio, discography, videos, press.

**Element tree:** `section › [artist-hero(compact), tabs(About/Music/Videos/Press) › rich-text | artist-discography | video-gallery | logo-wall]`

**Built from:** [Section](elements/01-structure.md#section), [Tabs](elements/09-interactive.md#tabs), [Rich text](elements/02-text.md#rich-text), [Artist discography](elements/13-audio.md#artist-discography), [Video gallery](elements/06-gallery.md#video-gallery), [Logo wall](elements/17-marketing.md#logo-wall)

**Layout variants:** Tabs · Long scroll

**Owner edits:** Artist record

**Responsive:** Tabs → accordion.

---

### Discography
<a id="discography"></a>

![Discography — wireframe illustration](wireframes/sections/discography.svg)

**Purpose:** Releases by year.

**Element tree:** `section › [heading, artist-discography]`

**Built from:** [Section](elements/01-structure.md#section), [Artist discography](elements/13-audio.md#artist-discography)

**Layout variants:** Grid · List with tracklists

**Owner edits:** Artist

**Responsive:** 2 columns.

---

### Album showcase
<a id="album-showcase"></a>

![Album showcase — wireframe illustration](wireframes/sections/album-showcase.svg)

**Purpose:** One album with player, tracklist and credits.

**Element tree:** `section › [album-player, data-table(credits), external-platform-link ×n]`

**Built from:** [Section](elements/01-structure.md#section), [Album player](elements/13-audio.md#album-player), [Data table](elements/16-data.md#data-table), [External platform link](elements/14-social.md#external-platform-link)

**Layout variants:** Player right · Centred

**Owner edits:** Release

**Responsive:** Stacked.

---

### Featured release
<a id="featured-release"></a>

![Featured release — wireframe illustration](wireframes/sections/featured-release.svg)

**Purpose:** New release promo with cover, pre-save/stream CTAs, countdown if upcoming.

**Element tree:** `section › split-layout › [album-artwork | eyebrow(“Out now”), heading, countdown?, multi-action-button-group(platform links)]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Album artwork](elements/04-images.md#album-artwork), [Countdown](elements/09-interactive.md#countdown), [Multi-action button group](elements/03-buttons.md#multi-action-button-group)

**Layout variants:** Out now · Coming soon (countdown)

**Owner edits:** Release, Links, Release date

**Responsive:** Stacked.

---

### Music player section
<a id="music-player-section"></a>

![Music player section — wireframe illustration](wireframes/sections/music-player-section.svg)

**Purpose:** Playlist player for label tracks.

**Element tree:** `section › [heading, music-playlist]`

**Built from:** [Section](elements/01-structure.md#section), [Music playlist](elements/13-audio.md#music-playlist)

**Layout variants:** Dark player · Light player

**Owner edits:** Tracks

**Responsive:** Compact.

---

### Playlist showcase
<a id="playlist-showcase"></a>

![Playlist showcase — wireframe illustration](wireframes/sections/playlist-showcase.svg)

**Purpose:** Curated playlists carousel.

**Element tree:** `section › [heading, audio-playlist-carousel]`

**Built from:** [Section](elements/01-structure.md#section), [Audio playlist carousel](elements/13-audio.md#audio-playlist-carousel)

**Layout variants:** Carousel · Grid of playlist cards

**Owner edits:** Playlists

**Responsive:** Swipe.

---

### Podcast showcase
<a id="podcast-showcase"></a>

![Podcast showcase — wireframe illustration](wireframes/sections/podcast-showcase.svg)

**Purpose:** Latest episodes with player and subscribe links.

**Element tree:** `section › [heading, podcast-player(latest), grid › podcast-card ×3, external-platform-link ×3]`

**Built from:** [Section](elements/01-structure.md#section), [Podcast player](elements/13-audio.md#podcast-player), [Podcast card](elements/07-cards.md#podcast-card), [External platform link](elements/14-social.md#external-platform-link)

**Layout variants:** Latest + list · Grid

**Owner edits:** Episodes, Links

**Responsive:** Stacked.

---

### Radio section
<a id="radio-section"></a>

![Radio section — wireframe illustration](wireframes/sections/radio-section.svg)

**Purpose:** Live stream player with schedule.

**Element tree:** `section › [radio-player, schedule]`

**Built from:** [Section](elements/01-structure.md#section), [Radio player (live stream)](elements/13-audio.md#radio-player), [Schedule](elements/16-data.md#schedule)

**Layout variants:** Player + schedule · Player only

**Owner edits:** Stream, Schedule

**Responsive:** Stacked.

---

### Artist development
<a id="artist-development-section"></a>

![Artist development — wireframe illustration](wireframes/sections/artist-development-section.svg)

**Purpose:** Programme overview with steps and CTA.

**Element tree:** `section › artist-development-program`

**Built from:** [Section](elements/01-structure.md#section), [Artist Development Program](elements/11-services.md#artist-development-program)

**Layout variants:** Steps · Cards

**Owner edits:** Programme content

**Responsive:** Stacked.

---

## F. Events

### Upcoming events
<a id="upcoming-events"></a>

![Upcoming events — wireframe illustration](wireframes/sections/upcoming-events.svg)

**Purpose:** List of upcoming events (auto-hides past).

**Element tree:** `section › [heading, dynamic-content-list(events) › event-card]`

**Built from:** [Section](elements/01-structure.md#section), [Dynamic content list](elements/15-blog.md#dynamic-content-list), [Event card](elements/07-cards.md#event-card)

**Layout variants:** List · Poster grid

**Owner edits:** Heading, Events source

**Responsive:** Stacked.

---

### Featured event
<a id="featured-event"></a>

![Featured event — wireframe illustration](wireframes/sections/featured-event.svg)

**Purpose:** One event with poster, details and tickets.

**Element tree:** `section › event-promotion`

**Built from:** [Section](elements/01-structure.md#section), [Event promotion](elements/17-marketing.md#event-promotion)

**Layout variants:** Poster left · Background poster

**Owner edits:** Event

**Responsive:** Stacked.

---

### Event calendar
<a id="event-calendar-section"></a>

![Event calendar — wireframe illustration](wireframes/sections/event-calendar-section.svg)

**Purpose:** Calendar + list toggle.

**Element tree:** `section › [heading, event-calendar]`

**Built from:** [Section](elements/01-structure.md#section), [Event calendar](elements/16-data.md#event-calendar)

**Layout variants:** Month · List

**Owner edits:** Events

**Responsive:** List view.

---

### Event gallery
<a id="event-gallery-section"></a>

![Event gallery — wireframe illustration](wireframes/sections/event-gallery-section.svg)

**Purpose:** Photos from a past event.

**Element tree:** `section › event-gallery`

**Built from:** [Section](elements/01-structure.md#section), [Event gallery](elements/06-gallery.md#event-gallery)

**Layout variants:** Masonry · Grid

**Owner edits:** Event, Photos

**Responsive:** 2 columns.

---

### Past events
<a id="past-events"></a>

![Past events — wireframe illustration](wireframes/sections/past-events.svg)

**Purpose:** Archive of past events by year.

**Element tree:** `section › [heading, tabs(year) › album-collection]`

**Built from:** [Section](elements/01-structure.md#section), [Tabs](elements/09-interactive.md#tabs), [Album collection](elements/06-gallery.md#album-collection)

**Layout variants:** By year · Grid

**Owner edits:** Events

**Responsive:** Accordion.

---

### Event details
<a id="event-details"></a>

![Event details — wireframe illustration](wireframes/sections/event-details.svg)

**Purpose:** Date/time/venue/map/line-up/tickets block.

**Element tree:** `section › columns › [icon-list(date, time, venue), schedule(lineup) | location-card, primary-button(tickets)]`

**Built from:** [Section](elements/01-structure.md#section), [Icon list](elements/02-text.md#icon-list), [Schedule](elements/16-data.md#schedule), [Location card](elements/07-cards.md#location-card), [Primary button](elements/03-buttons.md#primary-button)

**Layout variants:** Two columns · Stacked

**Owner edits:** Event

**Responsive:** Stacked.

---

### Event registration
<a id="event-registration"></a>

![Event registration — wireframe illustration](wireframes/sections/event-registration.svg)

**Purpose:** Registration/RSVP form with capacity.

**Element tree:** `section › split-layout › [event-card | registration-form]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Event card](elements/07-cards.md#event-card), [Registration form](elements/10-forms.md#registration-form)

**Layout variants:** Form right · Form below

**Owner edits:** Event, Form

**Responsive:** Stacked.

---

### Event sponsors
<a id="event-sponsors"></a>

![Event sponsors — wireframe illustration](wireframes/sections/event-sponsors.svg)

**Purpose:** Sponsors by tier.

**Element tree:** `section › [heading, sponsor-card grid by tier]`

**Built from:** [Section](elements/01-structure.md#section), [Sponsor card](elements/07-cards.md#sponsor-card)

**Layout variants:** Tiers · Logo wall

**Owner edits:** Sponsors

**Responsive:** 2 columns.

---

### Event recap (story)
<a id="event-recap-section"></a>

![Event recap (story) — wireframe illustration](wireframes/sections/event-recap-section.svg)

**Purpose:** Story of an event with quotes, photos, video.

**Element tree:** `section › [heading, storytelling-gallery, video-player, testimonial-section]`

**Built from:** [Section](elements/01-structure.md#section), [Storytelling gallery](elements/06-gallery.md#storytelling-gallery), [Video player](elements/05-video.md#video-player), [Testimonials](elements/17-marketing.md#testimonial-section)

**Layout variants:** Story · Highlights

**Owner edits:** Content

**Responsive:** Stacked.

---

## G. Content and editorial

### Rich editorial section
<a id="rich-editorial-section"></a>

![Rich editorial section — wireframe illustration](wireframes/sections/rich-editorial-section.svg)

**Purpose:** Long-form text with media and pull quotes.

**Element tree:** `section › content-width-wrapper › [heading, rich-text-with-media, pull-quote]`

**Built from:** [Section](elements/01-structure.md#section), [Content width wrapper](elements/01-structure.md#content-width-wrapper), [Rich text with media](elements/02-text.md#rich-text-with-media), [Pull quote](elements/02-text.md#pull-quote)

**Layout variants:** Centred column · With sidebar TOC

**Owner edits:** Content

**Responsive:** Same.

---

### Image-and-text split
<a id="image-and-text-split"></a>

![Image-and-text split — wireframe illustration](wireframes/sections/image-and-text-split.svg)

**Purpose:** Classic image beside text.

**Element tree:** `section › split-layout › [single-image | heading, rich-text, button]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Single image](elements/04-images.md#single-image), [Rich text](elements/02-text.md#rich-text)

**Layout variants:** Image left · Image right · Text-and-image (reversed)

**Owner edits:** Image, Heading, Text, Button

**Responsive:** Stacked.

---

### Full-width story
<a id="full-width-story"></a>

![Full-width story — wireframe illustration](wireframes/sections/full-width-story.svg)

**Purpose:** Full-bleed image followed by centred text.

**Element tree:** `section › [full-bleed-image, content-width-wrapper › rich-text]`

**Built from:** [Section](elements/01-structure.md#section), [Full-bleed image](elements/04-images.md#full-bleed-image), [Content width wrapper](elements/01-structure.md#content-width-wrapper), [Rich text](elements/02-text.md#rich-text)

**Layout variants:** Image then text · Text over image

**Owner edits:** Image, Text

**Responsive:** Same.

---

### Multi-column content
<a id="multi-column-content"></a>

![Multi-column content — wireframe illustration](wireframes/sections/multi-column-content.svg)

**Purpose:** Two, three or four text columns.

**Element tree:** `section › columns(2–4) › [heading, rich-text] ×n`

**Built from:** [Section](elements/01-structure.md#section), [Rich text](elements/02-text.md#rich-text)

**Layout variants:** Two-column · Three-column · Four-column

**Owner edits:** Columns

**Responsive:** Stacked.

---

### Quote section
<a id="quote-section"></a>

![Quote section — wireframe illustration](wireframes/sections/quote-section.svg)

**Purpose:** One big quote centred.

**Element tree:** `section › [pull-quote(large), circular-image + caption]`

**Built from:** [Section](elements/01-structure.md#section), [Pull quote](elements/02-text.md#pull-quote), [Circular image](elements/04-images.md#circular-image)

**Layout variants:** With photo · Text only

**Owner edits:** Quote, Person

**Responsive:** Same.

---

### Timeline story
<a id="timeline-story"></a>

![Timeline story — wireframe illustration](wireframes/sections/timeline-story.svg)

**Purpose:** Story told along a timeline with images.

**Element tree:** `section › [heading, timeline-gallery]`

**Built from:** [Section](elements/01-structure.md#section), [Timeline gallery](elements/06-gallery.md#timeline-gallery)

**Layout variants:** Alternating · Single side

**Owner edits:** Milestones

**Responsive:** Single side.

---

### Process section
<a id="process-section"></a>

![Process section — wireframe illustration](wireframes/sections/process-section.svg)

**Purpose:** How it works in steps.

**Element tree:** `section › [heading, process-steps, text-button]`

**Built from:** [Section](elements/01-structure.md#section), [Process steps](elements/16-data.md#process-steps), [Text button (link with arrow)](elements/03-buttons.md#text-button)

**Layout variants:** Horizontal · Vertical

**Owner edits:** Steps

**Responsive:** Vertical.

---

### FAQ section
<a id="faq-section"></a>

![FAQ section — wireframe illustration](wireframes/sections/faq-section.svg)

**Purpose:** FAQ accordion with heading and contact link.

**Element tree:** `section › [heading, faq-accordion, inline-cta]`

**Built from:** [Section](elements/01-structure.md#section), [FAQ accordion](elements/09-interactive.md#faq-accordion), [Inline CTA](elements/17-marketing.md#inline-cta)

**Layout variants:** One column · Two columns

**Owner edits:** FAQs

**Responsive:** One column.

---

### Testimonial section
<a id="testimonial-section-template"></a>

![Testimonial section — wireframe illustration](wireframes/sections/testimonial-section-template.svg)

**Purpose:** Testimonials carousel/grid with heading.

**Element tree:** `section › [heading, testimonial-section]`

**Built from:** [Section](elements/01-structure.md#section), [Testimonials](elements/17-marketing.md#testimonial-section)

**Layout variants:** Carousel · Grid · Single large

**Owner edits:** Testimonials

**Responsive:** Carousel.

---

### Blog showcase
<a id="blog-showcase"></a>

![Blog showcase — wireframe illustration](wireframes/sections/blog-showcase.svg)

**Purpose:** Featured article + latest posts.

**Element tree:** `section › columns › [featured-article | latest-posts]`

**Built from:** [Section](elements/01-structure.md#section), [Featured article](elements/15-blog.md#featured-article), [Latest posts](elements/15-blog.md#latest-posts)

**Layout variants:** Featured + list · Grid

**Owner edits:** Articles

**Responsive:** Stacked.

---

### Latest articles
<a id="latest-articles"></a>

![Latest articles — wireframe illustration](wireframes/sections/latest-articles.svg)

**Purpose:** Grid of newest articles.

**Element tree:** `section › [heading, blog-grid(limit 3), text-button]`

**Built from:** [Section](elements/01-structure.md#section), [Blog grid](elements/15-blog.md#blog-grid), [Text button (link with arrow)](elements/03-buttons.md#text-button)

**Layout variants:** 3 cards · List

**Owner edits:** Count

**Responsive:** 1 column.

---

## H. Marketing and conversion

### Full-width CTA
<a id="full-width-cta-section"></a>

![Full-width CTA — wireframe illustration](wireframes/sections/full-width-cta-section.svg)

**Purpose:** Accent band with headline and CTA.

**Element tree:** `section › full-width-cta`

**Built from:** [Section](elements/01-structure.md#section), [Full-width CTA](elements/17-marketing.md#full-width-cta)

**Layout variants:** Accent · Image · Gradient

**Owner edits:** Headline, CTA

**Responsive:** Same.

---

### Split CTA
<a id="split-cta-section"></a>

![Split CTA — wireframe illustration](wireframes/sections/split-cta-section.svg)

**Purpose:** Two paths (Book / Shop).

**Element tree:** `section › split-cta`

**Built from:** [Section](elements/01-structure.md#section), [Split CTA](elements/17-marketing.md#split-cta)

**Layout variants:** Two panels · Image + panel

**Owner edits:** Sides

**Responsive:** Stacked.

---

### Newsletter
<a id="newsletter-section"></a>

![Newsletter — wireframe illustration](wireframes/sections/newsletter-section.svg)

**Purpose:** Signup band.

**Element tree:** `section › newsletter-banner`

**Built from:** [Section](elements/01-structure.md#section), [Newsletter banner](elements/17-marketing.md#newsletter-banner)

**Layout variants:** Inline · Card

**Owner edits:** Headline, Destination

**Responsive:** Stacked.

---

### Contact
<a id="contact-section"></a>

![Contact — wireframe illustration](wireframes/sections/contact-section.svg)

**Purpose:** Contact details + form + map.

**Element tree:** `section › columns › [contact-information, opening-hours | contact-form] + map`

**Built from:** [Section](elements/01-structure.md#section), [Contact information](elements/16-data.md#contact-information), [Opening hours](elements/16-data.md#opening-hours), [Contact form](elements/10-forms.md#contact-form), [Map](elements/16-data.md#map)

**Layout variants:** Form right · Map background

**Owner edits:** Form, Details

**Responsive:** Stacked.

---

### Booking
<a id="booking-section"></a>

![Booking — wireframe illustration](wireframes/sections/booking-section.svg)

**Purpose:** Booking block with services and info panel.

**Element tree:** `section › [booking-conversion-block, booking-information-panel]`

**Built from:** [Section](elements/01-structure.md#section), [Booking conversion block](elements/17-marketing.md#booking-conversion-block), [Booking information panel](elements/11-services.md#booking-information-panel)

**Layout variants:** Selector · Service cards

**Owner edits:** Services

**Responsive:** Stacked.

---

### Membership
<a id="membership-section"></a>

![Membership — wireframe illustration](wireframes/sections/membership-section.svg)

**Purpose:** Membership promo with cards.

**Element tree:** `section › membership-promotion`

**Built from:** [Section](elements/01-structure.md#section), [Membership promotion](elements/17-marketing.md#membership-promotion)

**Layout variants:** Cards · Single plan

**Owner edits:** Memberships

**Responsive:** Stacked.

---

### Partnership
<a id="partnership-section"></a>

![Partnership — wireframe illustration](wireframes/sections/partnership-section.svg)

**Purpose:** Invite partners + form.

**Element tree:** `section › split-layout › [heading, rich-text, partner-strip | partnership-form]`

**Built from:** [Section](elements/01-structure.md#section), [Split layout](elements/01-structure.md#split-layout), [Rich text](elements/02-text.md#rich-text), [Partner strip](elements/17-marketing.md#partner-strip), [Partnership form](elements/10-forms.md#partnership-form)

**Layout variants:** Form right · Form below

**Owner edits:** Text, Form

**Responsive:** Stacked.

---

### Sponsorship
<a id="sponsorship-section"></a>

![Sponsorship — wireframe illustration](wireframes/sections/sponsorship-section.svg)

**Purpose:** Sponsorship tiers + form.

**Element tree:** `section › [heading, pricing-table(tiers), sponsorship-form]`

**Built from:** [Section](elements/01-structure.md#section), [Pricing table](elements/16-data.md#pricing-table), [Sponsorship form](elements/10-forms.md#sponsorship-form)

**Layout variants:** Tiers + form · Contact only

**Owner edits:** Tiers, Form

**Responsive:** Stacked.

---

### Lead generation
<a id="lead-generation-section"></a>

![Lead generation — wireframe illustration](wireframes/sections/lead-generation-section.svg)

**Purpose:** Lead magnet section.

**Element tree:** `section › lead-magnet`

**Built from:** [Section](elements/01-structure.md#section), [Lead magnet](elements/17-marketing.md#lead-magnet)

**Layout variants:** Cover left · Centred

**Owner edits:** Resource, Form

**Responsive:** Stacked.

---

### Social proof
<a id="social-proof-section-template"></a>

![Social proof — wireframe illustration](wireframes/sections/social-proof-section-template.svg)

**Purpose:** Reviews + logos + stats.

**Element tree:** `section › [social-proof-section, reviews, logo-wall]`

**Built from:** [Section](elements/01-structure.md#section), [Social proof strip](elements/14-social.md#social-proof-section), [Logo wall](elements/17-marketing.md#logo-wall)

**Layout variants:** Full · Strip

**Owner edits:** Sources

**Responsive:** Stacked.

---

### Partner logo wall
<a id="partner-logo-wall-section"></a>

![Partner logo wall — wireframe illustration](wireframes/sections/partner-logo-wall-section.svg)

**Purpose:** Logo wall with heading.

**Element tree:** `section › [heading, logo-wall]`

**Built from:** [Section](elements/01-structure.md#section), [Logo wall](elements/17-marketing.md#logo-wall)

**Layout variants:** Grid · Marquee

**Owner edits:** Logos

**Responsive:** 3 columns.

---

## I. Footer and navigation

### Standard footer
<a id="standard-footer"></a>

![Standard footer — wireframe illustration](wireframes/sections/standard-footer.svg)

**Purpose:** The existing Disco Sundays footer (global), editable in Navigation & Footer.

**Element tree:** `footer › [footer-navigation, social-icon-group, contact-information, paragraph(copyright)]`

**Built from:** [Footer navigation](elements/08-nav.md#footer-navigation), [Social icon group](elements/14-social.md#social-icon-group), [Contact information](elements/16-data.md#contact-information)

**Layout variants:** Current site footer

**Owner edits:** Menus, Contact, Socials

**Responsive:** Columns stack.

---

### Large editorial footer
<a id="large-editorial-footer"></a>

![Large editorial footer — wireframe illustration](wireframes/sections/large-editorial-footer.svg)

**Purpose:** Huge brand wordmark with links beneath.

**Element tree:** `footer › [display-typography(wordmark), footer-navigation, social-icon-group]`

**Built from:** [Display typography](elements/02-text.md#display-typography), [Footer navigation](elements/08-nav.md#footer-navigation), [Social icon group](elements/14-social.md#social-icon-group)

**Layout variants:** Wordmark top · Wordmark bottom

**Owner edits:** Wordmark, Menus

**Responsive:** Fluid wordmark.

---

### Multi-column footer
<a id="multi-column-footer"></a>

![Multi-column footer — wireframe illustration](wireframes/sections/multi-column-footer.svg)

**Purpose:** 4–5 link columns + newsletter.

**Element tree:** `footer › columns(5) › footer-navigation ×4 + newsletter-form`

**Built from:** [Footer navigation](elements/08-nav.md#footer-navigation), [Newsletter form](elements/10-forms.md#newsletter-form)

**Layout variants:** 4 + newsletter · 5 columns

**Owner edits:** Menus, Newsletter

**Responsive:** Accordion columns on mobile.

---

### Minimal footer
<a id="minimal-footer"></a>

![Minimal footer — wireframe illustration](wireframes/sections/minimal-footer.svg)

**Purpose:** One line: copyright, policy links, socials.

**Element tree:** `footer › horizontal-stack › [paragraph, footer-navigation(inline), social-icon-group]`

**Built from:** [Horizontal stack](elements/01-structure.md#horizontal-stack), [Footer navigation](elements/08-nav.md#footer-navigation), [Social icon group](elements/14-social.md#social-icon-group)

**Layout variants:** One line · Centred

**Owner edits:** Links

**Responsive:** Wraps.

---

### Social footer
<a id="social-footer"></a>

![Social footer — wireframe illustration](wireframes/sections/social-footer.svg)

**Purpose:** Instagram-style grid above a slim footer.

**Element tree:** `footer › [instagram-style-media-grid, minimal footer row]`

**Built from:** [Instagram-style media grid](elements/14-social.md#instagram-style-media-grid)

**Layout variants:** Grid + row

**Owner edits:** Collection, Links

**Responsive:** 3 columns grid.

---

### Newsletter footer
<a id="newsletter-footer"></a>

![Newsletter footer — wireframe illustration](wireframes/sections/newsletter-footer.svg)

**Purpose:** Prominent newsletter signup with links.

**Element tree:** `footer › [newsletter-banner, footer-navigation]`

**Built from:** [Newsletter banner](elements/17-marketing.md#newsletter-banner), [Footer navigation](elements/08-nav.md#footer-navigation)

**Layout variants:** Band + links

**Owner edits:** Form, Menus

**Responsive:** Stacked.

---

### Contact footer
<a id="contact-footer"></a>

![Contact footer — wireframe illustration](wireframes/sections/contact-footer.svg)

**Purpose:** Contact details, hours and map with links.

**Element tree:** `footer › columns › [contact-information, opening-hours | map]`

**Built from:** [Contact information](elements/16-data.md#contact-information), [Opening hours](elements/16-data.md#opening-hours), [Map](elements/16-data.md#map)

**Layout variants:** Map right · No map

**Owner edits:** Details

**Responsive:** Stacked.

---

### Mobile footer
<a id="mobile-footer"></a>

![Mobile footer — wireframe illustration](wireframes/sections/mobile-footer.svg)

**Purpose:** Mobile-specific footer with large tap targets and a fixed booking bar.

**Element tree:** `responsive-visibility-wrapper(mobile) › [contact-links, footer-navigation(accordion), fixed-container(booking-button)]`

**Built from:** [Responsive visibility wrapper](elements/01-structure.md#responsive-visibility-wrapper), [Contact links](elements/14-social.md#contact-links), [Footer navigation](elements/08-nav.md#footer-navigation), [Fixed container](elements/01-structure.md#fixed-container), [Booking button](elements/03-buttons.md#booking-button)

**Layout variants:** With booking bar · Plain

**Owner edits:** Links, Service

**Responsive:** Mobile only (desktop uses the standard footer).

---
