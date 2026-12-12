import { select } from 'd3-selection';
import type { createNetwork, NetworkNode, NetworkLink } from './network';
import { renderNodeLabels } from './nodeLabels';

const nodeColor = '#000';
const linkColor = '#999';

export function renderNetwork(
  layer: SVGGElement,
  { nodes, links, radius, strokeWidth }: ReturnType<typeof createNetwork>,
) {
  const group = select(layer);
  const lines = group
    .selectAll<SVGLineElement, NetworkLink>('line')
    .data(links, (link) => link.source.id + '|' + link.target.id)
    .join('line')
    .attr('stroke', linkColor)
    .attr('stroke-opacity', 0.6)
    .attr('stroke-width', (link) => strokeWidth(link.scenes));
  lines
    .selectAll('title')
    .data((link) => [
      `${link.source.id} – ${link.target.id}: ${link.scenes} shared scenes`,
    ])
    .join('title')
    .text((text) => text);
  const circles = group
    .selectAll<SVGCircleElement, NetworkNode>('circle')
    .data(nodes, (node) => node.id)
    .join('circle')
    .attr('r', (node) => radius(node.scenes))
    .attr('fill', nodeColor);
  circles
    .selectAll('title')
    .data((node) => [node.id + ': ' + node.scenes + ' scenes'])
    .join('title')
    .text((text) => text);
  const placeLabels = renderNodeLabels(group, nodes, radius);

  return () => {
    lines
      .attr('x1', (link) => link.source.x)
      .attr('y1', (link) => link.source.y)
      .attr('x2', (link) => link.target.x)
      .attr('y2', (link) => link.target.y);
    circles.attr('cx', (node) => node.x).attr('cy', (node) => node.y);
    placeLabels();
  };
}
