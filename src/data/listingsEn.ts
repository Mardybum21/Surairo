// English editorial translations of ACCOMMODATIONS, ACTIVITIES and ARTICLES
// from patagoniaData.ts, keyed by listing id. Proper nouns, numbers and prices
// are preserved; demo notes make clear these are orientative editorial/demo
// listings, not real-time availability.

export const ACCOMMODATION_EN: Record<string, { nameEn: string; typeLabelEn: string; shortDescriptionEn: string; longDescriptionEn: string; amenitiesEn: string[]; locationEn: string; demoNoteEn: string }> = {
  'acc-bariloche-1': {
    nameEn: 'Peuma Hue Inn & Eco-Lodge',
    typeLabelEn: 'Boutique Hotel & Eco-Lodge',
    shortDescriptionEn: 'A lodge set within the native forest, with a private beach on Lake Gutiérrez.',
    longDescriptionEn:
      'Situated on the shores of crystal-clear waters inside Nahuel Huapi National Park, this inn offers cabins built from fallen noble woods and quarried stone. It has its own mountain trails, an organic garden and panoramic windows facing the summits.',
    amenitiesEn: ['Panoramic lake views', 'Artisan breakfast included', 'Satellite Wi-Fi', 'Wood-burning fireplace in the suite', 'Access to a private dock', 'Trekking luggage storage'],
    locationEn: 'Ruta 40 Sur, Km 2014, shore of Lake Gutiérrez, Bariloche',
    demoNoteEn: 'Orientative editorial demo listing. It does not represent real-time availability or a direct commercial link.',
  },
  'acc-varas-1': {
    nameEn: 'Volcano & Temperate Forest Cabins',
    typeLabelEn: 'Alpine Cabins with Views',
    shortDescriptionEn: 'Cypress and shingle cabins with direct views of Osorno Volcano and hydrangea gardens.',
    longDescriptionEn:
      'A group of family cabins set in the hills of Puerto Varas overlooking the lake. Fully equipped with slow-combustion wood stoves, a gourmet kitchen and covered terraces for watching rainy southern afternoons with a red-berry tea.',
    amenitiesEn: ['Views of Osorno Volcano', 'Fully equipped kitchen', 'Wood heating', 'Private parking', 'Fibre-optic Wi-Fi'],
    locationEn: 'Road to Ensenada Km 7, Puerto Varas, Los Lagos Region',
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
  },
  'acc-puyuhuapi-1': {
    nameEn: 'Queulat Fjord Lodge & Hot Springs',
    typeLabelEn: 'Fjord Thermal Eco-Lodge',
    shortDescriptionEn: 'An exclusive refuge on the fjord, with natural thermal pools among giant ferns.',
    longDescriptionEn:
      'Reached by boat from the Carretera Austral, this lodge combines rest in hot-spring waters rising from the cordillera with guided excursions to the Ventisquero Colgante (Hanging Glacier) and kayaking among sea lions and coastal waterfalls.',
    amenitiesEn: ['Outdoor natural thermal pools', 'Southern fish cuisine', 'Spa with volcanic muds', 'Kayak outings on the fjord'],
    locationEn: 'Seno Ventisquero, Bahía Dorita, Puyuhuapi, Aysén',
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
  },
  'acc-chalten-1': {
    nameEn: 'Refugio de los Glaciares Hostel',
    typeLabelEn: 'Mountain Hostel for Hikers',
    shortDescriptionEn: 'A meeting point for mountaineers and backpackers, with a spacious shared kitchen and a warm atmosphere.',
    longDescriptionEn:
      'Two hundred metres from the trail to Laguna de los Tres, this hostel offers shared dormitories with security lockers and private rooms. Its wood-stove lounge is the perfect setting for sharing maps, mountain weather forecasts and summit advice.',
    amenitiesEn: ['Spacious communal kitchen', 'Early nutritious breakfast', 'Free backpack storage', 'Trail and weather information', 'Pressurised hot water 24h'],
    locationEn: 'Av. San Martín 380, El Chaltén, Santa Cruz',
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
  },
  'acc-calafate-1': {
    nameEn: 'Estepa Austral Inn',
    typeLabelEn: 'Country Inn for Rest and Relaxation',
    shortDescriptionEn: 'A peaceful atmosphere with spacious gardens and open views over Lake Argentino.',
    longDescriptionEn:
      'A traditional steppe building with pitched roofs and wood cladding. Its lounge houses a library on Antarctic and Patagonian explorers, along with direct advice on transfers to the glacier.',
    amenitiesEn: ['Views of Lake Argentino', 'Buffet breakfast with homemade preserves', 'Central heating', 'Assistance with park bookings', 'Free Wi-Fi'],
    locationEn: 'Calle Los Álamos 450, El Calafate, Santa Cruz',
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
  },
  'acc-torres-1': {
    nameEn: 'Cuernos del Paine Eco-Camp Domes',
    typeLabelEn: 'Ecological Dome & Mountain Refuge',
    shortDescriptionEn: 'Sustainable geodesic domes set right on the W Circuit, with views of the Cuernos.',
    longDescriptionEn:
      'Designed to minimise their environmental footprint in the heart of the Biosphere Reserve, these domes offer sustainable heating, cosy beds and hot showers after long days between the French Valley and Base Torres.',
    amenitiesEn: ['Full board with a packed lunch for hiking', 'Solar and micro-hydro power', 'Guaranteed hot showers', 'Mountain bar and panoramic terrace'],
    locationEn: 'W Circuit, Los Cuernos sector, Torres del Paine National Park, Chile',
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
  },
  'acc-ushuaia-1': {
    nameEn: 'Beagle Channel & Fuegian Forest Cabins',
    typeLabelEn: 'Panoramic Coastal Cabins',
    shortDescriptionEn: 'Cabins on the hillside with direct views of the channel and the Antarctic expedition ships.',
    longDescriptionEn:
      'Set on the southern slope of Ushuaia, they let you watch the changing light over the Beagle Channel from lenga-wood terraces. Equipped with modern kitchens and baths overlooking the sea.',
    amenitiesEn: ['Private terrace facing the Beagle Channel', 'Equipped kitchen', 'Underfloor heating', 'High-speed Wi-Fi', 'Fuegian barbecue grill'],
    locationEn: 'Barrio Alakalufes, Ushuaia, Tierra del Fuego',
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
  },
  'acc-punta-arenas-1': {
    nameEn: 'Historic Hotel Cabo de Hornos',
    typeLabelEn: 'Historic & Gastronomic Hotel',
    shortDescriptionEn: 'An emblematic hotel facing Plaza Muñoz Gamero, the centre of social and expedition life.',
    longDescriptionEn:
      'With direct views over the gardens of the Plaza de Armas and the statue of Ferdinand Magellan, this Magellanic classic combines neoclassical elegance with a restaurant specialising in fresh king crab and Magellanic lamb with calafate.',
    amenitiesEn: ['Southern buffet breakfast included', 'High-speed Wi-Fi', 'Farkas gastronomic restaurant', 'Antarctic expedition concierge'],
    locationEn: 'Plaza Muñoz Gamero 1025, Punta Arenas, Chile',
    demoNoteEn: 'Verified editorial listing, shown as an orientative editorial demo; not real-time availability.',
  },
  'acc-puerto-williams-1': {
    nameEn: 'Lakutaia Lodge & Sub-Antarctic Inn',
    typeLabelEn: 'Sub-Antarctic Expedition Eco-Lodge',
    shortDescriptionEn: 'The southernmost lodge in the world, a base of operations for exploring Navarino and Cape Horn.',
    longDescriptionEn:
      'Set on the shores of the Beagle Channel outside Puerto Williams, Lakutaia (“cormorant” in the Yagán language) offers the warm comfort of lenga wood, a polar library, a central fireplace and full logistical advice for the Dientes de Navarino circuit and zodiac sailings.',
    amenitiesEn: ['Full board with mountain packed lunches', 'Reading room and fireplace', 'Certified local mountain guides', 'Transfers from Zañartu airfield'],
    locationEn: 'Costanera Seno Lauta s/n, Puerto Williams, Navarino Island, Chile',
    demoNoteEn: 'Verified editorial listing, shown as an orientative editorial demo; not real-time availability.',
  },
  'acc-porvenir-1': {
    nameEn: 'Hotel Barlovento & Strait Cabins',
    typeLabelEn: 'Fuegian Inn & Cabins',
    shortDescriptionEn: 'Warm lodging on the Porvenir waterfront, with family-run service in the Croatian-Chilean tradition.',
    longDescriptionEn:
      'Rooms with central heating, views over the bay of Porvenir and advice on arranging land transfers and bookings at the king penguin reserve in Bahía Inútil.',
    amenitiesEn: ['Centralised heating', 'Homemade breakfast with rhubarb preserves', 'Parking for 4x4 vehicles', 'Wi-Fi'],
    locationEn: 'Costanera Bernardo O’Higgins 412, Porvenir, Tierra del Fuego, Chile',
    demoNoteEn: 'Verified editorial listing, shown as an orientative editorial demo; not real-time availability.',
  },
  'acc-karukinka-1': {
    nameEn: 'Vicuña Biological Refuge & WCS Camp',
    typeLabelEn: 'Rustic Conservation Refuge & Domes',
    shortDescriptionEn: 'Rustic, sustainable lodging run by the conservation foundation in the heart of pristine country.',
    longDescriptionEn:
      'Simple, respectful facilities in the Vicuña sector of Karukinka for scientists and low-impact hikers. It has a shared wood-fired kitchen, showers on a regulated schedule and camping sites with wooden platforms to preserve the peat soil.',
    amenitiesEn: ['Shared wood-fired kitchen', 'Raised camping platforms', 'Pure spring water', 'Introductory talks by park rangers'],
    locationEn: 'Vicuña sector, Karukinka Natural Park, Municipality of Timaukel, Chile',
    demoNoteEn: 'Verified editorial listing, shown as an orientative editorial demo; not real-time availability. Advance booking with WCS Chile is required.',
  },
};

