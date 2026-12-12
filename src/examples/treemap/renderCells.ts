import { select } from 'd3-selection';
import { renderCellLabels, type Cell } from './renderCellLabels';

// A light tint of the region color keeps dark labels readable on every cell.
const cellOpacity = 0.45;

const formatPopulation = (value: number) =>
  Math.round(value).toLocaleString('en-US');

export function renderCells(
  layer: SVGGElement,
  root: Cell,
  color: (key: string) => string,
) {
  const group = select(layer);
  const leaves = root.leaves();
  const cells = group
    .selectAll<SVGRectElement, Cell>('rect')
    .data(leaves, (node) => node.data.id)
    .join('rect')
    .attr('x', (node) => node.x0)
    .attr('y', (node) => node.y0)
    .attr('width', (node) => node.x1 - node.x0)
    .attr('height', (node) => node.y1 - node.y0)
    .attr('fill', (node) => color(node.data.region))
    .attr('fill-opacity', cellOpacity);
  cells
    .selectAll('title')
    .data((node) => [
      node
        .ancestors()
        .reverse()
        .slice(1)
        .map((ancestor) => ancestor.data.name)
        .join(' / ') +
        ': ' +
        formatPopulation(node.value ?? 0),
    ])
    .join('title')
    .text((label) => label);
  renderCellLabels(group, root, leaves);
}
