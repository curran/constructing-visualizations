import type { HierarchyRectangularNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import type { TreemapNode } from './treemapModel';

export type Cell = HierarchyRectangularNode<TreemapNode>;
type Group = Selection<SVGGElement, unknown, null, undefined>;

const ink = '#111';
const regionFontSize = 14;
const countryFontSize = 12;

// Approximate text width as 0.6 em per character, plus 8 px of inset.
const fits = (node: Cell, fontSize: number) =>
  node.x1 - node.x0 > node.data.name.length * fontSize * 0.6 + 8 &&
  node.y1 - node.y0 > fontSize + 6;

export function renderCellLabels(group: Group, root: Cell, leaves: Cell[]) {
  group
    .selectAll<SVGTextElement, Cell>('text.region')
    .data(
      (root.children ?? []).filter((node) => fits(node, regionFontSize)),
      (node) => node.data.id,
    )
    .join('text')
    .attr('class', 'region')
    .attr('x', (node) => node.x0 + 4)
    .attr('y', (node) => node.y0 + 17)
    .attr('font-size', regionFontSize)
    .attr('font-weight', 'bold')
    .attr('fill', ink)
    .text((node) => node.data.name);
  group
    .selectAll<SVGTextElement, Cell>('text.country')
    .data(
      leaves.filter((node) => fits(node, countryFontSize)),
      (node) => node.data.id,
    )
    .join('text')
    .attr('class', 'country')
    .attr('x', (node) => node.x0 + 4)
    .attr('y', (node) => node.y0 + 14)
    .attr('font-size', countryFontSize)
    .attr('fill', ink)
    .attr('pointer-events', 'none')
    .text((node) => node.data.name);
}
