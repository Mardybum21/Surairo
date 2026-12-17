import type { Language } from '../types';

/**
 * Espacios de afiliación preparados, SIN IDs inventados.
 *
 * Cada programa queda en estado "pendiente de ID" hasta que Joan se registre
 * y facilite el identificador real. Mientras `partnerId` sea null, la web
 * muestra el espacio como en preparación y NO enlaza a ninguna URL externa
 * falsa. Al rellenar el ID y la plantilla de URL oficial del programa, el
 * enlace se activa con rel="sponsored nofollow noopener" y la reserva se
 * cierra siempre en la web del proveedor.
 */
export type AffiliateSlotId =
  | 'getyourguide'
  | 'civitatis'
  | 'tourradar'
  | 'alojamiento'
  | 'amazon'
  | 'seguro'
  | 'esim'
  | 'coches'
  | 'vuelos'
  | 'operadores-antartida';

export interface AffiliateSlot {
  id: AffiliateSlotId;
  label: Record<Language, string>;
  purpose: Record<Language, string>;
  /** Dónde tiene sentido mostrar el espacio. */
  scope: 'patagonia' | 'antartida' | 'ambos';
  /** Qué necesita Joan para activarlo. */
  activation: Record<Language, string>;
  partnerId: string | null;
  /** Plantilla oficial del programa con {partnerId}; null hasta registrarse. */
  urlTemplate: string | null;
}

export const AFFILIATE_SLOTS: AffiliateSlot[] = [
  {
    id: 'civitatis',
    label: { es: 'Excursiones en español (Civitatis)', en: 'Spanish-language tours (Civitatis)' },
    purpose: {
      es: 'Excursiones y tours con guía en español en los destinos patagónicos.',
      en: 'Guided tours in Spanish across Patagonian destinations.',
    },
    scope: 'patagonia',
    activation: { es: 'Registro gratuito en Civitatis y pasar el ID de afiliado.', en: 'Free Civitatis registration and share the affiliate ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'getyourguide',
    label: { es: 'Excursiones y actividades (GetYourGuide)', en: 'Tours and activities (GetYourGuide)' },
    purpose: {
      es: 'Actividades en Ushuaia, El Calafate, Torres del Paine y Bariloche vía GetYourGuide.',
      en: 'Activities in Ushuaia, El Calafate, Torres del Paine and Bariloche via GetYourGuide.',
    },
    scope: 'ambos',
    activation: { es: 'Registro gratuito en GetYourGuide Partner y pasar el ID.', en: 'Free GetYourGuide Partner registration and share the ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'tourradar',
    label: { es: 'Tours de varios días (TourRadar)', en: 'Multi-day tours (TourRadar)' },
    purpose: {
      es: 'Circuitos organizados de varios días por la Patagonia para quien no quiere organizarse por su cuenta.',
      en: 'Organised multi-day Patagonia circuits for travellers who prefer not to self-organise.',
    },
    scope: 'patagonia',
    activation: { es: 'Registro en TourRadar RISE y pasar el ID.', en: 'TourRadar RISE registration and share the ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'alojamiento',
    label: { es: 'Hoteles, cabañas y lodges', en: 'Hotels, cabins and lodges' },
    purpose: {
      es: 'Hoteles, cabañas, hosterías y lodges de la Patagonia y Ushuaia vía Stay22 o Booking.',
      en: 'Hotels, cabins, inns and lodges in Patagonia and Ushuaia via Stay22 or Booking.',
    },
    scope: 'ambos',
    activation: { es: 'Alta en Stay22 o Travelpayouts/Booking y pasar el ID.', en: 'Sign up with Stay22 or Travelpayouts/Booking and share the ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'coches',
    label: { es: 'Alquiler de coches (DiscoverCars)', en: 'Car rental (DiscoverCars)' },
    purpose: {
      es: 'Coche de alquiler para la Ruta de los 7 Lagos, la Carretera Austral y el sur austral.',
      en: 'Rental cars for the Seven Lakes Route, the Carretera Austral and the far south.',
    },
    scope: 'patagonia',
    activation: { es: 'Registro gratuito en DiscoverCars y pasar el ID.', en: 'Free DiscoverCars registration and share the ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'vuelos',
    label: { es: 'Vuelos internos', en: 'Domestic flights' },
    purpose: {
      es: 'Vuelos a Ushuaia, El Calafate, Bariloche y Punta Arenas vía Travelpayouts/Aviasales.',
      en: 'Flights to Ushuaia, El Calafate, Bariloche and Punta Arenas via Travelpayouts/Aviasales.',
    },
    scope: 'ambos',
    activation: { es: 'Alta en Travelpayouts y pasar el marker/ID.', en: 'Travelpayouts sign-up and share the marker/ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'amazon',
    label: { es: 'Material y equipamiento (Amazon)', en: 'Gear and equipment (Amazon)' },
    purpose: {
      es: 'Capas térmicas, botas, mochilas y accesorios de expedición vía Amazon Associates.',
      en: 'Thermal layers, boots, backpacks and expedition accessories via Amazon Associates.',
    },
    scope: 'ambos',
    activation: { es: 'Alta en Amazon Afiliados y pasar la etiqueta (tag).', en: 'Amazon Associates sign-up and share the tag.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'seguro',
    label: { es: 'Seguro con evacuación', en: 'Insurance with evacuation' },
    purpose: {
      es: 'Seguro de viaje con evacuación médica para expediciones remotas. Solo se recomendará tras verificar por escrito la cobertura antártica.',
      en: 'Travel insurance with medical evacuation for remote expeditions. Only recommended after written verification of Antarctic cover.',
    },
    scope: 'ambos',
    activation: { es: 'Verificar cobertura antártica por escrito y alta en Heymondo/SafetyWing.', en: 'Verify Antarctic cover in writing, then Heymondo/SafetyWing sign-up.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'esim',
    label: { es: 'eSIM y conectividad', en: 'eSIM and connectivity' },
    purpose: {
      es: 'Datos móviles para Argentina y Chile durante la parte patagónica.',
      en: 'Mobile data for Argentina and Chile during the Patagonian leg.',
    },
    scope: 'ambos',
    activation: { es: 'Alta en Airalo/Travelpayouts y pasar el ID.', en: 'Airalo/Travelpayouts sign-up and share the ID.' },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'operadores-antartida',
    label: { es: 'Expediciones antárticas', en: 'Antarctic expeditions' },
    purpose: {
      es: 'Expediciones a la Antártida vía programas públicos de operador/agencia (Swan Hellenic, Oceanwide, Expedition Advisory).',
      en: 'Antarctica expeditions via public operator/agency programmes (Swan Hellenic, Oceanwide, Expedition Advisory).',
    },
    scope: 'antartida',
    activation: { es: 'Solicitud en Swan Hellenic, Oceanwide/TradeTracker y Expedition Advisory; pasar enlaces/IDs aprobados.', en: 'Apply to Swan Hellenic, Oceanwide/TradeTracker and Expedition Advisory; share approved links/IDs.' },
    partnerId: null,
    urlTemplate: null,
  },
];

export function affiliateUrl(slot: AffiliateSlot): string | null {
  if (!slot.partnerId || !slot.urlTemplate) return null;
  return slot.urlTemplate.replace('{partnerId}', encodeURIComponent(slot.partnerId));
}

export function affiliateSlot(id: AffiliateSlotId): AffiliateSlot {
  return AFFILIATE_SLOTS.find((slot) => slot.id === id) ?? AFFILIATE_SLOTS[0];
}
