"""Generates lib/builder/presets.ts: one library entry per catalogue record (docs/builder/catalogue.json) that is not
an element of its own. Each entry inserts an existing element (or a small composition) already set up for that record.
Run: python3 scripts/builder-catalogue/make-presets.py"""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
cat = json.load(open(ROOT / 'docs/builder/catalogue.json'))
# element ids, exported by: npx tsx scripts/builder-catalogue/element-ids.mts (writes /tmp/el-ids.json)
built = set(json.load(open('/tmp/el-ids.json')))

def N(base, props=None, styles=None, kids=None, name=None):
    d = {'type': base, 'props': props or {}}
    if styles: d['styles'] = styles
    if kids is not None: d['children'] = kids
    if name: d['name'] = name
    return d
def link(h): return {'href': h, 'newTab': False}
IMGS = [{'src': '', 'alt': '', 'caption': ''} for _ in range(6)]
def H(text, size='h2', level='h2'): return N('heading', {'text': text, 'level': level, 'size': size})
def PAR(text): return N('paragraph', {'text': text})
def BTN(label, href, kind='primary-button'): return N(kind, {'label': label, 'link': link(href), 'size': 'medium', 'full': False})
def FORM(name, fields, submit='Send', ok=''):
    return N('contact-form', {'submit': submit, 'ok': ok, 'formName': name}, kids=fields)
TF = lambda label, req=False, auto='': N('text-field', {'label': label, 'placeholder': '', 'auto': auto, 'required': req})
EF = lambda: N('email-field', {'label': 'Email', 'placeholder': '', 'required': True})
PF = lambda: N('telephone-field', {'label': 'Phone', 'placeholder': '', 'required': False})
MF = lambda label='Message', req=True: N('textarea-field', {'label': label, 'placeholder': '', 'rows': 5, 'required': req})
SEL = lambda label, opts: N('select-dropdown', {'label': label, 'options': opts, 'required': False})
CONS = lambda: N('consent-checkbox', {'label': 'I agree to be contacted about my enquiry.', 'required': True})
def COLS(*kids, n=2): return N('columns', {}, {'base': {'columns': n, 'gap': 32}, 'm': {'columns': 1}}, list(kids))
def GRID(*kids, n=3): return N('grid-container', {}, {'base': {'columns': n, 'gap': 24}, 't': {'columns': 2}, 'm': {'columns': 1}}, list(kids))
def STACK(*kids, center=False): return N('vertical-stack', {}, {'base': {'direction': 'column', 'gap': 16, **({'align': 'center', 'textAlign': 'center'} if center else {})}}, list(kids))
CARD = lambda **p: N('basic-card', {'src': '', 'alt': '', 'eyebrow': '', 'title': 'Title', 'text': 'Short description.', 'label': '', 'link': link(''), 'btn': 'secondary', **p})
FC = lambda look, **p: N('fancy-card', {'look': look, **p})
TXE = lambda look, text, tag='h2': N('text-effect', {'look': look, 'text': text, 'tag': tag, 'align': 'left'})
TXM = lambda look, text, **p: N('text-motion', {'look': look, 'text': text, 'tag': 'h2', 'speed': 12, **p})
IMFX = lambda effect, **p: N('image-effect', {'effect': effect, 'ratio': '4-3', **p})
IL = lambda layout, **p: N('image-layout', {'layout': layout, 'images': IMGS, 'lightbox': True, **p})
VL = lambda layout: N('video-list', {'layout': layout})
MENU = lambda look, **p: N('link-menu', {'look': look, **p})
UB = lambda kind, label, **p: N('utility-button', {'kind': kind, 'label': label, **p})
FB = lambda look, label='Book a session', **p: N('fancy-button', {'look': look, 'label': label, **p})
TL = lambda look, **p: N('timeline', {'look': look, **p})
FX = lambda effect, kids=None, **p: N('effect-box', {'effect': effect, **p}, kids=kids if kids is not None else [H('Headline'), PAR('Your text here.')])
INFO = lambda variant, title, text: N('information-panel', {'variant': variant, 'title': title, 'text': text})
SVCF = lambda svc_hint, eyebrow: N('featured-service', {'eyebrow': eyebrow, 'text': f'Describe the {svc_hint}: what happens in the session, what you leave with, and who it is for.'})
PRICE = lambda name, price, per, feats: N('pricing-card', {'name': name, 'price': price, 'per': per, 'text': '', 'features': [{'text': f} for f in feats], 'label': 'Join', 'featured': False})

