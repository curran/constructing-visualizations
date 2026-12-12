import { select } from 'd3-selection';
import { countyId, type CountyFeature } from './geo';

export function renderCounties(
  layer: SVGGElement,
  features: CountyFeature[],
  path: (feature: CountyFeature) => string | null,
) {
  const counties = select(layer)
    .selectAll<SVGPathElement, CountyFeature>('path')
    .data(features, countyId)
    .join('path')
    .attr('d', path)
    .attr('fill', '#d0d0d0')
    .attr('stroke', 'black')
    .attr('stroke-width', 0.2)
    .on('pointerenter', function () {
      select(this).attr('fill', 'black');
    })
    .on('pointerleave', function () {
      select(this).attr('fill', '#d0d0d0');
    });
  counties
    .selectAll('title')
    .data((feature) => [countyId(feature)])
    .join('title')
    .text((id) => id);
}
