import type { HierarchyPointNode } from 'd3-hierarchy';
import { select } from 'd3-selection';
import type { Row } from './useHierarchyDataset';
import { projectTree } from './projectTree';
import { drawLinks } from './treeLinks';
import { drawNodes } from './treeNodes';
import { drawLabels } from './treeLabels';

export function renderTree(
  layer: SVGGElement,
  root: HierarchyPointNode<Row>,
  radial: boolean,
  width: number,
  height: number,
) {
  const { x, y, curve } = projectTree(radial, width, height);
  const group = select(layer);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = !layer.childElementCount || reduced ? 0 : 450;
  drawLinks(group, root, curve, duration);
  drawNodes(group, root, { x, y }, duration);
  drawLabels(group, root, { x, y }, duration, radial);
}
