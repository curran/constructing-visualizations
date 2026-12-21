import { geoCentroid, geoOrthographic } from 'd3-geo';
import type { Dimensions } from './useDimensions';

export const sites = [
  { name: 'Dream Island', point: [-64.222, -64.7268] },
  { name: 'Torgersen Island', point: [-64.075, -64.773] },
  { name: 'Palmer Station', point: [-64 - 3.2 / 60, -64 - 46.45 / 60] },
  { name: 'Biscoe Island', point: [-63.778, -64.812] },
];

export function makeProjection({ width, height }: Dimensions) {
  const studyArea = {
    type: 'MultiPoint' as const,
    coordinates: sites.map((site) => site.point),
  };
  const [longitude, latitude] = geoCentroid(studyArea);
  return geoOrthographic()
    .rotate([-longitude, -latitude])
    .fitExtent(
      [
        [width * 0.22, height * 0.19],
        [width * 0.78, height * 0.81],
      ],
      studyArea,
    )
    .clipExtent([
      [0, 0],
      [width, height],
    ]);
}
