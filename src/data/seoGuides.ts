import type { Language, PageId } from '../types';

export type SeoGuidePageId =
  | 'guia-costo-patagonia'
  | 'guia-ushuaia-2-dias'
  | 'guia-mejor-epoca-patagonia';

export interface SeoGuideSection {
  heading: Record<Language, string>;
  paragraphs: Record<Language, string[]>;
  bullets?: Record<Language, string[]>;
}

export interface SeoGuidePage {
  page: SeoGuidePageId;
  kicker: Record<Language, string>;
  title: Record<Language, string>;
  intro: Record<Language, string>;
  image: string;
  imageAlt: Record<Language, string>;
  highlights: Record<Language, string[]>;
  sections: SeoGuideSection[];
  table?: {
    caption: Record<Language, string>;
    headers: Record<Language, string[]>;
    rows: Record<Language, string[][]>;
    note: Record<Language, string>;
  };
  faqs: { question: Record<Language, string>; answer: Record<Language, string> }[];
  related: { page: PageId; label: Record<Language, string> }[];
  sources: { label: string; url: string }[];
  updated: string;
}

export const SEO_GUIDES: SeoGuidePage[] = [
  {
    page: 'guia-costo-patagonia',
    kicker: { es: 'Presupuesto · Patagonia', en: 'Budget · Patagonia' },
    title: {
      es: '¿Cuánto cuesta viajar a la Patagonia? Presupuesto realista por día',
      en: 'How much does a Patagonia trip cost? A realistic daily budget',
    },
    intro: {
      es: 'La Patagonia no es un destino barato ni un destino de lujo obligado: el presupuesto lo deciden la temporada, los vuelos internos y cuántas excursiones pagadas metes en la ruta. Aquí tienes rangos orientativos por persona y día, sin vuelo internacional, contrastados en diciembre de 2026.',
      en: 'Patagonia is neither a cheap destination nor a compulsory luxury one: your budget is decided by season, domestic flights and how many paid excursions you fit into the route. Here are indicative per-person daily ranges, excluding international flights, checked in December 2026.',
    },
    image: '/images/perito_moreno.jpg',
    imageAlt: { es: 'Glaciar Perito Moreno, El Calafate', en: 'Perito Moreno Glacier, El Calafate' },
    highlights: {
      es: ['Económico: 50–120 USD/día', 'Medio: 130–250 USD/día', 'Confort: 300–500+ USD/día', 'Sin vuelo internacional'],
      en: ['Budget: US$50–120/day', 'Mid-range: US$130–250/day', 'Comfort: US$300–500+/day', 'Excluding international flights'],
    },
    sections: [
      {
        heading: { es: 'La respuesta corta', en: 'The short answer' },
        paragraphs: {
          es: [
            'Las guías de presupuesto publicadas en 2026 no coinciden al dólar, y eso ya es una pista: en Argentina los precios en dólares se mueven con el tipo de cambio y en Chile con la temporada. Tomando el abanico completo de fuentes recientes, un viajero económico se mueve entre 50 y 120 USD por persona y día, uno medio entre 130 y 250 USD y uno de confort desde 300 USD. Todo sin contar el vuelo internacional hasta Buenos Aires o Santiago.',
            'Traducido a un viaje típico de 14 días por El Calafate, El Chaltén, Torres del Paine y Ushuaia, eso da del orden de 700–1.700 USD en modo económico, 1.800–3.500 USD en modo medio y 4.200 USD o más en modo confort. Son estimaciones para planificar, no tarifas: verifica siempre el precio final antes de reservar.',
          ],
          en: [
            'Budget guides published in 2026 do not agree to the dollar, and that itself is a clue: in Argentina dollar prices move with the exchange rate and in Chile with the season. Taking the full span of recent sources, a budget traveller spends US$50–120 per person per day, a mid-range traveller US$130–250 and a comfort traveller from US$300. All excluding the international flight to Buenos Aires or Santiago.',
            'For a typical 14-day trip through El Calafate, El Chaltén, Torres del Paine and Ushuaia, that means roughly US$700–1,700 budget, US$1,800–3,500 mid-range and US$4,200 or more for comfort. These are planning estimates, not fares: always check the final price before booking.',
          ],
        },
      },
      {
        heading: { es: 'Qué encarece (y qué abarata) el viaje', en: 'What makes the trip expensive (or cheaper)' },
        paragraphs: {
          es: [
            'Tres palancas mandan. La primera es la temporada: de mediados de diciembre a febrero todo está en la parte alta del rango, y en noviembre o marzo el mismo viaje puede salir un 20–30 % más barato. La segunda son los vuelos internos: Buenos Aires–El Calafate, El Calafate–Ushuaia o Santiago–Punta Arenas se pagan por tramo y conviene reservarlos con tiempo. La tercera son las excursiones estrella: una navegación entre glaciares o un minitrekking sobre el Perito Moreno cuestan como varios días de alojamiento económico.',
            'A cambio, caminar es casi gratis: los senderos de El Chaltén y buena parte de Torres del Paine solo cuestan la entrada al parque. Cocinar en el hostel, compartir habitación doble y usar buses interurbanos en vez de traslados privados baja el presupuesto diario más que cualquier truco.',
          ],
          en: [
            'Three levers rule. First, season: from mid-December to February everything sits at the top of the range, while in November or March the same trip can cost 20–30% less. Second, domestic flights: Buenos Aires–El Calafate, El Calafate–Ushuaia or Santiago–Punta Arenas are paid per leg and reward early booking. Third, headline excursions: a glacier boat trip or a mini-trek on Perito Moreno costs as much as several nights of budget lodging.',
            'Walking, by contrast, is almost free: El Chaltén trails and much of Torres del Paine cost only the park entry. Cooking at the hostel, sharing a double room and taking intercity buses instead of private transfers lowers the daily budget more than any trick.',
          ],
        },
        bullets: {
          es: ['Temporada media (noviembre, marzo): 20–30 % menos', 'Reserva vuelos internos y refugios con meses de antelación', 'Elige 2–3 excursiones estrella, no una cada día', 'Habitación doble compartida frente a individual: casi mitad de alojamiento', 'Seguro de viaje con evacuación: no es el sitio donde ahorrar'],
          en: ['Shoulder season (November, March): 20–30% less', 'Book domestic flights and refugios months ahead', 'Pick 2–3 headline excursions, not one every day', 'Sharing a double room nearly halves lodging cost', 'Travel insurance with evacuation: not where to save'],
        },
      },
      {
        heading: { es: 'Ejemplo: 7 días en El Calafate y El Chaltén', en: 'Example: 7 days in El Calafate and El Chaltén' },
        paragraphs: {
          es: [
            'Un presupuesto medio de una semana entre El Calafate y El Chaltén, compartiendo habitación doble y sin vuelo internacional, se ha estimado en noviembre de 2026 en torno a 1.000–1.200 USD por persona incluyendo alojamiento, comidas, la visita al Perito Moreno con actividad sobre el hielo y una navegación entre glaciares. Si cambias el minitrekking por solo pasarelas y cocinas la mitad de las comidas, la cifra baja con fuerza; si añades hotel con vistas y restaurantes cada noche, sube igual de rápido.',
            '¿Y si sumas la Antártida? Entonces el presupuesto patagónico pasa a ser la parte pequeña del viaje: mira nuestra guía combinada Patagonia + Antártida con presupuesto para ver el total por duración.',
          ],
          en: [
            'A mid-range week between El Calafate and El Chaltén, sharing a double room and excluding international flights, was estimated in November 2026 at around US$1,000–1,200 per person including lodging, meals, Perito Moreno with an on-ice activity and a glacier boat trip. Swap the mini-trek for boardwalks only and cook half your meals and the figure drops sharply; add a view hotel and restaurants nightly and it climbs just as fast.',
            'Adding Antarctica? Then the Patagonia budget becomes the small part of the trip: see our combined Patagonia + Antarctica budget guide for totals by trip length.',
          ],
        },
      },
    ],
    table: {
      caption: { es: 'Presupuesto diario orientativo por persona (sin vuelo internacional)', en: 'Indicative daily budget per person (excluding international flights)' },
      headers: {
        es: ['Estilo', 'Total/día', 'Alojamiento', 'Comida', 'Actividades'],
        en: ['Style', 'Total/day', 'Lodging', 'Food', 'Activities'],
      },
      rows: {
        es: [
          ['Económico', '50–120 USD', 'Dormitorio o camping', 'Cocinar + menús simples', 'Senderos y pocas excursiones'],
          ['Medio', '130–250 USD', 'Habitación privada / hotel sencillo', 'Restaurantes y cafés', 'Excursiones clave y parques'],
          ['Confort', '300–500+ USD', 'Hoteles boutique y lodges', 'Restaurantes a diario', 'Excursiones guiadas premium'],
        ],
        en: [
          ['Budget', 'US$50–120', 'Dorm or camping', 'Self-catering + simple meals', 'Trails and few excursions'],
          ['Mid-range', 'US$130–250', 'Private room / budget hotel', 'Restaurants and cafés', 'Key excursions and parks'],
          ['Comfort', 'US$300–500+', 'Boutique hotels and lodges', 'Daily restaurants', 'Premium guided excursions'],
        ],
      },
      note: {
        es: 'Estimaciones de planificación contrastadas en diciembre de 2026 a partir de guías de presupuesto 2026 (ver fuentes). Temporada alta en la parte alta del rango. No son precios de reserva.',
        en: 'Planning estimates checked in December 2026 from 2026 budget guides (see sources). Peak season sits at the top of each range. These are not booking prices.',
      },
    },
    faqs: [
      {
        question: { es: '¿Cuánto cuesta viajar a la Patagonia?', en: 'How much does it cost to travel to Patagonia?' },
        answer: {
          es: 'Sin vuelo internacional, orientativamente 50–120 USD por persona y día en modo económico, 130–250 USD en modo medio y desde 300 USD en confort. Un viaje de 14 días sale del orden de 700–1.700 USD económico o 1.800–3.500 USD medio. Estimaciones contrastadas en diciembre de 2026, no tarifas de reserva.',
          en: 'Excluding international flights, an indicative US$50–120 per person per day budget, US$130–250 mid-range and from US$300 for comfort. A 14-day trip runs roughly US$700–1,700 budget or US$1,800–3,500 mid-range. Estimates checked in December 2026, not booking fares.',
        },
      },
      {
        question: { es: '¿Cuánto cuesta un viaje de 14 días a la Patagonia?', en: 'How much does a 14-day Patagonia trip cost?' },
        answer: {
          es: 'Sin vuelo internacional, del orden de 700–1.700 USD por persona en modo económico, 1.800–3.500 USD en modo medio y 4.200 USD o más en modo confort, según temporada y excursiones. Son estimaciones de diciembre de 2026.',
          en: 'Excluding international flights, roughly US$700–1,700 per person budget, US$1,800–3,500 mid-range and US$4,200 or more for comfort, depending on season and excursions. December 2026 estimates.',
        },
      },
      {
        question: { es: '¿Es más cara la Patagonia argentina o la chilena?', en: 'Is Argentine or Chilean Patagonia more expensive?' },
        answer: {
          es: 'Depende del momento: los precios argentinos en dólares oscilan con el tipo de cambio, mientras que Torres del Paine tiene tarifas de refugio y lodge estructuralmente altas. Compara el total de tu ruta concreta, no el país en abstracto.',
          en: 'It depends on timing: Argentine dollar prices swing with the exchange rate, while Torres del Paine refugio and lodge rates are structurally high. Compare your concrete route total, not the country in the abstract.',
        },
      },
      {
        question: { es: '¿Cuándo sale más barato viajar a la Patagonia?', en: 'When is Patagonia cheapest to visit?' },
        answer: {
          es: 'En temporada media, sobre todo noviembre y marzo: senderos abiertos, menos gente y precios un 20–30 % por debajo del pico de diciembre a febrero.',
          en: 'In shoulder season, especially November and March: open trails, fewer people and prices 20–30% below the December–February peak.',
        },
      },
    ],
    related: [
      { page: 'itinerarios', label: { es: 'Itinerarios por la Patagonia: 7, 14 y 21 días', en: 'Patagonia itineraries: 7, 14 and 21 days' } },
      { page: 'antartida-combinado-presupuesto', label: { es: 'Patagonia + Antártida con presupuesto', en: 'Patagonia + Antarctica with a budget' } },
      { page: 'guia-mejor-epoca-patagonia', label: { es: 'Mejor época para viajar a la Patagonia', en: 'Best time to visit Patagonia' } },
      { page: 'antartida-costo-2027', label: { es: '¿Cuánto cuesta viajar a la Antártida en 2027?', en: 'How much does an Antarctica trip cost in 2027?' } },
      { page: 'destinos', label: { es: 'Destinos de la Patagonia', en: 'Patagonia destinations' } },
    ],
    sources: [
      { label: 'Patagonia Day Trips — Patagonia Trip Budget 2026', url: 'https://patagoniadaytrips.com/patagonia-trip-budget/' },
      { label: 'PatagoniaTours — Cuánto cuesta viajar a la Patagonia 2026', url: 'https://patagoniatours.com.ar/destinos/cuanto-cuesta-viajar-patagonia/' },
      { label: 'PatagoniaHub — 2-week Patagonia budget breakdown 2026', url: 'https://www.patagoniahub.travel/en/budget-guide/two-week-patagonia-budget-breakdown' },
    ],
    updated: '2026-12-22',
  },
  {
    page: 'guia-ushuaia-2-dias',
    kicker: { es: 'Ushuaia · Tierra del Fuego', en: 'Ushuaia · Tierra del Fuego' },
    title: {
      es: 'Qué ver en Ushuaia en 2 días: itinerario realista',
      en: 'What to see in Ushuaia in 2 days: a realistic itinerary',
    },
    intro: {
      es: 'Dos días en Ushuaia dan para lo esencial si eliges bien: un día para el Parque Nacional Tierra del Fuego y otro para el canal Beagle. Este es el orden que recomendamos, con variantes según temporada y según si embarcas a la Antártida.',
      en: 'Two days in Ushuaia cover the essentials if you choose well: one day for Tierra del Fuego National Park and one for the Beagle Channel. This is the order we recommend, with variants by season and by whether you are embarking for Antarctica.',
    },
    image: '/images/ushuaia.jpg',
    imageAlt: { es: 'Ushuaia y el canal Beagle', en: 'Ushuaia and the Beagle Channel' },
    highlights: {
      es: ['Día 1: Parque Nacional Tierra del Fuego', 'Día 2: canal Beagle y pingüinos (oct–abr)', 'Deja el orden flexible por el clima', 'Si embarcas a la Antártida, llega un día antes'],
      en: ['Day 1: Tierra del Fuego National Park', 'Day 2: Beagle Channel and penguins (Oct–Apr)', 'Keep the order flexible for weather', 'Embarking for Antarctica? Arrive a day early'],
    },
    sections: [
      {
        heading: { es: 'Día 1: Parque Nacional Tierra del Fuego', en: 'Day 1: Tierra del Fuego National Park' },
        paragraphs: {
          es: [
            'El parque está a unos 12 km del centro y concentra el paisaje fueguino en versión accesible: bahía Ensenada con vistas al canal Beagle, lago Acigami rodeado de montañas y bahía Lapataia, donde termina la Ruta Nacional 3 con su cartel de fin del camino. La excursión clásica dura unas 4 horas; con el Tren del Fin del Mundo, unas 6. El tren recorre unos 7 km por el valle del río Pipo contando la historia del presidio, y merece la pena si te interesa esa capa histórica, no como simple transporte.',
            'Si prefieres caminar a tu aire, el sendero costero entre bahía Ensenada y bahía Lapataia es la caminata más completa del parque. Por la tarde, de vuelta en la ciudad: costanera, puerto, calle San Martín y, si te queda energía, el Museo Marítimo y del Presidio en la antigua cárcel.',
          ],
          en: [
            'The park lies about 12 km from the centre and packs the Fuegian landscape into an accessible version: Ensenada Bay facing the Beagle Channel, mountain-ringed Lake Acigami and Lapataia Bay, where National Route 3 ends with its end-of-the-road sign. The classic tour takes about 4 hours; with the End of the World Train, about 6. The train runs roughly 7 km through the Pipo River valley telling the prison story, and is worth it for that historical layer, not as mere transport.',
            'If you prefer walking independently, the coastal trail between Ensenada and Lapataia bays is the park’s most complete hike. Back in town in the afternoon: the waterfront, the port, San Martín street and, if energy remains, the Maritime and Prison Museum in the old jail.',
          ],
        },
      },
      {
        heading: { es: 'Día 2: canal Beagle, faro y pingüinos', en: 'Day 2: Beagle Channel, lighthouse and penguins' },
        paragraphs: {
          es: [
            'La navegación clásica por el canal Beagle pasa por la isla de los Pájaros, la isla de los Lobos y el faro Les Éclaireurs, el símbolo de Ushuaia. Entre octubre y abril puedes alargarla hasta la pingüinera de la isla Martillo, con colonias de pingüinos papúa y de Magallanes: unas 5–6 horas navegando o unas 6,5 horas si bajas a caminar entre pingüinos vía estancia Harberton.',
            'Fuera de temporada de pingüinos, o si ya los verás en la Antártida, cambia el día 2 por los lagos Escondido y Fagnano cruzando el paso Garibaldi, o por el trekking a la laguna Esmeralda (unos 9 km ida y vuelta, 4–5 horas) si buscas caminar. En invierno, la nieve manda: centros invernales y caminatas con raquetas sustituyen a la navegación larga.',
          ],
          en: [
            'The classic Beagle Channel boat trip passes Bird Island, Sea Lion Island and Les Éclaireurs lighthouse, Ushuaia’s symbol. From October to April you can extend it to the Martillo Island penguin colony, with gentoo and Magellanic penguins: about 5–6 hours sailing, or about 6.5 hours if you land and walk among penguins via Harberton Ranch.',
            'Outside penguin season, or if you will see penguins in Antarctica anyway, swap day 2 for Lakes Escondido and Fagnano over the Garibaldi Pass, or the Laguna Esmeralda trek (about 9 km return, 4–5 hours) if you want to hike. In winter snow rules: winter centres and snowshoe walks replace the long boat trip.',
          ],
        },
        bullets: {
          es: ['Reserva la navegación con antelación en temporada alta', 'El clima cambia varias veces al día: capas y cortavientos siempre', 'Usa el día más despejado para la excursión larga', 'Entrada al parque nacional no incluida en la mayoría de tours'],
          en: ['Book the boat trip ahead in peak season', 'Weather changes several times a day: layers and windproof always', 'Use the clearest day for the long excursion', 'National park entry is not included in most tours'],
        },
      },
      {
        heading: { es: '¿Y si embarcas a la Antártida?', en: 'Embarking for Antarctica?' },
        paragraphs: {
          es: [
            'Si Ushuaia es tu puerto de embarque, estos dos días son el colchón perfecto: llega al menos un día antes de zarpar —dos si encadenas vuelos largos— y deja la excursión larga para el primer día, nunca para la víspera si el pronóstico es malo. A la vuelta, un día extra en Ushuaia absorbe retrasos del Drake sin perder el vuelo internacional. Tienes la logística completa en nuestra guía de Ushuaia, puerta de la Antártida.',
          ],
          en: [
            'If Ushuaia is your embarkation port, these two days are the perfect buffer: arrive at least a day before sailing — two if you are chaining long flights — and put the long excursion on the first day, never the eve if the forecast is poor. On return, an extra day in Ushuaia absorbs Drake delays without losing your international flight. Full logistics are in our Ushuaia, gateway to Antarctica guide.',
          ],
        },
      },
    ],
    table: {
      caption: { es: 'Ushuaia en 2 días, de un vistazo', en: 'Ushuaia in 2 days at a glance' },
      headers: { es: ['Día', 'Plan principal', 'Duración aprox.'], en: ['Day', 'Main plan', 'Approx. length'] },
      rows: {
        es: [
          ['Día 1', 'Parque Nacional Tierra del Fuego (± Tren del Fin del Mundo) + centro', '4–6 h + tarde libre'],
          ['Día 2', 'Canal Beagle y faro Les Éclaireurs; pingüinera isla Martillo (oct–abr)', '2,5–6,5 h según opción'],
          ['Variante', 'Lagos Escondido y Fagnano o laguna Esmeralda', 'Día completo / 4–5 h'],
        ],
        en: [
          ['Day 1', 'Tierra del Fuego National Park (± End of the World Train) + town', '4–6 h + free afternoon'],
          ['Day 2', 'Beagle Channel and Les Éclaireurs; Martillo penguins (Oct–Apr)', '2.5–6.5 h by option'],
          ['Variant', 'Lakes Escondido and Fagnano or Laguna Esmeralda', 'Full day / 4–5 h'],
        ],
      },
      note: {
        es: 'Duraciones orientativas de operadores locales contrastadas en diciembre de 2026. Horarios y salidas cambian según temporada: confirma antes de reservar.',
        en: 'Indicative durations from local operators checked in December 2026. Schedules change by season: confirm before booking.',
      },
    },
    faqs: [
      {
        question: { es: '¿Bastan 2 días para ver Ushuaia?', en: 'Are 2 days enough for Ushuaia?' },
        answer: {
          es: 'Para lo esencial, sí: parque nacional un día y canal Beagle otro. Para sumar lagos, laguna Esmeralda y calma, lo ideal son 3–4 días.',
          en: 'For the essentials, yes: national park one day, Beagle Channel the next. To add the lakes, Laguna Esmeralda and breathing room, 3–4 days is ideal.',
        },
      },
      {
        question: { es: '¿Cuándo se ven pingüinos en Ushuaia?', en: 'When can you see penguins in Ushuaia?' },
        answer: {
          es: 'La colonia de la isla Martillo se visita aproximadamente de octubre a abril. Fuera de esas fechas, elige lagos o trekking.',
          en: 'The Martillo Island colony is visited roughly from October to April. Outside those dates, choose the lakes or a trek.',
        },
      },
      {
        question: { es: '¿Merece la pena el Tren del Fin del Mundo?', en: 'Is the End of the World Train worth it?' },
        answer: {
          es: 'Sí si te interesa la historia del presidio y quieres una entrada suave al parque; si tu prioridad es caminar, dedica ese tiempo al sendero costero.',
          en: 'Yes if the prison history interests you and you want a gentle entry to the park; if hiking is the priority, give that time to the coastal trail.',
        },
      },
    ],
    related: [
      { page: 'antartida-ushuaia', label: { es: 'Ushuaia, puerta de la Antártida', en: 'Ushuaia, gateway to Antarctica' } },
      { page: 'antartida-last-minute-ushuaia', label: { es: 'Last-minute en Ushuaia para la Antártida', en: 'Last-minute Antarctica deals in Ushuaia' } },
      { page: 'itinerarios', label: { es: 'Itinerarios por la Patagonia', en: 'Patagonia itineraries' } },
      { page: 'guia-costo-patagonia', label: { es: '¿Cuánto cuesta viajar a la Patagonia?', en: 'How much does a Patagonia trip cost?' } },
    ],
    sources: [
      { label: 'Caravana Tours — Qué hacer en Ushuaia en 2 días', url: 'https://caravanatours.com.ar/es/guias/ushuaia-en-2-dias' },
      { label: 'Patagonia Paradise — Ushuaia en 2 días', url: 'https://patagoniaparadise.com.ar/blog/ushuaia-en-2-dias' },
    ],
    updated: '2026-12-22',
  },
  {
    page: 'guia-mejor-epoca-patagonia',
    kicker: { es: 'Temporada · Patagonia', en: 'Season · Patagonia' },
    title: {
      es: 'Mejor época para viajar a la Patagonia, mes a mes',
      en: 'Best time to visit Patagonia, month by month',
    },
    intro: {
      es: 'No hay un único mes perfecto: hay un mes para cada viaje. Trekking sin multitudes, ballenas y pingüinos, colores de otoño o nieve: esta guía ordena el calendario patagónico para que elijas según tu prioridad, no según el tópico.',
      en: 'There is no single perfect month: there is a month for each trip. Crowd-free trekking, whales and penguins, autumn colours or snow: this guide orders the Patagonian calendar so you choose by priority, not by cliché.',
    },
    image: '/images/torres_del_paine.jpg',
    imageAlt: { es: 'Torres del Paine, Patagonia chilena', en: 'Torres del Paine, Chilean Patagonia' },
    highlights: {
      es: ['Trekking: noviembre y marzo', 'Ballenas + pingüinos: sep–dic en Valdés', 'Otoño: abril en El Chaltén y Bariloche', 'Nieve: junio a septiembre'],
      en: ['Trekking: November and March', 'Whales + penguins: Sep–Dec in Valdés', 'Autumn: April in El Chaltén and Bariloche', 'Snow: June to September'],
    },
    sections: [
      {
        heading: { es: 'La respuesta corta', en: 'The short answer' },
        paragraphs: {
          es: [
            'Para la mayoría de viajes —senderismo, glaciares y Torres del Paine— la temporada va de octubre a abril, y los mejores equilibrios son noviembre y marzo: días largos, senderos abiertos y bastante menos gente y precio que en pleno verano. Enero y febrero dan los días más largos y todo abierto, pero también precios y ocupación máximos y el viento más fuerte. De mayo a agosto es invierno: muchas rutas de trekking cierran y la logística se complica, aunque Bariloche y Ushuaia viven su temporada de nieve.',
            'La fauna tiene su propio calendario: en Península Valdés y Puerto Madryn, ballenas y pingüinos coinciden de septiembre a mediados de diciembre. Y el otoño tiñe de rojo y amarillo las lengas de El Chaltén, Bariloche y el Camino de los Siete Lagos en abril y principios de mayo.',
          ],
          en: [
            'For most trips — hiking, glaciers and Torres del Paine — the season runs October to April, and the best balances are November and March: long days, open trails and far fewer people and lower prices than high summer. January and February bring the longest days and everything open, but also peak prices, peak crowds and the strongest wind. May to August is winter: many trekking routes close and logistics get harder, though Bariloche and Ushuaia have their snow season.',
            'Wildlife keeps its own calendar: in Península Valdés and Puerto Madryn, whales and penguins overlap from September to mid-December. And autumn turns the lenga forests of El Chaltén, Bariloche and the Seven Lakes Route red and gold in April and early May.',
          ],
        },
      },
      {
        heading: { es: 'El viento, el factor que nadie mira', en: 'Wind, the factor nobody checks' },
        paragraphs: {
          es: [
            'En la Patagonia austral el viento decide más que la temperatura. En El Calafate, los datos climáticos muestran viento fuerte muchos más días en diciembre que en mayo, y la velocidad media baja de forma clara hacia marzo y abril. Traducción práctica: si tu viaje es de trekking fotográfico y odias el viento, marzo y abril ganan a diciembre aunque los días sean algo más cortos. Si quieres luz hasta las diez de la noche en Ushuaia, diciembre y enero son imbatibles, asumiendo viento.',
          ],
          en: [
            'In southern Patagonia wind decides more than temperature. In El Calafate, climate data show many more strong-wind days in December than in May, and mean wind speed drops clearly towards March and April. In practice: if your trip is photographic trekking and you hate wind, March and April beat December even with slightly shorter days. If you want light until ten at night in Ushuaia, December and January are unbeatable — wind included.',
          ],
        },
        bullets: {
          es: ['Noviembre: primavera, senderos que abren, fauna atlántica en su pico', 'Diciembre–febrero: días larguísimos, todo abierto, precios máximos', 'Marzo: clima más estable, viento en descenso, primeros colores', 'Abril: otoño pleno, menos gente, días más cortos y fríos', 'Mayo–agosto: invierno, nieve en Bariloche y Ushuaia, trekking limitado', 'Septiembre–octubre: ballenas, pingüinos y primavera ventosa'],
          en: ['November: spring, trails opening, Atlantic wildlife at its peak', 'December–February: very long days, everything open, peak prices', 'March: steadier weather, easing wind, first colours', 'April: full autumn, fewer people, shorter colder days', 'May–August: winter, snow in Bariloche and Ushuaia, limited trekking', 'September–October: whales, penguins and windy spring'],
        },
      },
      {
        heading: { es: '¿Y si combinas con la Antártida?', en: 'Combining with Antarctica?' },
        paragraphs: {
          es: [
            'Las expediciones antárticas operan de noviembre a marzo, así que el viaje combinado Patagonia + Antártida vive en esa ventana. Noviembre y marzo vuelven a ser los meses dulces: Patagonia en temporada media y Antártida con pingüinos en cortejo y anidación al principio, o ballenas y atardeceres al final. En nuestra guía de costos y temporada antártica tienes el detalle por mes.',
          ],
          en: [
            'Antarctic expeditions operate from November to March, so a combined Patagonia + Antarctica trip lives in that window. November and March are again the sweet spots: Patagonia in shoulder season and Antarctica with penguin courtship and nesting early on, or whales and sunsets late. Our Antarctica costs and season guide has the month-by-month detail.',
          ],
        },
      },
    ],
    table: {
      caption: { es: 'Patagonia mes a mes, de un vistazo', en: 'Patagonia month by month at a glance' },
      headers: { es: ['Meses', 'Qué esperar', 'Ideal para'], en: ['Months', 'What to expect', 'Ideal for'] },
      rows: {
        es: [
          ['Nov', 'Primavera, días largos, menos gente que en verano', 'Trekking, fauna atlántica'],
          ['Dic–feb', 'Verano pleno, luz hasta tarde, viento y precios máximos', 'Todo abierto, Circuito W, glaciares'],
          ['Mar', 'Clima más estable, viento en descenso', 'Trekking tranquilo, fotografía'],
          ['Abr', 'Otoño rojo y amarillo, frío creciente', 'Colores de otoño, menos multitudes'],
          ['May–ago', 'Invierno, nieve, rutas cerradas', 'Esquí en Bariloche y Ushuaia'],
          ['Sep–oct', 'Primavera ventosa, ballenas y pingüinos', 'Península Valdés, fauna'],
        ],
        en: [
          ['Nov', 'Spring, long days, fewer people than summer', 'Trekking, Atlantic wildlife'],
          ['Dec–Feb', 'High summer, late light, peak wind and prices', 'Everything open, W Circuit, glaciers'],
          ['Mar', 'Steadier weather, easing wind', 'Quiet trekking, photography'],
          ['Apr', 'Red and gold autumn, growing cold', 'Autumn colours, fewer crowds'],
          ['May–Aug', 'Winter, snow, closed routes', 'Skiing in Bariloche and Ushuaia'],
          ['Sep–Oct', 'Windy spring, whales and penguins', 'Península Valdés, wildlife'],
        ],
      },
      note: {
        es: 'Resumen orientativo para la Patagonia austral y atlántica contrastado en diciembre de 2026 (ver fuentes). El clima patagónico varía por zona y por semana: lleva capas siempre.',
        en: 'Indicative summary for southern and Atlantic Patagonia checked in December 2026 (see sources). Patagonian weather varies by zone and by week: always carry layers.',
      },
    },
    faqs: [
      {
        question: { es: '¿Cuál es la mejor época para viajar a la Patagonia?', en: 'What is the best time to visit Patagonia?' },
        answer: {
          es: 'De octubre a abril para trekking, glaciares y Torres del Paine, con noviembre y marzo como mejores meses por equilibrio de clima, luz, gente y precio. Enero y febrero tienen los días más largos pero precios y viento máximos; de mayo a agosto es invierno, con nieve en Bariloche y Ushuaia.',
          en: 'October to April for trekking, glaciers and Torres del Paine, with November and March the best months for the balance of weather, light, crowds and price. January and February have the longest days but peak prices and wind; May to August is winter, with snow in Bariloche and Ushuaia.',
        },
      },
      {
        question: { es: '¿Cuál es el mejor mes para ir a la Patagonia?', en: 'What is the best month to visit Patagonia?' },
        answer: {
          es: 'Para trekking y glaciares, noviembre o marzo: buen clima relativo, días largos y menos gente y precio que en enero y febrero.',
          en: 'For trekking and glaciers, November or March: relatively good weather, long days and fewer people and lower prices than January and February.',
        },
      },
      {
        question: { es: '¿Se puede viajar a la Patagonia en invierno?', en: 'Can you visit Patagonia in winter?' },
        answer: {
          es: 'Sí, pero es otro viaje: nieve y esquí en Bariloche y Ushuaia, ciudades tranquilas y muchas rutas de trekking cerradas o limitadas.',
          en: 'Yes, but it is a different trip: snow and skiing in Bariloche and Ushuaia, quiet towns and many trekking routes closed or limited.',
        },
      },
      {
        question: { es: '¿Cuándo ver ballenas y pingüinos a la vez?', en: 'When can you see whales and penguins together?' },
        answer: {
          es: 'En Puerto Madryn y Península Valdés, aproximadamente de septiembre a mediados de diciembre coinciden la temporada de ballenas francas y la de pingüinos de Magallanes.',
          en: 'In Puerto Madryn and Península Valdés, roughly September to mid-December, when southern right whale season overlaps Magellanic penguin season.',
        },
      },
    ],
    related: [
      { page: 'antartida-costos-temporada', label: { es: 'Costos y temporada en la Antártida', en: 'Antarctica costs and season' } },
      { page: 'guia-costo-patagonia', label: { es: '¿Cuánto cuesta viajar a la Patagonia?', en: 'How much does a Patagonia trip cost?' } },
      { page: 'itinerarios', label: { es: 'Itinerarios por la Patagonia', en: 'Patagonia itineraries' } },
      { page: 'antartida-itinerarios', label: { es: 'Patagonia y Antártida en un solo viaje', en: 'Patagonia and Antarctica in one trip' } },
      { page: 'destinos', label: { es: 'Destinos de la Patagonia', en: 'Patagonia destinations' } },
    ],
    sources: [
      { label: 'TodoPatagonia — Cuándo viajar a la Patagonia 2026-2027', url: 'https://todopatagonia.com/blog/cuando-viajar-a-la-patagonia.html' },
      { label: 'Patagonline — Mejor época para viajar a la Patagonia', url: 'https://www.patagonline.com/mejor-epoca-para-viajar-a-patagonia/' },
      { label: 'Argentina Pura — Mejor época para visitar la Patagonia', url: 'https://argentinapura.com/es/blog/mejor-epoca-visitar-patagonia/' },
    ],
    updated: '2026-12-22',
  },
];

export function seoGuideContent(page: SeoGuidePageId): SeoGuidePage {
  return SEO_GUIDES.find((item) => item.page === page) ?? SEO_GUIDES[0];
}
