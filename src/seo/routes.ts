import type { Language, PageId } from '../types';
import { ACCOMMODATIONS, ACTIVITIES, ARTICLES, DESTINATIONS } from '../data/patagoniaData';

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
    title: { es: 'Guía de viaje de la Patagonia y la Antártida: itinerarios | SURARIO', en: 'Patagonia Travel Guide & Antarctica Itineraries | SURARIO' },
    description: { es: 'Guía independiente de la Patagonia y la Antártida: itinerarios de 7, 14 y 21 días, mejor época, presupuesto, glaciares, Ushuaia y expediciones antárticas.', en: 'Independent Patagonia travel guide: 7, 14 and 21-day itineraries, best time to visit, trip costs, glaciers, Ushuaia and Antarctica expeditions.' },
    heading: { es: 'Guía de viaje de la Patagonia y la Antártida', en: 'Patagonia and Antarctica travel guide' },
    intro: { es: 'Guía editorial independiente para recorrer la Patagonia argentina y chilena, Tierra del Fuego y la Antártida: itinerarios según tus días, qué ver, dónde dormir, qué expedición elegir y cómo enlazar cada ruta sin etapas imposibles.', en: 'An independent Patagonia travel guide to Argentine and Chilean Patagonia, Tierra del Fuego and Antarctica: itineraries by trip length, what to see, where to stay, which expedition to choose and how to connect each route.' },
  },
  {
    page: 'destinos', slug: { es: 'destinos', en: 'destinations' }, priority: 0.9,
    title: { es: 'Destinos de la Patagonia: qué ver en Argentina y Chile | SURARIO', en: 'Patagonia Destinations: What to See in Argentina & Chile | SURARIO' },
    description: { es: 'El Chaltén, El Calafate, Torres del Paine, Ushuaia, Bariloche y más: guía de los destinos imprescindibles de la Patagonia.', en: 'El Chaltén, El Calafate, Torres del Paine, Ushuaia, Bariloche and more: a guide to Patagonia’s essential destinations.' },
    heading: { es: 'Destinos de la Patagonia', en: 'Patagonia destinations' },
    intro: { es: 'De los lagos andinos a Cabo de Hornos: los lugares que merece la pena conocer en la Patagonia argentina y chilena, con contexto práctico para elegir tu ruta.', en: 'From the Andean lakes to Cape Horn: the places worth knowing in Argentine and Chilean Patagonia, with practical context to choose your route.' },
  },
  {
    page: 'mapa', slug: { es: 'mapa', en: 'map' }, priority: 0.7,
    title: { es: 'Mapa de la Patagonia: destinos, parques y distancias | SURARIO', en: 'Map of Patagonia: Destinations, Parks & Distances | SURARIO' },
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
    description: { es: 'Itinerarios por la Patagonia de 7, 14 y 21 días: El Calafate, El Chaltén, Torres del Paine y Ushuaia con distancias, etapas y orden lógico de ruta.', en: 'Patagonia itineraries for 7, 14 and 21 days: El Calafate, El Chaltén, Torres del Paine and Ushuaia with distances, stages and a logical route order.' },
    heading: { es: 'Itinerarios por la Patagonia', en: 'Patagonia itineraries' },
    intro: { es: 'Rutas pensadas con distancias y tiempos reales para enlazar la Patagonia argentina y chilena sin prisas ni etapas imposibles.', en: 'Routes built around real distances and timings to connect Argentine and Chilean Patagonia without impossible stages.' },
  },
  {
    page: 'guias', slug: { es: 'guias', en: 'guides' }, priority: 0.95,
    title: { es: 'Guía de viaje de la Patagonia: itinerarios, costos y mejor época | SURARIO', en: 'Patagonia Travel Guide: Itineraries, Costs & Best Time | SURARIO' },
    description: { es: 'Prepara tu viaje a la Patagonia con guías verificadas: itinerarios de 7, 14 y 21 días, cuánto cuesta, mejor época mes a mes y qué ver en Ushuaia en 2 días.', en: 'Plan your Patagonia trip with checked guides: 7, 14 and 21-day itineraries, how much it costs, the best time month by month and Ushuaia in 2 days.' },
    heading: { es: 'Guía de viaje de la Patagonia', en: 'Patagonia travel guide' },
    intro: { es: 'Todo para preparar tu viaje a la Patagonia argentina y chilena en un solo lugar: itinerarios según los días que tengas, presupuesto orientativo, mejor época para cada plan y guías de Ushuaia, glaciares y Torres del Paine, con la Antártida a un paso.', en: 'Everything to plan a trip to Argentine and Chilean Patagonia in one place: itineraries by trip length, indicative budgets, the best time for each plan, and guides to Ushuaia, glaciers and Torres del Paine, with Antarctica one step beyond.' },
  },
  {
    page: 'antartida', slug: { es: 'antartida', en: 'antarctica' }, priority: 0.95,
    title: { es: 'Antártida: expediciones desde Ushuaia y guía completa | SURARIO', en: 'Antarctica: Expeditions from Ushuaia and Complete Guide | SURARIO' },
    description: { es: 'Guía de la Antártida unida a la Patagonia: expediciones desde Ushuaia y Punta Arenas, temporada, costos orientativos, equipaje e itinerarios combinados.', en: 'Antarctica guide joined with Patagonia: expeditions from Ushuaia and Punta Arenas, season, indicative costs, packing and combined itineraries.' },
    heading: { es: 'Viajar a la Antártida desde la Patagonia', en: 'Travelling to Antarctica from Patagonia' },
    intro: { es: 'Del fin del continente al continente blanco: cómo viajar a la Antártida desde Ushuaia y Punta Arenas, y cómo combinarlo con la Patagonia.', en: 'From the end of the continent to the white continent: how to travel to Antarctica from Ushuaia and Punta Arenas, and how to combine it with Patagonia.' },
  },
  {
    page: 'antartida-guia', slug: { es: 'antartida/guia-completa', en: 'antarctica/complete-guide' }, priority: 0.9,
    title: { es: 'Cómo viajar a la Antártida: guía completa | SURARIO', en: 'How to Travel to Antarctica: Complete Guide | SURARIO' },
    description: { es: 'Cómo viajar a la Antártida paso a paso: expedición desde Ushuaia cruzando el Drake o fly-cruise desde Punta Arenas, temporada de noviembre a marzo, duración y reserva.', en: 'How to travel to Antarctica step by step: expedition from Ushuaia across the Drake or fly-cruise from Punta Arenas, November–March season, duration and booking.' },
    heading: { es: 'Cómo viajar a la Antártida', en: 'How to travel to Antarctica' },
    intro: { es: 'Se viaja en expedición regulada, normalmente desde Ushuaia cruzando el pasaje de Drake o en fly-cruise desde Punta Arenas, entre noviembre y marzo. Aquí tienes puertos, duración, fauna y cómo reservar paso a paso.', en: 'You travel on a regulated expedition, usually from Ushuaia across the Drake Passage or by fly-cruise from Punta Arenas, between November and March. Ports, duration, wildlife and how to book, step by step.' },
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
    title: { es: 'Temporada en la Antártida: cuándo ir mes a mes | SURARIO', en: 'Antarctica Season: Best Time to Go Month by Month | SURARIO' },
    description: { es: 'Rangos orientativos de costo por tipo de expedición antártica y temporada, qué incluye una tarifa y dónde ahorrar sin arriesgar el viaje.', en: 'Indicative cost ranges by Antarctic expedition type and season, what a fare includes and where to save without risking the trip.' },
    heading: { es: 'Temporada en la Antártida: cuándo ir', en: 'Antarctica season: when to go' },
    intro: { es: 'Presupuesto orientativo, temporada alta y baja, fly-cruise frente a Drake y costo de combinar Patagonia y Antártida.', en: 'Indicative budget, high and shoulder season, fly-cruise versus Drake and the cost of combining Patagonia and Antarctica.' },
  },
  {
    page: 'antartida-equipaje', slug: { es: 'antartida/equipaje-y-preparacion', en: 'antarctica/packing-and-preparation' }, priority: 0.9,
    title: { es: 'Cómo no pasar frío en la Antártida: equipaje y capas | SURARIO', en: 'How to Stay Warm in Antarctica: Packing List & Layers | SURARIO' },
    description: { es: 'Lista de equipaje para la Antártida y sistema de tres capas para no pasar frío en los desembarcos: qué llevar, qué presta el operador, seguro con evacuación y mareo.', en: 'Antarctica packing list and the three-layer system to stay warm on landings: what to bring, what the operator provides, evacuation insurance and seasickness.' },
    heading: { es: 'Cómo no pasar frío en la Antártida: equipaje y capas', en: 'How to stay warm in Antarctica: packing and layers' },
    intro: { es: 'Para no pasar frío en la Antártida manda el sistema de tres capas —base térmica, aislamiento y exterior impermeable— más gorro, manoplas y protección solar. Qué llevar, qué presta el operador y cómo preparar seguro, salud y mareo.', en: 'Staying warm in Antarctica comes down to three layers — thermal base, insulation and waterproof outer — plus hat, mittens and sun protection. What to bring, what the operator provides, and insurance, health and seasickness prep.' },
  },
  {
    page: 'antartida-itinerarios', slug: { es: 'antartida/itinerarios-patagonia-antartida', en: 'antarctica/patagonia-antarctica-itineraries' }, priority: 0.95,
    title: { es: 'Patagonia y Antártida en un viaje: itinerarios de 14, 21 y 28 días | SURARIO', en: 'Patagonia and Antarctica Trip: 14, 21 & 28-Day Itineraries | SURARIO' },
    description: { es: 'Viaje combinado Patagonia y Antártida de 14, 21 y 28 días: Ushuaia está a unos 1.000 km de la península Antártica; ordena glaciares, Paine y expedición sin etapas imposibles.', en: 'Combined Patagonia and Antarctica trip in 14, 21 and 28 days: Ushuaia is about 1,000 km from the Antarctic Peninsula; order glaciers, Paine and expedition without impossible stages.' },
    heading: { es: 'Patagonia y Antártida en un solo viaje', en: 'Patagonia and Antarctica in one trip' },
    intro: { es: 'Sí, Patagonia y Antártida caben en un solo viaje: Ushuaia, la puerta habitual, está a unos 1.000 km de la península Antártica. Rutas de 14, 21 y 28 días con márgenes de embarque y orden lógico entre glaciares, Paine, Tierra del Fuego y la expedición.', en: 'Yes, Patagonia and Antarctica fit in one trip: Ushuaia, the usual gateway, is about 1,000 km from the Antarctic Peninsula. Routes of 14, 21 and 28 days with embarkation buffers and a logical order across glaciers, Paine, Tierra del Fuego and the expedition.' },
  },
  {
    page: 'antartida-costo-2027', slug: { es: 'antartida/cuanto-cuesta-viajar-antartida-2027', en: 'antarctica/antarctica-trip-cost-2027' }, priority: 0.95,
    title: { es: '¿Cuánto cuesta viajar a la Antártida en 2027? | SURARIO', en: 'How Much Does an Antarctica Trip Cost in 2027? | SURARIO' },
    description: { es: 'Una expedición clásica a la península Antártica en 2027 cuesta orientativamente 8.700–18.000 USD por persona; fly-cruise desde unos 14.700 USD. Extras, tabla por tipo de viaje y cómo ahorrar.', en: 'A classic Antarctic Peninsula expedition in 2027 costs an indicative US$8,700–18,000 per person; fly-cruise from about US$14,700. Extras, costs by trip type and how to save.' },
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
    page: 'antartida-drake-vs-aerocrucero', slug: { es: 'antartida/drake-o-aerocrucero', en: 'antarctica/drake-passage-or-fly-cruise' }, priority: 0.95,
    title: { es: 'Pasaje de Drake o aerocrucero: cómo llegar a la Antártida | SURARIO', en: 'Drake Passage or Fly-Cruise? How to Get to Antarctica | SURARIO' },
    description: { es: 'Comparativa completa entre cruzar el pasaje de Drake desde Ushuaia y volar en aerocrucero desde Punta Arenas: precio, mareo, tiempo y riesgos.', en: 'Full comparison of sailing the Drake Passage from Ushuaia versus fly-cruise from Punta Arenas: price, seasickness, time and risks.' },
    heading: { es: 'Pasaje de Drake o aerocrucero: cómo llegar a la Antártida', en: 'Drake Passage or fly-cruise: how to get to Antarctica' },
    intro: { es: 'Precio por noche, mareo, riesgo meteorológico y combinación patagónica: qué forma de llegar a la Antártida te conviene.', en: 'Price per night, seasickness, weather risk and Patagonia pairing: which way to reach Antarctica suits you.' },
  },
  {
    page: 'antartida-combinado-presupuesto', slug: { es: 'antartida/patagonia-antartida-presupuesto', en: 'antarctica/patagonia-antarctica-budget' }, priority: 0.95,
    title: { es: 'Presupuesto Patagonia + Antártida: coste total del viaje | SURARIO', en: 'Patagonia + Antarctica Budget: Total Trip Cost | SURARIO' },
    description: { es: 'Presupuesto orientativo e itinerarios combinados Patagonia y Antártida de 14, 21 y 28 días, con orden de reserva y márgenes de embarque.', en: 'Indicative budgets and combined Patagonia and Antarctica itineraries for 14, 21 and 28 days, with booking order and embarkation buffers.' },
    heading: { es: 'Patagonia + Antártida con presupuesto', en: 'Patagonia + Antarctica with a budget' },
    intro: { es: 'Cuánto cuesta el viaje austral completo según duración, qué reservar primero y cómo ordenar glaciares, Paine y expedición.', en: 'What the complete southern journey costs by length, what to book first and how to order glaciers, Paine and the expedition.' },
  },
  {
    page: 'guia-costo-patagonia', slug: { es: 'guias/cuanto-cuesta-viajar-patagonia', en: 'guides/patagonia-trip-cost' }, priority: 0.95,
    title: { es: '¿Cuánto cuesta viajar a la Patagonia? Presupuesto 2027 por día | SURARIO', en: 'How Much Does It Cost to Travel to Patagonia? 2027 Budget | SURARIO' },
    description: { es: 'Viajar a la Patagonia cuesta orientativamente 50–120 USD/día en modo económico y 130–250 USD/día en modo medio, sin vuelo internacional. Ejemplos de 7 y 14 días y cómo ahorrar.', en: 'Travelling to Patagonia costs an indicative US$50–120/day budget and US$130–250/day mid-range, excluding international flights. 7 and 14-day examples and how to save.' },
    heading: { es: '¿Cuánto cuesta viajar a la Patagonia?', en: 'How much does a Patagonia trip cost?' },
    intro: { es: 'Respuesta corta: 50–120 USD por persona y día en modo económico, 130–250 USD en modo medio y desde 300 USD en confort, sin vuelo internacional. Rangos orientativos, qué encarece el viaje y ejemplo de 7 días en El Calafate y El Chaltén.', en: 'Short answer: US$50–120 per person per day budget, US$130–250 mid-range and from US$300 for comfort, excluding international flights. Indicative ranges, what drives costs up and a 7-day El Calafate and El Chaltén example.' },
  },
  {
    page: 'guia-ushuaia-2-dias', slug: { es: 'guias/que-ver-en-ushuaia-2-dias', en: 'guides/ushuaia-in-2-days' }, priority: 0.9,
    title: { es: 'Qué ver en Ushuaia en 2 días: itinerario | SURARIO', en: 'What to See in Ushuaia in 2 Days: Itinerary | SURARIO' },
    description: { es: 'Ushuaia en 2 días: Parque Nacional Tierra del Fuego, Tren del Fin del Mundo, canal Beagle, faro Les Éclaireurs y pingüinos en isla Martillo.', en: 'Ushuaia in 2 days: Tierra del Fuego National Park, End of the World Train, Beagle Channel, Les Éclaireurs lighthouse and Martillo penguins.' },
    heading: { es: 'Qué ver en Ushuaia en 2 días', en: 'What to see in Ushuaia in 2 days' },
    intro: { es: 'Un día para el Parque Nacional Tierra del Fuego y otro para el canal Beagle, con variantes según temporada y embarque a la Antártida.', en: 'One day for Tierra del Fuego National Park and one for the Beagle Channel, with variants by season and Antarctic embarkation.' },
  },
  {
    page: 'guia-mejor-epoca-patagonia', slug: { es: 'guias/mejor-epoca-viajar-patagonia', en: 'guides/best-time-to-visit-patagonia' }, priority: 0.95,
    title: { es: 'Mejor época para viajar a la Patagonia: mejor mes según tu plan | SURARIO', en: 'Best Time to Visit Patagonia: Best Month by Month | SURARIO' },
    description: { es: 'La mejor época para viajar a la Patagonia es de octubre a abril; noviembre y marzo dan el mejor equilibrio para trekking. Ballenas y pingüinos, otoño en abril y nieve en invierno, mes a mes.', en: 'The best time to visit Patagonia is October to April; November and March give the best trekking balance. Whales and penguins, April autumn and winter snow, month by month.' },
    heading: { es: 'Mejor época para viajar a la Patagonia', en: 'Best time to visit Patagonia' },
    intro: { es: 'Respuesta corta: viaja de octubre a abril; para trekking, noviembre y marzo son los mejores meses por clima, luz, gente y precio. Calendario mes a mes: fauna atlántica, otoño, viento y ventana para combinar con la Antártida.', en: 'Short answer: visit from October to April; for trekking, November and March are the best months for weather, light, crowds and price. Month by month: Atlantic wildlife, autumn, wind and the Antarctica window.' },
  },
  {
    page: 'proveedores', slug: { es: 'proveedores', en: 'providers' }, priority: 0.5,
    title: { es: 'Publica tu alojamiento o tour en la Patagonia | SURARIO', en: 'List Your Patagonia Lodge or Tour | SURARIO' },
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

export interface DestinationSeoRoute {
  destinationId: string;
  slug: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  heading: Record<Language, string>;
  intro: Record<Language, string>;
  priority: number;
}

const MONTHS_EN: Record<string, string> = {
  enero: 'January', febrero: 'February', marzo: 'March', abril: 'April', mayo: 'May', junio: 'June',
  julio: 'July', agosto: 'August', septiembre: 'September', octubre: 'October', noviembre: 'November', diciembre: 'December',
};

export function seasonEn(bestSeason: string): string {
  return bestSeason.replace(/\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b/gi,
    (m) => MONTHS_EN[m.toLowerCase()] ?? m);
}

function shortName(name: string): string {
  return name.split(' & ')[0].trim();
}

function clip(text: string, max = 155): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

export const DESTINATION_ROUTES: DestinationSeoRoute[] = DESTINATIONS.map((dest) => {
  const short = shortName(dest.nameEn ?? dest.name);
  const shortEs = shortName(dest.name);
  return {
    destinationId: dest.id,
    slug: { es: `destinos/${dest.id}`, en: `destinations/${dest.id}` },
    title: {
      es: `${shortEs}: qué ver, mejor época y cómo llegar | SURARIO`,
      en: `${short}: What to See, Best Time & How to Get There | SURARIO`,
    },
    description: {
      es: clip(`${dest.tagline}. Mejor época, cómo llegar y cuántos días dedicarle a ${shortEs} (${dest.region}).`),
      en: clip(dest.descriptionEn ? `${dest.descriptionEn} Best time, how to get there and how many days in ${short}.` : `${short} travel guide (${dest.regionEn ?? dest.region}, ${dest.country}): what to see, best time to visit, how to get there and how many days you need.`),
    },
    heading: {
      es: `${dest.name}: qué ver y cómo llegar`,
      en: `${dest.nameEn ?? dest.name}: what to see and how to get there`,
    },
    intro: {
      es: dest.description,
      en: dest.descriptionEn ?? `${short} is one of the essential stops in ${dest.country === 'Chile' ? 'Chilean' : 'Argentine'} Patagonia (${dest.region}). This guide covers what to see, the best time to visit, how to get there and how many days to allow.`,
    },
    priority: dest.isPopular ? 0.85 : 0.7,
  };
});

export function destinationRoutePath(destinationId: string, language: Language): string {
  const route = DESTINATION_ROUTES.find((r) => r.destinationId === destinationId);
  return route ? `/${language}/${route.slug[language]}` : `/${language}/${language === 'en' ? 'destinations' : 'destinos'}`;
}

export function destinationSeoFor(destinationId: string): DestinationSeoRoute | undefined {
  return DESTINATION_ROUTES.find((r) => r.destinationId === destinationId);
}


export type DetailKind = 'accommodation' | 'activity' | 'article';

export interface DetailSeoRoute {
  kind: DetailKind;
  id: string;
  slug: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  heading: Record<Language, string>;
  intro: Record<Language, string>;
  image: string;
  priority: number;
}

export function slugify(text: string, language: Language = 'es'): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, language === 'en' ? ' and ' : ' y ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');
}

