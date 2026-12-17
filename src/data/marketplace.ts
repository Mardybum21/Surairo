import type { LList, LText } from './platformTypes';

/**
 * Modelo de datos del marketplace SURARIO (MVP, sin pagos en plataforma).
 * Preparado para crecer a Firestore/CRM cuando Joan lo autorice:
 * providers -> listings -> bookingRequests -> reviews.
 * Hoy solo contiene anuncios DEMO claramente marcados: ningún proveedor
 * real aparece como cliente hasta que exista acuerdo escrito.
 */
export type MarketplaceCategory =
  | 'guias' | 'tours' | 'alojamiento' | 'restaurantes' | 'balsas' | 'antartida';

export interface MarketplaceProvider {
  id: string;
  /** Nombre demo hasta que haya proveedores reales verificados. */
  name: LText;
  destinationId: string;
  languages: string[];
  verified: boolean;
  demo: boolean;
}

export interface MarketplaceReview {
  author: string;
  rating: number;
  text: LText;
  demo: boolean;
}

export interface MarketplaceListing {
  id: string;
  providerId: string;
  category: MarketplaceCategory;
  destinationId: string;
  title: LText;
  summary: LText;
  description: LText;
  includes: LList;
  duration: LText;
  group: LText;
  /** Precio orientativo en USD; nunca tarifa cerrada. */
  priceFromUsd: number;
  priceUnit: LText;
  rating: number;
  reviews: MarketplaceReview[];
  cancellation: LText;
  demo: boolean;
}

export interface BookingRequest {
  listingId: string;
  dateFrom: string;
  dateTo: string;
  people: number;
  name: string;
  email: string;
  message: string;
  gdprConsent: boolean;
  status: 'nueva' | 'enviada' | 'cerrada' | 'cancelada';
}

export const MARKETPLACE_CATEGORIES: { id: MarketplaceCategory; label: LText; commission: LText }[] = [
  { id: 'guias', label: { es: 'Guías locales', en: 'Local guides' }, commission: { es: '10–15 % por reserva cerrada', en: '10–15% per closed booking' } },
  { id: 'tours', label: { es: 'Tours y excursiones', en: 'Tours and excursions' }, commission: { es: '10–15 % por reserva cerrada', en: '10–15% per closed booking' } },
  { id: 'alojamiento', label: { es: 'Hoteles y cabañas', en: 'Hotels and cabins' }, commission: { es: '8–12 % por reserva cerrada', en: '8–12% per closed booking' } },
  { id: 'restaurantes', label: { es: 'Restaurantes', en: 'Restaurants' }, commission: { es: 'Cuota por reserva o 5–10 %', en: 'Per-booking fee or 5–10%' } },
  { id: 'balsas', label: { es: 'Balsas y transporte', en: 'Ferries and transport' }, commission: { es: '5–10 % por reserva cerrada', en: '5–10% per closed booking' } },
  { id: 'antartida', label: { es: 'Expediciones Antártida', en: 'Antarctica expeditions' }, commission: { es: 'Acuerdo por operador o por lead cualificado', en: 'Per-operator deal or qualified lead fee' } },
];

const demoReview = (rating: number): MarketplaceReview[] => [{
  author: 'Ejemplo',
  rating,
  demo: true,
  text: {
    es: 'Reseña de ejemplo: así se verán las opiniones verificadas de reservas originadas en SURARIO.',
    en: 'Sample review: this is how verified reviews from SURARIO bookings will look.',
  },
}];

const CANCEL: LText = {
  es: 'Política tipo del MVP: cancelación gratuita hasta 7 días antes; después, según condiciones del proveedor, confirmadas por escrito antes de pagar.',
  en: 'Sample MVP policy: free cancellation up to 7 days before; afterwards, per provider terms confirmed in writing before payment.',
};

