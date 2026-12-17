# SURARIO — Arquitectura "tot en un" (plataforma de viatge)

**Data:** 17 de desembre de 2026
**Estat:** branca `feat/plataforma-tot-en-un`, preview per a revisió de Joan. No és a producció.
**Visió de Joan:** en un sol lloc web, informació, reserves (guies/excursions, hotels, cabanes, restaurants, tours, creuaments de balsa) i compra de material (Amazon).

## Mapa de seccions

### Guies completes per destinació (15 destinacions × es/en)
Ruta: `/es/destinos/<id>` · `/en/destinations/<id>`
Puerto Varas, Chiloé, Parque Queulat, Capillas de Mármol, Bariloche, San Martín de los Andes, El Bolsón, Parque Los Alerces, El Calafate, El Chaltén, Torres del Paine, Puerto Natales, Ushuaia, Punta Arenas, Puerto Williams.

Cada guia té, en una sola pàgina amb àncores:
1. Informació útil (temporada, dies, clima, permisos)
2. Excursions i tours amb guia
3. Hotels, cabanes i lodges: on dormir per zones
4. Restaurants i on menjar per tipus de cuina i zona
5. Transport, balses i transbordadors
6. Material i equipament recomanat
7. Reserves (espais d'afiliat pendents d'ID)
8. FAQ amb JSON-LD, destinacions relacionades, enllaços a hubs i pilars Antàrtida

### Hubs transversals (es/en)
- **Reserves** `/es/reservas` · `/en/bookings` — tours i guies (Civitatis/GetYourGuide/TourRadar), hotels i cabanes, taula de balses i transbordadors (Chacao, Carretera Austral, Todos los Santos, Nahuel Huapi, Primera Angostura, Punta Arenas–Porvenir, Punta Arenas–Puerto Williams, Beagle), cotxes, vols, eSIM, expedicions antàrtiques i assegurança. Índex de guies per destinació.
- **Material i equipatge** `/es/material-y-equipaje` · `/en/gear-and-packing` — categories de compra (capes, calçat, motxilla, protecció), Amazon/assegurança/eSIM, taula Patagònia vs Antàrtida.
- **Planificador** `/es/planificador` · `/en/trip-planner` — pressupost orientatiu datat, temporada, ordre de reserva, itineraris i pilars de decisió.

### Navegació
Capçalera: Mapa · Destins · Antàrtida · Experiències · **Reserves · Material · Planificador** + CTA Planificador. Peu amb els tres hubs. El desplegable de destins enllaça a les guies completes.

## Monetització integrada (sense inventar res)
Sistema `src/data/affiliateSlots.ts`: 10 espais amb estat "pendent d'ID", àmbit (Patagònia/Antàrtida/ambdós) i què cal per activar-los. Mentre `partnerId` és null no hi ha cap enllaç extern; en activar-se, l'enllaç porta `rel="sponsored nofollow noopener"` i la reserva es tanca sempre al proveïdor. Transparència d'afiliats visible a cada guia i hub.

Espais: Civitatis, GetYourGuide, TourRadar, allotjament (Stay22/Booking), DiscoverCars, vols (Travelpayouts/Aviasales), Amazon, assegurança (Heymondo/SafetyWing, prèvia verificació escrita de cobertura antàrtica), eSIM (Airalo), operadors Antàrtida (Swan Hellenic, Oceanwide/TradeTracker, Expedition Advisory).

## Què necessita Joan per activar reserves reals
1. Registres gratuïts i passar els IDs/etiquetes: Civitatis, GetYourGuide, TourRadar RISE, Stay22 o Travelpayouts, DiscoverCars, Amazon Afiliados (tag), Airalo.
2. Sol·licituds Antàrtida: Swan Hellenic, Oceanwide via TradeTracker, Expedition Advisory; passar enllaços/IDs aprovats.
3. Assegurança: verificació escrita de cobertura d'evacuació antàrtica abans de recomanar Heymondo/SafetyWing.
4. Dades fiscals/gestor abans del primer cobrament rellevant (activitat econòmica a Espanya des del primer euro).
5. Diumenge: connectar Analytics i Search Console des del PC (guia ja preparada) per mesurar quines guies i hubs converteixen.

Amb els IDs, l'assistent omple `partnerId` + plantilla oficial a `affiliateSlots.ts`, revisa en preview i Joan aprova producció.

## Pendent de contingut (fase següent)
- Restaurants i allotjaments concrets per destinació (ara: zones i tipus, sense inventar negocis). Requereix selecció editorial o dades de Joan/proveïdors.
- Resta de destinacions del catàleg (31) amb guia completa, per ordre de demanda segons Search Console.
- Horaris i preus de balses actualitzats per operador quan hi hagi acords o dades verificades.
- Guia PDF de pagament i lead magnet (estructura ja documentada).
