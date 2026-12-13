import { geoMercator } from 'd3-geo';
import type { Dimensions } from './useDimensions';

// Longitude first. Island labels use interior points on SCAR land.
export const sites = [
  { name: 'Dream Island', point: [-64.222, -64.7268] },
  { name: 'Torgersen Island', point: [-64.075, -64.773] },
  { name: 'Palmer Station', point: [-64 - 3.2 / 60, -64 - 46.45 / 60] },
  { name: 'Biscoe Island', point: [-63.778, -64.812] },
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
