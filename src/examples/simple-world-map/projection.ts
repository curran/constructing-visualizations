import { geoNaturalEarth1 } from 'd3-geo';
import type { Dimensions } from './useDimensions';

export const sites = [
  { name: 'Palmer Penguins', point: [-64 - 3 / 60, -64 - 46 / 60] },
];

export function makeProjection({ width, height }: Dimensions) {
  const padding = 8;
  return geoNaturalEarth1().fitExtent(
    [
      [padding, padding],
      [width - padding, height - padding],
    ],
    { type: 'Sphere' },
  );
}
