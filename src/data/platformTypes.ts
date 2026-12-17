import type { Language } from '../types';

export type LText = Record<Language, string>;
export type LList = Record<Language, string[]>;

export interface GuideFaq {
  question: LText;
  answer: LText;
}

/** Guía completa "todo en uno" de un destino: información, reservas y material. */
export interface DestinationGuide {
  /** Id del destino en patagoniaData (DESTINATIONS). */
  id: string;
  name: LText;
  country: 'Chile' | 'Argentina' | 'Chile / Argentina';
  intro: LText;
  /** Información útil: temporada, días, clima, permisos. */
  info: LList;
  /** Excursiones y tours con guía recomendados. */
  tours: LList;
  /** Dónde dormir por zonas y tipo de alojamiento (hoteles, cabañas, lodges). */
  stay: LList;
  /** Dónde comer por tipo de cocina y zona, sin inventar restaurantes concretos. */
  food: LList;
  /** Cómo moverse: vuelos, buses, balsas/transbordadores, coche, cruces. */
  transport: LList;
  /** Material y equipamiento recomendado para este destino. */
  gear: LList;
  faqs: GuideFaq[];
  /** Ids de otras guías de destino relacionadas. */
  related: string[];
}