export const ACTIVITY_EN: Record<string, { titleEn: string; categoryLabelEn: string; durationEn: string; bestSeasonEn: string; shortDescriptionEn: string; fullDescriptionEn: string; includedEn: string[]; whatToBringEn: string[]; demoNoteEn: string; indicativePriceEn: string }> = {
  'act-chalten-tres': {
    titleEn: 'Classic Trek to Laguna de los Tres and Fitz Roy',
    categoryLabelEn: 'Self-Guided Trekking',
    durationEn: '8 to 9 hours round trip (21 km)',
    bestSeasonEn: 'November to April',
    shortDescriptionEn: 'Patagonia’s summit walk: climb to the turquoise shore at the foot of Fitz Roy.',
    fullDescriptionEn:
      'The trail starts at the northern end of the town of El Chaltén. It crosses lenga forests and viewpoints over the Río de las Vueltas, passing Campamento Poincenot and Laguna Capri. The last kilometre is a climb of 400 m of elevation gain over glacial moraine, culminating at the imposing Laguna de los Tres, with the peak of Fitz Roy (3,405 m) rising like a cathedral of stone.',
    includedEn: ['Trail signposted by National Parks', 'Self-guided access with no entry fee', 'Pure spring water along the route'],
    whatToBringEn: ['Trekking footwear with good grip', 'Windproof, waterproof jacket', 'Thermal layers', 'Reusable bottle and food for the day', 'Walking poles recommended'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability. Trails depend on the day’s weather conditions.',
    indicativePriceEn: 'Free, open access (no park fee)',
  },
  'act-capillas-kayak': {
    titleEn: 'Sailing and Kayaking at the Marble Chapels',
    categoryLabelEn: 'Adventure & Sailing',
    durationEn: 'Two and a half hours',
    bestSeasonEn: 'November to April',
    shortDescriptionEn: 'Glide through the white marble caverns reflected in the turquoise-blue waters of Lake General Carrera.',
    fullDescriptionEn:
      'Aboard safe motorboats or paddling double kayaks with local guides, you skirt the limestone coast and venture beneath the vaults of the Marble Cathedral and Chapel. Sunlight penetrates the fissures, casting turquoise reflections on walls polished by millions of years of waves.',
    includedEn: ['Licensed local guide', 'Regulation life jacket', 'Wetsuit and spray skirt (kayak option)', 'Accident insurance'],
    whatToBringEn: ['Camera with a safety strap', 'Polarised sunglasses', 'Waterproof windbreaker', 'Change of clothes'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability. Sailing depends on the wind on the lake.',
    indicativePriceEn: '~35 - 55 USD',
  },
  'act-queulat-mirador': {
    titleEn: 'Ventisquero Colgante Viewpoint Trail',
    categoryLabelEn: 'Trekking & Glacier',
    durationEn: '3 to 4 hours (6.6 km round trip)',
    bestSeasonEn: 'November to April',
    shortDescriptionEn: 'A walk through the evergreen rainforest to the head-on viewpoint of the hanging glacier and its waterfalls.',
    fullDescriptionEn:
      'The trail crosses a suspension footbridge over the Río Ventisquero and enters a humid forest of coihues, tepas and colossal nalcas. After gaining height up wooden stairways, you reach a platform with a direct view of the tongue of ice suspended on the rocky ledge, from which waterfalls of more than 200 metres plunge with a roar of thunder.',
    includedEn: ['Trails waymarked by CONAF park rangers', 'Access to authorised viewpoints'],
    whatToBringEn: ['Waterproof boots (mud is frequent)', 'Waterproof windbreaker jacket', 'Water and a trekking pole'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
    indicativePriceEn: 'CONAF entry (~10 USD)',
  },
  'act-calafate-moreno': {
    titleEn: 'Boardwalks and Mini-Trekking on the Perito Moreno Glacier',
    categoryLabelEn: 'Glaciers and Ice',
    durationEn: 'Full day (approx. 6 to 8 hours)',
    bestSeasonEn: 'October to April',
    shortDescriptionEn: 'Walk with crampons over the ancient ice and stroll the boardwalks with panoramic views.',
    fullDescriptionEn:
      'After crossing the Brazo Rico of Lake Argentino by boat, mountain guides fit crampons for a safe crossing of almost two hours over crevasses, sinkholes and hypnotically blue lagoons. The activity includes free time on the 4 km boardwalk system to contemplate the colossal calvings.',
    includedEn: ['Certified mountain guides', 'Boat crossing over Brazo Rico', 'Crampons and approved helmet', 'Free time on the panoramic boardwalks'],
    whatToBringEn: ['Warm waterproof gloves', 'Sunglasses with high UV filter', 'SPF 50 sunscreen', 'Mid- or high-cut boots', 'Picnic lunch'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability. Advance booking with the park’s authorised concessionaires is required.',
    indicativePriceEn: '~140 - 220 USD (depending on operator and crampon option)',
  },
  'act-torres-base': {
    titleEn: 'Base Torres Viewpoint Trek',
    categoryLabelEn: 'High-Mountain Trekking',
    durationEn: '7 to 8 hours (19 km)',
    bestSeasonEn: 'November to March',
    shortDescriptionEn: 'Climb through the Ascencio River Valley to the base of the three legendary granite towers.',
    fullDescriptionEn:
      'The flagship excursion of Torres del Paine. It begins in the Laguna Amarga / Hotel Las Torres sector, climbs the slope of Monte Almirante Nieto with spectacular views over Lake Nordenskjöld, crosses a centuries-old lenga forest and culminates on the famous final rocky moraine, where the glacial lagoon guarded by the South, Central and North Towers is revealed.',
    includedEn: ['Route signposted by CONAF park rangers', 'Access to toilets and rest points at Refugio Chileno'],
    whatToBringEn: ['Mandatory advance entry ticket bought at pasesparques.cl', 'Waterproof technical clothing in 3 layers', 'Telescopic trekking poles', 'High-energy snacks and electrolytes', 'Sealed rubbish bag'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
    indicativePriceEn: 'CONAF entry (~35 USD) + local transfer',
  },
  'act-ushuaia-beagle': {
    titleEn: 'Beagle Channel Sailing and Martillo Island Penguin Colony',
    categoryLabelEn: 'Sailing & Southern Wildlife',
    durationEn: '5 to 6 hours',
    bestSeasonEn: 'November to March (penguin season)',
    shortDescriptionEn: 'Sail past the Lighthouse at the End of the World and watch Magellanic and gentoo penguins in their habitat.',
    fullDescriptionEn:
      'Sailing from Ushuaia’s tourist pier by catamaran, the trip skirts the bay towards the Les Éclaireurs Lighthouse, Bird Island and Sea Lion Island. It continues east along the Beagle Channel to Estancia Harberton and Martillo Island, where thousands of pairs of Magellanic penguins nest alongside a permanent colony of gentoo penguins.',
    includedEn: ['Guide interpreting marine wildlife and geography', 'On-board café with hot drinks', 'Respectful approach to the island’s coast'],
    whatToBringEn: ['Wool or fleece hat and tubular scarf', 'Warm thermal jacket with hood', 'Camera or binoculars'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability.',
    indicativePriceEn: '~75 - 120 USD',
  },
  'act-magdalena-ferry': {
    titleEn: 'Sailing to the Los Pingüinos Natural Monument (Magdalena Island)',
    categoryLabelEn: 'Sailing in the Strait & Penguins',
    durationEn: 'Four and a half hours (2 hours sailing + 1 hour on the island)',
    bestSeasonEn: 'November to March',
    shortDescriptionEn: 'Cross the Strait of Magellan by fast catamaran and walk among thousands of Magellanic penguins.',
    fullDescriptionEn:
      'Sailing from Muelle Prat or Laredo in Punta Arenas, you cross the waters of the legendary Strait of Magellan escorted by Commerson’s dolphins. On landing on Magdalena Island, you follow a guided 800-metre trail surrounded by nests to the historic 1902 lighthouse, enjoying endless views over the southern sea.',
    includedEn: ['Return sailing on a certified fast boat', 'Official CONAF entry to the Natural Monument', 'Bilingual marine wildlife guide'],
    whatToBringEn: ['Waterproof windbreaker jacket', 'Warm fleece hat', 'Sunglasses for the sea wind', 'Sturdy non-slip footwear'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability. Excursion subject to conditions in the Strait of Magellan.',
    indicativePriceEn: '~110 - 150 USD',
  },
  'act-pinguino-rey': {
    titleEn: 'Excursion to the King Penguin Natural Reserve (Bahía Inútil)',
    categoryLabelEn: 'Polar Wildlife Watching',
    durationEn: 'Full day (10 to 12 hours from Punta Arenas)',
    bestSeasonEn: 'October to April',
    shortDescriptionEn: 'Ferry crossing to Tierra del Fuego and observation of South America’s only king penguin colony.',
    fullDescriptionEn:
      'It begins with the ferry crossing of the Strait of Magellan to Porvenir. You visit the local museum and Laguna de los Cisnes with its stromatolites, then venture 115 km across the Fuegian steppe to the mouth of the Río Marazzi in Bahía Inútil. From purpose-built hides you watch the majestic king penguins feeding their chicks and moulting their plumage.',
    includedEn: ['Ferry crossing ticket over the Strait of Magellan', 'Land transport by minibus through Tierra del Fuego', 'Entry ticket to Parque Pingüino Rey'],
    whatToBringEn: ['Long-range binoculars', 'Camera with telephoto lens', 'Thermal windproof parka', 'Flask of hot water'],
    demoNoteEn: 'Verified editorial listing, shown as an orientative editorial demo; not real-time availability. Advance booking is required.',
    indicativePriceEn: '~95 - 140 USD',
  },
  'act-dientes-navarino-guided': {
    titleEn: 'Full Dientes de Navarino Traverse (Extreme South Expedition)',
    categoryLabelEn: 'Sub-Antarctic Expedition Trekking',
    durationEn: '5 days / 4 nights in an expedition tent (53 km)',
    bestSeasonEn: 'December to March',
    shortDescriptionEn: 'The southernmost trek on the planet, guided and self-sufficient, over glacial passes and pristine lagoons.',
    fullDescriptionEn:
      'A technical expedition to the end of the world. You climb from Puerto Williams to Cerro Bandera with a sublime panorama of the Beagle Channel, crossing Paso Primero, Laguna del Salto, Laguna Escondida and the feared Paso Virginia (860 m). You descend through peat bogs to Seno Grandi, facing the Drake Sea.',
    includedEn: ['UIAGM / ENAM qualified high-mountain guide', 'Four-season mountain tents for two people', 'Full freeze-dried food and trail rations', 'Iridium satellite phone for emergencies'],
    whatToBringEn: ['65-75 litre expedition backpack', 'Tested high-cut boots with Gore-Tex membrane', 'Down sleeping bag, comfort -7°C', 'Head torch with lithium batteries', 'Trekking poles'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability. Excellent physical fitness and previous mountain experience are required.',
    indicativePriceEn: '~650 - 950 USD (with a certified mountain guide and food)',
  },
  'act-omora-lupa': {
    titleEn: 'Biocultural “Tourism with a Hand Lens” Route in Omora Park',
    categoryLabelEn: 'Citizen Science & Nature',
    durationEn: '3 to 4 hours',
    bestSeasonEn: 'All year round (especially bright from October to April)',
    shortDescriptionEn: 'Discover the fascinating universe of moss and lichen forests, guided by biologists from the Antarctic centre.',
    fullDescriptionEn:
      'An interpretive walk along the riverside trails of the Río Róbalo. Equipped with high-magnification hand lenses provided by the scientists, travellers discover the tiny bryophyte jungles that absorb water and nutrients at the southern tip. It weaves in biocultural stories of the Yagán canoe families and their relationship with the birds of the sub-Antarctic forests.',
    includedEn: ['Scientific guide or environmental interpreter from Omora Park', 'Botanical hand lens for the walk', 'Entry to the stations of the International Centre'],
    whatToBringEn: ['Comfortable waterproof footwear', 'Warm layered clothing', 'Camera with macro mode'],
    demoNoteEn: 'Orientative editorial demo listing; not real availability. Suitable for all audiences and families.',
    indicativePriceEn: '~30 - 45 USD',
  },
};

export const ARTICLE_EN: Record<string, { titleEn: string; excerptEn: string; categoryEn: string; readTimeEn: string; authorRoleEn: string; contentEn: string[]; keyTipsEn: string[] }> = {
  'guia-capas-viento': {
    titleEn: 'The art of dressing in Patagonia: the three-layer system',
    excerptEn: 'The Patagonian wind does not forgive the unprepared. Discover how to combine technical fabrics to stay warm and breathable on any trail.',
    categoryEn: 'Gear & Advice',
    readTimeEn: '6 min read',
    authorRoleEn: 'UIAGM mountain guide and southern photographer',
    contentEn: [
      'In Patagonia it is often said that you can experience all four seasons within the space of two hours. A morning of radiant sunshine in El Chaltén can turn by midday into 80 km/h gusts with sleet, only to clear again by evening.',
      'The first-time traveller’s biggest mistake is packing a single thick, heavy coat. If you sweat during a moraine climb and stop at a windy viewpoint, the moisture will chill against your skin and cause rapid hypothermia. The universally proven solution is the three-layer system:',
      '1. First layer (moisture wicking): Thermal tops in merino wool or technical synthetic (polyester / Capilene). Never wear cotton; cotton retains sweat and takes hours to dry.',
      '2. Second layer (thermal insulation): A light fleece or a thin down or synthetic-fill jacket (PrimaLoft). Its job is to trap the warm air your body gives off.',
      '3. Third layer (outer protection): A quality waterproof, windproof membrane jacket (Gore-Tex or similar, with at least a 20,000 mm water column). The windproof shell is the most vital piece in your backpack.',
    ],
    keyTipsEn: [
      'Avoid cotton garments in every layer worn against the body',
      'Do not forget a tubular neck gaiter (buff) and light windproof gloves',
      'Lip balm and high-filter sunscreen: the wind and southern radiation dry out skin quickly',
      'Waterproof backpack cover: the wind can tear off poorly fitted covers',
    ],
  },
  'guia-cruce-frontera': {
    titleEn: 'Argentina–Chile border crossing: procedures, passes and customs rules',
    excerptEn: 'Everything you need to know to cross between El Calafate and Puerto Natales without bureaucratic mishaps or fines from Chile’s SAG.',
    categoryEn: 'Travel Logistics',
    readTimeEn: '5 min read',
    authorRoleEn: 'Specialist in Patagonian overland routes',
    contentEn: [
      'Travelling between the glaciers of Santa Cruz in Argentina and the spires of Torres del Paine in Chile means negotiating one of Patagonia’s busiest border crossings: the Paso Río Don Guillermo (Cancha Carrera) or Integración Austral pass.',
      'The immigration procedure takes place at two separate booths (exit from one country and entry into the other). Scheduled buses coordinate the waiting time, which usually runs from 45 minutes to 2 hours depending on the volume of vehicles.',
      'Strict attention to Chile’s SAG (Agricultural and Livestock Service)! Chile jealously protects its insular phytosanitary status. It is strictly forbidden to enter with fresh fruit, seeds, nuts without sealed industrial packaging, raw meats or homemade cured meats, honey, or untreated wooden handicrafts. Any product of animal or plant origin must be declared on the mandatory form. Failing to declare it carries heavy automatic fines.',
    ],
    keyTipsEn: [
      'Eat or discard all apples, sandwiches with fresh cold cuts or nuts before getting off the bus in Chile',
      'Carry a valid passport or Mercosur ID card in excellent condition',
      'Keep your immigration entry receipt intact (PDI in Chile) until you leave',
      'In winter, check the snow-chain situation for the tyres if you rent a car',
    ],
  },
  'guia-fauna-responsable': {
    titleEn: 'Encounters with Patagonian wildlife: ethical conduct and watching',
    excerptEn: 'Guanacos, endangered huemuls, condors and penguins. How to enjoy the wildlife without disturbing its fragile cycles.',
    categoryEn: 'Nature & Conservation',
    readTimeEn: '7 min read',
    authorRoleEn: 'Field biologist and southern conservationist',
    contentEn: [
      'The steppe and sub-Antarctic forests are home to species adapted to extreme cold and aridity. Among the herbivores, the guanaco dominates the pampas with its troops led by a whinnying male, while the elusive huemul — the Andean deer that is a symbol on Chile’s coat of arms — survives in a few protected populations in the forested valleys.',
      'In the coastal colonies of Tierra del Fuego and Seno Última Esperanza, Magellanic penguins dig their nests in the peat or among pebbles. To protect them, it is vital to respect the minimum distance of 3 metres and never stand between a penguin and the seashore, since its instinct when threatened is to return to the water to feed or flee.',
      'Drones are strictly prohibited in all National Parks in Argentina (APN) and Chile (CONAF) without a specific scientific permit. The buzz of their motors startles nesting birds and alters the behaviour of apex predators such as the puma.',
    ],
    keyTipsEn: [
      'Always keep to the official trails; trampling off-trail erodes the mossy soil',
      'Never feed red foxes or birds: it alters their diet and creates risky dependency',
      'Use a telephoto lens for your photos instead of physically approaching the animals',
      'Organic waste (such as banana or orange peel) does not break down in a cold climate: take it back with you',
    ],
  },
  'guia-estaciones-patagonia': {
    titleEn: 'The 4 Patagonian seasons: when to travel according to your goals',
    excerptEn: 'From the endless 17-hour days of summer to the autumn of red lengas and the white silence of the Andean winter.',
    categoryEn: 'Trip Planning',
    readTimeEn: '6 min read',
    authorRoleEn: 'Travel writer and expedition traveller',
    contentEn: [
      'Your choice of dates completely defines the travel experience in Patagonia. There is no single “best time”; instead, each season offers very contrasting benefits and challenges:',
      '• Summer (December to February): Peak trail activity, warmer temperatures (15°C to 24°C) and days with up to 17 hours of light. In return, it is the windiest season, with the highest refuge occupancy and the highest rates.',
      '• Autumn (March to May): Considered by many photographers and mountaineers to be the golden season. The wind drops notably, temperatures are cool but stable, and the lenga and ñirre forests turn ochre and flaming red.',
      '• Winter (June to August): The season for skiing and snow sports at Cerro Catedral (Bariloche), Chapelco (San Martín) and Cerro Castor (Ushuaia). On the Carretera Austral and in Torres del Paine, many services close because of ice on the roads.',
      '• Spring (September to November): Rushing meltwater in the waterfalls and lupins and wild orchids in flower. The penguins return to their nesting colonies.',
    ],
    keyTipsEn: [
      'If you want hiking with fewer crowds, plan for the second half of March or early April',
      'If you want to ski in the best powder snow on the continent, travel to Bariloche or Ushuaia between July and August',
      'In November the days are already long and hotel rates run 20% to 30% cheaper than in January',
    ],
  },
};
