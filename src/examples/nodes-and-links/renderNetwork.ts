import { select } from 'd3-selection';
import { links, nodes } from './network';

export function renderNetwork(group: SVGGElement) {
  const marks = select(group);

  marks
    .selectAll('line')
    .data(links)
    .join('line')
    .attr('stroke', 'black')
    .attr('stroke-width', 3)
    .attr('x1', (d) => d.source.x)
    .attr('y1', (d) => d.source.y)
    .attr('x2', (d) => d.target.x)
    .attr('y2', (d) => d.target.y);

  marks
    .selectAll('circle')
    .data(nodes)
    .join('circle')
    .attr('fill', 'black')
    .attr('r', 16)
    .attr('cx', (d) => d.x)
    .attr('cy', (d) => d.y);

  marks
    .selectAll('text')
    .data(nodes)
    .join('text')
    .attr('text-anchor', 'middle')
    .attr('font-size', 22)
    .attr('x', (d) => d.x)
    .attr('y', (d) => (d.label === 'above' ? d.y - 28 : d.y + 42))
    .text((d) => d.name);
}
