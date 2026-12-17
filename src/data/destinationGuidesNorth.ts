import type { DestinationGuide } from './platformTypes';

/**
 * Guías de destino de la Patagonia norte: Los Lagos, Chiloé, Aysén
 * (Carretera Austral) y la zona lacustre argentina.
 * Contenido editorial bilingüe; sin nombres de negocios ni precios cerrados.
 */
export const DESTINATION_GUIDES_NORTH: DestinationGuide[] = [
  {
    id: 'puerto-varas',
    name: { es: 'Puerto Varas', en: 'Puerto Varas' },
    country: 'Chile',
    intro: {
      es: 'Puerto Varas se asoma al lago Llanquihue con los volcanes Osorno y Calbuco como telón de fondo y una herencia de colonos alemanes visible en su arquitectura y su repostería. Es la base más cómoda para explorar el Parque Nacional Vicente Pérez Rosales, los Saltos del Petrohué y el circuito del lago, con Frutillar y Puerto Octay a un paseo en coche.',
      en: 'Puerto Varas sits on Lake Llanquihue with the Osorno and Calbuco volcanoes as its backdrop, and a German settler heritage visible in its architecture and baking. It is the most comfortable base for exploring Vicente Pérez Rosales National Park, the Petrohué Falls and the lake circuit, with Frutillar and Puerto Octay an easy drive away.',
    },
    info: {
      es: [
        'Dedica 3 o 4 días: uno para el circuito del lago Llanquihue, otro para Petrohué y el lago Todos los Santos, y un tercero de margen por si el Osorno amanece tapado de nubes.',
        'La mejor época va de octubre a abril; diciembre a febrero concentra el buen tiempo y también la mayor demanda, así que reserva alojamiento y coche con antelación en verano.',
        'Es una zona lluviosa todo el año: incluso en enero puede llover varios días seguidos, y las vistas del volcán se disfrutan mejor a primera hora de la mañana.',
        'El Parque Nacional Vicente Pérez Rosales cobra entrada en el sector de los Saltos del Petrohué y el ascenso al Osorno depende del viento y la nieve; comprueba el estado de los senderos y del centro de esquí antes de salir.',
      ],
      en: [
        'Allow 3 or 4 days: one for the Lake Llanquihue circuit, one for Petrohué and Lake Todos los Santos, and a spare day in case Osorno wakes up wrapped in cloud.',
        'The best season runs from October to April; December to February brings the finest weather and the highest demand, so book lodging and a rental car well ahead in summer.',
        'This is rainy country year-round: even in January it can rain for days on end, and volcano views are usually clearest first thing in the morning.',
        'Vicente Pérez Rosales National Park charges entry at the Petrohué Falls sector, and going up Osorno depends on wind and snow; check trail and ski-centre conditions before setting out.',
      ],
    },
    tours: {
      es: [
        'Excursión de día completo a los Saltos del Petrohué, el lago Todos los Santos y la navegación hasta Peulla, con el Osorno reflejado en el agua si el día acompaña.',
        'Subida al volcán Osorno en telesilla desde el centro de esquí, combinada con la laguna Verde y las playas de Ensenada; en invierno, jornada de esquí o raquetas.',
        'Circuito del lago Llanquihue en coche o con guía: Frutillar y su teatro junto al agua, Puerto Octay, cascadas y miradores hacia el volcán.',
        'Rafting en el río Petrohué o kayak en el estuario de Reloncaví y el valle de Cochamó, para quien quiera sumar aventura al paisaje lacustre.',
      ],
      en: [
        'A full-day trip to the Petrohué Falls, Lake Todos los Santos and the boat crossing to Peulla, with Osorno reflected in the water if the weather cooperates.',
        'Ride the chairlift up Osorno volcano from the ski centre, combined with Laguna Verde and the beaches at Ensenada; in winter, make it a ski or snowshoe day.',
        'The Lake Llanquihue circuit by car or with a guide: Frutillar and its lakeside theatre, Puerto Octay, waterfalls and volcano viewpoints.',
        'Rafting on the Petrohué River, or kayaking in the Reloncaví estuary and the Cochamó valley, if you want to add adventure to the lake scenery.',
      ],
    },
    stay: {
      es: [
        'Centro y costanera: hoteles y hostales a pie de restaurantes y del paseo junto al lago, la opción más práctica sin coche.',
        'Camino a Ensenada: cabañas y lodges con vistas al lago y al Osorno, ideales si alquilas coche y buscas tranquilidad.',
        'Afueras rurales, hacia Nueva Braunau o el camino a Frutillar: casas de campo y lodges pequeños entre praderas, con desayunos caseros y ambiente familiar.',
      ],
      en: [
        'Town centre and waterfront: hotels and hostels within walking distance of restaurants and the lakeside promenade, the most practical option without a car.',
        'The road to Ensenada: cabins and lodges with lake and volcano views, ideal if you rent a car and want some quiet.',
        'Rural outskirts, towards Nueva Braunau or the Frutillar road: farmhouses and small lodges among green pastures, with home-made breakfasts and a family feel.',
      ],
    },
    food: {
      es: [
        'Cafés y salones de té del centro para probar el kuchen y las tortas de tradición alemana, el ritual dulce de media tarde en la zona.',
        'Cocina de lago y mar en la costanera: salmón, congrio y mariscos, con vistas al Llanquihue si eliges mesa junto a la ventana.',
        'Cervecerías artesanales y restaurantes de cocina chilena contemporánea en las calles del centro, animados en las noches de verano.',
      ],
      en: [
        'Cafés and tea rooms in the centre for kuchen and German-style cakes, the sweet mid-afternoon ritual of the region.',
        'Lake and seafood cooking along the waterfront: salmon, conger eel and shellfish, with Lake Llanquihue views if you get a window table.',
        'Craft breweries and contemporary Chilean restaurants in the central streets, lively on summer evenings.',
      ],
    },
    transport: {
      es: [
        'El aeropuerto más cercano es El Tepual, en Puerto Montt, a unos 25 km: hay buses y transferencias directas a Puerto Varas y mostradores de alquiler de coches.',
        'En bus se llega desde Santiago y desde Bariloche cruzando la cordillera por el paso Cardenal Samoré, una de las rutas escénicas clásicas entre Chile y Argentina.',
        'Alquilar coche es la forma más flexible de recorrer el lago Llanquihue y llegar a Petrohué a tu ritmo; las carreteras principales están asfaltadas.',
        'Hay buses locales a Frutillar, Llanquihue, Ensenada y Petrohué, pero con frecuencias limitadas y menos servicios los domingos, así que confirma los horarios el día anterior.',
      ],
      en: [
        'The nearest airport is El Tepual in Puerto Montt, about 25 km away: direct buses and transfers run to Puerto Varas, and there are car-rental desks in the terminal.',
        'Buses arrive from Santiago and from Bariloche, crossing the Andes via the Cardenal Samoré pass, one of the classic scenic routes between Chile and Argentina.',
        'Renting a car is the most flexible way to tour Lake Llanquihue and reach Petrohué at your own pace; the main roads are paved.',
        'Local buses run to Frutillar, Llanquihue, Ensenada and Petrohué, but frequencies are limited and Sunday services are thinner, so confirm times the day before.',
      ],
    },
    gear: {
      es: [
        'Chaqueta impermeable con capucha y capas de abrigo: la lluvia y el viento del lago aparecen en cualquier mes.',
        'Calzado impermeable o botas ligeras para senderos embarrados en Petrohué y los bosques del parque.',
        'Gafas de sol y protección solar para los días despejados en el agua y en la nieve del Osorno, donde el reflejo es intenso.',
      ],
      en: [
        'A hooded waterproof jacket and warm layers: lake wind and rain can show up in any month.',
        'Waterproof shoes or light boots for muddy trails at Petrohué and in the park forests.',
        'Sunglasses and sunscreen for clear days on the water and on Osorno’s snow, where the glare is intense.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Cuántos días necesito en Puerto Varas?',
          en: 'How many days do I need in Puerto Varas?',
        },
        answer: {
          es: 'Con 3 días cubres lo esencial: circuito del lago, Petrohué con el Todos los Santos y el pueblo con calma. Un cuarto día es un buen seguro contra la lluvia y permite sumar Cochamó o repetir el Osorno despejado.',
          en: 'Three days cover the essentials: the lake circuit, Petrohué with Lake Todos los Santos, and the town at a relaxed pace. A fourth day is good insurance against rain and lets you add Cochamó or retry Osorno in clear weather.',
        },
      },
      {
        question: {
          es: '¿Hace falta alquilar coche?',
          en: 'Do I need to rent a car?',
        },
        answer: {
          es: 'No es imprescindible, porque las excursiones organizadas cubren Petrohué, el Osorno y Frutillar. Pero el coche da mucha libertad para el circuito del lago, parar en miradores y madrugar para ver el volcán sin nubes.',
          en: 'It is not essential, since organised tours cover Petrohué, Osorno and Frutillar. But a car gives you real freedom for the lake circuit, viewpoint stops and early starts to catch the volcano cloud-free.',
        },
      },
      {
        question: {
          es: '¿Se puede subir al volcán Osorno?',
          en: 'Can you go up Osorno volcano?',
        },
        answer: {
          es: 'Sí: el centro de esquí opera telesillas que suben por la ladera y en invierno ofrece esquí. Llegar a la cumbre es otra cosa: es una ascensión de alta montaña sobre glaciar que exige guía, crampones y buen tiempo.',
          en: 'Yes: the ski centre runs chairlifts up the flank and offers skiing in winter. Reaching the summit is another matter: it is a high-mountain glacier climb requiring a guide, crampons and good weather.',
        },
      },
    ],
    related: ['chiloe-archipielago', 'bariloche', 'san-martin-de-los-andes'],
  },
  {
    id: 'chiloe-archipielago',
    name: { es: 'Chiloé', en: 'Chiloé' },
    country: 'Chile',
    intro: {
      es: 'Chiloé es un archipiélago de palafitos de colores, iglesias de madera Patrimonio Mundial, curantos al hoyo y una mitología propia que sigue viva en sus pueblos pesqueros. Entre Castro y Ancud se reparten mercados, humedales y la colonia de pingüinos de Puñihuil, mientras la costa oeste mira al Pacífico con el Parque Nacional Chiloé.',
      en: 'Chiloé is an archipelago of colourful stilt houses, World Heritage wooden churches, earth-oven curanto feasts and a mythology that still lives on in its fishing villages. Between Castro and Ancud you will find markets, wetlands and the Puñihuil penguin colony, while the west coast faces the Pacific with Chiloé National Park.',
    },
    info: {
      es: [
        'Reserva de 3 a 5 días: la isla grande es más extensa de lo que parece y las iglesias, los palafitos y el parque nacional quedan en direcciones distintas.',
        'Llueve mucho y a menudo; la época más amable va de diciembre a febrero, cuando además se celebran las fiestas costumbristas con comida y música tradicional.',
        'Hay 16 iglesias de madera protegidas por la Unesco, pero muchas solo abren en horario de misa o con cita: pregunta en la oficina de turismo de Castro antes de planear la ruta.',
        'Los palafitos de Castro se disfrutan con marea alta, cuando flotan sobre el agua; con marea baja quedan sobre el barro, así que consulta la tabla de mareas.',
      ],
      en: [
        'Allow 3 to 5 days: the main island is bigger than it looks, and the churches, stilt houses and national park lie in different directions.',
        'It rains a lot and often; the kindest season is December to February, when traditional costumbrista festivals fill villages with food and music.',
        'Sixteen wooden churches are Unesco-listed, but many open only for mass or by arrangement: ask at the Castro tourist office before planning your route.',
        'Castro’s stilt houses look best at high tide, floating on the water; at low tide they sit on mudflats, so check the tide table.',
      ],
    },
    tours: {
      es: [
        'Ruta de iglesias y palafitos: Castro, Dalcahue y el cruce en barcaza a la isla Quinchao para ver Achao, la iglesia de madera más antigua del archipiélago.',
        'Navegación a los islotes de Puñihuil desde Ancud para ver pingüinos de Humboldt y de Magallanes, que comparten colonia entre septiembre y marzo.',
        'Senderos del Parque Nacional Chiloé en Cucao, entre dunas, bosque valdiviano y la playa oceánica; los más caminadores llegan hasta Cole Cole.',
        'Curanto al hoyo con una familia local o en una fiesta costumbrista: mariscos, papas y carnes cocidos sobre piedras calientes bajo tierra.',
      ],
      en: [
        'A churches-and-stilt-houses route: Castro, Dalcahue and the short ferry to Quinchao Island for Achao, the oldest wooden church in the archipelago.',
        'A boat trip to the Puñihuil islets from Ancud to see Humboldt and Magellanic penguins, which share the colony from September to March.',
        'Trails in Chiloé National Park at Cucao, through dunes, Valdivian rainforest and ocean beach; keen walkers can continue to Cole Cole.',
        'A curanto al hoyo with a local family or at a costumbrista festival: shellfish, potatoes and meats cooked on hot stones buried in the earth.',
      ],
    },
    stay: {
      es: [
        'Castro centro y barrio de palafitos: hoteles, hostales e incluso alojamientos sobre el agua, la mejor base para el centro y sur de la isla.',
        'Ancud: hoteles y hosterías cerca del puerto y del fuerte San Antonio, prácticos para Puñihuil y la llegada desde el continente.',
        'Cucao, Chonchi o Dalcahue: cabañas rurales y casas de huéspedes tranquilas, ideales para el parque nacional y las islas interiores, mejor con coche.',
      ],
      en: [
        'Central Castro and the stilt-house quarter: hotels, hostels and even rooms over the water, the best base for the island’s centre and south.',
        'Ancud: hotels and inns near the port and Fort San Antonio, handy for Puñihuil and for arrivals from the mainland.',
        'Cucao, Chonchi or Dalcahue: rural cabins and quiet guesthouses, ideal for the national park and the inner islands, best with a car.',
      ],
    },
    food: {
      es: [
        'Curanto, cancato de salmón y mariscal en los mercados y cocinerías de Castro, Dalcahue y Ancud, donde el marisco llega directo de las barcas.',
        'Papas chilotas de colores, milcao y chapalele: la cocina de papa de la isla, presente en ferias y fiestas costumbristas.',
        'Chicha de manzana y licores artesanales en las ferias locales, junto a mermeladas de murta y productos de pequeños productores.',
      ],
      en: [
        'Curanto, salmon cancato and shellfish stews in the markets and small eateries of Castro, Dalcahue and Ancud, where seafood comes straight off the boats.',
        'Colourful Chiloé potatoes, milcao and chapalele: the island’s potato cuisine, found at fairs and costumbrista festivals.',
        'Apple chicha and artisan liqueurs at local fairs, alongside murta-berry jam and small-producer goods.',
      ],
    },
    transport: {
      es: [
        'La entrada clásica es el transbordador del canal de Chacao, entre Pargua y Chacao: cruza en unos 30 minutos con salidas frecuentes durante el día (verificado en diciembre de 2026; confirmar antes de viajar).',
        'Hay vuelos a Mocopulli, el aeropuerto de Castro, desde Santiago con escala en Puerto Montt, útiles si el tiempo apremia pero con frecuencias limitadas.',
        'Los buses conectan Castro con Ancud, Dalcahue, Chonchi y Cucao, aunque para encadenar iglesias y pueblos el coche de alquiler ahorra muchas esperas.',
        'Barcazas locales unen la isla grande con Quinchao, Lemuy y otras islas interiores; los horarios dependen de la marea y se confirman en el muelle.',
      ],
      en: [
        'The classic entry is the Chacao Channel ferry between Pargua and Chacao: the crossing takes about 30 minutes with frequent daytime departures (checked in December 2026; confirm before travelling).',
        'Flights serve Mocopulli, Castro’s airport, from Santiago via Puerto Montt, useful when time is short but with limited frequencies.',
        'Buses link Castro with Ancud, Dalcahue, Chonchi and Cucao, although a rental car saves a lot of waiting when chaining churches and villages together.',
        'Local ferries connect the main island with Quinchao, Lemuy and other inner islands; schedules depend on the tide and are confirmed at the pier.',
      ],
    },
    gear: {
      es: [
        'Impermeable completo, chaqueta y pantalón: en Chiloé la lluvia llega de lado con el viento del Pacífico.',
        'Botas o calzado que aguante barro para senderos del parque nacional y muelles con marea baja.',
        'Prismáticos para pingüinos, aves de humedal y delfines que a veces acompañan las navegaciones costeras.',
      ],
      en: [
        'Full waterproofs, jacket and trousers: in Chiloé the rain arrives sideways on the Pacific wind.',
        'Boots or mud-proof footwear for national-park trails and low-tide piers.',
        'Binoculars for penguins, wetland birds and the dolphins that sometimes escort coastal boat trips.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Cuándo se ven los pingüinos de Puñihuil?',
          en: 'When can you see the Puñihuil penguins?',
        },
        answer: {
          es: 'La colonia está activa aproximadamente de septiembre a marzo, con el pico entre diciembre y febrero. Las barcas salen desde la playa de Puñihuil y rodean los islotes sin desembarcar, para no molestar a las aves.',
          en: 'The colony is active roughly from September to March, peaking between December and February. Boats leave from Puñihuil beach and circle the islets without landing, so the birds are not disturbed.',
        },
      },
      {
        question: {
          es: '¿Hace falta coche en Chiloé?',
          en: 'Do I need a car in Chiloé?',
        },
        answer: {
          es: 'Para Castro y Ancud no, porque hay buses frecuentes entre ambas. Para recorrer iglesias, llegar a Cucao a tu hora y cruzar a las islas interiores, el coche marca la diferencia; alquílalo en Puerto Montt o en Castro.',
          en: 'Not for Castro and Ancud, which have frequent buses between them. For touring churches, reaching Cucao on your own schedule and hopping to the inner islands, a car makes all the difference; rent in Puerto Montt or Castro.',
        },
      },
      {
        question: {
          es: '¿Se pueden visitar las iglesias por dentro?',
          en: 'Can you visit the churches inside?',
        },
        answer: {
          es: 'Algunas sí, sobre todo en verano y en las más conocidas como Achao, Quinchao o Nercón, pero muchas abren solo para misa. Pregunta en Castro por los horarios de apertura de la semana y sé flexible con la ruta.',
          en: 'Some of them, especially in summer and at the best-known ones such as Achao, Quinchao or Nercón, but many open only for mass. Ask in Castro about that week’s opening times and keep your route flexible.',
        },
      },
    ],
    related: ['puerto-varas', 'parque-queulat', 'capillas-de-marmol'],
  },
  {
    id: 'parque-queulat',
    name: { es: 'Parque Queulat', en: 'Queulat National Park' },
    country: 'Chile',
    intro: {
      es: 'En el corazón de la Carretera Austral, el Parque Nacional Queulat guarda su postal más famosa: el ventisquero colgante, un glaciar suspendido entre montañas que se desploma en cascadas sobre la laguna Témpanos. Alrededor, selva valdiviana, el fiordo de Puyuhuapi y termas junto al mar completan uno de los tramos más verdes de Aysén.',
      en: 'In the heart of the Carretera Austral, Queulat National Park holds its most famous postcard: the hanging glacier, a sheet of ice suspended between mountains that pours waterfalls into Laguna Témpanos. Around it, Valdivian rainforest, the Puyuhuapi fjord and seaside hot springs complete one of the greenest stretches of Aysén.',
    },
    info: {
      es: [
        'El sector Ventisquero, junto a la Carretera Austral, concentra el mirador y la laguna Témpanos; con un día entero ves lo principal y con dos sumas termas y fiordo.',
        'La temporada práctica va de octubre a abril; en invierno la lluvia, la nieve en los pasos y los horarios reducidos de la Conaf complican la visita.',
        'La entrada al parque se paga en el acceso y conviene llevar efectivo, porque la señal de móvil y los datáfonos fallan con frecuencia en la zona.',
        'Puyuhuapi, el pueblo más cercano, es pequeño y con servicios limitados: combustible, cajeros y supermercados son escasos en todo este tramo de la ruta 7.',
      ],
      en: [
        'The Ventisquero sector, right off the Carretera Austral, holds the viewpoint and Laguna Témpanos; one full day covers the highlights and two add hot springs and the fjord.',
        'The practical season runs from October to April; in winter, rain, snow on the passes and reduced Conaf hours make visits harder.',
        'Park entry is paid at the gate and cash is wise, because mobile signal and card machines fail often in this area.',
        'Puyuhuapi, the nearest village, is small with limited services: fuel, cash machines and supermarkets are scarce along this whole stretch of Route 7.',
      ],
    },
    tours: {
      es: [
        'Mirador del ventisquero colgante y paseo en bote o kayak por la laguna Témpanos entre témpanos desprendidos del glaciar.',
        'Sendero del Bosque Encantado, en el sector sur del parque, entre helechos gigantes y un lago de origen glaciar.',
        'Termas junto al fiordo de Puyuhuapi, a las que algunos centros se llega solo en bote cruzando la bahía.',
        'Kayak o navegación por el fiordo hacia Puerto Cisnes, con opciones de avistar delfines y aves marinas en días calmados.',
      ],
      en: [
        'The hanging-glacier viewpoint plus a boat or kayak trip on Laguna Témpanos among icebergs calved from the glacier.',
        'The Enchanted Forest trail in the park’s southern sector, among giant ferns and a glacial lake.',
        'Hot springs on the Puyuhuapi fjord; some complexes are reached only by boat across the bay.',
        'Kayaking or a boat trip along the fjord towards Puerto Cisnes, with chances of dolphins and seabirds on calm days.',
      ],
    },
    stay: {
      es: [
        'Puyuhuapi: hosterías, cabañas y casas de huéspedes de escala pequeña, a pocos minutos en coche del acceso al parque.',
        'Lodges termales del fiordo: alojamientos con pozas calientes junto al mar, algunos con acceso solo en bote y reserva anticipada imprescindible.',
        'La Junta o Puerto Cisnes: hoteles y cabañas sencillos que sirven de base si recorres la Carretera Austral por etapas.',
      ],
      en: [
        'Puyuhuapi: small inns, cabins and guesthouses, a few minutes’ drive from the park entrance.',
        'Fjord hot-spring lodges: stays with hot pools by the sea, some reached only by boat and always needing advance booking.',
        'La Junta or Puerto Cisnes: simple hotels and cabins that work as bases if you are driving the Carretera Austral in stages.',
      ],
    },
    food: {
      es: [
        'Cocina casera de Aysén en pequeños restaurantes de Puyuhuapi: congrio, salmón y cordero, con horarios cortos fuera de temporada.',
        'Kuchen y repostería de herencia alemana, legado de los colonos que fundaron Puyuhuapi en los años treinta.',
        'Provisiones para la ruta: compra en Coyhaique o La Junta lo que necesites, porque las tiendas del pueblo tienen surtido básico.',
      ],
      en: [
        'Home-style Aysén cooking in Puyuhuapi’s small restaurants: conger eel, salmon and lamb, with short hours out of season.',
        'Kuchen and German-heritage baking, a legacy of the settlers who founded Puyuhuapi in the 1930s.',
        'Road supplies: stock up in Coyhaique or La Junta, because village shops carry only the basics.',
      ],
    },
    transport: {
      es: [
        'Desde Coyhaique son unas 5 o 6 horas por la Carretera Austral hasta Puyuhuapi, con tramos de ripio y curvas de montaña; no conduzcas de noche.',
        'Desde el norte se llega vía Chaitén, combinando la ruta 7 con los transbordadores de Hornopirén a Caleta Gonzalo, que en verano exigen reserva previa (verificado en diciembre de 2026; confirmar antes de viajar).',
        'Hay buses entre Coyhaique, La Junta y Chaitén algunas veces por semana, pero no siempre paran a la hora que conviene para visitar el parque.',
        'Un coche con buena altura libre basta en verano; el 4x4 ayuda con lluvia intensa o en los meses fríos, y conviene llenar el depósito en cada oportunidad.',
      ],
      en: [
        'From Coyhaique it is about 5 or 6 hours along the Carretera Austral to Puyuhuapi, with gravel stretches and mountain bends; do not drive it at night.',
        'From the north you come via Chaitén, combining Route 7 with the Hornopirén to Caleta Gonzalo ferries, which need advance booking in summer (checked in December 2026; confirm before travelling).',
        'Buses run between Coyhaique, La Junta and Chaitén a few times a week, but they do not always stop at hours that suit a park visit.',
        'A car with good ground clearance is enough in summer; 4x4 helps in heavy rain or the cold months, and you should fill the tank at every chance.',
      ],
    },
    gear: {
      es: [
        'Impermeable serio y capas térmicas: Queulat es uno de los lugares más lluviosos de la ruta y el mirador está expuesto al viento.',
        'Botas de trekking con buen agarre y bastones para senderos de barro y raíces resbaladizas en el bosque.',
        'Linterna frontal, batería externa y efectivo: la cobertura móvil es irregular y los cortes de luz, posibles.',
      ],
      en: [
        'Serious waterproofs and thermal layers: Queulat is one of the rainiest spots on the route and the viewpoint is exposed to wind.',
        'Trekking boots with good grip and poles for muddy trails and slippery roots in the forest.',
        'A headtorch, power bank and cash: mobile coverage is patchy and power cuts happen.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Se ve el ventisquero sin hacer un trekking largo?',
          en: 'Can you see the hanging glacier without a long trek?',
        },
        answer: {
          es: 'Sí. Desde el estacionamiento del sector Ventisquero, un sendero corto y bien mantenido lleva al mirador frente al glaciar, y la laguna Témpanos está a unos minutos a pie. La caminata larga al mirador alto es opcional.',
          en: 'Yes. From the Ventisquero sector car park, a short, well-kept trail leads to the viewpoint facing the glacier, and Laguna Témpanos is minutes away on foot. The longer walk to the upper viewpoint is optional.',
        },
      },
      {
        question: {
          es: '¿Cuánto se tarda desde Coyhaique?',
          en: 'How long does it take from Coyhaique?',
        },
        answer: {
          es: 'Calcula entre 5 y 6 horas de conducción hasta Puyuhuapi según el estado del ripio y las paradas. Por eso conviene dormir al menos una noche en la zona y no plantearlo como excursión de ida y vuelta en el día.',
          en: 'Allow 5 to 6 hours of driving to Puyuhuapi depending on gravel conditions and stops. That is why it pays to sleep at least one night in the area rather than attempting it as a day trip.',
        },
      },
      {
        question: {
          es: '¿Hay que reservar los transbordadores de la Carretera Austral?',
          en: 'Do the Carretera Austral ferries need booking?',
        },
        answer: {
          es: 'En temporada alta, sí: el tramo Hornopirén–Caleta Gonzalo se llena y quedarse sin plaza puede costar un día entero de ruta. Reserva el vehículo con antelación y llega al embarcadero con margen.',
          en: 'In high season, yes: the Hornopirén–Caleta Gonzalo leg fills up and missing a place can cost a full day on the road. Book the vehicle ahead and reach the pier with time to spare.',
        },
      },
    ],
    related: ['capillas-de-marmol', 'chiloe-archipielago', 'puerto-varas'],
  },
  {
    id: 'capillas-de-marmol',
    name: { es: 'Capillas de Mármol', en: 'Marble Caves' },
    country: 'Chile',
    intro: {
      es: 'En la orilla del lago General Carrera, el segundo más grande de Sudamérica, el agua turquesa ha esculpido cavernas de mármol blanco y gris que se recorren en bote o kayak desde Puerto Río Tranquilo. La Catedral y la Capilla de Mármol son la imagen más famosa de Aysén, y el pueblo sirve además de puerta al glaciar Exploradores.',
      en: 'On the shore of Lake General Carrera, South America’s second-largest lake, turquoise water has carved white-and-grey marble caverns that you explore by boat or kayak from Puerto Río Tranquilo. The Marble Cathedral and Chapel are Aysén’s most famous image, and the village is also the gateway to the Exploradores Glacier.',
    },
    info: {
      es: [
        'Dedica 2 o 3 días a Puerto Río Tranquilo: uno para las capillas, otro para el glaciar Exploradores y un margen por si el viento cierra el lago.',
        'El viento manda: las salidas en bote y kayak son más seguras y fotogénicas a primera hora de la mañana, antes de que se levante el oleaje.',
        'La temporada fuerte va de diciembre a marzo; en invierno muchos servicios cierran y el pueblo queda muy tranquilo.',
        'El color turquesa viene de la harina glaciar en suspensión y se intensifica con sol; en días nublados el mármol gana en contraste.',
      ],
      en: [
        'Give Puerto Río Tranquilo 2 or 3 days: one for the caves, one for the Exploradores Glacier and a buffer in case wind closes the lake.',
        'Wind rules here: boat and kayak trips are safer and more photogenic first thing in the morning, before the waves build.',
        'High season runs from December to March; in winter many services close and the village goes very quiet.',
        'The turquoise colour comes from suspended glacial flour and deepens in sunshine; on cloudy days the marble gains contrast.',
      ],
    },
    tours: {
      es: [
        'Navegación en bote a las cavernas, la Capilla y la Catedral de Mármol, entrando en las grutas cuando el oleaje lo permite.',
        'Kayak guiado entre las formaciones de mármol, en grupos pequeños y a ritmo lento, para quien prefiera remar a motor.',
        'Trekking sobre el hielo del glaciar Exploradores con crampones y guía, atravesando el valle homónimo entre bosque y lagunas.',
        'Excursión a la confluencia de los ríos Baker y Neff, donde se juntan dos aguas de colores distintos, camino al sur de la Carretera Austral.',
      ],
      en: [
        'A boat trip to the caverns, the Marble Chapel and the Cathedral, entering the grottoes when the swell allows.',
        'Guided kayaking among the marble formations, in small groups at a slow pace, for those who prefer paddling to an engine.',
        'A crampon trek on the Exploradores Glacier with a guide, crossing its valley of forest and lagoons to reach the ice.',
        'A trip to the confluence of the Baker and Neff rivers, where two differently coloured waters meet, on the way south down the Carretera Austral.',
      ],
    },
    stay: {
      es: [
        'Puerto Río Tranquilo centro: hostales, cabañas y pequeños hoteles a pie del embarcadero y de las agencias de excursiones.',
        'Orilla del lago camino a Chile Chico: lodges y cabañas con vistas al General Carrera, más tranquilos y con coche propio.',
        'Bahía Murta o Puerto Bertrand: pueblos vecinos con hosterías sencillas, buena alternativa si Tranquilo está completo en enero.',
      ],
      en: [
        'Central Puerto Río Tranquilo: hostels, cabins and small hotels within walking distance of the pier and tour agencies.',
        'The lakeshore towards Chile Chico: lodges and cabins overlooking General Carrera, quieter and best with your own car.',
        'Bahía Murta or Puerto Bertrand: neighbouring villages with simple inns, a good fallback if Tranquilo is full in January.',
      ],
    },
    food: {
      es: [
        'Restaurantes pequeños en la calle principal con cordero al palo, trucha y salmón, de carta corta y producto local.',
        'Cafés y cervecería artesanal para el final del día, cuando los grupos vuelven del lago y del glaciar.',
        'Supermercado básico en el pueblo: si sigues hacia el sur, compra provisiones y combustible antes de salir.',
      ],
      en: [
        'Small restaurants on the main street serving spit-roasted lamb, trout and salmon, with short menus and local produce.',
        'Cafés and a craft brewery for the end of the day, when groups return from the lake and the glacier.',
        'A basic supermarket in the village: if you are heading south, stock up on supplies and fuel before leaving.',
      ],
    },
    transport: {
      es: [
        'Desde Coyhaique son unos 215 km por la Carretera Austral, alrededor de 5 horas con tramos de ripio junto al lago; el aeropuerto de Balmaceda es la puerta aérea de Aysén.',
        'Hay buses entre Coyhaique y Puerto Río Tranquilo con mayor frecuencia en verano; reserva el asiento de vuelta si viajas en enero o febrero.',
        'El transbordador entre Puerto Ingeniero Ibáñez y Chile Chico cruza el lago General Carrera y permite conectar con la orilla sur sin rodear todo el lago.',
        'El combustible en Tranquilo tiene horario limitado y a veces se agota: llena el depósito en Coyhaique o en Cerro Castillo y lleva efectivo.',
      ],
      en: [
        'From Coyhaique it is about 215 km along the Carretera Austral, roughly 5 hours with gravel stretches beside the lake; Balmaceda airport is Aysén’s air gateway.',
        'Buses run between Coyhaique and Puerto Río Tranquilo, more frequently in summer; book your return seat if travelling in January or February.',
        'The ferry between Puerto Ingeniero Ibáñez and Chile Chico crosses Lake General Carrera, linking the south shore without driving around the whole lake.',
        'Fuel in Tranquilo keeps limited hours and sometimes runs out: fill up in Coyhaique or Cerro Castillo and carry cash.',
      ],
    },
    gear: {
      es: [
        'Cortavientos impermeable y capas de abrigo: en el bote el viento del lago enfría incluso en pleno verano.',
        'Gafas de sol y crema solar, porque el reflejo del agua turquesa y del mármol blanco es muy intenso.',
        'Bolsa estanca para cámara y móvil si vas en kayak, y calzado que se pueda mojar al embarcar.',
      ],
      en: [
        'A waterproof windbreaker and warm layers: on the boat, lake wind chills even in midsummer.',
        'Sunglasses and sunscreen, because glare off the turquoise water and white marble is intense.',
        'A dry bag for camera and phone if you kayak, and footwear that can get wet when boarding.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Bote o kayak para ver las capillas?',
          en: 'Boat or kayak for the marble caves?',
        },
        answer: {
          es: 'El bote es más rápido, seco y apto para todo el mundo, y entra en las cavernas principales. El kayak es más íntimo y silencioso, pero exige madrugar, remar contra algo de viento y aceptar salpicaduras.',
          en: 'The boat is faster, drier and suitable for everyone, and it enters the main caverns. Kayaking is more intimate and quiet, but means an early start, paddling against some wind and accepting splashes.',
        },
      },
      {
        question: {
          es: '¿Qué pasa si hay mucho viento?',
          en: 'What happens if it is very windy?',
        },
        answer: {
          es: 'Las salidas se cancelan o se acortan por seguridad, porque el General Carrera levanta oleaje como un mar interior. Por eso conviene dormir al menos dos noches y dejar las capillas para la primera mañana disponible.',
          en: 'Trips are cancelled or shortened for safety, because General Carrera raises waves like an inland sea. That is why it pays to stay at least two nights and aim for the caves on the first available morning.',
        },
      },
      {
        question: {
          es: '¿Se puede combinar con el glaciar Exploradores el mismo día?',
          en: 'Can I combine it with the Exploradores Glacier on the same day?',
        },
        answer: {
          es: 'Es posible madrugando mucho, pero no recomendable: el trekking sobre hielo ocupa casi todo el día y las capillas se disfrutan mejor a primera hora. Dedica una jornada a cada uno y llegarás descansado a ambos.',
          en: 'It is possible with a very early start, but not advisable: the ice trek takes most of the day and the caves are best early in the morning. Give each a full day and you will enjoy both properly.',
        },
      },
    ],
    related: ['parque-queulat', 'el-chalten', 'el-calafate'],
  },
  {
    id: 'bariloche',
    name: { es: 'Bariloche', en: 'Bariloche' },
    country: 'Argentina',
    intro: {
      es: 'San Carlos de Bariloche combina lagos de un azul profundo, arquitectura alpina y el chocolate más famoso de Argentina a orillas del Nahuel Huapi. Es la gran base de la Patagonia lacustre: Circuito Chico y cerro Campanario en verano, esquí en el Catedral en invierno y la Ruta de los Siete Lagos saliendo hacia el norte.',
      en: 'San Carlos de Bariloche pairs deep-blue lakes, alpine architecture and Argentina’s most famous chocolate on the shore of Lake Nahuel Huapi. It is the great base of lake-district Patagonia: the Circuito Chico and Cerro Campanario in summer, skiing at Catedral in winter, and the Seven Lakes Route heading north.',
    },
    info: {
      es: [
        'Dedica de 3 a 5 días: Circuito Chico, una navegación por el Nahuel Huapi y un día de cerro o de Ruta de los Siete Lagos llenan bien la agenda.',
        'Hay dos temporadas marcadas: esquí de junio a septiembre y lago y trekking de diciembre a marzo; en otoño los bosques de lenga se tiñen de rojo.',
        'El viento patagónico sopla fuerte muchos días y enfría las tardes incluso en enero: planifica las navegaciones a primera hora.',
        'Algunos senderos del Parque Nacional Nahuel Huapi requieren registro previo de trekking; hazlo en línea antes de salir y revisa el riesgo de incendio en verano.',
      ],
      en: [
        'Allow 3 to 5 days: the Circuito Chico, a boat trip on Lake Nahuel Huapi and a day on the hills or the Seven Lakes Route fill the schedule nicely.',
        'There are two clear seasons: skiing from June to September and lake-and-trekking weather from December to March; in autumn the lenga forests turn red.',
        'The Patagonian wind blows hard on many days and cools evenings even in January: plan boat trips for early morning.',
        'Some trails in Nahuel Huapi National Park require advance trekking registration; do it online before setting out and check fire risk in summer.',
      ],
    },
    tours: {
      es: [
        'Circuito Chico en coche, bici o excursión, con la subida en telesilla al cerro Campanario para la vista más famosa de los lagos.',
        'Navegación desde Puerto Pañuelo a la isla Victoria y el bosque de arrayanes, el bosque de troncos color canela que inspiró a Walt Disney.',
        'Cerro Catedral: esquí en invierno y, en verano, senderos hacia el refugio Frey entre agujas de granito.',
        'Excursión al cerro Tronador y el Ventisquero Negro, o rafting en el río Manso y kayak en el lago Gutiérrez para días de aventura.',
      ],
      en: [
        'The Circuito Chico by car, bike or tour, with the chairlift up Cerro Campanario for the most famous lake view of all.',
        'A boat trip from Puerto Pañuelo to Victoria Island and the Arrayanes forest, the cinnamon-barked woodland said to have inspired Walt Disney.',
        'Cerro Catedral: skiing in winter and, in summer, trails towards the Frey refuge among granite spires.',
        'A trip to Cerro Tronador and the black Ventisquero glacier, or rafting on the Manso River and kayaking on Lake Gutiérrez for adventure days.',
      ],
    },
    stay: {
      es: [
        'Centro, cerca de la calle Mitre y el Centro Cívico: hoteles y hostels para moverte a pie entre chocolaterías y restaurantes.',
        'Avenida Bustillo y Playa Bonita: cabañas y hoteles con vistas al Nahuel Huapi, más tranquilos y mejor con coche o bus.',
        'Zona de Llao Llao y cerro Catedral: lodges de lujo junto al lago o apartamentos de esquí a pie de pistas en temporada invernal.',
      ],
      en: [
        'The centre, near Calle Mitre and the Civic Centre: hotels and hostels for walking between chocolate shops and restaurants.',
        'Avenida Bustillo and Playa Bonita: cabins and hotels overlooking Lake Nahuel Huapi, quieter and best with a car or bus.',
        'The Llao Llao area and Cerro Catedral: luxury lakeside lodges, or ski apartments at the foot of the slopes in winter season.',
      ],
    },
    food: {
      es: [
        'Chocolaterías de la calle Mitre para probar chocolate en rama, bombones y helados, la tradición dulce que hizo famosa a la ciudad.',
        'Parrillas del centro con cordero patagónico y trucha de los lagos, y fondue de herencia suiza para las noches frías.',
        'Cervecerías artesanales repartidas por el centro y la avenida Bustillo, con cervezas de lúpulo patagónico.',
      ],
      en: [
        'Chocolate shops on Calle Mitre for chocolate en rama, truffles and ice cream, the sweet tradition that made the city famous.',
        'Central grill houses serving Patagonian lamb and lake trout, plus Swiss-heritage fondue for cold nights.',
        'Craft breweries scattered through the centre and along Avenida Bustillo, pouring beers made with Patagonian hops.',
      ],
    },
    transport: {
      es: [
        'El aeropuerto de Bariloche recibe vuelos desde Buenos Aires y otras ciudades argentinas, con buses y transferencias al centro.',
        'La terminal de ómnibus conecta con San Martín de los Andes, El Bolsón, Esquel y Buenos Aires; en temporada alta reserva con antelación.',
        'Alquilar coche facilita el Circuito Chico y la Ruta de los Siete Lagos; los buses urbanos con tarjeta SUBE llegan a Llao Llao y al cerro Catedral.',
        'Para cruzar a Chile por el paso Cardenal Samoré hacia Osorno y Puerto Varas hay buses internacionales; si vas en coche de alquiler, pide el permiso de cruce fronterizo.',
      ],
      en: [
        'Bariloche airport receives flights from Buenos Aires and other Argentine cities, with buses and transfers into the centre.',
        'The bus terminal connects with San Martín de los Andes, El Bolsón, Esquel and Buenos Aires; book ahead in high season.',
        'Renting a car makes the Circuito Chico and Seven Lakes Route easy; city buses using the SUBE card reach Llao Llao and Cerro Catedral.',
        'International buses cross into Chile via the Cardenal Samoré pass towards Osorno and Puerto Varas; in a rental car, ask for the cross-border permit.',
      ],
    },
    gear: {
      es: [
        'Capas cortavientos todo el año y, en invierno, ropa térmica e impermeable de esquí con guantes y gorro.',
        'Botas de trekking para senderos de cerro y bañador solo para valientes: el agua de los lagos es fría incluso en febrero.',
        'Protector solar y gafas: a esta latitud y altitud el sol quema rápido, sobre todo en la nieve y en el agua.',
      ],
      en: [
        'Windproof layers year-round and, in winter, thermal ski clothing with gloves and a hat.',
        'Trekking boots for hill trails, and swimwear only for the brave: lake water is cold even in February.',
        'Sunscreen and sunglasses: at this latitude and altitude the sun burns fast, especially on snow and water.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Es mejor visitar Bariloche en invierno o en verano?',
          en: 'Is Bariloche better in winter or summer?',
        },
        answer: {
          es: 'Depende de lo que busques: invierno es esquí en el Catedral y ambiente alpino con nieve; verano es lago, trekking y días larguísimos. Marzo y noviembre ofrecen menos gente y precios más suaves, con clima variable.',
          en: 'It depends what you want: winter means skiing at Catedral and a snowy alpine mood; summer means lakes, trekking and very long days. March and November bring fewer crowds and gentler prices, with changeable weather.',
        },
      },
      {
        question: {
          es: '¿Hace falta coche en Bariloche?',
          en: 'Do I need a car in Bariloche?',
        },
        answer: {
          es: 'No para el centro ni para las excursiones organizadas, y los buses urbanos cubren Llao Llao y el Catedral. El coche se agradece para el Circuito Chico a tu ritmo y para recorrer la Ruta de los Siete Lagos parando en cada mirador.',
          en: 'Not for the centre or organised tours, and city buses cover Llao Llao and Catedral. A car is welcome for the Circuito Chico at your own pace and for driving the Seven Lakes Route, stopping at every viewpoint.',
        },
      },
      {
        question: {
          es: '¿Cuánto se tarda a San Martín de los Andes por los Siete Lagos?',
          en: 'How long is the Seven Lakes drive to San Martín de los Andes?',
        },
        answer: {
          es: 'Son unos 190 km por la ruta 40 que, con paradas en los lagos y miradores, ocupan media jornada larga o el día entero. En bus el trayecto es más directo y tarda unas 4 horas según el servicio.',
          en: 'It is about 190 km on Route 40 which, with lake and viewpoint stops, takes a long half-day or a full day. By bus the trip is more direct and takes around 4 hours depending on the service.',
        },
      },
    ],
    related: ['san-martin-de-los-andes', 'el-bolson', 'puerto-varas'],
  },
  {
    id: 'san-martin-de-los-andes',
    name: { es: 'San Martín de los Andes', en: 'San Martín de los Andes' },
    country: 'Argentina',
    intro: {
      es: 'A orillas del lago Lácar, San Martín de los Andes es la versión tranquila y elegante de la Patagonia lacustre: casas de madera y piedra, costanera para pasear y el Parque Nacional Lanín a la puerta. Es el extremo norte de la Ruta de los Siete Lagos y, en invierno, la base del centro de esquí Chapelco.',
      en: 'On the shore of Lake Lácar, San Martín de los Andes is the calm, elegant face of lake-district Patagonia: wood-and-stone houses, a waterfront promenade and Lanín National Park on its doorstep. It is the northern end of the Seven Lakes Route and, in winter, the base for the Chapelco ski area.',
    },
    info: {
      es: [
        'Con 2 a 4 días recorres el pueblo, el lago Lácar y una excursión al Lanín o a los Siete Lagos sin prisas.',
        'Verano es temporada de lago y senderos; de junio a septiembre manda el esquí en Chapelco, con el pueblo en su ambiente más alpino.',
        'El volcán Lanín, cono perfecto de casi 3.800 m, se ve mejor desde Junín de los Andes y el lago Huechulafquen, a una hora en coche.',
        'Las noches son frías todo el año a esta altitud andina, y el viento levanta oleaje en el Lácar por las tardes: navega por la mañana.',
      ],
      en: [
        'Two to four days let you cover the town, Lake Lácar and a trip to Lanín or the Seven Lakes without rushing.',
        'Summer is lake and trail season; from June to September skiing at Chapelco takes over, with the town at its most alpine.',
        'Lanín volcano, a near-perfect cone of almost 3,800 m, is best seen from Junín de los Andes and Lake Huechulafquen, an hour’s drive away.',
        'Nights are cold year-round at this Andean altitude, and afternoon wind raises waves on Lake Lácar: go boating in the morning.',
      ],
    },
    tours: {
      es: [
        'Ruta de los Siete Lagos hacia Villa La Angostura y Bariloche, parando en los lagos Machónico, Falkner, Villarino y Espejo.',
        'Navegación por el lago Lácar a Quila Quina y Hua Hum, con playas, cascada Chachín y bosque de arrayanes en la orilla sur.',
        'Excursión al Parque Nacional Lanín: lago Huechulafquen, base del volcán por Tromen y la pesca con mosca en el río Chimehuin.',
        'Miradores Bandurrias y La Islita a pie desde el pueblo, o jornada de esquí y raquetas en Chapelco en temporada invernal.',
      ],
      en: [
        'The Seven Lakes Route towards Villa La Angostura and Bariloche, stopping at lakes Machónico, Falkner, Villarino and Espejo.',
        'A boat trip on Lake Lácar to Quila Quina and Hua Hum, with beaches, the Chachín waterfall and arrayán forest on the south shore.',
        'A trip into Lanín National Park: Lake Huechulafquen, the volcano base via Tromen and fly fishing on the Chimehuin River.',
        'The Bandurrias and La Islita viewpoints on foot from town, or a ski and snowshoe day at Chapelco in winter season.',
      ],
    },
    stay: {
      es: [
        'Centro y costanera del Lácar: hosterías y hoteles de madera y piedra a pie de restaurantes y del muelle.',
        'Cabañas en los barrios arbolados de las afueras, con jardín y parrilla, ideales para familias y estancias largas.',
        'Lodges camino a Chapelco o en la Vega Maipú: más espacio y silencio, a cambio de depender del coche o del bus de esquí.',
      ],
      en: [
        'The centre and Lake Lácar waterfront: wood-and-stone inns and hotels within walking distance of restaurants and the pier.',
        'Cabins in the leafy outskirts, with gardens and barbecue grills, ideal for families and longer stays.',
        'Lodges on the Chapelco road or in Vega Maipú: more space and silence, in exchange for relying on a car or the ski bus.',
      ],
    },
    food: {
      es: [
        'Trucha y ciervo en restaurantes del centro, con ahumados de la zona y cocina patagónica de autor.',
        'Chocolaterías y casas de té para la merienda, tradición compartida con Bariloche en toda la región lacustre.',
        'Productos de la araucaria y la huerta andina en ferias locales: piñones de pehuén en temporada y dulces de frutos del bosque.',
      ],
      en: [
        'Trout and venison in central restaurants, with local smoked meats and creative Patagonian cooking.',
        'Chocolate shops and tea houses for afternoon tea, a tradition shared with Bariloche across the lake district.',
        'Araucaria and Andean garden produce at local fairs: pehuén pine nuts in season and wild-berry preserves.',
      ],
    },
    transport: {
      es: [
        'El aeropuerto Chapelco, a unos 20 km, recibe vuelos desde Buenos Aires con frecuencias que aumentan en temporada de esquí y verano.',
        'En bus se llega desde Bariloche por los Siete Lagos en unas 4 horas y desde Neuquén capital en servicios nocturnos.',
        'El coche de alquiler es la mejor forma de recorrer el Lanín y los lagos; en invierno lleva cadenas y consulta el estado de la ruta 40.',
        'Por el paso Hua Hum, con transbordador sobre el lago Pirihueico, se cruza a Chile hacia Panguipulli: lleva la documentación en regla y confirma horarios (verificado en diciembre de 2026; confirmar antes de viajar).',
      ],
      en: [
        'Chapelco airport, about 20 km away, receives flights from Buenos Aires, with more frequencies in ski season and summer.',
        'Buses arrive from Bariloche via the Seven Lakes in about 4 hours, and from Neuquén city on overnight services.',
        'A rental car is the best way to tour Lanín and the lakes; in winter carry chains and check Route 40 conditions.',
        'Via the Hua Hum pass, with a ferry across Lake Pirihueico, you cross into Chile towards Panguipulli: keep documents in order and confirm schedules (checked in December 2026; confirm before travelling).',
      ],
    },
    gear: {
      es: [
        'Capas térmicas y cortavientos: el contraste entre el sol del mediodía y la noche andina es fuerte en cualquier mes.',
        'Botas de trekking para senderos del Lanín y, si pescas, vadeadores y licencia de pesca de la provincia.',
        'En invierno, equipo de esquí o alquiler en el pueblo, más cadenas para el coche si subes a Chapelco.',
      ],
      en: [
        'Thermal layers and a windbreaker: the contrast between midday sun and Andean night is sharp in any month.',
        'Trekking boots for Lanín trails and, if you fish, waders and a provincial fishing licence.',
        'In winter, ski gear or town rentals, plus snow chains for the car if you drive up to Chapelco.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Bariloche o San Martín de los Andes como base?',
          en: 'Bariloche or San Martín de los Andes as a base?',
        },
        answer: {
          es: 'Bariloche es más grande, con más vuelos, excursiones y vida nocturna. San Martín es más pequeño, tranquilo y cuidado, ideal para parejas y para quien busca lago y montaña sin multitudes; muchos viajeros combinan ambos por los Siete Lagos.',
          en: 'Bariloche is bigger, with more flights, tours and nightlife. San Martín is smaller, calmer and more polished, ideal for couples and anyone wanting lake and mountains without crowds; many travellers combine both via the Seven Lakes.',
        },
      },
      {
        question: {
          es: '¿Se puede subir al volcán Lanín?',
          en: 'Can you climb Lanín volcano?',
        },
        answer: {
          es: 'Sí, pero es una ascensión seria de dos días sobre glaciar que exige guía habilitado, registro en el parque y equipo técnico. Para la mayoría, las vistas desde el lago Huechulafquen y la senda a la base ya justifican la excursión.',
          en: 'Yes, but it is a serious two-day glacier climb requiring a licensed guide, park registration and technical gear. For most visitors, the views from Lake Huechulafquen and the trail to its base already justify the trip.',
        },
      },
      {
        question: {
          es: '¿Cómo es el cruce a Chile por Hua Hum?',
          en: 'What is the Hua Hum crossing into Chile like?',
        },
        answer: {
          es: 'Es un cruce escénico y tranquilo: carretera hasta el puerto de Hua Hum, transbordador por el lago Pirihueico y controles fronterizos en ambas orillas. Lleva pasaporte, confirma los horarios del ferry y ten en cuenta que no admite grandes volúmenes de tráfico.',
          en: 'It is a scenic, quiet crossing: road to the port of Hua Hum, a ferry across Lake Pirihueico and border checks on both shores. Bring your passport, confirm ferry times and note that it handles only modest traffic volumes.',
        },
      },
    ],
    related: ['bariloche', 'el-bolson', 'puerto-varas'],
  },
  {
    id: 'el-bolson',
    name: { es: 'El Bolsón', en: 'El Bolsón' },
    country: 'Argentina',
    intro: {
      es: 'En un valle fértil del paralelo 42, entre Río Negro y Chubut, El Bolsón es la capital artesanal y orgánica de la Patagonia: feria de artesanos, chacras de fruta fina y lúpulo, y cerveza artesanal en cada esquina. Detrás del pueblo se alzan el cerro Piltriquitrón y los senderos de refugios del Cajón Azul, de los más queridos de la cordillera.',
      en: 'In a fertile valley on the 42nd parallel, between Río Negro and Chubut, El Bolsón is Patagonia’s artisan and organic capital: a crafts fair, soft-fruit and hop farms, and craft beer on every corner. Behind the town rise Cerro Piltriquitrón and the refuge trails of Cajón Azul, among the most loved in the Andes.',
    },
    info: {
      es: [
        'Dedica de 2 a 4 días: feria y pueblo un día, Cajón Azul o lago Puelo otro, y margen para una chacra o el Piltriquitrón.',
        'El verano, de diciembre a marzo, es la temporada alta de trekking y feria; el valle tiene un microclima más templado que Bariloche.',
        'Los refugios de montaña del área natural protegida Río Azul exigen registro previo y en temporada alta se llenan: reserva plaza y comida.',
        'En verano el riesgo de incendio es alto y está prohibido hacer fuego fuera de los lugares habilitados; consulta las restricciones antes de acampar.',
      ],
      en: [
        'Allow 2 to 4 days: the fair and town one day, Cajón Azul or Lake Puelo another, with time left for a farm visit or Piltriquitrón.',
        'Summer, from December to March, is high season for trekking and the fair; the valley has a milder microclimate than Bariloche.',
        'Mountain refuges in the Río Azul protected area require advance registration and fill up in high season: book your bed and meals.',
        'Summer fire risk is high and fires are banned outside designated spots; check restrictions before camping.',
      ],
    },
    tours: {
      es: [
        'Feria Artesanal de El Bolsón, de las más grandes del país, con puestos de madera, tejidos, dulces y comida regional varios días por semana.',
        'Trekking al Cajón Azul, pozones turquesa del río Azul entre refugios de montaña; se puede hacer en el día o durmiendo en refugio.',
        'Cerro Piltriquitrón y el Bosque Tallado, esculturas en troncos de lenga muerta con vistas a todo el valle y al cerro Tronador a lo lejos.',
        'Parque Nacional Lago Puelo: senderos ribereños, navegación hacia la frontera con Chile y rafting en el río Azul o el Manso.',
      ],
      en: [
        'El Bolsón’s artisan fair, one of the largest in the country, with woodwork, textiles, preserves and regional food several days a week.',
        'A trek to Cajón Azul, turquoise pools on the Azul River among mountain refuges; doable in a day or with a refuge overnight.',
        'Cerro Piltriquitrón and the Carved Forest, sculptures in dead lenga trunks with views over the whole valley and distant Tronador.',
        'Lago Puelo National Park: lakeshore trails, boat trips towards the Chilean border and rafting on the Azul or Manso rivers.',
      ],
    },
    stay: {
      es: [
        'Centro del pueblo: hostels, hosterías y apartamentos a pie de la feria y de las cervecerías.',
        'Chacras y cabañas en Mallín Ahogado y las afueras rurales: huertas, fruta fina y silencio, mejor con coche o bici.',
        'Lago Puelo y El Hoyo: cabañas y lodges tranquilos de la comarca, buena base para el parque nacional y las chacras de fruta.',
      ],
      en: [
        'The town centre: hostels, inns and apartments within walking distance of the fair and the breweries.',
        'Farms and cabins in Mallín Ahogado and the rural outskirts: gardens, soft fruit and silence, best with a car or bike.',
        'Lago Puelo and El Hoyo: quiet cabins and lodges across the comarca, a good base for the national park and fruit farms.',
      ],
    },
    food: {
      es: [
        'Fruta fina en todas sus formas: frambuesas frescas en verano, dulces caseros y helados artesanales de la comarca.',
        'Cerveza artesanal con lúpulo del valle, en cervecerías del centro y patios cerveceros de las chacras.',
        'Cocina orgánica y vegetariana, trucha y cordero en restaurantes pequeños y puestos de la feria artesanal.',
      ],
      en: [
        'Soft fruit in every form: fresh raspberries in summer, home-made preserves and artisan ice cream from the comarca.',
        'Craft beer brewed with valley hops, in central breweries and farm beer gardens.',
        'Organic and vegetarian cooking, trout and lamb in small restaurants and at the artisan fair’s food stalls.',
      ],
    },
    transport: {
      es: [
        'No hay aeropuerto: la puerta habitual es Bariloche, a unas 2 horas en bus o coche por la ruta 40 bordeando lagos.',
        'Los buses conectan El Bolsón con Bariloche, Esquel y la costa atlántica; en enero conviene comprar el pasaje con días de margen.',
        'Buses locales y remises llegan a Lago Puelo, El Hoyo y Mallín Ahogado, pero para los inicios de sendero el coche o el taxi dan más libertad.',
        'El pueblo se recorre a pie y en bici; alquila bicicleta para las chacras cercanas y guarda el coche para el Cajón Azul y el Piltriquitrón.',
      ],
      en: [
        'There is no airport: the usual gateway is Bariloche, about 2 hours away by bus or car on Route 40 along the lakes.',
        'Buses link El Bolsón with Bariloche, Esquel and the Atlantic coast; in January, buy tickets a few days ahead.',
        'Local buses and remises reach Lago Puelo, El Hoyo and Mallín Ahogado, but a car or taxi gives more freedom for trailheads.',
        'The town is walkable and bikeable; rent a bicycle for nearby farms and save the car for Cajón Azul and Piltriquitrón.',
      ],
    },
    gear: {
      es: [
        'Mochila de trekking, saco de dormir ligero y frontal si duermes en refugios del Cajón Azul, donde la noche refresca.',
        'Protección solar, gorra y agua abundante: los senderos del valle son soleados y con poca sombra en verano.',
        'Efectivo para la feria, los refugios y los productores locales, porque no todos aceptan tarjeta.',
      ],
      en: [
        'A trekking pack, light sleeping bag and headtorch if you sleep in Cajón Azul refuges, where nights turn cold.',
        'Sun protection, a hat and plenty of water: valley trails are sunny with little shade in summer.',
        'Cash for the fair, the refuges and local producers, since not everyone takes cards.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿El Cajón Azul se puede hacer en un día?',
          en: 'Can Cajón Azul be done in a day?',
        },
        answer: {
          es: 'Sí, con buena forma física: son varias horas de caminata ida y vuelta desde el inicio del sendero, con baño en los pozones si el calor aprieta. Dormir en un refugio permite seguir hacia otros lagos y refugios de la red.',
          en: 'Yes, with reasonable fitness: it is several hours of walking there and back from the trailhead, with a swim in the pools if the heat demands it. Sleeping in a refuge lets you continue to other lakes and refuges in the network.',
        },
      },
      {
        question: {
          es: '¿Qué días funciona la feria artesanal?',
          en: 'Which days does the artisan fair run?',
        },
        answer: {
          es: 'En temporada alta abre varios días por semana y en invierno reduce su actividad a los fines de semana. Como los días exactos cambian según la época, confírmalos en la oficina de turismo al llegar.',
          en: 'In high season it opens several days a week, and in winter it scales back to weekends. Exact days vary by season, so confirm them at the tourist office when you arrive.',
        },
      },
      {
        question: {
          es: '¿Vale la pena dormir en El Bolsón o basta una excursión desde Bariloche?',
          en: 'Is it worth sleeping in El Bolsón, or is a day trip from Bariloche enough?',
        },
        answer: {
          es: 'La excursión de un día solo da para la feria y una vuelta rápida. Dormir dos o tres noches permite el Cajón Azul, el lago Puelo y el ritmo tranquilo de la comarca, que es justo su encanto.',
          en: 'A day trip only allows the fair and a quick look around. Two or three nights make room for Cajón Azul, Lake Puelo and the comarca’s unhurried rhythm, which is exactly its charm.',
        },
      },
    ],
    related: ['bariloche', 'parque-los-alerces', 'san-martin-de-los-andes'],
  },
  {
    id: 'parque-los-alerces',
    name: { es: 'Parque Los Alerces', en: 'Los Alerces National Park' },
    country: 'Argentina',
    intro: {
      es: 'El Parque Nacional Los Alerces, Patrimonio Mundial en Chubut, protege algunos de los árboles más viejos del planeta: alerces de más de 2.600 años junto al lago Menéndez. Lagos verdes, ríos de agua transparente y selva valdiviana se combinan con Esquel, Trevelin y su herencia galesa, y el tren histórico La Trochita.',
      en: 'Los Alerces National Park, a World Heritage site in Chubut, protects some of the oldest trees on Earth: alerce conifers more than 2,600 years old beside Lake Menéndez. Green lakes, crystal-clear rivers and Valdivian rainforest combine with Esquel, Trevelin and its Welsh heritage, and the historic La Trochita steam train.',
    },
    info: {
      es: [
        'Reserva 2 o 3 días: uno para la navegación al alerzal milenario, otro para los senderos de Futalaufquen y un tercero para Trevelin o La Trochita.',
        'La temporada principal va de octubre a abril; en invierno la nieve puede cerrar senderos y reducir las salidas en barco.',
        'El parque es grande y las distancias internas son largas por caminos de ripio: calcula los tiempos con margen y entra con el depósito lleno.',
        'La entrada se paga en los accesos y la excursión al alerzal se reserva con antelación en temporada alta, porque las plazas del barco son limitadas.',
      ],
      en: [
        'Allow 2 or 3 days: one for the boat trip to the ancient alerce forest, one for the Futalaufquen trails and a third for Trevelin or La Trochita.',
        'The main season runs from October to April; in winter snow can close trails and reduce boat departures.',
        'The park is large and internal distances are long on gravel roads: allow generous driving times and enter with a full tank.',
        'Entry is paid at the gates and the alerce-forest excursion should be booked ahead in high season, because boat places are limited.',
      ],
    },
    tours: {
      es: [
        'Navegación desde Puerto Chucao por el lago Menéndez hasta el alerzal milenario, con pasarelas entre ejemplares de miles de años.',
        'Senderos de la villa Futalaufquen: la pasarela del río Arrayanes, miradores del lago y caminatas cortas entre bosque valdiviano.',
        'Kayak o paseo en bote por los lagos Verde y Rivadavia, de aguas esmeralda, en el sector norte del parque.',
        'Día cultural en Trevelin con té galés y torta negra, campos de tulipanes en octubre y viaje en La Trochita desde Esquel.',
      ],
      en: [
        'A boat trip from Puerto Chucao across Lake Menéndez to the ancient alerce forest, with boardwalks among trees thousands of years old.',
        'Trails around Villa Futalaufquen: the Arrayanes River footbridge, lake viewpoints and short walks through Valdivian rainforest.',
        'Kayaking or boating on emerald lakes Verde and Rivadavia, in the park’s northern sector.',
        'A cultural day in Trevelin with Welsh tea and black cake, tulip fields in October and a ride on La Trochita from Esquel.',
      ],
    },
    stay: {
      es: [
        'Dentro del parque, en Villa Futalaufquen y Lago Verde: cabañas, hosterías y campings que se llenan pronto en enero.',
        'Esquel: hoteles y hosterías con todos los servicios, la base práctica si llegas en avión o bus.',
        'Trevelin: hosterías y chacras de ambiente galés, tranquilas y a media hora del acceso centro del parque.',
      ],
      en: [
        'Inside the park, at Villa Futalaufquen and Lago Verde: cabins, inns and campsites that fill early in January.',
        'Esquel: hotels and inns with full services, the practical base if you arrive by plane or bus.',
        'Trevelin: Welsh-flavoured inns and farm stays, quiet and half an hour from the park’s central entrance.',
      ],
    },
    food: {
      es: [
        'Casas de té galesas en Trevelin: té en hebras, torta negra y repostería casera en un ritual que dura toda la tarde.',
        'Cordero patagónico y trucha en restaurantes de Esquel y Trevelin, con cervezas artesanales de la cordillera chubutense.',
        'Dentro del parque la oferta es escasa: lleva provisiones y agua desde Esquel para los días de senderos y navegación.',
      ],
      en: [
        'Welsh tea houses in Trevelin: loose-leaf tea, black cake and home baking in a ritual that lasts all afternoon.',
        'Patagonian lamb and trout in Esquel and Trevelin restaurants, with craft beers from the Chubut Andes.',
        'Inside the park options are scarce: carry supplies and water from Esquel for trail and boat days.',
      ],
    },
    transport: {
      es: [
        'Esquel tiene aeropuerto con vuelos desde Buenos Aires en frecuencias limitadas, y terminal de buses con servicios a Bariloche, El Bolsón y la costa.',
        'En coche, la ruta 259 lleva de Esquel a Trevelin y al acceso centro del parque; el acceso norte, por Cholila, sirve para el sector de lago Rivadavia.',
        'Dentro del parque no hay transporte público práctico: el coche de alquiler es casi imprescindible y los caminos internos son de ripio.',
        'La Trochita sale de la estación de Esquel hacia Nahuelpan en días programados; reserva el billete con antelación en temporada alta.',
      ],
      en: [
        'Esquel has an airport with limited flights from Buenos Aires, and a bus terminal with services to Bariloche, El Bolsón and the coast.',
        'By car, Route 259 runs from Esquel to Trevelin and the park’s central entrance; the northern entrance via Cholila serves the Lake Rivadavia sector.',
        'Inside the park there is no practical public transport: a rental car is almost essential and internal roads are gravel.',
        'La Trochita leaves Esquel station for Nahuelpan on scheduled days; book tickets ahead in high season.',
      ],
    },
    gear: {
      es: [
        'Capas impermeables y de abrigo: el bosque valdiviano es húmedo y las mañanas junto a los lagos, frías incluso en verano.',
        'Botas de trekking para senderos con barro y raíces, y prismáticos para aves del bosque como el chucao y el huet-huet.',
        'Efectivo para entradas, la navegación y pequeños productores, porque la cobertura y los datáfonos son irregulares.',
      ],
      en: [
        'Waterproof and warm layers: the Valdivian forest is damp and lakeside mornings are cold even in summer.',
        'Trekking boots for muddy, rooty trails, and binoculars for forest birds such as the chucao and huet-huet.',
        'Cash for entry fees, the boat trip and small producers, because coverage and card machines are unreliable.',
      ],
    },
    faqs: [
      {
        question: {
          es: '¿Se pueden ver los alerces milenarios sin barco?',
          en: 'Can you see the ancient alerces without a boat?',
        },
        answer: {
          es: 'El alerzal más famoso, con el ejemplar de más de 2.600 años, solo se visita en la excursión lacustre por el lago Menéndez con guía del parque. Cerca de Futalaufquen hay alerces jóvenes y bosque valdiviano accesibles a pie.',
          en: 'The most famous grove, with the tree over 2,600 years old, is visited only on the guided boat excursion across Lake Menéndez. Near Futalaufquen there are younger alerces and Valdivian forest accessible on foot.',
        },
      },
      {
        question: {
          es: '¿Conviene dormir dentro del parque o en Esquel?',
          en: 'Is it better to sleep inside the park or in Esquel?',
        },
        answer: {
          es: 'Dentro del parque ganas amaneceres junto al lago y evitas conducir de noche por ripio, pero la oferta es limitada y hay que reservar pronto. Esquel y Trevelin dan más servicios y restaurantes, a costa de media hora o más de coche cada día.',
          en: 'Inside the park you gain lakeside dawns and avoid night driving on gravel, but supply is limited and booking early is essential. Esquel and Trevelin offer more services and restaurants, at the cost of half an hour or more of driving each day.',
        },
      },
      {
        question: {
          es: '¿Se puede combinar con El Bolsón y Bariloche?',
          en: 'Can it be combined with El Bolsón and Bariloche?',
        },
        answer: {
          es: 'Sí, es el tramo natural de la ruta 40 hacia el norte: de Esquel a El Bolsón hay unas 2 horas y media y de ahí a Bariloche otras 2. Así enlazas Los Alerces con la comarca andina y la zona lacustre en un mismo viaje.',
          en: 'Yes, it is the natural Route 40 stretch northwards: Esquel to El Bolsón is about two and a half hours, and from there to Bariloche another two. That links Los Alerces with the Andean comarca and the lake district in one trip.',
        },
      },
    ],
    related: ['el-bolson', 'bariloche', 'el-chalten'],
  },
];
