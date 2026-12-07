/**
 * Starter builder sections (increment 1 of the 103 templates in docs/builder/SECTION_TEMPLATE_CATALOGUE.md).
 * Each returns a fresh tree made only of registry elements, with neutral placeholder text the owner replaces.
 * No template invents facts: testimonials, statistics and prices start empty.
 */
import { newNodeId, type BNode, type StyleMap } from './schema';

type L = 'en' | 'es';
const n = (type: string, props: Record<string, unknown> = {}, children?: BNode[], styles?: StyleMap): BNode => ({ id: newNodeId(), type, props, ...(children ? { children } : {}), ...(styles ? { styles } : {}) });
const T = (l: L, en: string, es: string) => (l === 'es' ? es : en);
const sec = (children: BNode[], props: Record<string, unknown> = {}, styles?: StyleMap) => n('section', { width: 'page', scheme: 'light', anchor: '', bgImage: '', overlay: '50', ...props }, children, styles);
const book = (l: L) => (l === 'es' ? '/es/pages/services' : '/pages/services');
const contact = (l: L) => (l === 'es' ? '/es/pages/contact' : '/pages/contact');

export type Template = { id: string; family: string; label: string; desc: string; build: (l: L) => BNode };
export const TEMPLATES: Template[] = [
  { id: 'full-width-image-hero', family: 'Hero', label: 'Image hero', desc: 'Large headline and buttons over a photo.',
    build: (l) => sec([n('hero-banner', { title: T(l, 'Record your next release with us', 'Graba tu próximo lanzamiento con nosotros'), text: T(l, 'Recording, mixing and mastering in a professional studio.', 'Grabación, mezcla y masterización en un estudio profesional.'), l1: T(l, 'Book a session', 'Reservar una sesión'), link1: { href: book(l) }, l2: T(l, 'Contact us', 'Contáctanos'), link2: { href: contact(l) }, overlay: '50', align: 'left', src: '' })], { width: 'full' }, { base: { pt: 0, pb: 0 } }) },
  { id: 'split-screen-hero', family: 'Hero', label: 'Split hero', desc: 'Photo on one side, headline and buttons on the other.',
    build: (l) => sec([n('split-layout', { ratio: '1-1', reverseMobile: false }, [
      n('vertical-stack', {}, [n('eyebrow-text', { text: T(l, 'Disco Sundays Studio', 'Estudio Disco Sundays') }), n('heading', { text: T(l, 'Your sound, finished', 'Tu sonido, terminado'), level: 'h2', size: 'h0' }), n('paragraph', { text: T(l, 'Tell visitors what makes your sessions special.', 'Cuéntales a los visitantes qué hace especiales tus sesiones.') }),
        n('multi-action-button-group', { buttons: [{ label: T(l, 'Book a session', 'Reservar'), link: { href: book(l) }, style: 'primary' }, { label: T(l, 'See services', 'Ver servicios'), link: { href: book(l) }, style: 'secondary' }], align: 'left' })], { base: { gap: 20 } }),
      n('single-image', { src: '', alt: '', ratio: '4-3', focus: 'center', link: { href: '' } })])]) },
  { id: 'about-introduction', family: 'About', label: 'Text and image', desc: 'A heading and paragraphs beside a photo.',
    build: (l) => sec([n('split-layout', { ratio: '1-1', reverseMobile: true }, [
      n('single-image', { src: '', alt: '', ratio: '4-3', focus: 'center', link: { href: '' } }),
      n('vertical-stack', {}, [n('heading', { text: T(l, 'About the studio', 'Sobre el estudio'), level: 'h2', size: 'h1' }), n('rich-text', { html: T(l, '<p>Write a few sentences about who you are and how you work.</p>', '<p>Escribe unas frases sobre quiénes son y cómo trabajan.</p>') }), n('text-button', { label: T(l, 'Meet the team', 'Conoce al equipo'), link: { href: l === 'es' ? '/es/pages/about' : '/pages/about' } })])])]) },
  { id: 'service-overview', family: 'Services', label: 'Service cards', desc: 'Three service cards with Book buttons bound to Square services.',
    build: (l) => sec([n('heading', { text: T(l, 'Services', 'Servicios'), level: 'h2', size: 'h1' }, undefined, { base: { textAlign: 'center' } }),
      n('grid-container', {}, [0, 1, 2].map(() => n('service-card', { service: '', title: T(l, 'Service name', 'Nombre del servicio'), price: '', text: T(l, 'One line about this service.', 'Una línea sobre este servicio.'), label: '', src: '', alt: '', more: { href: '' } })))]) },
  { id: 'feature-grid', family: 'About', label: 'Features', desc: 'Three icon cards for benefits.',
    build: (l) => sec([n('heading', { text: T(l, 'Why record with us', 'Por qué grabar con nosotros'), level: 'h2', size: 'h1' }, undefined, { base: { textAlign: 'center' } }),
      n('grid-container', {}, [['mic', 'Great sound', 'Gran sonido'], ['headphones', 'Experienced engineers', 'Ingenieros con experiencia'], ['calendar', 'Easy booking', 'Reserva fácil']].map(([i, en, es]) => n('feature-card', { icon: i, title: T(l, en, es), text: T(l, 'Describe this benefit in a sentence.', 'Describe este beneficio en una frase.') })))]) },
  { id: 'process-section', family: 'Content', label: 'How it works', desc: 'Numbered steps from booking to release.',
    build: (l) => sec([n('heading', { text: T(l, 'How it works', 'Cómo funciona'), level: 'h2', size: 'h1' }), n('process-steps', { items: [{ title: T(l, 'Book', 'Reserva'), text: T(l, 'Choose a service and a time.', 'Elige un servicio y un horario.') }, { title: T(l, 'Record', 'Graba'), text: T(l, 'Work with our engineer.', 'Trabaja con nuestro ingeniero.') }, { title: T(l, 'Release', 'Lanza'), text: T(l, 'Get your finished files.', 'Recibe tus archivos terminados.') }] })]) },
  { id: 'faq-section', family: 'Content', label: 'FAQ', desc: 'Questions and answers (also marked up for search engines).',
    build: (l) => sec([n('heading', { text: T(l, 'Frequently asked questions', 'Preguntas frecuentes'), level: 'h2', size: 'h1' }), n('faq-accordion', { items: [{ q: T(l, 'How do I book a session?', '¿Cómo reservo una sesión?'), a: T(l, 'Choose a service and pick a time on our booking page.', 'Elige un servicio y un horario en nuestra página de reservas.') }, { q: T(l, 'Add another question', 'Agrega otra pregunta'), a: T(l, 'And its answer.', 'Y su respuesta.') }], first: false }),
      n('inline-cta', { text: T(l, 'Still have questions?', '¿Más preguntas?'), label: T(l, 'Contact us', 'Contáctanos'), link: { href: contact(l) } })], { width: 'narrow' }) },
  { id: 'full-width-cta-section', family: 'Marketing', label: 'Call-to-action band', desc: 'A blue band with a headline and button.',
    build: (l) => sec([n('full-width-cta', { title: T(l, 'Your sound, finished.', 'Tu sonido, terminado.'), text: '', label: T(l, 'Book a session', 'Reservar una sesión'), link: { href: book(l) }, service: '' })]) },
  { id: 'booking-section', family: 'Marketing', label: 'Booking block', desc: 'Headline with one booking button per service (choose the services).',
    build: (l) => sec([n('booking-conversion-block', { title: T(l, 'Book your session', 'Reserva tu sesión'), text: T(l, 'Choose a service to see available times.', 'Elige un servicio para ver los horarios.'), options: [] })]) },
  { id: 'testimonial-section-template', family: 'Content', label: 'Testimonials', desc: 'Three testimonial cards — add genuine client quotes only.',
    build: (l) => sec([n('heading', { text: T(l, 'What artists say', 'Lo que dicen los artistas'), level: 'h2', size: 'h1' }, undefined, { base: { textAlign: 'center' } }), n('grid-container', {}, [0, 1, 2].map(() => n('testimonial-card', { quote: '', name: '', role: '', src: '', stars: '0' })))]) },
  { id: 'photography-showcase', family: 'Gallery', label: 'Image grid', desc: 'A heading and a grid of photos.',
    build: (l) => sec([n('heading', { text: T(l, 'Inside the studio', 'Dentro del estudio'), level: 'h2', size: 'h1' }), n('standard-grid-gallery', { images: [], ratio: '1-1' })]) },
  { id: 'service-pricing-section', family: 'Services', label: 'Packages', desc: 'Three pricing cards (display prices only — Square is not changed).',
    build: (l) => sec([n('heading', { text: T(l, 'Packages', 'Paquetes'), level: 'h2', size: 'h1' }, undefined, { base: { textAlign: 'center' } }), n('grid-container', {}, [0, 1, 2].map((i) => n('pricing-card', { name: T(l, 'Package', 'Paquete'), price: '', per: '', text: '', features: [], label: '', service: '', link: { href: '' }, featured: i === 1 })))]) },
  { id: 'contact-section', family: 'Marketing', label: 'Contact details', desc: 'Contact details, hours and a map link.',
    build: (l) => sec([n('columns', {}, [n('vertical-stack', {}, [n('heading', { text: T(l, 'Visit or call', 'Visítanos o llámanos'), level: 'h2', size: 'h1' }), n('contact-information', { phone: '', email: '', address: '', hours: '' })]), n('map', { address: '', interactive: false })])]) },
  { id: 'video-and-text', family: 'Media', label: 'Video and text', desc: 'A YouTube/Vimeo video beside a heading and text.',
    build: (l) => sec([n('split-layout', { ratio: '3-2', reverseMobile: false }, [n('embedded-video', { url: '', title: T(l, 'Video', 'Video'), ratio: '16-9' }), n('vertical-stack', {}, [n('heading', { text: T(l, 'Watch a session', 'Mira una sesión'), level: 'h2', size: 'h1' }), n('paragraph', { text: T(l, 'Describe the video.', 'Describe el video.') })])])]) },
  { id: 'blank', family: 'Basic', label: 'Blank section', desc: 'An empty section to build from scratch.', build: () => sec([]) },
];
export const TPL: Record<string, Template> = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
