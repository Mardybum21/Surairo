import type { Language, PageId } from '../types';
import { DESTINATION_GUIDES } from '../data/platformGuides';
import { MARKETPLACE_LISTINGS } from '../data/marketplace';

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

const BASE_ROUTES: SeoRoute[] = [
  {
    page: 'inicio', slug: { es: '', en: '' }, priority: 1,
    title: { es: 'SURARIO – Guía de viajes por la Patagonia y la Antártida', en: 'SURARIO – Patagonia & Antarctica Travel Guide' },
    description: { es: 'Descubre la Patagonia argentina y chilena y la Antártida: destinos, expediciones desde Ushuaia, alojamientos, rutas e itinerarios combinados al extremo sur.', en: 'Discover Argentine and Chilean Patagonia and Antarctica: destinations, expeditions from Ushuaia, stays, routes and combined far-south itineraries.' },
    heading: { es: 'Patagonia + Antártida, mejor descubiertas', en: 'Patagonia + Antarctica, better discovered' },
    intro: { es: 'Guía editorial independiente para recorrer la Patagonia argentina y chilena, Tierra del Fuego y la Antártida: qué ver, dónde dormir, qué expedición elegir y cómo enlazar cada ruta.', en: 'An independent editorial guide to Argentine and Chilean Patagonia, Tierra del Fuego and Antarctica: what to see, where to stay, which expedition to choose and how to connect each route.' },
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
    page: 'antartida', slug: { es: 'antartida', en: 'antarctica' }, priority: 0.95,
    title: { es: 'Antártida: expediciones desde Ushuaia y guía completa | SURARIO', en: 'Antarctica: Expeditions from Ushuaia and Complete Guide | SURARIO' },
    description: { es: 'Guía de la Antártida unida a la Patagonia: expediciones desde Ushuaia y Punta Arenas, temporada, costos orientativos, equipaje e itinerarios combinados.', en: 'Antarctica guide joined with Patagonia: expeditions from Ushuaia and Punta Arenas, season, indicative costs, packing and combined itineraries.' },
    heading: { es: 'Antártida', en: 'Antarctica' },
    intro: { es: 'Del fin del continente al continente blanco: cómo viajar a la Antártida desde Ushuaia y Punta Arenas, y cómo combinarlo con la Patagonia.', en: 'From the end of the continent to the white continent: how to travel to Antarctica from Ushuaia and Punta Arenas, and how to combine it with Patagonia.' },
  },
  {
    page: 'antartida-guia', slug: { es: 'antartida/guia-completa', en: 'antarctica/complete-guide' }, priority: 0.9,
    title: { es: 'Cómo viajar a la Antártida: guía completa | SURARIO', en: 'How to Travel to Antarctica: Complete Guide | SURARIO' },
    description: { es: 'Cuándo ir a la Antártida, desde dónde salir, cuánto dura una expedición, qué se ve en la península Antártica y cómo reservar sin equivocarse.', en: 'When to go to Antarctica, where to depart from, how long an expedition lasts, what you see on the Antarctic Peninsula and how to book well.' },
    heading: { es: 'Cómo viajar a la Antártida', en: 'How to travel to Antarctica' },
    intro: { es: 'Temporada austral, puertos de salida, duración, fauna y reserva de expediciones antárticas, explicado paso a paso.', en: 'Austral season, departure ports, duration, wildlife and booking Antarctic expeditions, explained step by step.' },
  },
  {
    page: 'antartida-expediciones', slug: { es: 'antartida/expediciones', en: 'antarctica/expeditions' }, priority: 0.9,
    title: { es: 'Expediciones a la Antártida desde Ushuaia: cómo elegir | SURARIO', en: 'Antarctica Expeditions from Ushuaia: How to Choose | SURARIO' },
    description: { es: 'Pasaje de Drake frente a fly-cruise, tamaño de barco, rutas a la península, círculo polar y Georgia del Sur, actividades y letra pequeña.', en: 'Drake Passage versus fly-cruise, ship size, Peninsula, Antarctic Circle and South Georgia routes, activities and fine print.' },
    heading: { es: 'Expediciones a la Antártida', en: 'Antarctica expeditions' },
    intro: { es: 'Cómo elegir barco, ruta y tipo de expedición antártica según tiempo, presupuesto, mareo y prioridades de fauna.', en: 'How to choose ship, route and expedition type according to time, budget, seasickness and wildlife priorities.' },
  },
  {
    page: 'antartida-ushuaia', slug: { es: 'antartida/ushuaia-puerta-antartida', en: 'antarctica/ushuaia-gateway-to-antarctica' }, priority: 0.85,
    title: { es: 'Ushuaia, puerta de la Antártida | SURARIO', en: 'Ushuaia, Gateway to Antarctica | SURARIO' },
    description: { es: 'Cómo llegar a Ushuaia, cuántos días quedarse antes de embarcar a la Antártida, qué hacer en el canal Beagle y cómo enlazar con la Patagonia.', en: 'How to reach Ushuaia, how many days to stay before embarking for Antarctica, what to do on the Beagle Channel and how to link with Patagonia.' },
    heading: { es: 'Ushuaia, puerta de la Antártida', en: 'Ushuaia, gateway to Antarctica' },
    intro: { es: 'Logística de embarque, días de margen y planes en Tierra del Fuego antes y después de tu expedición antártica.', en: 'Embarkation logistics, buffer days and Tierra del Fuego plans before and after your Antarctic expedition.' },
  },
  {
    page: 'antartida-costos-temporada', slug: { es: 'antartida/costos-y-temporada', en: 'antarctica/costs-and-season' }, priority: 0.85,
    title: { es: 'Cuánto cuesta viajar a la Antártida y cuándo ir | SURARIO', en: 'How Much an Antarctica Trip Costs and When to Go | SURARIO' },
    description: { es: 'Rangos orientativos de costo por tipo de expedición antártica y temporada, qué incluye una tarifa y dónde ahorrar sin arriesgar el viaje.', en: 'Indicative cost ranges by Antarctic expedition type and season, what a fare includes and where to save without risking the trip.' },
    heading: { es: 'Costos y temporada en la Antártida', en: 'Antarctica costs and season' },
    intro: { es: 'Presupuesto orientativo, temporada alta y baja, fly-cruise frente a Drake y costo de combinar Patagonia y Antártida.', en: 'Indicative budget, high and shoulder season, fly-cruise versus Drake and the cost of combining Patagonia and Antarctica.' },
  },
  {
    page: 'antartida-equipaje', slug: { es: 'antartida/equipaje-y-preparacion', en: 'antarctica/packing-and-preparation' }, priority: 0.8,
    title: { es: 'Equipaje para la Antártida: capas, seguro y salud | SURARIO', en: 'Antarctica Packing: Layers, Insurance and Health | SURARIO' },
    description: { es: 'Qué llevar a una expedición antártica, qué presta el operador, sistema de capas, seguro con evacuación, salud y mareo en el Drake.', en: 'What to bring on an Antarctic expedition, what the operator provides, layering, evacuation insurance, health and Drake seasickness.' },
    heading: { es: 'Equipaje y preparación para la Antártida', en: 'Antarctica packing and preparation' },
    intro: { es: 'Capas, botas, protección solar, seguro, formularios médicos y vida a bordo antes de zarpar al continente blanco.', en: 'Layers, boots, sun protection, insurance, medical forms and life on board before sailing to the white continent.' },
  },
  {
    page: 'antartida-itinerarios', slug: { es: 'antartida/itinerarios-patagonia-antartida', en: 'antarctica/patagonia-antarctica-itineraries' }, priority: 0.9,
    title: { es: 'Patagonia + Antártida: itinerarios de 14, 21 y 28 días | SURARIO', en: 'Patagonia + Antarctica: 14, 21 and 28-Day Itineraries | SURARIO' },
    description: { es: 'Itinerarios combinados Patagonia y Antártida: Ushuaia, El Calafate, Torres del Paine y expedición antártica ordenados sin etapas imposibles.', en: 'Combined Patagonia and Antarctica itineraries: Ushuaia, El Calafate, Torres del Paine and an Antarctic expedition ordered without impossible stages.' },
    heading: { es: 'Patagonia + Antártida en un solo viaje', en: 'Patagonia + Antarctica in one trip' },
    intro: { es: 'Rutas combinadas de 14, 21 y 28 días con márgenes de embarque y orden lógico entre glaciares, Paine, Tierra del Fuego y la expedición.', en: 'Combined 14, 21 and 28-day routes with embarkation buffers and a logical order across glaciers, Paine, Tierra del Fuego and the expedition.' },
  },
  {
    page: 'antartida-costo-2027', slug: { es: 'antartida/cuanto-cuesta-viajar-antartida-2027', en: 'antarctica/antarctica-trip-cost-2027' }, priority: 0.95,
    title: { es: '¿Cuánto cuesta viajar a la Antártida en 2027? | SURARIO', en: 'How Much Does an Antarctica Trip Cost in 2027? | SURARIO' },
    description: { es: 'Costo orientativo de una expedición a la Antártida en 2027 por tipo de viaje: península, fly-cruise, Georgia del Sur, extras y cómo ahorrar.', en: 'Indicative 2027 Antarctica expedition costs by trip type: Peninsula, fly-cruise, South Georgia, extras and how to save.' },
    heading: { es: '¿Cuánto cuesta viajar a la Antártida en 2027?', en: 'How much does an Antarctica trip cost in 2027?' },
    intro: { es: 'Rangos orientativos verificados en diciembre de 2026: península clásica, círculo polar, fly-cruise y Georgia del Sur, con los gastos que no salen en la portada.', en: 'Indicative ranges checked in December 2026: classic Peninsula, Antarctic Circle, fly-cruise and South Georgia, plus the costs that never make the headline.' },
  },
  {
    page: 'antartida-solo-sin-suplemento', slug: { es: 'antartida/viajar-solo-sin-suplemento', en: 'antarctica/solo-travel-no-single-supplement' }, priority: 0.9,
    title: { es: 'Antártida en solitario sin suplemento individual | SURARIO', en: 'Solo Antarctica Without the Single Supplement | SURARIO' },
    description: { es: 'Cómo viajar a la Antártida en solitario sin suplemento: compartir cabina, plazas individuales limitadas y suplementos reducidos.', en: 'How to travel solo to Antarctica without the single supplement: cabin sharing, limited solo berths and reduced supplements.' },
    heading: { es: 'Antártida en solitario sin suplemento', en: 'Solo Antarctica without the supplement' },
    intro: { es: 'Compartir cabina, cupos individuales sin suplemento y la cláusula que debes confirmar antes de pagar tu expedición en solitario.', en: 'Cabin sharing, no-supplement solo quotas and the clause to confirm before paying for your solo expedition.' },
  },
  {
    page: 'antartida-last-minute-ushuaia', slug: { es: 'antartida/last-minute-ushuaia', en: 'antarctica/last-minute-ushuaia' }, priority: 0.9,
    title: { es: 'Last-minute en Ushuaia para ir a la Antártida | SURARIO', en: 'Last-Minute Antarctica Deals in Ushuaia | SURARIO' },
    description: { es: 'Cómo funcionan las plazas last-minute en Ushuaia para expediciones antárticas, qué llevar listo y cuándo la reserva anticipada sale mejor.', en: 'How last-minute Ushuaia berths for Antarctic expeditions work, what to have ready and when early booking wins.' },
    heading: { es: 'Last-minute en Ushuaia', en: 'Last minute in Ushuaia' },
    intro: { es: 'Plazas de última hora sin mitos: flexibilidad total, seguro listo y plan B patagónico, o reserva anticipada.', en: 'Last-minute berths without myths: total flexibility, insurance ready and a Patagonian plan B, or early booking.' },
  },
  {
    page: 'antartida-drake-vs-aerocrucero', slug: { es: 'antartida/drake-o-aerocrucero', en: 'antarctica/drake-passage-or-fly-cruise' }, priority: 0.9,
    title: { es: 'Drake o aerocrucero: cómo llegar a la Antártida | SURARIO', en: 'Drake Passage or Fly-Cruise: Reaching Antarctica | SURARIO' },
    description: { es: 'Comparativa completa entre cruzar el pasaje de Drake desde Ushuaia y volar en aerocrucero desde Punta Arenas: precio, mareo, tiempo y riesgos.', en: 'Full comparison of sailing the Drake Passage from Ushuaia versus fly-cruise from Punta Arenas: price, seasickness, time and risks.' },
    heading: { es: 'Drake o aerocrucero', en: 'Drake or fly-cruise' },
    intro: { es: 'Precio por noche, mareo, riesgo meteorológico y combinación patagónica: qué forma de llegar a la Antártida te conviene.', en: 'Price per night, seasickness, weather risk and Patagonia pairing: which way to reach Antarctica suits you.' },
  },
  {
    page: 'antartida-combinado-presupuesto', slug: { es: 'antartida/patagonia-antartida-presupuesto', en: 'antarctica/patagonia-antarctica-budget' }, priority: 0.95,
    title: { es: 'Patagonia + Antártida con presupuesto: 14, 21 y 28 días | SURARIO', en: 'Patagonia + Antarctica Budget: 14, 21 and 28 Days | SURARIO' },
    description: { es: 'Presupuesto orientativo e itinerarios combinados Patagonia y Antártida de 14, 21 y 28 días, con orden de reserva y márgenes de embarque.', en: 'Indicative budgets and combined Patagonia and Antarctica itineraries for 14, 21 and 28 days, with booking order and embarkation buffers.' },
    heading: { es: 'Patagonia + Antártida con presupuesto', en: 'Patagonia + Antarctica with a budget' },
    intro: { es: 'Cuánto cuesta el viaje austral completo según duración, qué reservar primero y cómo ordenar glaciares, Paine y expedición.', en: 'What the complete southern journey costs by length, what to book first and how to order glaciers, Paine and the expedition.' },
  },
  {
    page: 'reservas', slug: { es: 'reservas', en: 'bookings' }, priority: 0.95,
    title: { es: 'Reservas Patagonia y Antártida: tours, hoteles, balsas y coches | SURARIO', en: 'Patagonia & Antarctica Bookings: Tours, Hotels, Ferries and Cars | SURARIO' },
    description: { es: 'Todo en un solo lugar: excursiones con guía, hoteles y cabañas, tours de varios días, balsas y transbordadores, coches de alquiler, vuelos internos y expediciones antárticas.', en: 'Everything in one place: guided tours, hotels and cabins, multi-day tours, ferries, rental cars, domestic flights and Antarctic expeditions.' },
    heading: { es: 'Reservas: todo en un solo lugar', en: 'Bookings: everything in one place' },
    intro: { es: 'Excursiones con guía, hoteles y cabañas, tours, balsas y transbordadores, coches, vuelos y expediciones antárticas, ordenados por destino y tipo de reserva.', en: 'Guided tours, hotels and cabins, multi-day tours, ferries, cars, flights and Antarctic expeditions, organised by destination and booking type.' },
  },
  {
    page: 'material-equipaje', slug: { es: 'material-y-equipaje', en: 'gear-and-packing' }, priority: 0.9,
    title: { es: 'Material y equipaje para la Patagonia y la Antártida | SURARIO', en: 'Gear and Packing for Patagonia and Antarctica | SURARIO' },
    description: { es: 'Qué material comprar para la Patagonia y la Antártida: capas térmicas, botas, mochila, protección solar, seguro con evacuación y eSIM, por categorías.', en: 'What gear to buy for Patagonia and Antarctica: thermal layers, boots, backpack, sun protection, evacuation insurance and eSIM, by category.' },
    heading: { es: 'Material y equipaje', en: 'Gear and packing' },
    intro: { es: 'La lista de material por categorías para el viento patagónico y el frío antártico: qué llevar, qué comprar y qué suele prestar el operador.', en: 'The gear list by category for Patagonian wind and Antarctic cold: what to bring, what to buy and what operators usually provide.' },
  },
  {
    page: 'planificador', slug: { es: 'planificador', en: 'trip-planner' }, priority: 0.95,
    title: { es: 'Planificador Patagonia + Antártida: presupuesto, temporada e itinerarios | SURARIO', en: 'Patagonia + Antarctica Planner: Budget, Season and Itineraries | SURARIO' },
    description: { es: 'Planifica el viaje austral completo: presupuesto orientativo, mejor temporada, itinerarios de 7 a 28 días, orden de reserva y errores a evitar.', en: 'Plan the complete southern journey: indicative budget, best season, 7 to 28-day itineraries, booking order and mistakes to avoid.' },
    heading: { es: 'Planificador del viaje austral', en: 'Southern journey planner' },
    intro: { es: 'Presupuesto, temporada, itinerarios y orden de reserva para enlazar Patagonia y Antártida sin etapas imposibles.', en: 'Budget, season, itineraries and booking order to connect Patagonia and Antarctica without impossible stages.' },
  },
  {
    page: 'proveedores', slug: { es: 'proveedores', en: 'providers' }, priority: 0.5,
    title: { es: 'Proveedores y partners | SURARIO', en: 'Providers and Partners | SURARIO' },
    description: { es: 'Información para alojamientos, operadores y proveedores locales que quieran aparecer en SURARIO.', en: 'Information for accommodations, operators and local providers who want to be listed on SURARIO.' },
    heading: { es: 'Proveedores y partners', en: 'Providers and partners' },
    intro: { es: 'Si gestionas un alojamiento, una experiencia o una expedición en la Patagonia o la Antártida, aquí encontrarás cómo colaborar con SURARIO.', en: 'If you run accommodation, an experience or an expedition in Patagonia or Antarctica, here is how to work with SURARIO.' },
  },
  {
    page: 'contacto-creditos', slug: { es: 'contacto', en: 'contact' }, priority: 0.4,
    title: { es: 'Contacto | SURARIO', en: 'Contact | SURARIO' },
    description: { es: 'Contacta con SURARIO, la guía editorial independiente de la Patagonia argentina y chilena y la Antártida.', en: 'Contact SURARIO, the independent editorial guide to Argentine and Chilean Patagonia and Antarctica.' },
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

/** Guías completas por destino: /es/destinos/<id> y /en/destinations/<id>. */
const DESTINATION_ROUTES: SeoRoute[] = DESTINATION_GUIDES.map((guide) => ({
  page: `destino-guia:${guide.id}` as PublicPageId,
  slug: { es: `destinos/${guide.id}`, en: `destinations/${guide.id}` },
  priority: 0.9,
  title: {
    es: `${guide.name.es}: qué ver, excursiones, hoteles, restaurantes y balsas | SURARIO`,
    en: `${guide.name.en}: What to See, Tours, Hotels, Restaurants and Ferries | SURARIO`,
  },
  description: {
    es: `Guía completa de ${guide.name.es} en un solo lugar: información útil, excursiones con guía, hoteles y cabañas, restaurantes, transporte y balsas, y material recomendado.`,
    en: `Complete ${guide.name.en} guide in one place: useful information, guided tours, hotels and cabins, restaurants, transport and ferries, and recommended gear.`,
  },
  heading: guide.name,
  intro: guide.intro,
}));

const MARKETPLACE_ROUTES: SeoRoute[] = [
  {
    page: 'marketplace', slug: { es: 'marketplace', en: 'marketplace' }, priority: 0.95,
    title: { es: 'Marketplace Patagonia y Antártida: guías, cabañas, tours y balsas | SURARIO', en: 'Patagonia & Antarctica Marketplace: Guides, Cabins, Tours and Ferries | SURARIO' },
    description: { es: 'Busca, compara y solicita guías locales, tours, hoteles y cabañas, restaurantes, balsas y expediciones antárticas en un solo lugar.', en: 'Search, compare and request local guides, tours, hotels and cabins, restaurants, ferries and Antarctic expeditions in one place.' },
    heading: { es: 'Marketplace Patagonia + Antártida', en: 'Patagonia + Antarctica Marketplace' },
    intro: { es: 'Proveedores locales de la Patagonia y la Antártida en un solo lugar: busca, compara y solicita tu reserva dentro de SURARIO.', en: 'Local Patagonia and Antarctica providers in one place: search, compare and request your booking inside SURARIO.' },
  },
  {
    page: 'marketplace-publicar', slug: { es: 'marketplace/publica-tu-servicio', en: 'marketplace/list-your-service' }, priority: 0.7,
    title: { es: 'Publica tu servicio en SURARIO: guías, cabañas, tours y restaurantes | SURARIO', en: 'List Your Service on SURARIO: Guides, Cabins, Tours and Restaurants | SURARIO' },
    description: { es: '¿Ofreces un servicio en la Patagonia o la Antártida? Publica tu ficha en SURARIO sin cuota de alta y paga comisión solo por reserva cerrada.', en: 'Do you offer a service in Patagonia or Antarctica? List it on SURARIO with no sign-up fee and pay commission only on closed bookings.' },
    heading: { es: 'Publica tu servicio en SURARIO', en: 'List your service on SURARIO' },
    intro: { es: 'Propuesta de valor, comisión orientativa por categoría, requisitos y alta de interés para proveedores locales.', en: 'Value proposition, indicative commission by category, requirements and interest sign-up for local providers.' },
  },
  ...MARKETPLACE_LISTINGS.map((listing): SeoRoute => ({
    page: `marketplace-ficha:${listing.id}` as PublicPageId,
    slug: { es: `marketplace/${listing.id}`, en: `marketplace/${listing.id}` },
    priority: 0.6,
    title: { es: `${listing.title.es} | Marketplace SURARIO`, en: `${listing.title.en} | SURARIO Marketplace` },
    description: listing.summary,
    heading: listing.title,
    intro: listing.summary,
  })),
];

export const SEO_ROUTES: SeoRoute[] = [...BASE_ROUTES, ...DESTINATION_ROUTES, ...MARKETPLACE_ROUTES];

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
  const [lang, ...slugParts] = parts;
  if (lang !== 'es' && lang !== 'en') return null;
  const slug = slugParts.join('/');
  const route = SEO_ROUTES.find((r) => r.slug[lang] === slug);
  if (!route) return null;
  return { page: route.page, language: lang };
}

export function seoFor(page: PageId, language: Language): SeoRoute | undefined {
  return SEO_ROUTES.find((r) => r.page === page);
}
