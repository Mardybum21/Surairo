import type { DestinationGuide } from './platformTypes';
import { DESTINATION_GUIDES_NORTH } from './destinationGuidesNorth';
import { DESTINATION_GUIDES_SOUTH } from './destinationGuidesSouth';

export const DESTINATION_GUIDES: DestinationGuide[] = [
  ...DESTINATION_GUIDES_NORTH,
  ...DESTINATION_GUIDES_SOUTH,
];

export function destinationGuide(id: string): DestinationGuide | undefined {
  return DESTINATION_GUIDES.find((guide) => guide.id === id);
}