const DEMO_ES = 'Ficha editorial de demostración: no es una oferta reservable ni disponibilidad en tiempo real.';
const DEMO_EN = 'Editorial demo listing: not a bookable offer or real-time availability.';

export const DETAIL_ROUTES: DetailSeoRoute[] = [
  ...ACCOMMODATIONS.map((acc): DetailSeoRoute => ({
    kind: 'accommodation', id: acc.id,
    slug: { es: `alojamientos/${slugify(acc.name)}`, en: `accommodations/${slugify(acc.nameEn ?? acc.name, 'en')}` },
    title: {
      es: `${acc.name} en ${acc.destinationName}: dónde dormir | SURARIO`,
      en: `${acc.nameEn ?? acc.name} in ${acc.destinationName}: Where to Stay | SURARIO`,
    },
    description: {
      es: clip(`${acc.shortDescription} ${acc.typeLabel} en ${acc.destinationName}. ${DEMO_ES}`),
      en: clip(`${acc.shortDescriptionEn ?? acc.shortDescription} ${acc.typeLabelEn ?? acc.typeLabel} in ${acc.destinationName}. ${DEMO_EN}`),
    },
    heading: { es: `${acc.name} — ${acc.destinationName}`, en: `${acc.nameEn ?? acc.name} — ${acc.destinationName}` },
    intro: { es: acc.longDescription, en: acc.longDescriptionEn ?? acc.longDescription },
    image: acc.image, priority: 0.6,
  })),
  ...ACTIVITIES.map((act): DetailSeoRoute => ({
    kind: 'activity', id: act.id,
    slug: { es: `excursiones/${slugify(act.title)}`, en: `tours/${slugify(act.titleEn ?? act.title, 'en')}` },
    title: {
      es: `${act.title}: excursión en ${act.destinationName} | SURARIO`,
      en: `${act.titleEn ?? act.title}: Tour in ${act.destinationName} | SURARIO`,
    },
    description: {
      es: clip(`${act.shortDescription} Duración: ${act.duration}. ${DEMO_ES}`),
      en: clip(`${act.descriptionEn ?? act.shortDescription} Duration: ${act.durationEn ?? act.duration}. ${DEMO_EN}`),
    },
    heading: { es: act.title, en: act.titleEn ?? act.title },
    intro: { es: act.fullDescription, en: act.fullDescriptionEn ?? act.fullDescription },
    image: act.image, priority: 0.65,
  })),
  ...ARTICLES.map((art): DetailSeoRoute => ({
    kind: 'article', id: art.id,
    slug: { es: `guias/${art.slug}`, en: `guides/${slugify(art.titleEn ?? art.slug, 'en')}` },
    title: {
      es: `${art.title} | SURARIO`,
      en: `${art.titleEn ?? art.title} | SURARIO`,
    },
    description: {
      es: clip(art.excerpt),
      en: clip(art.excerptEn ?? art.excerpt),
    },
    heading: { es: art.title, en: art.titleEn ?? art.title },
    intro: { es: art.excerpt, en: art.excerptEn ?? art.excerpt },
    image: art.image, priority: 0.7,
  })),
];