type Seed = [string, MarketplaceCategory, string, string, string, number, string, string, number];
// id, categoría, destino, título es, título en, precio USD, unidad es, unidad en, valoración
const SEEDS: Seed[] = [
  ['guia-chalten-senderos', 'guias', 'el-chalten', 'Guía local de senderos en El Chaltén (ejemplo)', 'Local trail guide in El Chaltén (sample)', 90, 'por persona y día', 'per person per day', 4.9],
  ['tour-calafate-glaciar', 'tours', 'el-calafate', 'Excursión al glaciar Perito Moreno con guía (ejemplo)', 'Perito Moreno glacier tour with guide (sample)', 120, 'por persona', 'per person', 4.8],
  ['cabana-paine-vista', 'alojamiento', 'torres-del-paine', 'Cabaña con vista a las Torres (ejemplo)', 'Cabin with a Torres view (sample)', 140, 'por noche', 'per night', 4.9],
  ['hotel-natales-centro', 'alojamiento', 'puerto-natales', 'Hotel pequeño en el centro de Puerto Natales (ejemplo)', 'Small hotel in central Puerto Natales (sample)', 85, 'por noche', 'per night', 4.6],
  ['restaurante-ushuaia-centolla', 'restaurantes', 'ushuaia', 'Restaurante de centolla en Ushuaia (ejemplo)', 'King crab restaurant in Ushuaia (sample)', 45, 'por persona', 'per person', 4.7],
  ['tour-beagle-navegacion', 'tours', 'ushuaia', 'Navegación por el canal Beagle (ejemplo)', 'Beagle Channel sailing (sample)', 75, 'por persona', 'per person', 4.8],
  ['balsa-punta-arenas-porvenir', 'balsas', 'punta-arenas', 'Cruce en balsa Punta Arenas–Porvenir (ejemplo)', 'Punta Arenas–Porvenir ferry crossing (sample)', 25, 'por persona', 'per person', 4.5],
  ['guia-bariloche-lagos', 'guias', 'bariloche', 'Guía privado de lagos en Bariloche (ejemplo)', 'Private lakes guide in Bariloche (sample)', 110, 'por grupo', 'per group', 4.9],
  ['cabana-bolson-bosque', 'alojamiento', 'el-bolson', 'Cabaña en el bosque de El Bolsón (ejemplo)', 'Forest cabin in El Bolsón (sample)', 60, 'por noche', 'per night', 4.7],
  ['tour-chiloe-palafitos', 'tours', 'chiloe-archipielago', 'Ruta de palafitos e iglesias de Chiloé (ejemplo)', 'Chiloé stilt houses and churches route (sample)', 55, 'por persona', 'per person', 4.8],
  ['balsa-chacao-chiloe', 'balsas', 'chiloe-archipielago', 'Cruce del canal de Chacao a Chiloé (ejemplo)', 'Chacao Channel crossing to Chiloé (sample)', 15, 'por persona', 'per person', 4.4],
  ['restaurante-varas-mariscos', 'restaurantes', 'puerto-varas', 'Restaurante de mariscos en Puerto Varas (ejemplo)', 'Seafood restaurant in Puerto Varas (sample)', 35, 'por persona', 'per person', 4.6],
  ['tour-marmol-capillas', 'tours', 'capillas-de-marmol', 'Navegación a las Capillas de Mármol (ejemplo)', 'Marble Chapels boat trip (sample)', 50, 'por persona', 'per person', 4.9],
  ['guia-alerces-parque', 'guias', 'parque-los-alerces', 'Guía del Parque Nacional Los Alerces (ejemplo)', 'Los Alerces National Park guide (sample)', 80, 'por persona y día', 'per person per day', 4.8],
  ['hotel-san-martin-lago', 'alojamiento', 'san-martin-de-los-andes', 'Hostería junto al lago Lácar (ejemplo)', 'Inn by Lake Lácar (sample)', 95, 'por noche', 'per night', 4.6],
  ['tour-queulat-ventisquero', 'tours', 'parque-queulat', 'Excursión al ventisquero colgante del Queulat (ejemplo)', 'Queulat hanging glacier tour (sample)', 65, 'por persona', 'per person', 4.7],
  ['expedicion-antartida-peninsula', 'antartida', 'ushuaia', 'Expedición antártica a la península desde Ushuaia (ejemplo)', 'Antarctic Peninsula expedition from Ushuaia (sample)', 9500, 'por persona', 'per person', 5.0],
  ['tour-williams-dientes', 'tours', 'puerto-williams', 'Trekking guiado en isla Navarino (ejemplo)', 'Guided trekking on Navarino Island (sample)', 130, 'por persona y día', 'per person per day', 4.9],
];

export const MARKETPLACE_PROVIDERS: MarketplaceProvider[] = SEEDS.map(([id, , destinationId]) => ({
  id: `prov-${id}`,
  name: { es: 'Proveedor de ejemplo', en: 'Sample provider' },
  destinationId,
  languages: ['ES', 'EN'],
  verified: false,
  demo: true,
}));

export const MARKETPLACE_LISTINGS: MarketplaceListing[] = SEEDS.map(
  ([id, category, destinationId, titleEs, titleEn, price, unitEs, unitEn, rating]) => ({
    id,
    providerId: `prov-${id}`,
    category,
    destinationId,
    title: { es: titleEs, en: titleEn },
    summary: {
      es: 'Anuncio de demostración del marketplace: muestra cómo se verá un servicio real publicado por un proveedor local verificado.',
      en: 'Marketplace demo listing: it shows how a real service published by a verified local provider will look.',
    },
    description: {
      es: 'Este anuncio es un ejemplo para revisar el marketplace antes de captar proveedores reales. Cuando un proveedor se incorpore, aquí irán su descripción verificada, fotos con permiso, disponibilidad y condiciones exactas. ¿Quieres publicar un servicio así? Usa la página «Publica tu servicio».',
      en: 'This listing is a sample for reviewing the marketplace before real providers join. Once a provider is onboarded, this space will hold their verified description, permitted photos, availability and exact terms. Want to list a service like this? Use the “List your service” page.',
    },
    includes: {
      es: ['Confirmación por escrito antes de pagar', 'Contacto directo con el proveedor', 'Condiciones y cancelación claras'],
      en: ['Written confirmation before payment', 'Direct contact with the provider', 'Clear terms and cancellation'],
    },
    duration: { es: 'Según servicio, confirmado en la solicitud', en: 'Per service, confirmed in the request' },
    group: { es: 'Grupos pequeños, según proveedor', en: 'Small groups, per provider' },
    priceFromUsd: price,
    priceUnit: { es: unitEs, en: unitEn },
    rating,
    reviews: demoReview(rating),
    cancellation: CANCEL,
    demo: true,
  }),
);

export const marketplaceListing = (id: string) => MARKETPLACE_LISTINGS.find((l) => l.id === id);
export const listingsForDestination = (destinationId: string) =>
  MARKETPLACE_LISTINGS.filter((l) => l.destinationId === destinationId);

/** Destino preparado de las solicitudes: correo del proyecto. Sin credenciales en código. */
export const MARKETPLACE_INBOX = 'surairopatagonia@gmail.com';