M = {
  # ---------- structure ----------
  'inner-container': N('container', {}, {'base': {'maxWidth': 960, 'direction': 'column', 'gap': 16}}, []),
  'full-width-container': N('container', {}, {'base': {'width': 'full', 'direction': 'column', 'gap': 16}}, []),
  'content-width-wrapper': N('container', {}, {'base': {'maxWidth': 720, 'direction': 'column', 'gap': 16}}, []),
  'background-wrapper': N('box', {}, {'base': {'bg': 'soft', 'pt': 48, 'pb': 48, 'pr': 32, 'pl': 32, 'radius': 0, 'direction': 'column', 'gap': 16}}, []),
  'nested-columns': COLS(COLS(PAR('Column A1'), PAR('Column A2')), PAR('Column B')),
  'asymmetric-columns': N('split-layout', {'ratio': '2-1', 'reverseMobile': False}, kids=[PAR('Wide column'), PAR('Narrow column')]),
  'masonry-layout': N('grid-container', {}, {'base': {'columns': 3, 'gap': 16}, 'm': {'columns': 1}}, [CARD(), CARD(text='A longer card so the layout shows different heights. ' * 3), CARD()]),
  'overlapping-layout': N('layer-stack', {'shift': '48', 'look': 'plain'}, kids=[N('single-image', {'ratio': '4-3'}), N('box', {}, {'base': {'bg': 'white', 'pt': 24, 'pr': 24, 'pb': 24, 'pl': 24, 'radius': 10, 'shadow': 'lg', 'maxWidth': 420}}, [H('Overlapping text', 'h3', 'h3'), PAR('Sits on top of the picture.')])]),
  'absolute-container': N('layer-stack', {'shift': '0', 'look': 'plain'}, kids=[N('single-image', {'ratio': '16-9'}), N('box', {}, {'base': {'justify': 'end', 'align': 'start', 'pt': 24, 'pl': 24, 'color': 'white'}}, [H('Placed on top', 'h3', 'h3')])]),
  'layered-composition': N('layer-stack', {'shift': '24', 'look': 'plain'}, kids=[N('single-image', {'ratio': '4-3'}), N('single-image', {'ratio': '4-3'}), N('single-image', {'ratio': '4-3'})]),
  'sticky-container': N('pinned-box', {'mode': 'sticky', 'offset': 96}, kids=[PAR('This stays in view while the section scrolls.')]),
  'fixed-container': N('pinned-box', {'mode': 'fixed-br', 'offset': 20}, kids=[BTN('Book now', '/pages/services')]),
  'scroll-container': N('scroll-box', {'dir': 'y', 'h': 420}, kids=[PAR('Long content scrolls inside this box. ' * 20)]),
  'horizontal-overflow-container': N('scroll-box', {'dir': 'x'}, kids=[CARD(), CARD(), CARD(), CARD()]),
  'vertical-divider': N('separator', {'look': 'vertical', 'h': 80}),
  'component-container': N('box', {}, {'base': {'direction': 'column', 'gap': 12, 'pt': 24, 'pr': 24, 'pb': 24, 'pl': 24, 'bg': 'soft', 'radius': 10}}, [H('Reusable block', 'h3', 'h3'), PAR('Build it once, then use Duplicate to reuse it.')]),
  # ---------- text ----------
  'display-typography': TXE('display', 'Disco Sundays', 'h2'),
  'large-editorial-typography': TXE('editorial', 'Where songs become records.', 'p'),
  'highlighted-text': TXE('highlight', 'Files delivered the same day', 'p'),
  'gradient-text': TXE('gradient', 'Make it loud'),
  'outlined-text': TXE('outline', 'LIVE SESSIONS'),
  'vertical-text': TXE('vertical', 'Studio A', 'span'),
  'text-mask': TXE('mask', 'SOUND'),
  'overline': TXE('overline', 'Recording studio', 'p'),
  'drop-cap': TXE('dropcap', 'Every great record starts with a conversation. Tell us about your sound and we will build the session around it.', 'p'),
  'animated-text': TXM('fade-up', 'Your sound, finished.'),
  'rotating-text': TXM('rotate', 'We record', words='vocals\nbands\npodcasts\nvoice-overs'),
  'typewriter-text': TXM('typewriter', 'Book. Record. Release.'),
  'marquee-text': TXM('marquee', 'RECORDING • MIXING • MASTERING •'),
  'text-ticker': TXM('ticker', 'Now booking December sessions • Live shows every Sunday •'),
  'text-reveal': TXM('reveal', 'The studio is open.'),
  'split-text-animation': TXM('letters', 'Disco Sundays'),
  'pull-quote': N('blockquote', {'quote': 'They really do a great job.', 'cite': ''}, {'base': {'fontSize': 32, 'textAlign': 'center', 'maxWidth': 820}}),
  'rich-text-with-media': N('split-layout', {'ratio': '1-1', 'reverseMobile': False}, kids=[N('single-image', {'ratio': '4-3'}), N('rich-text', {'html': '<h3>Title</h3><p>Text that sits next to the picture.</p>'})]),
  'expandable-text': N('disclosure', {'summary': 'Read the full story', 'look': 'plain'}),
  'read-more-text': N('disclosure', {'summary': 'Read more', 'look': 'more'}),
  'code-block': N('code-block', {'code': 'Paste code or lyrics here'}),
  # ---------- buttons ----------
  'ghost-button': FB('ghost'), 'circular-button': FB('circle', 'Play'), 'magnetic-button': FB('magnetic'), 'animated-button': FB('sweep'),
  'gradient-button': FB('gradient'), 'glass-button': FB('glass'),
  'floating-action-button': UB('floating', 'Book now', link=link('/pages/services'), icon='calendar', style='primary'),
  'download-button': UB('download', 'Download press kit', style='primary'),
  'social-sharing-button': UB('share', 'Share', style='secondary'),
  'play-button': UB('play', 'Play', style='primary', link=link('#')),
  'back-to-top-button': UB('top', 'Back to top'),
  'copy-to-clipboard-button': UB('copy', 'Copy address', value='Disco Sundays LLC', style='secondary'),
  'membership-cta-button': N('booking-button', {'label': 'Join the membership', 'style': 'primary', 'size': 'large', 'full': False}),
  'newsletter-cta-button': N('scroll-to-section-button', {'label': 'Get updates', 'anchor': 'newsletter', 'style': 'secondary', 'size': 'medium', 'full': False}),
  # ---------- images ----------
  'image-with-description-overlay': N('text-on-image', {'title': 'Studio A', 'text': 'Our main live room', 'pos': 'bottom'}),
  'image-with-button-overlay': N('background-image', {'overlay': '50', 'focus': 'center'}, None, [H('Title over the image', 'h3', 'h3'), BTN('Learn more', '/pages/services')]),
  'background-image': N('background-image', {'overlay': '50', 'focus': 'center'}, None, [H('Headline'), PAR('Text over the picture.')]),
  'image-collage': IL('collage'), 'overlapping-images': IL('scatter'),
  'image-comparison': N('before-after', {'mode': 'side'}), 'before-and-after-image': N('before-after', {'mode': 'slider'}),
  'image-hotspot': N('image-hotspot', {}), 'image-with-hover-reveal': IMFX('swap'), 'image-parallax': IMFX('parallax', ratio='16-9'),
  'image-mask': IMFX('mask-arch', ratio='3-4'), 'image-with-frame': IMFX('frame'),
  'artist-portrait': IMFX('gray', ratio='3-4'), 'album-artwork': N('single-image', {'ratio': '1-1'}), 'event-poster': N('single-image', {'ratio': '3-4'}),
  'studio-photograph': IMFX('zoom', ratio='16-9'), 'image-thumbnail': N('single-image', {'ratio': '1-1'}, {'base': {'maxWidth': 160}}),
  'image-with-metadata': IMFX('zoom', meta='Studio A · 2026'), 'image-with-credits': IMFX('zoom', credit='Photographer name'),
  'image-reveal': IMFX('reveal'),
  # ---------- video ----------
  'background-video': N('video-background', {'height': '60'}, kids=[H('Headline', 'h1', 'h2')]),
  'full-screen-video': N('video-background', {'height': '100'}, kids=[H('Headline', 'h0', 'h1')]),
  'hero-video': N('video-background', {'height': '60'}, kids=[H('Record your next single', 'h0', 'h1'), PAR('Professional engineers, same-day files.'), BTN('Book a session', '/pages/services')]),
  'video-background-with-text': N('video-background', {'height': 'auto'}, kids=[H('Text over video'), PAR('Short supporting line.')]),
  'cinematic-video-section': N('video-background', {'height': '100', 'overlay': '70'}, kids=[TXE('editorial', 'A film about the sound.', 'p')]),
  'video-with-caption': N('video-player', {'source': 'link', 'caption': 'Caption for the video'}),
  'video-gallery-item': N('video-with-poster', {}), 'video-thumbnail': N('video-with-poster', {}, {'base': {'maxWidth': 360}}),
  'video-carousel': VL('row'), 'video-playlist': VL('playlist'), 'short-form-video-feed': VL('shorts'), 'video-testimonials': VL('grid'),
  'video-lightbox': N('modal', {'label': 'Watch the video', 'style': 'primary', 'title': 'Video', 'html': '<p>Paste the video link in a Video element inside a section instead; this pop-up holds text.</p>', 'look': 'center'}),
  'video-with-overlay': N('layer-stack', {'shift': '0'}, kids=[N('video-with-poster', {}), N('box', {}, {'base': {'justify': 'end', 'pt': 24, 'pl': 24, 'color': 'white'}}, [H('Title over the video', 'h3', 'h3')])]),
  'video-with-cta': STACK(N('video-with-poster', {}), BTN('Book a session', '/pages/services'), center=True),
  'external-video-embed': N('embedded-video', {}),
  # ---------- galleries ----------
  'editorial-gallery': IL('editorial'), 'justified-gallery': IL('justified'), 'asymmetric-gallery': IL('asymmetric'), 'staggered-gallery': IL('staggered'),
  'full-width-gallery': N('standard-grid-gallery', {'images': IMGS, 'ratio': '1-1'}, {'base': {'columns': 4, 'gap': 4}, 'm': {'columns': 2}}),
  'slider-gallery': N('image-carousel', {'images': IMGS[:3], 'ratio': '16-9', 'perView': '1', 'autoplay': False}),
  'thumbnail-gallery': IL('thumbs'), 'filterable-gallery': N('filter-gallery', {}),
  'categorized-gallery': STACK(H('Studio', 'h3', 'h3'), N('standard-grid-gallery', {'images': IMGS[:3], 'ratio': '4-3'}), H('Events', 'h3', 'h3'), N('standard-grid-gallery', {'images': IMGS[:3], 'ratio': '4-3'})),
  'artist-portfolio-gallery': GRID(N('team-member-card', {'name': 'Artist name', 'role': 'Genre'}), N('team-member-card', {'name': 'Artist name', 'role': 'Genre'}), N('team-member-card', {'name': 'Artist name', 'role': 'Genre'})),
  'event-gallery': STACK(H('Event name', 'h3', 'h3'), PAR('Date · Venue'), N('lightbox-gallery', {'images': IMGS, 'ratio': '4-3'})),
  'studio-portfolio-gallery': N('lightbox-gallery', {'images': [{'src': '', 'alt': '', 'caption': 'Studio A — live room'}, {'src': '', 'alt': '', 'caption': 'Vocal booth'}, {'src': '', 'alt': '', 'caption': 'Control room'}], 'ratio': '4-3'}),
  'album-artwork-gallery': N('lightbox-gallery', {'images': IMGS[:4], 'ratio': '1-1'}),
  'photography-portfolio': IL('featured'), 'video-gallery': VL('grid'),
  'mixed-media-gallery': STACK(N('lightbox-gallery', {'images': IMGS[:3], 'ratio': '4-3'}), VL('grid')),
  'before-and-after-gallery': GRID(N('before-after', {'mode': 'slider'}), N('before-after', {'mode': 'slider'}), n=2),
  'featured-image-gallery': IL('featured'), 'storytelling-gallery': IL('story'), 'magazine-gallery': IL('magazine'),
  'split-screen-gallery': N('split-layout', {'ratio': '1-1'}, kids=[N('pinned-box', {'mode': 'sticky', 'offset': 96}, kids=[H('Behind the release'), PAR('Text stays while the pictures scroll.')]), N('vertical-stack', {}, {'base': {'gap': 16}}, [N('single-image', {'ratio': '4-3'}), N('single-image', {'ratio': '4-3'}), N('single-image', {'ratio': '4-3'})])]),
  'overlapping-gallery': IL('scatter'), 'hover-reveal-gallery': IL('hover'), 'image-wall': IL('wall'), 'collage-gallery': IL('collage'), 'timeline-gallery': IL('timeline'),
  'album-collection': GRID(FC('album', title='Album title', meta='Artist · 2026', text='', label='Open', link=link('')), FC('album', title='Album title', meta='Artist · 2025', text='', label='Open', link=link('')), FC('album', title='Album title', meta='Artist · 2024', text='', label='Open', link=link(''))),
  'project-showcase-gallery': GRID(CARD(eyebrow='Client · 2026', title='Project name', text='Recording, mixing and mastering.'), CARD(eyebrow='Client · 2025', title='Project name', text='Production and mix.'), n=2),
  'card-stack-gallery': IL('scatter'),
  # ---------- cards ----------
  'editorial-card': CARD(eyebrow='News', title='Headline for the story', text='A short excerpt that draws the reader in.', label='Read more'),
  'artist-card': N('team-member-card', {'name': 'Artist name', 'role': 'Hip-hop · R&B', 'bio': 'Short bio.'}),
  'event-card': FC('event'), 'project-card': CARD(eyebrow='Artist · 2026', title='Project title', text='Services: recording, mix, master.', label='Listen'),
  'membership-card': PRICE('Unlimited Studio Membership', '$150', '/month', ['Unrestricted studio access', 'Recording, poetry, video and podcasts']),
  'quote-card': FC('quote', text='Great experience & cool vibes!', title='Client name', meta=''),
  'partner-card': CARD(title='Partner name', text='One line about the partner.', label='Visit'), 'sponsor-card': CARD(eyebrow='Gold sponsor', title='Sponsor name', text=''),
  'podcast-card': CARD(eyebrow='Episode 12 · 42 min', title='Episode title', text='What the episode is about.', label='Listen'),
  'album-card': FC('album', title='Album title', meta='Artist · 2026', text='', label='Stream', link=link('')),
  'playlist-card': CARD(eyebrow='Playlist · 24 tracks', title='Studio favourites', text='', label='Listen'),
  'statistic-card': N('statistics', {'items': [{'n': '1300+', 'label': 'Happy clients'}]}),
  'icon-card': N('feature-card', {'icon': 'mic', 'title': 'Recording', 'text': ''}),
  'glass-card': FC('glass', eyebrow='', title='Frosted card', text='Looks best over a photo or video background.', meta=''),
  'floating-card': FC('float', eyebrow='', title='Floating card', text='A card with a strong shadow.', meta=''),
  'video-card': STACK(N('video-with-poster', {}), H('Video title', 'h4', 'h3'), PAR('Short description.')),
  'expandable-card': N('disclosure', {'summary': 'Recording session — see what is included', 'look': 'card'}),
  'flip-card': FC('flip', title='Front title', text='Front text.', back='The back of the card.'),
  'interactive-hover-card': FC('tilt', eyebrow='', title='Hover me', text='This card tilts toward the pointer.', meta=''),
  'comparison-card': FC('compare', title='Option A', text='What A includes.', title2='Option B', back='What B includes.'),
  'profile-card': FC('profile', title='Name', meta='Role', text='Short bio.'),
  'location-card': STACK(N('address-block', {}), N('map', {'interactive': False})),
  'member-feature-card': N('testimonial-card', {'quote': 'Disco Sundays helped me finish my first EP.', 'name': 'Member name', 'role': 'Artist', 'stars': '0'}),
  'blog-card': N('horizontal-card', {'title': 'Article title', 'text': 'Short excerpt.', 'label': 'Read', 'eyebrow': 'News'}),
  # ---------- navigation ----------
  'breadcrumbs': MENU('breadcrumbs', items=[{'label': 'Home', 'link': link('/')}, {'label': 'Services', 'link': link('/pages/services')}, {'label': 'Mixing', 'link': link('')}]),
  'pagination': MENU('pages', items=[{'label': str(i), 'link': link(f'?page={i}')} for i in range(1, 5)]),
  'tab-navigation': MENU('tabs', items=[{'label': 'Recording', 'link': link('/products/recording-session')}, {'label': 'Mixing', 'link': link('/products/mixing-session')}, {'label': 'Mastering', 'link': link('/products/mastering')}]),
  'anchor-navigation': MENU('pills', sticky=True), 'sidebar-navigation': MENU('column', title='On this page'), 'floating-navigation': MENU('floating'),
  'section-navigation': MENU('dots'), 'dropdown-menu': MENU('dropdown', title='Services'), 'multi-level-menu': MENU('dropdown', title='More'),
  'footer-navigation': N('link-columns', {}), 'mega-menu': N('modal', {'label': 'All services', 'style': 'secondary', 'title': 'Services', 'html': '<p><a href="/products/recording-session">Recording</a> · <a href="/products/mixing-session">Mixing</a> · <a href="/products/mastering">Mastering</a></p>', 'look': 'center'}),
  'minimal-header': N('mini-header', {'look': 'solid'}), 'transparent-header': N('mini-header', {'look': 'transparent'}), 'sticky-header': N('mini-header', {'look': 'sticky'}),
  'fixed-header': N('mini-header', {'look': 'sticky'}), 'mobile-drawer': N('mini-header', {'mobile': 'drawer', 'items': [{'label': 'Services', 'link': link('/pages/services')}, {'label': 'Contact', 'link': link('/pages/contact')}]}),
  'full-screen-navigation': N('mini-header', {'mobile': 'full', 'items': [{'label': 'Services', 'link': link('/pages/services')}, {'label': 'Contact', 'link': link('/pages/contact')}]}),
  'social-navigation': N('social-icon-group', {}), 'search-navigation': N('search-box', {'look': 'icon'}), 'language-selector': N('language-links', {}),
  # ---------- interactive ----------
  'nested-tabs': N('tabs', {'style': 'pills'}), 'toggle': N('tabs', {'style': 'pills', 'items': [{'title': 'Monthly', 'html': '<p>Monthly option.</p>'}, {'title': 'Yearly', 'html': '<p>Yearly option.</p>'}]}),
  'switch': N('tabs', {'style': 'pills', 'items': [{'title': 'Off', 'html': '<p></p>'}, {'title': 'On', 'html': '<p></p>'}]}),
  'popup': N('modal', {'look': 'center'}), 'drawer': N('modal', {'look': 'right', 'label': 'Open panel'}),
  'tooltip': N('tooltip', {'look': 'tip'}), 'popover': N('tooltip', {'look': 'pop'}),
  'dropdown-selector': MENU('dropdown', title='Choose'), 'search-field': N('search-box', {'look': 'field'}), 'search-overlay': N('search-box', {'look': 'icon'}),
  'step-indicator': TL('steps', items=[{'when': '', 'title': 'Choose a service', 'text': '', 'icon': 'check'}, {'when': '', 'title': 'Pick a time', 'text': '', 'icon': 'check'}, {'when': '', 'title': 'Record', 'text': '', 'icon': 'check'}], current=2),
  'interactive-timeline': TL('horizontal'), 'countdown': N('countdown', {}), 'number-ticker': N('counter', {}),
  'content-reveal': N('disclosure', {'summary': 'Show more', 'look': 'panel'}), 'expandable-panel': N('disclosure', {'summary': 'Details', 'look': 'panel'}),
  'scroll-triggered-content': N('motion-wrapper', {'effect': 'fade-up', 'stagger': True}, kids=[H('Appears as you scroll'), PAR('Each item fades in.')]),
  'pause-button': N('video-background', {'height': 'auto'}, kids=[PAR('Background video with its pause button (bottom-right).')]),
  'range-slider': N('progress', {'look': 'bar', 'items': [{'label': 'Budget range', 'value': 60}]}),
  'filter-controls': N('filter-gallery', {}), 'sort-controls': N('filter-gallery', {}),
  'interactive-comparison': N('before-after', {'mode': 'slider'}), 'command-palette': N('search-box', {'look': 'icon'}),
  'carousel-controls': N('image-carousel', {'images': IMGS[:3], 'ratio': '16-9', 'perView': '1'}),
  'multi-step-interface': STACK(TL('steps', current=1), N('tabs', {'style': 'pills', 'items': [{'title': 'Step 1', 'html': '<p>First step.</p>'}, {'title': 'Step 2', 'html': '<p>Second step.</p>'}]})),
  # ---------- forms ----------
  'general-inquiry-form': FORM('General enquiry', [TF('Name', True, 'name'), EF(), MF(), CONS()]),
  'booking-inquiry-form': FORM('Booking enquiry', [TF('Name', True, 'name'), EF(), PF(), N('multi-select', {'label': 'Services', 'options': 'Recording\nMixing\nMastering\nPodcast\nVoice-over'}), N('date-field', {'label': 'Preferred date'}), N('time-field', {'label': 'Preferred time'}), MF('Tell us about the project'), CONS()], 'Request booking'),
  'artist-submission-form': FORM('Artist submission', [TF('Artist name', True), EF(), TF('Link to your music (SoundCloud, YouTube…)', True), SEL('Genre', 'Hip-hop\nR&B\nPop\nRock\nOther'), MF('About you'), CONS()], 'Submit'),
  'event-inquiry-form': FORM('Event enquiry', [TF('Name', True, 'name'), EF(), PF(), N('date-field', {'label': 'Event date'}), N('number-field', {'label': 'Guests', 'min': 1, 'max': 5000}), MF('Event details'), CONS()]),
  'partnership-form': FORM('Partnership', [TF('Name', True, 'name'), TF('Organisation', False, 'organization'), EF(), MF('Partnership idea'), CONS()]),
  'sponsorship-form': FORM('Sponsorship', [TF('Name', True, 'name'), TF('Company', False, 'organization'), EF(), N('range-field', {'label': 'Budget', 'min': 500, 'max': 50000, 'unit': '$'}), MF('Message'), CONS()]),
  'newsletter-form': FORM('Newsletter', [EF(), CONS()], 'Subscribe', 'Thanks — you’re on the list.'),
  'membership-inquiry-form': FORM('Membership enquiry', [TF('Name', True, 'name'), EF(), PF(), SEL('Membership', 'Unlimited Studio Membership\nPremium Membership Package'), MF('Questions', False), CONS()]),
  'studio-inquiry-form': FORM('Studio enquiry', [TF('Name', True, 'name'), EF(), PF(), N('number-field', {'label': 'Number of songs', 'min': 1, 'max': 50}), MF('What are you working on?'), CONS()]),
  'project-submission-form': FORM('Project submission', [TF('Name', True, 'name'), EF(), TF('Project link', True), MF('Project description'), CONS()], 'Submit project'),
  'feedback-form': FORM('Feedback', [TF('Name', False, 'name'), EF(), N('radio-buttons', {'label': 'How was your session?', 'options': 'Excellent\nGood\nCould be better', 'required': True}), MF('Comments', False)], 'Send feedback'),
  'testimonial-submission-form': FORM('Testimonial submission', [TF('Name', True, 'name'), EF(), MF('Your testimonial'), N('consent-checkbox', {'label': 'You may publish my testimonial with my first name.', 'required': True})], 'Submit'),
  'registration-form': FORM('Registration', [TF('Full name', True, 'name'), EF(), PF(), SEL('Session', 'Workshop\nOpen mic'), CONS()], 'Register'),
  'consent-preference-form': FORM('Contact preferences', [EF(), N('checkbox-field', {'label': 'Send me', 'options': 'Studio news\nEvents\nOffers'}), CONS()], 'Save preferences'),
  'custom-form-builder': FORM('Website form', [TF('Name', True, 'name'), EF(), MF()]),
  'multi-step-form': FORM('Project enquiry', [N('form-heading', {'title': 'Step 1 — About you'}), TF('Name', True, 'name'), EF(), N('form-heading', {'title': 'Step 2 — About the project'}), MF('Project details')]),
  'conditional-form': FORM('Enquiry', [TF('Name', True, 'name'), EF(), N('radio-buttons', {'label': 'What do you need?', 'options': 'Recording\nMixing\nSomething else', 'required': True}), MF('If “Something else”, tell us more', False)]),
  'search-form': N('search-box', {'look': 'field'}),
  'form-success-message': FORM('Website form', [TF('Name', True, 'name'), EF(), MF()], 'Send', 'Thanks! We’ll reply within one business day.'),
  'form-error-message': FORM('Website form', [TF('Name', True, 'name'), EF(), MF()]),
  'form-submission-summary': FORM('Website form', [TF('Name', True, 'name'), EF(), MF()], 'Send', 'Thanks — we received your message and sent a copy to your email.'),
  # ---------- services ----------
  'service-category': STACK(H('Recording', 'h2', 'h2'), N('service-grid', {'price': True})),
  'service-comparison': N('comparison-table', {}), 'service-detail': SVCF('service', 'Service'), 'service-package': PRICE('Recording package', '$', '', ['What is included']),
  'service-duration': INFO('info', 'How long?', 'Sessions are booked by the hour; choose the length when you book.'),
  'service-availability': N('booking-cta', {'title': 'See available times', 'text': 'Live availability is shown on the booking page.'}),
  'booking-link-selector': N('service-variation-selector', {}), 'booking-information-panel': INFO('info', 'Before you book', 'Bring your lyrics and reference tracks. Payment is taken by Square when you book.'),
  'service-faq': N('faq-accordion', {}), 'membership-offer': PRICE('Unlimited Studio Membership', '$150', '/month', ['Unrestricted studio access']),
  'membership-comparison': N('pricing-table', {}), 'studio-service-showcase': N('service-grid', {'price': True}),
  'membership-promotion': N('full-width-cta', {'title': 'Unlimited Studio Membership', 'text': 'For just $150/month, enjoy unrestricted studio access.', 'label': 'Join now'}),
  'recording-package': SVCF('recording session', 'Recording'), 'mixing-package': SVCF('mix', 'Mixing'), 'mastering-package': SVCF('master', 'Mastering'),
  'podcasting-service': SVCF('podcast session', 'Podcasting'), 'voice-over-service': SVCF('voice-over session', 'Voice-over'),
  'artist-development-program': STACK(H('Artist Development Program'), PAR('Describe the program, who it is for and how to apply.'), N('icon-list', {}), BTN('Apply', '/pages/contact')),
  'rap-program-info': STACK(H('RAP Program'), PAR('Describe the program.'), BTN('Learn more', '/pages/contact')),
  # ---------- audio ----------
  'minimal-audio-player': N('audio-player', {}, {'base': {'maxWidth': 420}}), 'full-audio-player': N('audio-player', {}),
  'music-playlist': N('track-list', {'title': 'Playlist'}), 'track-list': N('track-list', {'title': 'Tracklist'}),
  'album-player': N('split-layout', {'ratio': '2-3'}, kids=[N('single-image', {'ratio': '1-1'}), STACK(H('Album title', 'h2', 'h2'), PAR('Artist · 2026'), N('track-list', {}), N('external-platform-link', {}))]),
  'podcast-player': N('audio-player', {'title': 'Episode title', 'artist': 'Podcast name'}),
  'podcast-episode': STACK(H('Episode 12 — Title', 'h3', 'h3'), PAR('Show notes and guests.'), N('audio-player', {})),
  'featured-track': N('split-layout', {'ratio': '1-1'}, kids=[N('image-effect', {'effect': 'spin', 'ratio': '1-1'}), STACK(H('Featured track', 'h2', 'h2'), PAR('The story behind the song.'), N('audio-player', {}), N('external-platform-link', {}))]),
  'artist-discography': GRID(FC('album', title='Release', meta='2026', text='', label='', link=link('')), FC('album', title='Release', meta='2025', text='', label='', link=link('')), FC('album', title='Release', meta='2024', text='', label='', link=link('')), n=3),
  'audio-cover': N('image-effect', {'effect': 'spin', 'ratio': '1-1'}),
  'audio-playlist-carousel': N('scroll-box', {'dir': 'x'}, kids=[FC('album', title='Release', meta='', text='', label='', link=link('')), FC('album', title='Release', meta='', text='', label='', link=link('')), FC('album', title='Release', meta='', text='', label='', link=link(''))]),
  'play-pause-control': N('audio-player', {}, {'base': {'maxWidth': 320}}),
  # ---------- social ----------
  'social-profile-card': CARD(eyebrow='@discosundays', title='Instagram', text='Behind the scenes from the studio.', label='Follow'),
  'social-link-list': N('social-icon-group', {}), 'social-sharing': N('share-links', {}), 'article-share-controls': N('share-links', {'title': 'Share this article'}),
  'instagram-style-media-grid': N('standard-grid-gallery', {'images': IMGS, 'ratio': '1-1'}, {'base': {'columns': 3, 'gap': 4}, 'm': {'columns': 3}}),
  'community-cta': N('full-width-cta', {'title': 'Join the community', 'text': 'Open mics, workshops and studio news.', 'label': 'Join us'}),
  'artist-community-showcase': GRID(N('team-member-card', {'name': 'Artist', 'role': 'Genre'}), N('team-member-card', {'name': 'Artist', 'role': 'Genre'}), N('team-member-card', {'name': 'Artist', 'role': 'Genre'}), N('team-member-card', {'name': 'Artist', 'role': 'Genre'}), n=4),
  'partner-showcase': N('logo-wall', {}), 'social-proof-section': N('statistics', {}),
  'community-announcement': FC('event', title='Open mic night', text='Sign up at the studio.', meta='Disco Sundays Studio', label='', link=link('')),
  # ---------- data ----------
  'animated-counter': N('counter', {}), 'number-grid': N('statistics', {}), 'progress-indicator': N('progress', {'look': 'bar'}), 'progress-ring': N('progress', {'look': 'ring'}),
  'feature-comparison': N('comparison-table', {}), 'data-table': N('comparison-table', {}), 'chart': N('chart', {}),
  'timeline': TL('vertical'), 'milestones': TL('milestones'), 'schedule': TL('schedule', items=[{'when': '7:00 pm', 'title': 'Doors open', 'text': '', 'icon': 'clock'}, {'when': '8:00 pm', 'title': 'First set', 'text': '', 'icon': 'music'}]),
  'location-display': N('split-layout', {'ratio': '1-1'}, kids=[STACK(H('Find us', 'h3', 'h3'), N('address-block', {}), PAR('Parking and directions notes.')), N('map', {'interactive': False})]),
  # ---------- marketing ----------
  'split-cta': N('split-layout', {'ratio': '1-1'}, kids=[N('single-image', {'ratio': '4-3'}), STACK(H('Ready to record?'), PAR('Book in two minutes.'), BTN('Book now', '/pages/services'))]),
  'newsletter-banner': N('box', {}, {'base': {'bg': 'inverse', 'color': 'white', 'pt': 40, 'pr': 32, 'pb': 40, 'pl': 32, 'radius': 12, 'direction': 'column', 'gap': 16, 'align': 'center', 'textAlign': 'center'}}, [H('Get studio news', 'h3', 'h2'), FORM('Newsletter', [EF(), CONS()], 'Subscribe', 'Thanks — you’re on the list.')]),
  'event-promotion': N('split-layout', {'ratio': '1-1'}, kids=[N('single-image', {'ratio': '3-4'}), STACK(H('Event name'), PAR('Date · Venue'), N('countdown', {'title': 'Starts in'}), BTN('Get tickets', ''))]),
  'lead-magnet': N('split-layout', {'ratio': '1-1'}, kids=[STACK(H('Free mix-ready checklist'), PAR('Get the PDF by email.')), FORM('Lead magnet', [EF(), CONS()], 'Send me the checklist', 'Check your inbox for the download link.')]),
  'download-offer': STACK(H('Download our rate card', 'h3', 'h2'), PAR('No email needed.'), UB('download', 'Download PDF', style='primary'), center=True),
  'trust-indicator': N('icon-list', {'items': [{'icon': 'check', 'text': 'Secure checkout via Square'}, {'icon': 'star', 'text': '5.0 on Google (23 reviews)'}, {'icon': 'clock', 'text': 'Open 24 hours'}]}, {'base': {'direction': 'row', 'gap': 24}}),
  'partner-strip': N('logo-wall', {'grey': True}), 'awards-recognition': GRID(N('feature-card', {'icon': 'star', 'title': 'Award name', 'text': 'Year · Source'}), N('feature-card', {'icon': 'star', 'title': 'Award name', 'text': 'Year · Source'}), N('feature-card', {'icon': 'star', 'title': 'Award name', 'text': 'Year · Source'})),
  'guarantee-section': INFO('success', 'Revisions included', 'Every mix includes revisions until you are happy — see the refund and cancellation policy.'),
  'faq-conversion-block': STACK(N('faq-accordion', {}), N('inline-cta', {'text': 'Still unsure? Talk to us.', 'label': 'Contact us', 'link': link('/pages/contact')})),
  'contact-conversion-block': N('split-layout', {'ratio': '1-1'}, kids=[N('contact-information', {}), FORM('Contact', [TF('Name', True, 'name'), EF(), MF()])]),
  # ---------- advanced ----------
  'custom-html-embed': N('custom-html', {}), 'svg-graphic': N('single-image', {'ratio': 'auto'}),
  'decorative-background': FX('dots'), 'particle-background': FX('sparkle'), 'gradient-mesh': FX('mesh'), 'glassmorphism-container': FX('glass'),
  'parallax-scene': FX('parallax'), 'scroll-animation': N('motion-wrapper', {'effect': 'fade-up'}, kids=[H('Animated on scroll'), PAR('Fades up when it comes into view.')]),
  'motion-sequence': N('motion-wrapper', {'effect': 'fade-up', 'stagger': True}, kids=[H('One'), H('Two'), H('Three')]),
  'layered-hero': N('layer-stack', {'shift': '0'}, kids=[N('single-image', {'ratio': '16-9'}), N('box', {}, {'base': {'justify': 'center', 'align': 'center', 'color': 'white'}}, [TXE('display', 'DISCO', 'h2')])]),
  'custom-reusable-component': N('box', {}, {'base': {'direction': 'column', 'gap': 12, 'pt': 24, 'pr': 24, 'pb': 24, 'pl': 24, 'bg': 'soft', 'radius': 10}}, [H('Your component', 'h3', 'h3'), PAR('Build it once; use Duplicate (or copy the section) to reuse it.')]),
}

