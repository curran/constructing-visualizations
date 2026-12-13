import { geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import type { MultiPolygon } from 'geojson';
import type { Dimensions } from './useDimensions';
import { makeProjection, sites } from './projection';
import { renderLabel } from './renderLabel';

interface MapOptions {
  land: MultiPolygon;
  dimensions: Dimensions;
}

export function renderMap(node: SVGGElement, options: MapOptions) {
  const { land, dimensions } = options;
  const projection = makeProjection(dimensions);
  const path = geoPath(projection);
  const layer = select(node);

  layer.selectAll('path').data([land]).join('path')
    .attr('d', (shape) => path(shape))
    .attr('fill', '#d8d8d8')
    .attr('stroke', '#555')
    .attr('stroke-width', 0.6);

  const labels = layer
    .selectAll<SVGGElement, (typeof sites)[number]>('g')
    .data(sites, (site) => site.name)
    .join('g');

  labels.each(function (site, index) {
    const [longitude, latitude] = site.point;
    const position = projection([longitude, latitude]);
    if (position) renderLabel(this, site.name, position, index, dimensions);
  });
}