export function detailRoutePath(kind: DetailKind, id: string, language: Language): string {
  const route = DETAIL_ROUTES.find((r) => r.kind === kind && r.id === id);
  if (!route) return routePath(kind === 'accommodation' ? 'alojamientos' : kind === 'activity' ? 'excursiones' : 'guias', language);
  return `/${language}/${route.slug[language]}`;
}

export function detailSeoFor(kind: DetailKind, id: string): DetailSeoRoute | undefined {
  return DETAIL_ROUTES.find((r) => r.kind === kind && r.id === id);
}

export function routePath(page: PageId, language: Language): string {
  if (page === 'admin') return '/admin';
  const route = SEO_ROUTES.find((r) => r.page === page);
  if (!route) return `/${language}`;
  const slug = route.slug[language];
  return slug ? `/${language}/${slug}` : `/${language}`;
}

export function parsePath(pathname: string): { page: PageId; language: Language; destinationId?: string; detailKind?: DetailKind; detailId?: string } | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/admin') return { page: 'admin', language: 'es' };
  const parts = clean.split('/').filter(Boolean);
  if (parts.length === 0) return null;
  const [lang, ...slugParts] = parts;
  if (lang !== 'es' && lang !== 'en') return null;
  const slug = slugParts.join('/');
  const destination = DESTINATION_ROUTES.find((r) => r.slug[lang] === slug);
  if (destination) return { page: 'destinos', language: lang, destinationId: destination.destinationId };
  const detail = DETAIL_ROUTES.find((r) => r.slug[lang] === slug);
  if (detail) {
    const page: PageId = detail.kind === 'accommodation' ? 'alojamientos' : detail.kind === 'activity' ? 'excursiones' : 'guias';
    return { page, language: lang, detailKind: detail.kind, detailId: detail.id };
  }
  const route = SEO_ROUTES.find((r) => r.slug[lang] === slug);
  if (!route) return null;
  return { page: route.page, language: lang };
}

export function seoFor(page: PageId, language: Language): SeoRoute | undefined {
  return SEO_ROUTES.find((r) => r.page === page);
}