ALIASES = {'date-picker': 'date-field', 'time-picker': 'time-field', 'range-slider-field': 'range-field'}
known_bases = built
def check(n):
    assert n['type'] in known_bases, n['type']
    for k in n.get('children', []) or []: check(k)

out, missing = [], []
for e in cat['elements']:
    i = e['id']
    if i in built: continue
    if i not in M: missing.append(e); continue
    node = M[i]; check(node)
    out.append({'id': i, 'label': e['name'], 'cat': e['cat'], 'desc': e['p'], 'node': node})
bad = [k for k in M if k not in {e['id'] for e in cat['elements']}]
print('KEYS NOT IN CATALOGUE:', bad)
ts = ['/** Generated by scripts/builder-catalogue/make-presets.py from docs/builder/catalogue.json — do not edit by hand.',
      ' * One element-library entry per catalogue record that is not an element of its own: picking it inserts an existing',
      ' * element (or a small group) already set up for that record. */',
      "import type { BNode } from './schema';",
      'export type PresetNode = Omit<BNode, "id" | "children"> & { children?: PresetNode[] };',
      'export type Preset = { id: string; label: string; cat: string; desc: string; node: PresetNode };',
      'export const PRESETS: Preset[] = ' + json.dumps(out, ensure_ascii=False, indent=0).replace('\n', '') + ';', '']
(ROOT / 'lib/builder/presets.ts').write_text('\n'.join(ts))
print('presets', len(out), 'still missing', len(missing))
print('\n'.join(f"{e['cat']}|{e['id']}|{e['phase']}" for e in missing))
