import type { Language, PageId } from '../types';
import { ANTARCTICA_PILLARS } from './antarcticaPillars';

export type AntarcticaPageId =
  | 'antartida'
  | 'antartida-guia'
  | 'antartida-expediciones'
  | 'antartida-ushuaia'
  | 'antartida-costos-temporada'
  | 'antartida-equipaje'
  | 'antartida-itinerarios'
  | 'antartida-costo-2027'
  | 'antartida-solo-sin-suplemento'
  | 'antartida-last-minute-ushuaia'
  | 'antartida-drake-vs-aerocrucero'
  | 'antartida-combinado-presupuesto';

export interface AntarcticaSection {
  heading: Record<Language, string>;
  paragraphs: Record<Language, string[]>;
  bullets?: Record<Language, string[]>;
}

export interface AntarcticaTable {
  caption: Record<Language, string>;
  headers: Record<Language, string[]>;
  rows: Record<Language, string[][]>;
  note: Record<Language, string>;
}

export interface AntarcticaFaq {
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export interface AntarcticaPageContent {
  page: AntarcticaPageId;
  kicker: Record<Language, string>;
  title: Record<Language, string>;
  intro: Record<Language, string>;
  image: string;
  imageAlt: Record<Language, string>;
  highlights: Record<Language, string[]>;
  sections: AntarcticaSection[];
  table?: AntarcticaTable;
  faqs?: AntarcticaFaq[];
  related?: AntarcticaPageId[];
  updated?: string;
}

export const ANTARCTICA_PAGES: AntarcticaPageContent[] = [
  {
    page: 'antartida',
    kicker: { es: 'SURARIO · Patagonia + Antártida', en: 'SURARIO · Patagonia + Antarctica' },
    title: { es: 'Antártida: del fin del continente al continente blanco', en: 'Antarctica: from the end of the continent to the white continent' },
    intro: {
      es: 'SURARIO une la Patagonia argentina y chilena con la Antártida en una sola guía editorial. Ushuaia y Punta Arenas son las puertas; el pasaje de Drake, el umbral; y la península Antártica, el destino que convierte un viaje austral en una expedición.',
      en: 'SURARIO brings Argentine and Chilean Patagonia together with Antarctica in one editorial guide. Ushuaia and Punta Arenas are the gateways; the Drake Passage is the threshold; and the Antarctic Peninsula is the destination that turns a southern journey into an expedition.',
    },
    image: '/images/wildlife_penguins.jpg',
    imageAlt: { es: 'Pingüinos en el extremo sur, puerta de la Antártida', en: 'Penguins in the far south, gateway to Antarctica' },
    highlights: {
      es: ['Temporada austral: noviembre a marzo', 'Salidas principales: Ushuaia y Punta Arenas', 'Península Antártica, islas Shetland del Sur y Georgia del Sur', 'Itinerarios combinados con Patagonia'],
      en: ['Austral season: November to March', 'Main departures: Ushuaia and Punta Arenas', 'Antarctic Peninsula, South Shetlands and South Georgia', 'Combined itineraries with Patagonia'],
    },
    sections: [
      {
        heading: { es: '¿Por qué la Patagonia y la Antártida van juntas?', en: 'Why do Patagonia and Antarctica belong together?' },
        paragraphs: {
          es: ['La mayoría de expediciones antárticas salen de Ushuaia, en Tierra del Fuego, y una parte creciente vuela desde Punta Arenas, en Magallanes. Es decir: el viaje empieza en la Patagonia. Llegar con días de margen, aclimatarse al viento austral y recorrer el canal Beagle o el estrecho de Magallanes no es un trámite, es la primera mitad de la experiencia.', 'Por eso SURARIO trata ambos territorios como un solo viaje: destinos patagónicos, logística de embarque, elección de expedición, temporada, equipaje e itinerarios combinados de 14, 21 y 28 días.'],
          en: ['Most Antarctic expeditions sail from Ushuaia in Tierra del Fuego, and a growing share flies from Punta Arenas in Magallanes. In other words, the journey begins in Patagonia. Arriving with spare days, adjusting to the southern wind and exploring the Beagle Channel or the Strait of Magellan is not a formality; it is the first half of the experience.', 'That is why SURARIO treats both territories as one journey: Patagonian destinations, embarkation logistics, choosing an expedition, season, packing and combined 14, 21 and 28-day itineraries.'],
        },
      },
      {
        heading: { es: '¿Qué encontrarás en esta sección?', en: 'What will you find in this section?' },
        paragraphs: {
          es: ['Una guía completa para viajar a la Antártida, cómo elegir expedición y barco, qué implica salir desde Ushuaia, cuánto cuesta en rangos orientativos según temporada y tipo de viaje, qué llevar en la maleta y cómo combinarlo con El Calafate, Torres del Paine o Tierra del Fuego sin etapas imposibles.'],
          en: ['A complete guide to travelling to Antarctica, how to choose an expedition and ship, what departing from Ushuaia involves, indicative cost ranges by season and trip type, what to pack, and how to combine it with El Calafate, Torres del Paine or Tierra del Fuego without impossible stages.'],
        },
        bullets: {
          es: ['Guía completa: cuándo ir, cómo reservar y qué esperar', 'Expediciones: Drake frente a fly-cruise, tamaños de barco y actividades', 'Ushuaia, puerta de la Antártida: logística antes y después de embarcar', 'Costos y temporada: rangos orientativos, sin precios inventados', 'Equipaje y preparación: capas, seguro, salud y mareo', 'Itinerarios combinados Patagonia + Antártida'],
          en: ['Complete guide: when to go, how to book and what to expect', 'Expeditions: Drake versus fly-cruise, ship sizes and activities', 'Ushuaia, gateway to Antarctica: logistics before and after embarking', 'Costs and season: indicative ranges, no invented prices', 'Packing and preparation: layers, insurance, health and seasickness', 'Combined Patagonia + Antarctica itineraries'],
        },
      },
      {
        heading: { es: 'Una advertencia editorial', en: 'An editorial note' },
        paragraphs: {
          es: ['La Antártida no tiene hoteles, carreteras ni población permanente: se visita en expediciones reguladas, con desembarcos guiados y normas estrictas de bioseguridad y distancia a la fauna. Los itinerarios dependen del hielo, el viento y el estado del mar, y ningún operador puede garantizar un desembarco concreto. Esta guía te ayuda a elegir bien; la última palabra siempre la tiene el capitán.'],
          en: ['Antarctica has no hotels, roads or permanent population: it is visited on regulated expeditions, with guided landings and strict biosecurity and wildlife-distance rules. Itineraries depend on ice, wind and sea state, and no operator can guarantee a specific landing. This guide helps you choose well; the captain always has the final word.'],
        },
      },
    ],
  },
  {
    page: 'antartida-guia',
    kicker: { es: 'Guía completa', en: 'Complete guide' },
    title: { es: 'Cómo viajar a la Antártida: guía completa', en: 'How to travel to Antarctica: the complete guide' },
    intro: {
      es: 'Cómo viajar a la Antártida: en expedición desde Ushuaia cruzando el Drake o en fly-cruise desde Punta Arenas, entre noviembre y marzo. Cuándo ir, cuánto dura, qué se ve y cómo se reserva, paso a paso.',
      en: 'How to travel to Antarctica: on an expedition from Ushuaia across the Drake or by fly-cruise from Punta Arenas, between November and March. When to go, how long it takes, what you see and how to book, step by step.',
    },
    image: '/images/ushuaia.jpg',
    imageAlt: { es: 'Ushuaia y el canal Beagle, punto de partida hacia la Antártida', en: 'Ushuaia and the Beagle Channel, departure point for Antarctica' },
    highlights: {
      es: ['Temporada: noviembre a marzo', 'Duración típica: 9 a 23 días', 'Destino principal: península Antártica', 'Reserva con meses de antelación'],
      en: ['Season: November to March', 'Typical length: 9 to 23 days', 'Main destination: Antarctic Peninsula', 'Book months in advance'],
    },
    sections: [
      {
        heading: { es: '¿Cuándo ir? El verano austral', en: 'When to go: the austral summer' },
        paragraphs: {
          es: ['Las expediciones operan entre noviembre y marzo. A principios de temporada el paisaje está más intacto y hay cortejo y anidación de pingüinos; en diciembre y enero hay más horas de luz y eclosionan los polluelos; hacia febrero y marzo aumentan las ballenas y los atardeceres vuelven a existir. No hay un mes perfecto: hay prioridades distintas.'],
          en: ['Expeditions operate from November to March. Early season brings pristine landscapes and penguin courtship and nesting; December and January bring the longest daylight and hatching chicks; by February and March whales are more numerous and sunsets return. There is no perfect month, only different priorities.'],
        },
      },
      {
        heading: { es: '¿Desde dónde se sale?', en: 'Where do expeditions depart from?' },
        paragraphs: {
          es: ['Ushuaia concentra la mayoría de salidas: se navega el canal Beagle y se cruza el pasaje de Drake durante unas 36 a 48 horas por trayecto. La alternativa fly-cruise vuela de Punta Arenas a la isla Rey Jorge y embarca ya en las Shetland del Sur, ahorrando el Drake pero dependiendo de una ventana meteorológica para volar. Existen también salidas desde otros puertos para rutas especiales, como Georgia del Sur o el mar de Ross, mucho más largas.'],
          en: ['Ushuaia hosts most departures: ships sail the Beagle Channel and cross the Drake Passage for roughly 36 to 48 hours each way. The fly-cruise alternative flies from Punta Arenas to King George Island and boards in the South Shetlands, skipping the Drake but depending on a weather window to fly. Other ports serve special routes such as South Georgia or the Ross Sea, which are far longer.'],
        },
      },
      {
        heading: { es: '¿Qué se ve?', en: 'What will you see?' },
        paragraphs: {
          es: ['El itinerario clásico recorre las islas Shetland del Sur y la península Antártica: colonias de pingüinos papúa, barbijo y Adelia, focas, ballenas jorobadas, icebergs tabulares, canales entre montañas y, con suerte, el cruce del círculo polar antártico. Las rutas largas añaden las Malvinas/Falkland y Georgia del Sur, con sus enormes colonias de pingüino rey. Cada día suele combinar uno o dos desembarcos en Zodiac con navegación escénica y charlas del equipo expedicionario.'],
          en: ['The classic itinerary covers the South Shetland Islands and the Antarctic Peninsula: gentoo, chinstrap and Adélie penguin colonies, seals, humpback whales, tabular icebergs, mountain channels and, with luck, crossing the Antarctic Circle. Longer routes add the Falkland Islands and South Georgia, with its vast king penguin colonies. Each day usually combines one or two Zodiac landings with scenic cruising and talks from the expedition team.'],
        },
      },
      {
        heading: { es: 'Cómo reservar sin equivocarse', en: 'How to book without getting it wrong' },
        paragraphs: {
          es: ['Reserva con muchos meses de antelación si tienes fechas fijas, y compara qué incluye realmente cada tarifa: noche previa en Ushuaia, traslados, chaqueta de expedición, botas, actividades como kayak o acampada, seguro de evacuación y propinas. Llega al puerto de salida al menos un día antes, dos si vienes de lejos o encadenas con la Patagonia, y deja margen al regreso antes de un vuelo internacional.'],
          en: ['Book many months ahead if your dates are fixed, and compare what each fare really includes: the night before departure in Ushuaia, transfers, expedition jacket, boots, activities such as kayaking or camping, evacuation insurance and gratuities. Arrive at the departure port at least a day early, two if you are coming from afar or combining with Patagonia, and leave buffer after returning before an international flight.'],
        },
        bullets: {
          es: ['Comprueba tamaño del barco y proporción de guías por pasajero', 'Lee las condiciones de cancelación y de cambio de itinerario', 'Contrata seguro con evacuación médica y cobertura de cancelación', 'Verifica pasaporte, visados de tránsito y requisitos médicos del operador'],
          en: ['Check ship size and guide-to-passenger ratio', 'Read cancellation and itinerary-change conditions', 'Take insurance with medical evacuation and cancellation cover', 'Check passport, transit visas and the operator’s medical requirements'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Cómo se viaja a la Antártida?', en: 'How do you travel to Antarctica?' },
        answer: { es: 'En expedición regulada, sin vuelos comerciales ni hoteles: la mayoría sale de Ushuaia y cruza el pasaje de Drake (36–48 horas por trayecto); la alternativa fly-cruise vuela de Punta Arenas a la isla Rey Jorge y embarca en las Shetland del Sur. La temporada va de noviembre a marzo.', en: 'On a regulated expedition, with no commercial flights or hotels: most sail from Ushuaia across the Drake Passage (36–48 hours each way); the fly-cruise alternative flies from Punta Arenas to King George Island and boards in the South Shetlands. The season runs November to March.' },
      },
      {
        question: { es: '¿Cuánto dura un viaje a la Antártida?', en: 'How long does an Antarctica trip take?' },
        answer: { es: 'Una expedición clásica a la península dura unos 10–12 días desde Ushuaia, u unos 8 días en fly-cruise. Las rutas con el círculo polar piden 12–14 días y las de Georgia del Sur, 18–23 días. Suma días de margen antes y después de embarcar.', en: 'A classic Peninsula expedition takes about 10–12 days from Ushuaia, or about 8 days by fly-cruise. Antarctic Circle routes need 12–14 days and South Georgia routes 18–23 days. Add buffer days before and after embarking.' },
      },
      {
        question: { es: '¿Qué distancia hay de la Patagonia a la Antártida?', en: 'How far is Patagonia from Antarctica?' },
        answer: { es: 'Ushuaia, en la Patagonia argentina, está a unos 1.000 km de la península Antártica, separados por el pasaje de Drake. Por eso Ushuaia concentra la mayoría de expediciones y el viaje combinado Patagonia + Antártida es tan natural.', en: 'Ushuaia, in Argentine Patagonia, is about 1,000 km from the Antarctic Peninsula, separated by the Drake Passage. That is why Ushuaia hosts most expeditions and why combining Patagonia and Antarctica in one trip is so natural.' },
      },
    ],
  },
  {
    page: 'antartida-expediciones',
    kicker: { es: 'Expediciones', en: 'Expeditions' },
    title: { es: 'Expediciones a la Antártida: cómo elegir barco y ruta', en: 'Antarctica expeditions: how to choose ship and route' },
    intro: {
      es: 'Pasaje de Drake o fly-cruise, barco pequeño o grande, península o Georgia del Sur: las decisiones que de verdad cambian el viaje, y cómo valorarlas.',
      en: 'Drake Passage or fly-cruise, small ship or large, Peninsula or South Georgia: the decisions that truly change the trip, and how to weigh them.',
    },
    image: '/images/wildlife_penguins.jpg',
    imageAlt: { es: 'Fauna austral en una expedición antártica', en: 'Southern wildlife on an Antarctic expedition' },
    highlights: {
      es: ['Drake: 36–48 h por trayecto', 'Fly-cruise: Punta Arenas → isla Rey Jorge', 'Barcos pequeños: más desembarcos', 'Actividades: kayak, camping, snorkel polar'],
      en: ['Drake: 36–48 h each way', 'Fly-cruise: Punta Arenas → King George Island', 'Small ships: more landings', 'Activities: kayaking, camping, polar snorkelling'],
    },
    sections: [
      {
        heading: { es: 'Drake frente a fly-cruise', en: 'Drake versus fly-cruise' },
        paragraphs: {
          es: ['Cruzar el Drake es la experiencia clásica y suele dar más días de navegación y desembarco por el mismo presupuesto, pero exige tolerar dos días de mar abierto por trayecto, a veces movido. El fly-cruise ahorra ese tramo y encaja mejor en agendas cortas, a cambio de depender de la meteorología para volar y, a menudo, de un precio por día mayor. Si el mareo es tu gran temor, el fly-cruise reduce el riesgo, aunque la navegación antártica nunca es un lago.'],
          en: ['Crossing the Drake is the classic experience and usually gives more sailing and landing days for the same budget, but it means two days of open sea each way, sometimes rough. Fly-cruise skips that leg and fits shorter schedules, in exchange for weather-dependent flights and often a higher price per day. If seasickness is your main fear, fly-cruise reduces the risk, although Antarctic sailing is never a lake.'],
        },
      },
      {
        heading: { es: 'El tamaño del barco importa', en: 'Ship size matters' },
        paragraphs: {
          es: ['Las normas antárticas limitan cuántas personas pueden estar en tierra a la vez en cada sitio. En barcos pequeños, de decenas de pasajeros, todo el mundo desembarca a la vez y por más tiempo; en barcos grandes, los desembarcos rotan por grupos y algunos sitios quedan fuera. Valora también la clase de hielo, los estabilizadores, la flota de Zodiac y, sobre todo, la experiencia del equipo expedicionario: son quienes convierten un paisaje en una interpretación.'],
          en: ['Antarctic rules limit how many people can be ashore at once at each site. On small ships with dozens of passengers, everyone lands together and for longer; on large ships, landings rotate by group and some sites are off limits. Also weigh ice class, stabilisers, the Zodiac fleet and, above all, the expedition team’s experience: they turn scenery into interpretation.'],
        },
      },
      {
        heading: { es: 'Rutas: península, círculo polar, Georgia del Sur', en: 'Routes: Peninsula, Antarctic Circle, South Georgia' },
        paragraphs: {
          es: ['La ruta de península, de unos 9 a 12 días, es la primera Antártida de casi todo el mundo. Cruzar el círculo polar añade días y hielo más denso. Las rutas con Malvinas/Falkland y Georgia del Sur, de tres semanas o más, son el viaje de fauna definitivo, con colonias de pingüino rey y elefantes marinos, y exigen más tiempo y presupuesto. El mar de Ross y el interior continental son expediciones especiales, escasas y mucho más caras.'],
          en: ['The Peninsula route, around 9 to 12 days, is almost everyone’s first Antarctica. Crossing the Antarctic Circle adds days and denser ice. Routes with the Falklands and South Georgia, three weeks or more, are the definitive wildlife journey, with king penguin colonies and elephant seals, and demand more time and budget. The Ross Sea and the continental interior are special expeditions, rare and far more expensive.'],
        },
      },
      {
        heading: { es: 'Actividades y letra pequeña', en: 'Activities and fine print' },
        paragraphs: {
          es: ['Kayak, camping sobre el hielo, raquetas, esquí de travesía, snorkel o buceo polar y el famoso salto polar se contratan aparte en muchos operadores y tienen plazas limitadas. Antes de pagar, confirma qué incluye la tarifa, la política de propinas, el seguro exigido, el formulario médico y qué ocurre si el hielo o el viento obligan a cambiar el itinerario: en la Antártida, cambiar el plan es parte del plan.'],
          en: ['Kayaking, camping on ice, snowshoeing, ski touring, polar snorkelling or diving and the famous polar plunge are extras with many operators and have limited places. Before paying, confirm what the fare includes, gratuity policy, required insurance, the medical form and what happens if ice or wind force itinerary changes: in Antarctica, changing the plan is part of the plan.'],
        },
      },
    ],
  },
  {
    page: 'antartida-ushuaia',
    kicker: { es: 'Ushuaia, puerta de la Antártida', en: 'Ushuaia, gateway to Antarctica' },
    title: { es: 'Ushuaia, puerta de la Antártida', en: 'Ushuaia, gateway to Antarctica' },
    intro: {
      es: 'Cómo llegar, cuántos días quedarse, qué hacer antes de embarcar y por qué Ushuaia merece ser más que una escala en tu viaje al continente blanco.',
      en: 'How to get there, how many days to stay, what to do before embarking and why Ushuaia deserves to be more than a stopover on your way to the white continent.',
    },
    image: '/images/ushuaia.jpg',
    imageAlt: { es: 'Ushuaia, Tierra del Fuego, puerta de la Antártida', en: 'Ushuaia, Tierra del Fuego, gateway to Antarctica' },
    highlights: {
      es: ['Vuelos desde Buenos Aires y El Calafate', 'Llega 1–2 días antes de embarcar', 'Canal Beagle y Parque Nacional Tierra del Fuego', 'Deja margen al regreso'],
      en: ['Flights from Buenos Aires and El Calafate', 'Arrive 1–2 days before embarking', 'Beagle Channel and Tierra del Fuego National Park', 'Leave buffer on return'],
    },
    sections: [
      {
        heading: { es: 'Llegar a Ushuaia', en: 'Getting to Ushuaia' },
        paragraphs: {
          es: ['Ushuaia se conecta por aire con Buenos Aires y con El Calafate, lo que permite encadenar glaciares y Antártida en un mismo viaje. Por tierra, la ruta cruza el estrecho de Magallanes y recorre Tierra del Fuego; es larga y escénica, ideal si vienes de Punta Arenas o Torres del Paine con tiempo. En temporada de expediciones, los vuelos y hoteles de las fechas de embarque se llenan: reserva con antelación.'],
          en: ['Ushuaia connects by air with Buenos Aires and El Calafate, making it easy to combine glaciers and Antarctica in one trip. Overland, the route crosses the Strait of Magellan and traverses Tierra del Fuego; it is long and scenic, ideal if you come from Punta Arenas or Torres del Paine with time. In expedition season, flights and hotels around embarkation dates fill up: book ahead.'],
        },
      },
      {
        heading: { es: '¿Cuántos días quedarse?', en: 'How many days should you stay?' },
        paragraphs: {
          es: ['Llega al menos el día anterior al embarque, y dos días antes si tu vuelo internacional o tu ruta patagónica pueden fallar: perder el barco es perder la expedición. Al regreso, deja una noche en Ushuaia o en Buenos Aires antes de un vuelo largo, porque el Drake puede retrasar la llegada. Esos días de margen no son tiempo muerto: son tu seguro y, bien usados, parte del viaje.'],
          en: ['Arrive at least the day before embarkation, and two days before if your international flight or Patagonian route could fail: missing the ship means missing the expedition. On return, leave a night in Ushuaia or Buenos Aires before a long flight, because the Drake can delay arrival. Those buffer days are not dead time: they are your insurance and, well used, part of the journey.'],
        },
      },
      {
        heading: { es: '¿Qué hacer antes de embarcar?', en: 'What should you do before embarking?' },
        paragraphs: {
          es: ['Navega el canal Beagle hasta el faro Les Éclaireurs y la isla Martillo, camina el Parque Nacional Tierra del Fuego hasta bahía Lapataia, donde termina la Ruta 3, sube al glaciar Martial y visita el Museo del Fin del Mundo y el antiguo presidio. Compra lo que te falte de capas y protección solar: en Ushuaia hay tiendas de montaña acostumbradas a expedicionarios, pero los precios y tallas de última hora no perdonan.'],
          en: ['Sail the Beagle Channel to Les Éclaireurs lighthouse and Martillo Island, walk Tierra del Fuego National Park to Lapataia Bay, where Route 3 ends, climb to Martial Glacier and visit the End of the World Museum and the old prison. Buy any missing layers and sun protection: Ushuaia has mountain shops used to expeditioners, but last-minute prices and sizes are unforgiving.'],
        },
        bullets: {
          es: ['Confirma hora y muelle de embarque con el operador', 'Lleva el pasaporte y la documentación médica a mano', 'Deja equipaje extra en el hotel si el barco limita bultos', 'Cambia o retira efectivo para propinas y gastos menores'],
          en: ['Confirm embarkation time and pier with the operator', 'Keep passport and medical paperwork at hand', 'Leave extra luggage at the hotel if the ship limits bags', 'Get cash for gratuities and small expenses'],
        },
      },
      {
        heading: { es: 'Ushuaia dentro de tu ruta patagónica', en: 'Ushuaia within your Patagonia route' },
        paragraphs: {
          es: ['Ushuaia enlaza con El Calafate por aire y con Punta Arenas y Torres del Paine por tierra y aire vía Magallanes. En nuestros itinerarios combinados verás cómo ordenar glaciares, Paine y Tierra del Fuego antes o después de la expedición según temporada, vuelos y tu tolerancia al viento.'],
          en: ['Ushuaia links with El Calafate by air and with Punta Arenas and Torres del Paine overland and by air via Magallanes. In our combined itineraries you will see how to order glaciers, Paine and Tierra del Fuego before or after the expedition depending on season, flights and your tolerance for wind.'],
        },
      },
    ],
  },
  {
    page: 'antartida-costos-temporada',
    kicker: { es: 'Costos y temporada', en: 'Costs and season' },
    title: { es: 'Cuánto cuesta viajar a la Antártida y cuándo ir', en: 'How much an Antarctica trip costs and when to go' },
    intro: {
      es: 'Rangos orientativos por tipo de expedición y temporada, qué incluye de verdad una tarifa y dónde se puede ahorrar sin arriesgar el viaje. Sin precios exactos inventados: el mercado cambia cada temporada.',
      en: 'Indicative ranges by expedition type and season, what a fare really includes and where you can save without risking the trip. No invented exact prices: the market changes every season.',
    },
    image: '/images/perito_moreno.jpg',
    imageAlt: { es: 'Glaciar patagónico, antesala del hielo antártico', en: 'Patagonian glacier, prelude to Antarctic ice' },
    highlights: {
      es: ['Rangos orientativos, no tarifas cerradas', 'Temporada baja: noviembre y marzo', 'Fly-cruise: más precio por día', 'Georgia del Sur: el salto de presupuesto'],
      en: ['Indicative ranges, not fixed fares', 'Shoulder season: November and March', 'Fly-cruise: higher price per day', 'South Georgia: the budget leap'],
    },
    sections: [
      {
        heading: { es: 'Rangos orientativos', en: 'Indicative ranges' },
        paragraphs: {
          es: ['Como orden de magnitud, una expedición clásica a la península desde Ushuaia suele moverse en miles de dólares o euros por persona, con las cabinas compartidas y las salidas de principio o fin de temporada en la parte baja del rango y las suites, los barcos pequeños de gama alta y las fechas de Navidad en la alta. El fly-cruise tiende a costar más por día de expedición, y las rutas con Georgia del Sur multiplican el presupuesto por duración. Trata cualquier cifra concreta como orientativa hasta ver la tarifa vigente del operador para tus fechas.'],
          en: ['As an order of magnitude, a classic Peninsula expedition from Ushuaia usually runs to thousands of dollars or euros per person, with shared cabins and early- or late-season departures at the low end and suites, premium small ships and Christmas dates at the high end. Fly-cruise tends to cost more per expedition day, and South Georgia routes multiply the budget through length. Treat any specific figure as indicative until you see the operator’s current fare for your dates.'],
        },
      },
      {
        heading: { es: 'Temporada y precio', en: 'Season and price' },
        paragraphs: {
          es: ['Noviembre y marzo suelen ofrecer las tarifas más suaves y paisajes muy fotogénicos, con más hielo a principios de temporada y más ballenas al final. Diciembre y enero concentran demanda, luz casi permanente y polluelos de pingüino. Si tu calendario es flexible, comparar salidas a ambos lados de la temporada alta es el ahorro más limpio, por delante de recortar días de expedición.'],
          en: ['November and March usually offer softer fares and highly photogenic landscapes, with more ice early in the season and more whales at the end. December and January concentrate demand, near-permanent daylight and penguin chicks. If your calendar is flexible, comparing departures either side of high season is the cleanest saving, ahead of cutting expedition days.'],
        },
      },
      {
        heading: { es: '¿Qué incluye la tarifa y qué no?', en: 'What does the fare include, and what does it not?' },
        paragraphs: {
          es: ['Compara tarifas línea a línea: noches previas, traslados, vuelos internos en fly-cruise, chaqueta y botas, actividades, conexión a internet, bebidas, seguro de evacuación, tasas portuarias y propinas pueden estar dentro o fuera. Suma además vuelos a Ushuaia o Punta Arenas, noches de margen, equipaje técnico que no tengas y el seguro de cancelación. El precio de portada rara vez es el precio del viaje.'],
          en: ['Compare fares line by line: pre-nights, transfers, internal flights on fly-cruise, jacket and boots, activities, internet access, drinks, evacuation insurance, port taxes and gratuities may be in or out. Add flights to Ushuaia or Punta Arenas, buffer nights, technical gear you do not own and cancellation insurance. The headline price is rarely the trip price.'],
        },
        bullets: {
          es: ['Cabina compartida: el mayor ahorro por persona', 'Flexibilidad de fechas: segundo mayor ahorro', 'Reserva anticipada frente a última hora: depende de ocupación', 'No ahorres en seguro ni en días de margen'],
          en: ['Shared cabin: the biggest per-person saving', 'Date flexibility: the second biggest saving', 'Early booking versus last minute: depends on occupancy', 'Do not save on insurance or buffer days'],
        },
      },
      {
        heading: { es: 'Presupuesto combinado con Patagonia', en: 'Combined budget with Patagonia' },
        paragraphs: {
          es: ['Añadir una semana patagónica antes o después suele costar una fracción de la expedición y amortiza el vuelo intercontinental. El orden importa: si la expedición es la prioridad, deja la Patagonia flexible después; si viajas en temporada alta patagónica, reserva primero alojamientos y parques con plazas limitadas, como Torres del Paine.'],
          en: ['Adding a Patagonian week before or after usually costs a fraction of the expedition and amortises the intercontinental flight. Order matters: if the expedition is the priority, keep Patagonia flexible afterwards; if you travel in Patagonian high season, book quota-limited lodging and parks such as Torres del Paine first.'],
        },
      },
    ],
  },
  {
    page: 'antartida-equipaje',
    kicker: { es: 'Equipaje y preparación', en: 'Packing and preparation' },
    title: { es: 'Cómo no pasar frío en la Antártida: equipaje y capas', en: 'How to stay warm in Antarctica: packing and layers' },
    intro: {
      es: 'Para no pasar frío en la Antártida manda el sistema de tres capas, no un solo abrigo grueso. Qué llevar, qué te presta el operador, cómo vestirse para desembarcar en zodiac y qué preparar en seguro, salud y mareo antes de zarpar.',
      en: 'Staying warm in Antarctica is about the three-layer system, not one thick coat. What to bring, what the operator lends you, how to dress for Zodiac landings and what to prepare for insurance, health and seasickness before sailing.',
    },
    image: '/images/lodge_cabin.jpg',
    imageAlt: { es: 'Preparación y descanso antes de una expedición austral', en: 'Preparation and rest before a southern expedition' },
    highlights: {
      es: ['Sistema de capas, nada de algodón', 'Botas y chaqueta: a menudo incluidas', 'Seguro con evacuación, imprescindible', 'Protección solar aunque haga frío'],
      en: ['Layering system, no cotton', 'Boots and jacket: often included', 'Evacuation insurance is essential', 'Sun protection even when cold'],
    },
    sections: [
      {
        heading: { es: 'El sistema de capas', en: 'The layering system' },
        paragraphs: {
          es: ['En desembarco se trabaja con tres capas: base térmica de lana merina o sintética, capa intermedia aislante de forro o pluma ligera y capa exterior impermeable y cortaviento, pantalón y chaqueta. Suma gorro, braga de cuello, guantes finos más manoplas, gafas de sol con buena protección y crema solar: la radiación sobre nieve y hielo quema aunque el termómetro marque bajo cero. Evita el algodón, que se enfría al mojarse.'],
          en: ['Landings work on three layers: a merino or synthetic thermal base, an insulating mid-layer of fleece or light down, and a waterproof, windproof outer layer, trousers and jacket. Add a hat, neck gaiter, liner gloves plus mittens, good sunglasses and sunscreen: radiation over snow and ice burns even below freezing. Avoid cotton, which chills when wet.'],
        },
        bullets: {
          es: ['2 conjuntos de capa base', 'Calcetines gruesos de lana, varios pares', 'Pantalón impermeable sobre el térmico', 'Mochila pequeña impermeable para desembarcos', 'Bolsas secas para cámara y móvil'],
          en: ['2 base-layer sets', 'Several pairs of thick wool socks', 'Waterproof trousers over thermals', 'Small waterproof backpack for landings', 'Dry bags for camera and phone'],
        },
      },
      {
        heading: { es: '¿Qué suele prestar el operador?', en: 'What does the operator usually provide?' },
        paragraphs: {
          es: ['Muchos operadores incluyen chaqueta de expedición, que a menudo te quedas, y prestan botas altas impermeables para desembarcar, a veces también bastones o raquetas según actividad. Confírmalo antes de comprar: duplicar botas y chaqueta técnica es peso y gasto innecesarios, pero llegar sin pantalón impermeable propio es un error clásico.'],
          en: ['Many operators include an expedition jacket, often yours to keep, and lend tall waterproof boots for landings, sometimes poles or snowshoes depending on activity. Confirm before buying: duplicating boots and a technical jacket is needless weight and cost, but arriving without your own waterproof trousers is a classic mistake.'],
        },
      },
      {
        heading: { es: 'Seguro, salud y formularios', en: 'Insurance, health and forms' },
        paragraphs: {
          es: ['Contrata seguro de viaje con evacuación médica y repatriación con cobertura suficiente para una zona remota, además de cancelación. Los operadores piden formulario médico y pueden exigir aptitud para subir y bajar de las Zodiac y caminar sobre nieve y roca. Lleva medicación habitual en cabina, con receta si aplica, y declara condiciones relevantes: en la Antártida no hay hospital a la vuelta de la esquina.'],
          en: ['Take travel insurance with medical evacuation and repatriation cover sufficient for a remote region, plus cancellation. Operators require a medical form and may require fitness to get in and out of Zodiacs and walk on snow and rock. Carry regular medication in hand luggage, with prescriptions where relevant, and declare relevant conditions: there is no hospital around the corner in Antarctica.'],
        },
      },
      {
        heading: { es: 'Mareo y vida a bordo', en: 'Seasickness and life on board' },
        paragraphs: {
          es: ['Si cruzas el Drake, habla con tu médico o farmacia antes de viajar sobre opciones contra el mareo y pruébalas en tierra. A bordo ayudan las cabinas centrales y bajas, mirar el horizonte, comer ligero y dormir cuando el cuerpo lo pide. Lleva también ropa cómoda para el interior calefactado, bañador si hay sauna o salto polar, y adaptadores según el barco.'],
          en: ['If you cross the Drake, talk to your doctor or pharmacist before travelling about seasickness options and test them on land. On board, central low cabins, watching the horizon, eating lightly and sleeping when your body asks all help. Also bring comfortable clothes for heated interiors, swimwear if there is a sauna or polar plunge, and adapters to suit the ship.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Cómo no pasar frío en la Antártida?', en: 'How do you stay warm in Antarctica?' },
        answer: { es: 'Con tres capas: base térmica de merina o sintética (nada de algodón), capa intermedia aislante y exterior impermeable y cortaviento, más gorro, braga de cuello, guantes finos con manoplas y calcetines gruesos de lana. La chaqueta de expedición y las botas altas suelen prestarlas el operador; el pantalón impermeable llévalo tú.', en: 'With three layers: a merino or synthetic thermal base (no cotton), an insulating mid-layer and a waterproof, windproof outer, plus hat, neck gaiter, liner gloves with mittens and thick wool socks. The expedition jacket and tall boots are usually provided by the operator; bring your own waterproof trousers.' },
      },
      {
        question: { es: '¿Qué frío hace en la Antártida en verano?', en: 'How cold is Antarctica in summer?' },
        answer: { es: 'En la península Antártica, durante la temporada de expediciones (noviembre a marzo), lo habitual es moverse en torno a 0 °C, con viento que hace que se sienta mucho más frío en zodiac y en los desembarcos. Por eso manda el cortaviento impermeable, no solo el abrigo grueso.', en: 'On the Antarctic Peninsula during expedition season (November to March), temperatures usually hover around 0°C, with wind that makes it feel far colder in Zodiacs and on landings. That is why a waterproof windproof layer matters more than a thick coat alone.' },
      },
      {
        question: { es: '¿Qué hay que llevar a una expedición antártica?', en: 'What should you pack for an Antarctica expedition?' },
        answer: { es: 'Dos conjuntos de capa base, capa intermedia, pantalón impermeable, gorro, manoplas, gafas de sol, crema solar, mochila pequeña impermeable y bolsas secas para la cámara. Confirma antes qué presta el operador —chaqueta y botas a menudo incluidos— para no duplicar peso ni gasto.', en: 'Two base-layer sets, a mid-layer, waterproof trousers, hat, mittens, sunglasses, sunscreen, a small waterproof backpack and dry bags for your camera. Confirm first what the operator provides — jacket and boots are often included — to avoid duplicating weight and cost.' },
      },
    ],
  },
  {
    page: 'antartida-itinerarios',
    kicker: { es: 'Itinerarios combinados', en: 'Combined itineraries' },
    title: { es: 'Patagonia y Antártida en un solo viaje: 14, 21 y 28 días', en: 'Patagonia and Antarctica in one trip: 14, 21 and 28 days' },
    intro: {
      es: 'Patagonia y Antártida en un solo viaje, con Ushuaia a unos 1.000 km de la península Antártica: cómo ordenar glaciares, Torres del Paine, Tierra del Fuego y la expedición según los días que tengas, sin etapas imposibles.',
      en: 'Patagonia and Antarctica in one trip, with Ushuaia about 1,000 km from the Antarctic Peninsula: how to order glaciers, Torres del Paine, Tierra del Fuego and the expedition according to the days you have, without impossible stages.',
    },
    image: '/images/torres_del_paine.jpg',
    imageAlt: { es: 'Torres del Paine, etapa patagónica antes o después de la Antártida', en: 'Torres del Paine, Patagonian stage before or after Antarctica' },
    highlights: {
      es: ['14 días: Ushuaia + península', '21 días: Paine o Calafate + expedición', '28 días: gran travesía austral', 'Margen siempre antes de embarcar'],
      en: ['14 days: Ushuaia + Peninsula', '21 days: Paine or Calafate + expedition', '28 days: the great southern traverse', 'Always buffer before embarking'],
    },
    sections: [
      {
        heading: { es: '14 días: lo esencial', en: '14 days: the essentials' },
        paragraphs: {
          es: ['Vuela a Ushuaia con dos noches de margen para canal Beagle y Parque Nacional Tierra del Fuego, embarca en una expedición de península de unos diez días y deja una noche final antes del vuelo de regreso. Es el formato para quien tiene la Antártida como objetivo y vacaciones contadas: poca Patagonia, pero bien elegida.'],
          en: ['Fly to Ushuaia with two buffer nights for the Beagle Channel and Tierra del Fuego National Park, board a Peninsula expedition of around ten days and leave a final night before the flight home. This is the format for travellers whose goal is Antarctica with limited leave: little Patagonia, but well chosen.'],
        },
      },
      {
        heading: { es: '21 días: glaciares o Paine más expedición', en: '21 days: glaciers or Paine plus expedition' },
        paragraphs: {
          es: ['Añade una semana patagónica antes de embarcar: El Calafate y El Chaltén por aire hacia Ushuaia, o Torres del Paine y Punta Arenas si tu expedición es fly-cruise. Hacer la Patagonia antes aclimata y protege la expedición de retrasos; hacerla después permite recuperarse del Drake entre lagos y estancias. Con las plazas limitadas del Paine en temporada alta, reserva esa parte primero.'],
          en: ['Add a Patagonian week before embarking: El Calafate and El Chaltén flying on to Ushuaia, or Torres del Paine and Punta Arenas if your expedition is fly-cruise. Doing Patagonia first acclimatises you and protects the expedition from delays; doing it afterwards lets you recover from the Drake among lakes and estancias. With limited Paine places in high season, book that part first.'],
        },
        bullets: {
          es: ['Opción A: Calafate → Chaltén → Ushuaia → Antártida', 'Opción B: Punta Arenas → Torres del Paine → fly-cruise', 'Opción C: Antártida primero, Patagonia flexible después'],
          en: ['Option A: Calafate → Chaltén → Ushuaia → Antarctica', 'Option B: Punta Arenas → Torres del Paine → fly-cruise', 'Option C: Antarctica first, flexible Patagonia afterwards'],
        },
      },
      {
        heading: { es: '28 días: la gran travesía austral', en: '28 days: the great southern traverse' },
        paragraphs: {
          es: ['Con cuatro semanas puedes enlazar Bariloche o la Carretera Austral con la Patagonia austral y cerrar con la expedición, o dedicar el tiempo extra a una ruta antártica larga con Georgia del Sur. Es el viaje que amortiza de verdad el vuelo intercontinental y permite absorber imprevistos de viento, hielo y vuelos internos sin que se caiga el plan.'],
          en: ['With four weeks you can link Bariloche or the Carretera Austral with southern Patagonia and finish with the expedition, or give the extra time to a long Antarctic route with South Georgia. It is the trip that truly amortises the intercontinental flight and absorbs wind, ice and domestic-flight surprises without the plan collapsing.'],
        },
      },
      {
        heading: { es: 'Reglas de oro del itinerario combinado', en: 'Golden rules for the combined itinerary' },
        paragraphs: {
          es: ['Nunca encadenes un vuelo interno el mismo día del embarque ni un vuelo internacional el mismo día del desembarque. Reserva primero lo que tiene plazas limitadas o fecha fija, expedición y Paine, y construye el resto alrededor. Y deja al menos un día comodín en la Patagonia: el viento austral reordena planes, y un día libre en El Chaltén o Ushuaia rara vez sobra.'],
          en: ['Never chain a domestic flight on embarkation day or an international flight on disembarkation day. Book first what has limited places or fixed dates, the expedition and Paine, and build the rest around them. And leave at least one wildcard day in Patagonia: southern wind rearranges plans, and a free day in El Chaltén or Ushuaia is rarely wasted.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Se puede hacer Patagonia y Antártida en un solo viaje?', en: 'Can you do Patagonia and Antarctica in one trip?' },
        answer: { es: 'Sí, y es el viaje austral clásico: la temporada antártica (noviembre a marzo) coincide con la patagónica. Con 14 días haces Ushuaia + península; con 21 añades glaciares o Torres del Paine; con 28, la gran travesía o una ruta antártica larga con Georgia del Sur.', en: 'Yes, and it is the classic southern journey: the Antarctic season (November to March) overlaps the Patagonian one. In 14 days you do Ushuaia + Peninsula; in 21 you add glaciers or Torres del Paine; in 28, the great traverse or a long Antarctic route with South Georgia.' },
      },
      {
        question: { es: '¿Qué distancia hay entre la Patagonia y la Antártida?', en: 'What is the distance from Patagonia to Antarctica?' },
        answer: { es: 'Desde Ushuaia, la ciudad patagónica de embarque, hay unos 1.000 km hasta la península Antártica cruzando el pasaje de Drake: 36–48 horas de navegación por trayecto. En fly-cruise se vuela unas 2 horas de Punta Arenas a la isla Rey Jorge.', en: 'From Ushuaia, the Patagonian embarkation city, it is about 1,000 km to the Antarctic Peninsula across the Drake Passage: 36–48 hours sailing each way. By fly-cruise it is about a 2-hour flight from Punta Arenas to King George Island.' },
      },
      {
        question: { es: '¿Patagonia antes o después de la Antártida?', en: 'Patagonia before or after Antarctica?' },
        answer: { es: 'Si la expedición es la prioridad, deja la Patagonia flexible después y protege el embarque con días de margen en Ushuaia o Punta Arenas. Si viajas en temporada alta, reserva primero lo de plazas limitadas —expedición y Torres del Paine— y construye el resto alrededor.', en: 'If the expedition is the priority, keep Patagonia flexible afterwards and protect embarkation with buffer days in Ushuaia or Punta Arenas. In high season, book the limited-place pieces first — expedition and Torres del Paine — and build the rest around them.' },
      },
    ],
  },
  ...ANTARCTICA_PILLARS,
];

export const ANTARCTICA_NAV: { page: AntarcticaPageId; label: Record<Language, string> }[] = [
  { page: 'antartida', label: { es: 'Antártida', en: 'Antarctica' } },
  { page: 'antartida-guia', label: { es: 'Guía completa', en: 'Complete guide' } },
  { page: 'antartida-expediciones', label: { es: 'Expediciones', en: 'Expeditions' } },
  { page: 'antartida-ushuaia', label: { es: 'Ushuaia, puerta de la Antártida', en: 'Ushuaia, gateway to Antarctica' } },
  { page: 'antartida-costos-temporada', label: { es: 'Costos y temporada', en: 'Costs and season' } },
  { page: 'antartida-equipaje', label: { es: 'Equipaje y preparación', en: 'Packing and preparation' } },
  { page: 'antartida-itinerarios', label: { es: 'Patagonia + Antártida', en: 'Patagonia + Antarctica' } },
  { page: 'antartida-costo-2027', label: { es: '¿Cuánto cuesta en 2027?', en: '2027 costs' } },
  { page: 'antartida-solo-sin-suplemento', label: { es: 'En solitario sin suplemento', en: 'Solo without supplement' } },
  { page: 'antartida-last-minute-ushuaia', label: { es: 'Last-minute en Ushuaia', en: 'Last minute in Ushuaia' } },
  { page: 'antartida-drake-vs-aerocrucero', label: { es: 'Drake o aerocrucero', en: 'Drake or fly-cruise' } },
  { page: 'antartida-combinado-presupuesto', label: { es: 'Combinado con presupuesto', en: 'Combined trip budget' } },
];

export function isAntarcticaPage(page: PageId): page is AntarcticaPageId {
  return ANTARCTICA_PAGES.some((p) => p.page === page);
}

export function antarcticaContent(page: PageId): AntarcticaPageContent {
  return ANTARCTICA_PAGES.find((p) => p.page === page) ?? ANTARCTICA_PAGES[0];
}
