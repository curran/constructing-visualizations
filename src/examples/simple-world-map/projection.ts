import { geoEqualEarth } from 'd3-geo';
import type { Dimensions } from './useDimensions';

// A single point represents the study area near Anvers Island.
export const sites = [
  { name: 'Palmer Penguins', point: [-64 - 3 / 60, -64 - 46 / 60] },
];

export function makeProjection({ width, height }: Dimensions) {
  const padding = 8;
  return geoEqualEarth().fitExtent(
    [
      [padding, padding],
      [width - padding, height - padding],
    ],
    { type: 'Sphere' },
  );
}
