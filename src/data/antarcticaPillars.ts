import type { AntarcticaPageContent } from './antarcticaContent';

/**
 * Páginas pilar de decisión (plan de impulso, diciembre de 2026).
 * Rangos orientativos verificados contra fuentes públicas del sector en
 * diciembre de 2026; nunca tarifas cerradas. Actualizar trimestralmente.
 */
export const ANTARCTICA_PILLARS: AntarcticaPageContent[] = [
  {
    page: 'antartida-costo-2027',
    updated: '2026-12-17',
    kicker: { es: 'Costos · Temporada 2027', en: 'Costs · 2027 season' },
    title: { es: '¿Cuánto cuesta viajar a la Antártida en 2027?', en: 'How much does an Antarctica trip cost in 2027?' },
    intro: {
      es: 'Respuesta directa: una expedición clásica a la península Antártica en 2027 cuesta, como orden de magnitud, entre 8.700 y 18.000 dólares por persona en cabina compartida, según barco, fecha y cabina. El fly-cruise parte de unos 14.700 dólares y las rutas con Georgia del Sur, de unos 16.400 dólares. A eso hay que sumar vuelos, seguro con evacuación, noches de margen y propinas.',
      en: 'Direct answer: a classic Antarctic Peninsula expedition in 2027 costs, as an order of magnitude, between US$8,700 and US$18,000 per person in a shared cabin, depending on ship, date and cabin. Fly-cruise starts around US$14,700 and South Georgia routes around US$16,400. Flights, evacuation insurance, buffer nights and gratuities come on top.',
    },
    image: '/images/wildlife_penguins.jpg',
    imageAlt: { es: 'Pingüinos en la península Antártica', en: 'Penguins on the Antarctic Peninsula' },
    highlights: {
      es: ['Península clásica: 8.700–18.000 USD orientativos', 'Fly-cruise: desde unos 14.700 USD', 'Georgia del Sur: desde unos 16.400 USD', 'Extras: 1.500–4.000 USD por persona'],
      en: ['Classic Peninsula: indicative US$8,700–18,000', 'Fly-cruise: from around US$14,700', 'South Georgia: from around US$16,400', 'Extras: US$1,500–4,000 per person'],
    },
    table: {
      caption: { es: 'Rangos orientativos por tipo de expedición, verificados en diciembre de 2026', en: 'Indicative ranges by expedition type, checked in December 2026' },
      headers: { es: ['Tipo de viaje', 'Duración típica', 'Rango orientativo por persona', 'Qué lo encarece'], en: ['Trip type', 'Typical length', 'Indicative range per person', 'What pushes it up'] },
      rows: {
        es: [
          ['Península clásica desde Ushuaia', '10–12 días', '8.700–18.000 USD', 'Barco pequeño, suite, Navidad y Año Nuevo'],
          ['Círculo polar antártico', '12–14 días', '12.300–20.000 USD', 'Más días de navegación y hielo'],
          ['Fly-cruise (aerocrucero)', '8 días', '14.700–24.000 USD', 'Vuelo al continente blanco y menos noches'],
          ['Malvinas/Falkland + Georgia del Sur + Antártida', '18–23 días', '16.400–30.000 USD', 'Duración y fauna excepcional'],
          ['Barcos de gama alta todo incluido', '9–11 noches', '13.000–22.000 USD', 'Suites, gastronomía y servicios incluidos'],
        ],
        en: [
          ['Classic Peninsula from Ushuaia', '10–12 days', 'US$8,700–18,000', 'Small ship, suite, Christmas and New Year'],
          ['Antarctic Circle', '12–14 days', 'US$12,300–20,000', 'More sailing days and ice'],
          ['Fly-cruise', '8 days', 'US$14,700–24,000', 'Flight to the white continent, fewer nights'],
          ['Falklands + South Georgia + Antarctica', '18–23 days', 'US$16,400–30,000', 'Length and exceptional wildlife'],
          ['Premium all-inclusive ships', '9–11 nights', 'US$13,000–22,000', 'Suites, dining and included services'],
        ],
      },
      note: {
        es: 'Rangos orientativos por persona en cabina compartida, sin vuelos a Sudamérica, recopilados de tarifas públicas del sector en diciembre de 2026. No son precios de SURARIO ni garantizan disponibilidad: confirma siempre la tarifa vigente del operador para tus fechas.',
        en: 'Indicative ranges per person in a shared cabin, excluding flights to South America, gathered from public sector fares in December 2026. They are not SURARIO prices and do not guarantee availability: always confirm the operator’s current fare for your dates.',
      },
    },
    sections: [
      {
        heading: { es: '¿Qué incluye de verdad una tarifa?', en: 'What does a fare really include?' },
        paragraphs: {
          es: ['Dos tarifas con el mismo precio de portada pueden diferir en miles de dólares. Compara línea a línea: noche previa en Ushuaia o Punta Arenas, traslados, vuelos internos en fly-cruise, chaqueta de expedición, botas, actividades como kayak o acampada, conexión a internet, bebidas, tasas portuarias, seguro de evacuación y propinas. El precio por día de desembarco, no el precio total, es la comparación honesta entre barcos.'],
          en: ['Two fares with the same headline price can differ by thousands of dollars. Compare line by line: pre-night in Ushuaia or Punta Arenas, transfers, internal fly-cruise flights, expedition jacket, boots, activities such as kayaking or camping, internet access, drinks, port taxes, evacuation insurance and gratuities. Price per landing day, not total price, is the honest comparison between ships.'],
        },
      },
      {
        heading: { es: 'Los gastos que no salen en la portada', en: 'The costs that never make the headline' },
        paragraphs: {
          es: ['Presupuesta entre 1.500 y 4.000 dólares extra por persona para vuelos internacionales e internos, noches de margen antes y después de embarcar, seguro con evacuación médica y cancelación, equipaje técnico que no tengas y propinas. En un viaje de esta magnitud, recortar el seguro o los días de margen es el falso ahorro más caro: perder el barco cuesta la expedición entera.'],
          en: ['Budget a further US$1,500 to US$4,000 per person for international and domestic flights, buffer nights before and after embarking, insurance with medical evacuation and cancellation, technical gear you do not own and gratuities. On a trip of this magnitude, cutting insurance or buffer days is the most expensive false economy: missing the ship costs the whole expedition.'],
        },
        bullets: {
          es: ['Cabina compartida: el mayor ahorro por persona', 'Noviembre y marzo: tarifas más suaves', 'Reserva anticipada: descuentos frecuentes del 10–25 %', 'Last-minute en Ushuaia: solo con flexibilidad total'],
          en: ['Shared cabin: the biggest per-person saving', 'November and March: softer fares', 'Early booking: frequent 10–25% discounts', 'Last minute in Ushuaia: only with total flexibility'],
        },
      },
      {
        heading: { es: '¿Cuándo reservar para pagar menos?', en: 'When should you book to pay less?' },
        paragraphs: {
          es: ['El mercado antártico premia dos perfiles opuestos: quien reserva con 12 a 18 meses de antelación y captura descuentos de reserva anticipada, y quien está en Ushuaia con flexibilidad total y caza una plaza de última hora. El perfil que más paga es el intermedio: fechas fijas, reserva tardía y cabina concreta. Si tus fechas son fijas, reserva pronto; si son flexibles, compara salidas a ambos lados de la temporada alta.'],
          en: ['The Antarctic market rewards two opposite profiles: those who book 12 to 18 months ahead and capture early-booking discounts, and those who are in Ushuaia with total flexibility and catch a last-minute berth. The profile that pays most is the middle one: fixed dates, late booking and a specific cabin. If your dates are fixed, book early; if they are flexible, compare departures either side of high season.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Cuál es la forma más barata de ir a la Antártida?', en: 'What is the cheapest way to go to Antarctica?' },
        answer: { es: 'Una expedición clásica a la península en cabina compartida, a principios o finales de temporada, reservada con antelación o cazada last-minute en Ushuaia con flexibilidad total. Aun así, cuenta con varios miles de dólares por persona más vuelos y seguro.', en: 'A classic Peninsula expedition in a shared cabin, early or late in the season, booked early or caught last minute in Ushuaia with total flexibility. Even so, count on several thousand dollars per person plus flights and insurance.' },
      },
      {
        question: { es: '¿El fly-cruise es más caro que cruzar el Drake?', en: 'Is fly-cruise more expensive than crossing the Drake?' },
        answer: { es: 'Por día, sí: suele costar entre un 30 % y un 100 % más por noche. El total puede parecerse porque compras menos noches, pero pagas más por cada día de desembarco.', en: 'Per day, yes: it usually costs 30% to 100% more per night. The total can look similar because you buy fewer nights, but you pay more for each landing day.' },
      },
      {
        question: { es: '¿Cuánto cuesta viajar a la Antártida en 2027?', en: 'How much does it cost to travel to Antarctica in 2027?' },
        answer: { es: 'Orientativamente, una expedición clásica a la península en cabina compartida cuesta 8.700–18.000 USD por persona; el fly-cruise parte de unos 14.700 USD y Georgia del Sur de unos 16.400 USD. Suma 1.500–4.000 USD de vuelos, seguro con evacuación, noches de margen y propinas. Rangos de diciembre de 2026, no tarifas cerradas.', en: 'Indicatively, a classic Peninsula expedition in a shared cabin costs US$8,700–18,000 per person; fly-cruise starts around US$14,700 and South Georgia around US$16,400. Add US$1,500–4,000 for flights, evacuation insurance, buffer nights and gratuities. December 2026 ranges, not fixed fares.' },
      },
      {
        question: { es: '¿Cuánto cuesta añadir una semana de Patagonia?', en: 'How much does adding a week in Patagonia cost?' },
        answer: { es: 'Como orden de magnitud, una semana patagónica bien elegida cuesta una fracción de la expedición y amortiza el vuelo intercontinental. Mira nuestro combinado con presupuesto orientativo para 14, 21 y 28 días.', en: 'As an order of magnitude, a well-chosen Patagonian week costs a fraction of the expedition and amortises the intercontinental flight. See our combined trip with indicative budgets for 14, 21 and 28 days.' },
      },
    ],
    related: ['antartida-costos-temporada', 'antartida-last-minute-ushuaia', 'antartida-solo-sin-suplemento', 'antartida-combinado-presupuesto'],
  },
  {
    page: 'antartida-solo-sin-suplemento',
    updated: '2026-12-17',
    kicker: { es: 'Viajar en solitario', en: 'Solo travel' },
    title: { es: 'Antártida en solitario sin suplemento: ¿es posible?', en: 'Solo Antarctica without the single supplement: is it possible?' },
    intro: {
      es: 'Respuesta directa: sí. Compartiendo cabina con otra persona viajera del mismo género, muchos operadores cobran la tarifa por persona sin suplemento individual. La cabina para ti solo, en cambio, suele costar entre 1,5 y 2 veces la tarifa compartida, salvo plazas individuales limitadas sin suplemento en salidas concretas.',
      en: 'Direct answer: yes. By sharing a cabin with another traveller of the same gender, many operators charge the per-person fare with no single supplement. A cabin to yourself, however, usually costs 1.5 to 2 times the shared fare, except for limited no-supplement single berths on specific departures.',
    },
    image: '/images/ushuaia.jpg',
    imageAlt: { es: 'Ushuaia, punto de partida de expediciones antárticas', en: 'Ushuaia, departure point for Antarctic expeditions' },
    highlights: {
      es: ['Compartir cabina: sin suplemento en muchos operadores', 'Cabina individual: 1,5–2 veces la tarifa compartida', 'Plazas solo sin suplemento: limitadas por salida', 'Hasta 1 de cada 5 pasajeros viaja en solitario'],
      en: ['Sharing a cabin: no supplement with many operators', 'Single cabin: 1.5–2 times the shared fare', 'No-supplement solo berths: limited per departure', 'Up to 1 in 5 passengers travels solo'],
    },
    table: {
      caption: { es: 'Opciones para viajar en solitario, verificadas en diciembre de 2026', en: 'Solo travel options, checked in December 2026' },
      headers: { es: ['Opción', 'Cómo funciona', 'Costo frente a tarifa compartida', 'Para quién'], en: ['Option', 'How it works', 'Cost versus shared fare', 'Who it suits'] },
      rows: {
        es: [
          ['Compartir cabina asignada', 'El operador te empareja con otra persona del mismo género', 'Sin suplemento', 'Presupuesto ajustado y sociabilidad'],
          ['Cabina triple o cuádruple', 'Compartes con dos o tres personas viajeras', 'A menudo la tarifa más baja', 'Máximo ahorro, menos privacidad'],
          ['Plaza individual sin suplemento', 'Cupo limitado de cabinas solo en salidas concretas', 'Sin suplemento, si llegas a tiempo', 'Privacidad sin pagar de más'],
          ['Suplemento reducido', 'Promociones en salidas seleccionadas', 'Suplemento parcial', 'Fechas flexibles'],
          ['Cabina individual completa', 'La cabina entera para ti', '1,5–2 veces la tarifa compartida', 'Privacidad total y presupuesto amplio'],
        ],
        en: [
          ['Assigned cabin share', 'The operator pairs you with another traveller of the same gender', 'No supplement', 'Tighter budget and sociability'],
          ['Triple or quad cabin', 'You share with two or three travellers', 'Often the lowest fare', 'Maximum saving, less privacy'],
          ['No-supplement single berth', 'Limited solo cabins on specific departures', 'No supplement, if you are in time', 'Privacy without overpaying'],
          ['Reduced supplement', 'Promotions on selected departures', 'Partial supplement', 'Flexible dates'],
          ['Full single cabin', 'The whole cabin to yourself', '1.5–2 times the shared fare', 'Total privacy and a generous budget'],
        ],
      },
      note: {
        es: 'Condiciones orientativas del sector en diciembre de 2026; cada operador fija su política por salida. Confirma por escrito si el emparejamiento garantiza el precio aunque no aparezca compañera o compañero de cabina.',
        en: 'Indicative sector conditions in December 2026; each operator sets its policy per departure. Confirm in writing whether cabin matching guarantees the price even if no cabin mate appears.',
      },
    },
    sections: [
      {
        heading: { es: 'Cómo funciona compartir cabina', en: 'How cabin sharing works' },
        paragraphs: {
          es: ['Reservas una plaza en cabina compartida y el operador te asigna compañera o compañero del mismo género. En los operadores serios, el precio se respeta aunque finalmente no haya pareja de cabina; en otros, la letra pequeña puede convertir tu plaza en individual con suplemento si nadie más reserva. Esa cláusula es la pregunta clave antes de pagar. En la práctica, la vida a bordo es tan social y los días tan llenos que la cabina se usa sobre todo para dormir.'],
          en: ['You book a berth in a shared cabin and the operator assigns you a cabin mate of the same gender. With reputable operators, the price is honoured even if no cabin mate materialises; with others, the fine print can convert your berth into a single with supplement if nobody else books. That clause is the key question before paying. In practice, life on board is so social and days so full that the cabin is mainly for sleeping.'],
        },
      },
      {
        heading: { es: 'Plazas individuales sin suplemento', en: 'No-supplement single berths' },
        paragraphs: {
          es: ['Algunos operadores reservan un cupo pequeño de cabinas individuales sin suplemento por salida, a veces unas diez, y vuelan. Si la privacidad te importa pero no quieres pagar el doble, la estrategia es reservar muy pronto en cuanto salgan las fechas o apuntarte a listas de espera de salidas concretas. Pregunta también por suplementos reducidos en temporada baja: noviembre y marzo concentran las mejores condiciones para quien viaja en solitario.'],
          en: ['Some operators hold a small quota of no-supplement single cabins per departure, sometimes around ten, and they go fast. If privacy matters but you do not want to pay double, the strategy is to book very early when dates open or join waitlists for specific departures. Also ask about reduced supplements in shoulder season: November and March concentrate the best solo conditions.'],
        },
        bullets: {
          es: ['Pregunta: ¿se respeta el precio si no hay pareja de cabina?', 'Pregunta: ¿cuántas plazas solo sin suplemento quedan?', 'Compara cabina triple: a veces es la tarifa mínima real', 'Valora barco pequeño: ambiente más social y cercano'],
          en: ['Ask: is the price honoured if no cabin mate appears?', 'Ask: how many no-supplement solo berths remain?', 'Compare triple cabins: sometimes the true minimum fare', 'Consider a small ship: a more social, close-knit atmosphere'],
        },
      },
      {
        heading: { es: 'En solitario también en la Patagonia', en: 'Solo in Patagonia too' },
        paragraphs: {
          es: ['La parte patagónica del viaje no penaliza igual: hosterías, refugios y excursiones en grupo absorben bien a quien viaja en solitario, y compartir traslados y guías reduce costos. En el combinado Patagonia + Antártida, el suplemento individual de la expedición es casi siempre la partida que decide el presupuesto: resuélvelo primero y construye el resto alrededor.'],
          en: ['The Patagonian leg does not penalise solo travellers the same way: inns, refuges and group excursions absorb solo travellers well, and sharing transfers and guides cuts costs. In a combined Patagonia + Antarctica trip, the expedition single supplement is almost always the budget-deciding item: solve it first and build the rest around it.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Puedo ir a la Antártida sin pagar suplemento individual?', en: 'Can I go to Antarctica without paying a single supplement?' },
        answer: { es: 'Sí, compartiendo cabina con otra persona viajera asignada por el operador, o consiguiendo una de las plazas individuales sin suplemento que algunos operadores ofrecen en salidas concretas.', en: 'Yes, by sharing a cabin with another traveller assigned by the operator, or by securing one of the no-supplement single berths some operators offer on specific departures.' },
      },
      {
        question: { es: '¿Cuánto cuesta una cabina solo para mí?', en: 'How much does a cabin to myself cost?' },
        answer: { es: 'Como orden de magnitud, entre 1,5 y 2 veces la tarifa por persona en cabina compartida, salvo promociones de suplemento reducido o cupos sin suplemento.', en: 'As an order of magnitude, between 1.5 and 2 times the per-person shared fare, except for reduced-supplement promotions or no-supplement quotas.' },
      },
      {
        question: { es: '¿Viaja mucha gente en solitario a la Antártida?', en: 'Do many people travel solo to Antarctica?' },
        answer: { es: 'Sí: en algunas salidas, hasta una de cada cinco personas pasajeras viaja en solitario, y el ambiente expedicionario es especialmente social.', en: 'Yes: on some departures, up to one in five passengers travels solo, and the expedition atmosphere is especially social.' },
      },
    ],
    related: ['antartida-costo-2027', 'antartida-last-minute-ushuaia', 'antartida-expediciones', 'antartida-combinado-presupuesto'],
  },
  {
    page: 'antartida-last-minute-ushuaia',
    updated: '2026-12-17',
    kicker: { es: 'Last-minute · Ushuaia', en: 'Last minute · Ushuaia' },
    title: { es: 'Last-minute en Ushuaia: ¿cómo cazar una expedición a la Antártida?', en: 'Last minute in Ushuaia: how to catch an Antarctica expedition' },
    intro: {
      es: 'Respuesta directa: las plazas de última hora existen, pero no son un sistema garantizado ni siempre baratas. Funcionan si ya estás en Ushuaia o puedes llegar en 24–72 horas, tienes flexibilidad total de fechas y barco, llevas el equipaje y el seguro listos, y aceptas la cabina que quede. Sin esa flexibilidad, la reserva anticipada suele salir mejor.',
      en: 'Direct answer: last-minute berths exist, but they are not a guaranteed system and are not always cheap. They work if you are already in Ushuaia or can get there within 24–72 hours, have total flexibility on dates and ship, have gear and insurance ready, and accept whatever cabin remains. Without that flexibility, early booking usually wins.',
    },
    image: '/images/ushuaia.jpg',
    imageAlt: { es: 'Puerto de Ushuaia, salida de expediciones antárticas', en: 'Ushuaia port, departure point for Antarctic expeditions' },
    highlights: {
      es: ['Ventana típica: 24–72 horas antes de zarpar', 'Flexibilidad total o no funciona', 'Seguro con evacuación listo antes de negociar', 'Compara con descuentos de reserva anticipada'],
      en: ['Typical window: 24–72 hours before sailing', 'Total flexibility or it does not work', 'Evacuation insurance ready before negotiating', 'Compare with early-booking discounts'],
    },
    table: {
      caption: { es: 'Last-minute frente a reserva anticipada, verificado en diciembre de 2026', en: 'Last minute versus early booking, checked in December 2026' },
      headers: { es: ['Factor', 'Last-minute en Ushuaia', 'Reserva anticipada'], en: ['Factor', 'Last minute in Ushuaia', 'Early booking'] },
      rows: {
        es: [
          ['Precio', 'A veces con descuento; a veces, tarifa plena', 'Descuentos frecuentes del 10–25 %'],
          ['Elección de barco y cabina', 'La que quede', 'Completa'],
          ['Fechas', 'Las que zarpen ya', 'Las tuyas'],
          ['Riesgo', 'Quedarte sin plaza tras viajar a Ushuaia', 'Mínimo si reservas con margen'],
          ['Perfil ideal', 'Flexibilidad total y base en Sudamérica', 'Fechas fijas y vuelo intercontinental'],
        ],
        en: [
          ['Price', 'Sometimes discounted; sometimes full fare', 'Frequent 10–25% discounts'],
          ['Choice of ship and cabin', 'Whatever remains', 'Full choice'],
          ['Dates', 'Whatever sails now', 'Your dates'],
          ['Risk', 'No berth after travelling to Ushuaia', 'Minimal if you book with buffer'],
          ['Ideal profile', 'Total flexibility, based in South America', 'Fixed dates and an intercontinental flight'],
        ],
      },
      note: {
        es: 'Comparación editorial de SURARIO con condiciones del sector en diciembre de 2026. Ningún operador garantiza plazas de última hora ni un descuento concreto.',
        en: 'SURARIO editorial comparison using sector conditions in December 2026. No operator guarantees last-minute berths or a specific discount.',
      },
    },
    sections: [
      {
        heading: { es: '¿Cómo aparecen las plazas de última hora?', en: 'How do last-minute berths appear?' },
        paragraphs: {
          es: ['Cancelaciones, cabinas sin vender y ajustes de ocupación liberan plazas días u horas antes de zarpar. Los operadores y agencias locales de Ushuaia las mueven rápido, a veces en persona en el puerto y a veces por listas de espera y canales digitales. La plaza puede ser una cabina compartida suelta, ideal para quien viaja en solitario, o una suite que nadie compró a precio pleno: el descuento no está garantizado en ninguno de los dos casos.'],
          en: ['Cancellations, unsold cabins and occupancy adjustments release berths days or hours before sailing. Operators and local Ushuaia agencies move them fast, sometimes in person at the port and sometimes through waitlists and digital channels. The berth may be a lone shared-cabin place, ideal for solo travellers, or a suite nobody bought at full price: a discount is guaranteed in neither case.'],
        },
      },
      {
        heading: { es: 'Qué debes llevar listo', en: 'What you must have ready' },
        paragraphs: {
          es: ['Pasaporte en vigor, seguro con evacuación médica y cancelación ya contratado, formulario médico que puedas completar al momento, equipaje de capas completo y capacidad de pagar de inmediato por el medio que acepte el operador. Si necesitas alquilar o comprar equipaje técnico en Ushuaia, hazlo antes de negociar: la plaza no espera a que encuentres tu talla.'],
          en: ['A valid passport, insurance with medical evacuation and cancellation already in place, a medical form you can complete on the spot, a full layering kit and the ability to pay immediately by whatever method the operator accepts. If you need to rent or buy technical gear in Ushuaia, do it before negotiating: the berth will not wait while you find your size.'],
        },
        bullets: {
          es: ['Llega a Ushuaia con varios días de ventana, no horas', 'Habla con varias agencias y operadores, no solo uno', 'Pregunta qué incluye la tarifa last-minute línea a línea', 'Ten un plan B patagónico si no sale plaza'],
          en: ['Arrive in Ushuaia with a window of days, not hours', 'Talk to several agencies and operators, not just one', 'Ask what the last-minute fare includes, line by line', 'Have a Patagonian plan B if no berth appears'],
        },
      },
      {
        heading: { es: 'El error que arruina el last-minute', en: 'The mistake that ruins last minute' },
        paragraphs: {
          es: ['Volar a Ushuaia contando con un descuento concreto. Si la plaza no aparece o aparece a tarifa plena, habrás pagado vuelos y hoteles en temporada alta para mirar los barcos desde el muelle. El last-minute es una estrategia para quien ya está en la Patagonia con tiempo y plan B, no un atajo para quien tiene dos semanas de vacaciones cerradas.'],
          en: ['Flying to Ushuaia counting on a specific discount. If the berth does not appear, or appears at full fare, you will have paid high-season flights and hotels to watch ships from the pier. Last minute is a strategy for travellers already in Patagonia with time and a plan B, not a shortcut for fixed two-week holidays.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Hay ofertas last-minute reales en Ushuaia?', en: 'Are there real last-minute deals in Ushuaia?' },
        answer: { es: 'Sí, aparecen plazas por cancelaciones y cabinas sin vender, pero ni el descuento ni la disponibilidad están garantizados. Funcionan con flexibilidad total y estando ya en la zona.', en: 'Yes, berths appear through cancellations and unsold cabins, but neither discount nor availability is guaranteed. They work with total flexibility and already being in the area.' },
      },
      {
        question: { es: '¿Cuánto puedo ahorrar con last-minute?', en: 'How much can I save last minute?' },
        answer: { es: 'Varía de cero a descuentos relevantes según ocupación y fecha. Compara siempre con los descuentos de reserva anticipada, que a menudo igualan o superan el ahorro sin el riesgo.', en: 'Anywhere from nothing to meaningful discounts depending on occupancy and date. Always compare with early-booking discounts, which often match or beat the saving without the risk.' },
      },
      {
        question: { es: '¿Necesito seguro antes de buscar plaza?', en: 'Do I need insurance before hunting for a berth?' },
        answer: { es: 'Sí. La evacuación médica es requisito habitual de los operadores y no se improvisa en el muelle. Contrátalo antes de viajar a Ushuaia.', en: 'Yes. Medical evacuation cover is a standard operator requirement and cannot be improvised on the pier. Arrange it before travelling to Ushuaia.' },
      },
    ],
    related: ['antartida-costo-2027', 'antartida-ushuaia', 'antartida-solo-sin-suplemento', 'antartida-equipaje'],
  },
  {
    page: 'antartida-drake-vs-aerocrucero',
    updated: '2026-12-17',
    kicker: { es: 'Drake o aerocrucero', en: 'Drake or fly-cruise' },
    title: { es: 'Drake o aerocrucero: ¿qué forma de llegar a la Antártida te conviene?', en: 'Drake or fly-cruise: which way to reach Antarctica suits you?' },
    intro: {
      es: 'Respuesta directa: cruza el Drake si tienes tiempo, quieres más días de desembarco por tu dinero y toleras dos días de mar abierto por trayecto. Vuela en aerocrucero si tus vacaciones son cortas, el mareo es tu gran temor o quieres maximizar días en el hielo por día de viaje, aceptando pagar más por noche y depender del tiempo para volar.',
      en: 'Direct answer: sail the Drake if you have time, want more landing days for your money and can tolerate two days of open sea each way. Fly-cruise if your leave is short, seasickness is your main fear or you want to maximise ice days per travel day, accepting a higher price per night and weather-dependent flights.',
    },
    image: '/images/perito_moreno.jpg',
    imageAlt: { es: 'Hielo austral, antesala del continente blanco', en: 'Southern ice, prelude to the white continent' },
    highlights: {
      es: ['Drake: 36–48 horas por trayecto desde Ushuaia', 'Aerocrucero: vuelo Punta Arenas → isla Rey Jorge', 'Aerocrucero: 30–100 % más caro por noche', 'Drake: más desembarcos por presupuesto'],
      en: ['Drake: 36–48 hours each way from Ushuaia', 'Fly-cruise: Punta Arenas → King George Island flight', 'Fly-cruise: 30–100% more per night', 'Drake: more landings per budget'],
    },
    table: {
      caption: { es: 'Comparativa Drake frente a aerocrucero, verificada en diciembre de 2026', en: 'Drake versus fly-cruise comparison, checked in December 2026' },
      headers: { es: ['Factor', 'Cruzar el Drake', 'Aerocrucero (fly-cruise)'], en: ['Factor', 'Sailing the Drake', 'Fly-cruise'] },
      rows: {
        es: [
          ['Salida', 'Ushuaia, Argentina', 'Punta Arenas, Chile'],
          ['Duración típica total', '10–12 días península', '8 días península'],
          ['Tiempo de tránsito', '36–48 h de mar por trayecto', 'Unas 2 h de vuelo por trayecto'],
          ['Precio por noche', 'Base de comparación', '30–100 % más caro por noche'],
          ['Mareo', 'Riesgo real según estado del mar', 'Riesgo mucho menor, no cero'],
          ['Riesgo meteorológico', 'Retrasos de llegada posibles', 'Vuelo cancelable por viento o niebla'],
          ['Combinación patagónica', 'Tierra del Fuego y canal Beagle', 'Torres del Paine y Magallanes'],
        ],
        en: [
          ['Departure', 'Ushuaia, Argentina', 'Punta Arenas, Chile'],
          ['Typical total length', '10–12 days Peninsula', '8 days Peninsula'],
          ['Transit time', '36–48 h at sea each way', 'About 2 h flight each way'],
          ['Price per night', 'Comparison baseline', '30–100% more per night'],
          ['Seasickness', 'Real risk depending on sea state', 'Much lower risk, not zero'],
          ['Weather risk', 'Possible arrival delays', 'Flight cancellable for wind or fog'],
          ['Patagonia pairing', 'Tierra del Fuego and Beagle Channel', 'Torres del Paine and Magallanes'],
        ],
      },
      note: {
        es: 'Comparación editorial de SURARIO con condiciones del sector en diciembre de 2026. Duraciones y precios varían por operador y fecha.',
        en: 'SURARIO editorial comparison using sector conditions in December 2026. Lengths and prices vary by operator and date.',
      },
    },
    sections: [
      {
        heading: { es: 'Cruzar el Drake: la experiencia completa', en: 'Sailing the Drake: the full experience' },
        paragraphs: {
          es: ['El Drake no es solo tránsito: es la transición. Albatros, petreles, el primer iceberg, la convergencia antártica y las charlas del equipo expedicionario preparan la llegada. A cambio, son dos días de mar abierto por trayecto que pueden ser un lago, el famoso Drake Lake, o una sacudida seria. Con medicación probada en tierra, cabina central y baja y expectativas realistas, la mayoría de personas pasajeras lo vive mejor de lo que temía.'],
          en: ['The Drake is not just transit: it is the transition. Albatrosses, petrels, the first iceberg, the Antarctic Convergence and expedition-team talks prepare the arrival. In exchange, it is two days of open sea each way that can be a lake, the famous Drake Lake, or a serious shake. With medication tested on land, a central low cabin and realistic expectations, most passengers cope better than they feared.'],
        },
      },
      {
        heading: { es: 'Aerocrucero: tiempo a cambio de dinero', en: 'Fly-cruise: time in exchange for money' },
        paragraphs: {
          es: ['Volar de Punta Arenas a la isla Rey Jorge convierte una expedición de península en unos ocho días y concentra el viaje en desembarcos. El precio por noche sube entre un 30 % y un 100 % frente a navegar, y el vuelo depende de una ventana meteorológica: los retrasos de uno o dos días existen y el operador suele absorberlos con noches y programa alternativo, pero tu agenda debe poder absorberlos también. Lee esa cláusula antes de pagar.'],
          en: ['Flying from Punta Arenas to King George Island turns a Peninsula expedition into about eight days and concentrates the trip on landings. The price per night rises 30% to 100% versus sailing, and the flight depends on a weather window: one- or two-day delays happen and operators usually absorb them with nights and alternative programming, but your schedule must absorb them too. Read that clause before paying.'],
        },
        bullets: {
          es: ['Drake si: tienes 11+ días y buscas valor por desembarco', 'Aerocrucero si: tienes una semana y temes el mareo', 'Drake si: Ushuaia y Tierra del Fuego te atraen', 'Aerocrucero si: Torres del Paine es tu etapa patagónica'],
          en: ['Drake if: you have 11+ days and want landing value', 'Fly-cruise if: you have a week and fear seasickness', 'Drake if: Ushuaia and Tierra del Fuego appeal', 'Fly-cruise if: Torres del Paine is your Patagonian leg'],
        },
      },
      {
        heading: { es: 'La opción híbrida', en: 'The hybrid option' },
        paragraphs: {
          es: ['Algunos itinerarios vuelan en un sentido y navegan en el otro. Es el compromiso elegante: vives el Drake una vez, ahorras dos días y reduces a la mitad la exposición al mareo y al riesgo de vuelo. Si tu calendario encaja, suele ser la mejor relación entre experiencia, tiempo y precio.'],
          en: ['Some itineraries fly one way and sail the other. It is the elegant compromise: you experience the Drake once, save two days and halve both seasickness exposure and flight risk. If your calendar fits, it is often the best balance of experience, time and price.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Tan malo es el pasaje de Drake?', en: 'How bad is the Drake Passage really?' },
        answer: { es: 'Impredecible: puede ser un lago o mar gruesa. Son 36 a 48 horas por trayecto; con medicación probada, cabina central y baja y comida ligera, la mayoría lo supera bien.', en: 'Unpredictable: it can be a lake or heavy seas. It is 36 to 48 hours each way; with tested medication, a central low cabin and light meals, most people get through it well.' },
      },
      {
        question: { es: '¿El aerocrucero garantiza llegar antes?', en: 'Does fly-cruise guarantee arriving sooner?' },
        answer: { es: 'Normalmente sí, pero el vuelo a la isla Rey Jorge depende del viento y la niebla. Deja margen en tu agenda y lee qué cubre el operador si el vuelo se retrasa.', en: 'Usually yes, but the King George Island flight depends on wind and fog. Leave buffer in your schedule and read what the operator covers if the flight is delayed.' },
      },
      {
        question: { es: '¿Cómo se llega a la Antártida?', en: 'How do you get to Antarctica?' },
        answer: { es: 'Hay dos vías habituales: navegar desde Ushuaia cruzando el pasaje de Drake (36–48 horas por trayecto) o volar en aerocrucero de Punta Arenas a la isla Rey Jorge (unas 2 horas) y embarcar en las Shetland del Sur. No hay vuelos comerciales ni hoteles: se viaja en expedición regulada, de noviembre a marzo.', en: 'There are two usual ways: sail from Ushuaia across the Drake Passage (36–48 hours each way) or fly-cruise from Punta Arenas to King George Island (about 2 hours) and board in the South Shetlands. There are no commercial flights or hotels: you travel on a regulated expedition, November to March.' },
      },
      {
        question: { es: '¿Qué opción combina mejor con Torres del Paine?', en: 'Which option pairs best with Torres del Paine?' },
        answer: { es: 'El aerocrucero desde Punta Arenas, porque Paine y Magallanes quedan en la misma logística chilena. Con Drake, la pareja natural es Ushuaia y Tierra del Fuego.', en: 'Fly-cruise from Punta Arenas, because Paine and Magallanes share the same Chilean logistics. With the Drake, the natural pairing is Ushuaia and Tierra del Fuego.' },
      },
    ],
    related: ['antartida-expediciones', 'antartida-costo-2027', 'antartida-ushuaia', 'antartida-combinado-presupuesto'],
  },
  {
    page: 'antartida-combinado-presupuesto',
    updated: '2026-12-17',
    kicker: { es: 'Combinado con presupuesto', en: 'Combined trip with budget' },
    title: { es: 'Patagonia + Antártida con presupuesto: 14, 21 y 28 días', en: 'Patagonia + Antarctica with a budget: 14, 21 and 28 days' },
    intro: {
      es: 'Respuesta directa: el combinado de 14 días es Ushuaia más expedición de península; el de 21 días añade una semana patagónica de glaciares o Torres del Paine; el de 28 días permite la gran travesía austral o una ruta antártica larga. La expedición manda en el presupuesto: la semana patagónica cuesta una fracción y amortiza el vuelo intercontinental.',
      en: 'Direct answer: the 14-day combined trip is Ushuaia plus a Peninsula expedition; 21 days adds a Patagonian week of glaciers or Torres del Paine; 28 days allows the great southern traverse or a long Antarctic route. The expedition dominates the budget: the Patagonian week costs a fraction and amortises the intercontinental flight.',
    },
    image: '/images/torres_del_paine.jpg',
    imageAlt: { es: 'Torres del Paine, etapa patagónica del viaje combinado', en: 'Torres del Paine, Patagonian leg of the combined trip' },
    highlights: {
      es: ['14 días: Ushuaia + península', '21 días: glaciares o Paine + expedición', '28 días: travesía austral o Georgia del Sur', 'Reserva primero expedición y Paine'],
      en: ['14 days: Ushuaia + Peninsula', '21 days: glaciers or Paine + expedition', '28 days: southern traverse or South Georgia', 'Book the expedition and Paine first'],
    },
    table: {
      caption: { es: 'Presupuesto orientativo del combinado por duración, verificado en diciembre de 2026', en: 'Indicative combined-trip budget by length, checked in December 2026' },
      headers: { es: ['Duración', 'Ruta tipo', 'Expedición orientativa', 'Patagonia y extras orientativos'], en: ['Length', 'Typical route', 'Indicative expedition', 'Indicative Patagonia and extras'] },
      rows: {
        es: [
          ['14 días', 'Ushuaia + península clásica', '8.700–18.000 USD', 'Vuelos, seguro y margen: 1.500–4.000 USD'],
          ['21 días', 'Calafate/Chaltén o Paine + expedición', '8.700–18.000 USD', 'Semana patagónica según nivel de alojamiento'],
          ['21 días fly-cruise', 'Torres del Paine + aerocrucero', '14.700–24.000 USD', 'Logística chilena compartida'],
          ['28 días', 'Travesía austral o Georgia del Sur', '16.400–30.000 USD en ruta larga', 'Más noches, menos prisa, más margen'],
        ],
        en: [
          ['14 days', 'Ushuaia + classic Peninsula', 'US$8,700–18,000', 'Flights, insurance and buffer: US$1,500–4,000'],
          ['21 days', 'Calafate/Chaltén or Paine + expedition', 'US$8,700–18,000', 'Patagonian week by lodging level'],
          ['21 days fly-cruise', 'Torres del Paine + fly-cruise', 'US$14,700–24,000', 'Shared Chilean logistics'],
          ['28 days', 'Southern traverse or South Georgia', 'US$16,400–30,000 on long routes', 'More nights, less rush, more buffer'],
        ],
      },
      note: {
        es: 'Rangos orientativos por persona en cabina compartida, diciembre de 2026, sin prometer tarifas concretas. El alojamiento patagónico en temporada alta y las plazas limitadas de Torres del Paine mueven mucho la parte terrestre.',
        en: 'Indicative ranges per person in a shared cabin, December 2026, without promising specific fares. High-season Patagonian lodging and limited Torres del Paine places move the land leg a lot.',
      },
    },
    sections: [
      {
        heading: { es: '14 días: Antártida con aperitivo fueguino', en: '14 days: Antarctica with a Fuegian appetiser' },
        paragraphs: {
          es: ['Dos noches en Ushuaia para canal Beagle y Parque Nacional Tierra del Fuego, expedición de península de unos diez días y noche final de margen. Es el formato de vacaciones contadas: casi todo el presupuesto es la expedición, y la Patagonia actúa como seguro logístico y primera inmersión austral.'],
          en: ['Two nights in Ushuaia for the Beagle Channel and Tierra del Fuego National Park, a Peninsula expedition of around ten days and a final buffer night. This is the limited-leave format: almost all the budget is the expedition, and Patagonia acts as logistical insurance and a first southern immersion.'],
        },
      },
      {
        heading: { es: '21 días: la semana que amortiza el vuelo', en: '21 days: the week that amortises the flight' },
        paragraphs: {
          es: ['Añade El Calafate y El Chaltén antes de volar a Ushuaia, o Torres del Paine y Punta Arenas si tu expedición es aerocrucero. Hacer la Patagonia antes aclimata al viento y protege el embarque; hacerla después convierte el regreso del Drake en recuperación entre lagos y estancias. Reserva primero lo que tiene plazas limitadas: expedición y Paine en temporada alta.'],
          en: ['Add El Calafate and El Chaltén before flying to Ushuaia, or Torres del Paine and Punta Arenas if your expedition is fly-cruise. Doing Patagonia first acclimatises you to the wind and protects embarkation; doing it afterwards turns the Drake return into recovery among lakes and estancias. Book first what has limited places: the expedition and Paine in high season.'],
        },
        bullets: {
          es: ['Opción A: Calafate → Chaltén → Ushuaia → Drake', 'Opción B: Paine → Punta Arenas → aerocrucero', 'Opción C: expedición primero, Patagonia flexible después', 'Nunca vuelo interno el día del embarque'],
          en: ['Option A: Calafate → Chaltén → Ushuaia → Drake', 'Option B: Paine → Punta Arenas → fly-cruise', 'Option C: expedition first, flexible Patagonia afterwards', 'Never a domestic flight on embarkation day'],
        },
      },
      {
        heading: { es: '28 días: sin prisa y con plan B', en: '28 days: unhurried, with a plan B' },
        paragraphs: {
          es: ['Cuatro semanas permiten enlazar Bariloche o la Carretera Austral con la Patagonia austral, o dedicar el tiempo extra a Georgia del Sur. También compran lo más valioso del sur: margen. Viento, hielo y vuelos internos reordenan planes; con días comodín, el viaje absorbe imprevistos sin romperse.'],
          en: ['Four weeks let you link Bariloche or the Carretera Austral with southern Patagonia, or give the extra time to South Georgia. They also buy the south’s most valuable commodity: buffer. Wind, ice and domestic flights rearrange plans; with wildcard days, the trip absorbs surprises without breaking.'],
        },
      },
    ],
    faqs: [
      {
        question: { es: '¿Patagonia antes o después de la Antártida?', en: 'Patagonia before or after Antarctica?' },
        answer: { es: 'Antes, si quieres aclimatarte y proteger el embarque de retrasos. Después, si prefieres recuperarte del Drake con calma. Con plazas limitadas en Paine, manda la disponibilidad.', en: 'Before, if you want to acclimatise and protect embarkation from delays. Afterwards, if you prefer recovering from the Drake gently. With limited Paine places, availability decides.' },
      },
      {
        question: { es: '¿Cuánto encarece la semana patagónica?', en: 'How much does the Patagonian week add?' },
        answer: { es: 'Una fracción de la expedición, según alojamiento y actividades. A cambio, amortiza el vuelo intercontinental y convierte un crucero en el viaje austral completo.', en: 'A fraction of the expedition, depending on lodging and activities. In return, it amortises the intercontinental flight and turns a cruise into the complete southern journey.' },
      },
      {
        question: { es: '¿Qué reservo primero?', en: 'What should I book first?' },
        answer: { es: 'La expedición y, en temporada alta, Torres del Paine. Después vuelos internos y alojamientos, dejando noches de margen antes de embarcar y al desembarcar.', en: 'The expedition and, in high season, Torres del Paine. Then domestic flights and lodging, leaving buffer nights before embarking and after disembarking.' },
      },
    ],
    related: ['antartida-itinerarios', 'antartida-costo-2027', 'antartida-drake-vs-aerocrucero', 'antartida-ushuaia'],
  },
];
