import type { Language } from '../types';

/**
 * Espacios de afiliación preparados, SIN IDs inventados.
 *
 * Cada programa queda en estado "pendiente de ID" hasta que Joan se registre
 * y facilite el identificador real. Mientras `partnerId` sea null, la web
 * muestra el espacio como en preparación y NO enlaza a ninguna URL externa
 * falsa. Al rellenar el ID y la plantilla de URL oficial del programa, el
 * enlace se activa con rel="sponsored nofollow noopener".
 */
export interface AffiliateSlot {
  id: 'getyourguide' | 'alojamiento' | 'amazon' | 'seguro' | 'esim';
  label: Record<Language, string>;
  purpose: Record<Language, string>;
  partnerId: string | null;
  /** Plantilla oficial del programa con {partnerId}; null hasta registrarse. */
  urlTemplate: string | null;
}

export const AFFILIATE_SLOTS: AffiliateSlot[] = [
  {
    id: 'getyourguide',
    label: { es: 'Excursiones y actividades', en: 'Tours and activities' },
    purpose: {
      es: 'Actividades en Ushuaia, El Calafate y Torres del Paine vía GetYourGuide.',
      en: 'Activities in Ushuaia, El Calafate and Torres del Paine via GetYourGuide.',
    },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'alojamiento',
    label: { es: 'Alojamiento', en: 'Accommodation' },
    purpose: {
      es: 'Hoteles y hosterías de la Patagonia y Ushuaia vía programa de alojamiento.',
      en: 'Hotels and inns in Patagonia and Ushuaia via an accommodation programme.',
    },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'amazon',
    label: { es: 'Equipaje y material', en: 'Gear and equipment' },
    purpose: {
      es: 'Capas, botas y accesorios de expedición vía Amazon Associates.',
      en: 'Layers, boots and expedition accessories via Amazon Associates.',
    },
    partnerId: null,
    urlTemplate: null,
  },
  {
    id: 'seguro',
    label: { es: 'Seguro con evacuación', en: 'Insurance with evacuation' },
    purpose: {
      es: 'Seguro de viaje con evacuación médica para expediciones remotas.',
      en: 'Travel insurance with medical evacuation for remote expeditions.',
    },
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
    partnerId: null,
    urlTemplate: null,
  },
];

export function affiliateUrl(slot: AffiliateSlot): string | null {
  if (!slot.partnerId || !slot.urlTemplate) return null;
  return slot.urlTemplate.replace('{partnerId}', encodeURIComponent(slot.partnerId));
}
