import { geoMercator } from 'd3-geo';
import type { Dimensions } from './useDimensions';

// Longitude first. Island locations are from Gorman et al. (2014).
export const sites = [
  { name: 'Dream Island', point: [-64 - 13 / 60, -64 - 43 / 60] },
  { name: 'Torgersen Island', point: [-64 - 4 / 60, -64 - 46 / 60] },
  { name: 'Palmer Station', point: [-64 - 3.2 / 60, -64 - 46.45 / 60] },
  { name: 'Biscoe Island', point: [-63 - 46 / 60, -64 - 48 / 60] },
];

export function makeProjection({ width, height }: Dimensions) {
  const coordinates = sites.map((site) => site.point);
  return geoMercator()
    .fitExtent(
      [
        [width * 0.22, height * 0.19],
        [width * 0.78, height * 0.81],
      ],
      { type: 'MultiPoint', coordinates },
    )
    .clipExtent([
      [0, 0],
      [width, height],
    ]);
}
