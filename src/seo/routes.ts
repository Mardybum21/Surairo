import type { Language, PageId } from '../types';

export type PublicPageId = Exclude<
  PageId,
  'admin' | 'destino-detalle' | 'alojamiento-detalle' | 'actividad-detalle' | 'articulo-detalle'
>;

export interface SeoRoute {
  page: PublicPageId;
  slug: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  heading: Record<Language, string>;
  intro: Record<Language, string>;
  priority: number;
}

export const SEO_ROUTES: SeoRoute[] = [
  {
    page: 'inicio', slug: { es: '', en: '' }, priority: 1,
    title: { es: 'SURARIO – Guía de viajes por la Patagonia argentina y chilena', en: 'SURARIO – Argentine and Chilean Patagonia Travel Guide' },
    description: { es: 'Descubre la Patagonia argentina y chilena: destinos, alojamientos, excursiones, rutas e itinerarios para planificar tu viaje al extremo sur.', en: 'Discover Argentine and Chilean Patagonia: destinations, stays, tours, routes and itineraries to plan your journey to the far south.' },
    heading: { es: 'La Patagonia, mejor descubierta', en: 'Patagonia, better discovered' },
    intro: { es: 'Guía editorial independiente para recorrer la Patagonia argentina y chilena, Tierra del Fuego y los canales australes: qué ver, dónde dormir, qué excursiones hacer y cómo enlazar cada ruta.', en: 'An independent editorial guide to Argentine and Chilean Patagonia, Tierra del Fuego and the southern channels: what to see, where to stay, which tours to take and how to connect each route.' },
  },
  {
    page: 'destinos', slug: { es: 'destinos', en: 'destinations' }, priority: 0.9,
    title: { es: 'Destinos de la Patagonia | SURARIO', en: 'Patagonia Destinations | SURARIO' },
    description: { es: 'El Chaltén, El Calafate, Torres del Paine, Ushuaia, Bariloche y más: guía de los destinos imprescindibles de la Patagonia.', en: 'El Chaltén, El Calafate, Torres del Paine, Ushuaia, Bariloche and more: a guide to Patagonia’s essential destinations.' },
    heading: { es: 'Destinos de la Patagonia', en: 'Patagonia destinations' },
    intro: { es: 'De los lagos andinos a Cabo de Hornos: los lugares que merece la pena conocer en la Patagonia argentina y chilena, con contexto práctico para elegir tu ruta.', en: 'From the Andean lakes to Cape Horn: the places worth knowing in Argentine and Chilean Patagonia, with practical context to choose your route.' },
  },
  {
    page: 'mapa', slug: { es: 'mapa', en: 'map' }, priority: 0.7,
    title: { es: 'Mapa de la Patagonia | SURARIO', en: 'Map of Patagonia | SURARIO' },
    description: { es: 'Explora en el mapa los destinos, parques nacionales y rutas de la Patagonia argentina y chilena.', en: 'Explore Patagonia’s destinations, national parks and routes on the map.' },
    heading: { es: 'Mapa de la Patagonia', en: 'Map of Patagonia' },
    intro: { es: 'Sitúa cada destino, parque nacional y tramo de ruta para entender las distancias reales del extremo sur antes de planificar.', en: 'Locate every destination, national park and route leg to understand real distances in the far south before you plan.' },
  },
  {
    page: 'alojamientos', slug: { es: 'alojamientos', en: 'accommodations' }, priority: 0.8,
    title: { es: 'Dónde dormir en la Patagonia: alojamientos | SURARIO', en: 'Where to Stay in Patagonia: Accommodations | SURARIO' },
    description: { es: 'Hoteles, lodges, hosterías y cabañas seleccionados en los principales destinos de la Patagonia argentina y chilena.', en: 'Selected hotels, lodges, inns and cabins in the main destinations of Argentine and Chilean Patagonia.' },
    heading: { es: 'Alojamientos en la Patagonia', en: 'Where to stay in Patagonia' },
    intro: { es: 'Una selección editorial de hoteles, lodges y cabañas para dormir bien en cada etapa del viaje por la Patagonia.', en: 'An editorial selection of hotels, lodges and cabins for a good night’s rest at every stage of a Patagonia trip.' },
  },
  {
    page: 'excursiones', slug: { es: 'excursiones', en: 'tours' }, priority: 0.8,
    title: { es: 'Excursiones y actividades en la Patagonia | SURARIO', en: 'Patagonia Tours and Activities | SURARIO' },
    description: { es: 'Senderismo, glaciares, navegación y fauna: las mejores excursiones y actividades para vivir la Patagonia.', en: 'Hiking, glaciers, sailing and wildlife: the best tours and activities to experience Patagonia.' },
    heading: { es: 'Excursiones en la Patagonia', en: 'Tours and activities in Patagonia' },
    intro: { es: 'Glaciares, senderos, canales y fauna austral: experiencias seleccionadas para aprovechar cada destino sin perder tiempo.', en: 'Glaciers, trails, channels and southern wildlife: selected experiences to make the most of every destination.' },
  },
  {
    page: 'itinerarios', slug: { es: 'itinerarios', en: 'itineraries' }, priority: 0.9,
    title: { es: 'Itinerarios por la Patagonia: rutas de 7, 14 y 21 días | SURARIO', en: 'Patagonia Itineraries: 7, 14 and 21-Day Routes | SURARIO' },
    description: { es: 'Rutas e itinerarios realistas por la Patagonia argentina y chilena según los días que tengas: distancias, etapas y consejos.', en: 'Realistic routes and itineraries through Argentine and Chilean Patagonia based on how many days you have: distances, stages and tips.' },
    heading: { es: 'Itinerarios por la Patagonia', en: 'Patagonia itineraries' },
    intro: { es: 'Rutas pensadas con distancias y tiempos reales para enlazar la Patagonia argentina y chilena sin prisas ni etapas imposibles.', en: 'Routes built around real distances and timings to connect Argentine and Chilean Patagonia without impossible stages.' },
  },
  {
    page: 'guias', slug: { es: 'guias', en: 'guides' }, priority: 0.8,
    title: { es: 'Guías de viaje de la Patagonia | SURARIO', en: 'Patagonia Travel Guides | SURARIO' },
    description: { es: 'Artículos y guías prácticas para preparar tu viaje a la Patagonia: mejor época, equipaje, transporte y presupuesto.', en: 'Practical articles and guides to prepare your Patagonia trip: best season, packing, transport and budget.' },
    heading: { es: 'Guías de viaje', en: 'Travel guides' },
    intro: { es: 'Consejos prácticos y artículos editoriales para preparar el viaje: época, clima, transporte, presupuesto y errores a evitar.', en: 'Practical advice and editorial articles to prepare your trip: season, weather, transport, budget and mistakes to avoid.' },
  },
  {
    page: 'proveedores', slug: { es: 'proveedores', en: 'providers' }, priority: 0.5,
    title: { es: 'Proveedores y partners | SURARIO', en: 'Providers and Partners | SURARIO' },
    description: { es: 'Información para alojamientos, operadores y proveedores locales que quieran aparecer en SURARIO.', en: 'Information for accommodations, operators and local providers who want to be listed on SURARIO.' },
    heading: { es: 'Proveedores y partners', en: 'Providers and partners' },
    intro: { es: 'Si gestionas un alojamiento o una experiencia en la Patagonia, aquí encontrarás cómo colaborar con SURARIO.', en: 'If you run accommodation or an experience in Patagonia, here is how to work with SURARIO.' },
  },
  {
    page: 'contacto-creditos', slug: { es: 'contacto', en: 'contact' }, priority: 0.4,
    title: { es: 'Contacto | SURARIO', en: 'Contact | SURARIO' },
    description: { es: 'Contacta con SURARIO, la guía editorial independiente de la Patagonia argentina y chilena.', en: 'Contact SURARIO, the independent editorial guide to Argentine and Chilean Patagonia.' },
    heading: { es: 'Contacto', en: 'Contact' },
    intro: { es: 'Escríbenos para dudas, correcciones, colaboraciones o propuestas relacionadas con la guía.', en: 'Write to us with questions, corrections, collaborations or proposals related to the guide.' },
  },
  {
    page: 'politica-privacidad', slug: { es: 'politica-privacidad', en: 'privacy-policy' }, priority: 0.2,
    title: { es: 'Política de privacidad | SURARIO', en: 'Privacy Policy | SURARIO' },
    description: { es: 'Política de privacidad de SURARIO: qué datos tratamos y qué derechos tienes.', en: 'SURARIO privacy policy: what data we process and what rights you have.' },
    heading: { es: 'Política de privacidad', en: 'Privacy policy' },
    intro: { es: 'Información sobre el tratamiento de datos personales en SURARIO y los derechos de las personas usuarias.', en: 'Information about personal data processing on SURARIO and user rights.' },
  },
  {
    page: 'politica-cookies', slug: { es: 'politica-cookies', en: 'cookie-policy' }, priority: 0.2,
    title: { es: 'Política de cookies | SURARIO', en: 'Cookie Policy | SURARIO' },
    description: { es: 'Política de cookies de SURARIO y gestión de tu consentimiento.', en: 'SURARIO cookie policy and consent management.' },
    heading: { es: 'Política de cookies', en: 'Cookie policy' },
    intro: { es: 'Qué cookies utiliza SURARIO, para qué sirven y cómo puedes cambiar tu consentimiento.', en: 'Which cookies SURARIO uses, what they are for and how to change your consent.' },
  },
  {
    page: 'aviso-legal', slug: { es: 'aviso-legal', en: 'legal-notice' }, priority: 0.2,
    title: { es: 'Aviso legal | SURARIO', en: 'Legal Notice | SURARIO' },
    description: { es: 'Aviso legal y condiciones de uso de SURARIO.', en: 'Legal notice and terms of use for SURARIO.' },
    heading: { es: 'Aviso legal', en: 'Legal notice' },
    intro: { es: 'Condiciones de uso e información legal del sitio SURARIO.', en: 'Terms of use and legal information for the SURARIO website.' },
  },
  {
    page: 'transparencia-afiliacion', slug: { es: 'transparencia-afiliacion', en: 'affiliate-transparency' }, priority: 0.3,
    title: { es: 'Transparencia de afiliación | SURARIO', en: 'Affiliate Transparency | SURARIO' },
    description: { es: 'Cómo funcionan los enlaces de afiliación en SURARIO y cómo mantenemos la independencia editorial.', en: 'How affiliate links work on SURARIO and how we keep editorial independence.' },
    heading: { es: 'Transparencia de afiliación', en: 'Affiliate transparency' },
    intro: { es: 'Explicamos con claridad cuándo un enlace puede generar una comisión y cómo eso no altera nuestras recomendaciones.', en: 'We clearly explain when a link may earn a commission and how that does not change our recommendations.' },
  },
];

export function routePath(page: PageId, language: Language): string {
  if (page === 'admin') return '/admin';
  const route = SEO_ROUTES.find((r) => r.page === page);
  if (!route) return `/${language}`;
  const slug = route.slug[language];
  return slug ? `/${language}/${slug}` : `/${language}`;
}

export function parsePath(pathname: string): { page: PageId; language: Language } | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/admin') return { page: 'admin', language: 'es' };
  const parts = clean.split('/').filter(Boolean);
  if (parts.length === 0) return null;
  const [lang, slug] = parts;
  if (lang !== 'es' && lang !== 'en') return null;
  if (parts.length > 2) return null;
  const route = SEO_ROUTES.find((r) => r.slug[lang] === (slug ?? ''));
  if (!route) return null;
  return { page: route.page, language: lang };
}

export function seoFor(page: PageId, language: Language): SeoRoute | undefined {
  return SEO_ROUTES.find((r) => r.page === page);
}
