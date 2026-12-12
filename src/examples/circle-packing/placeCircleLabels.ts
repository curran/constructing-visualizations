import { boxInside, labelBox, type Circle } from './labelGeometry.ts';
import { regionLabelY } from './regionLabelY.ts';

export interface LabelPlacement {
  node: Circle;
  y: number;
}

// Places region (depth 1) and leaf labels; omits labels without room.
// The first node is the packed root, whose center is half the frame.
export function placeCircleLabels(
  nodes: Circle[],
  textWidth: (node: Circle) => number,
): LabelPlacement[] {
  const [frame] = nodes;
  const regions = nodes.filter((node) => node.depth === 1);
  const placements: LabelPlacement[] = [];
  for (const node of nodes) {
    const isRegion = node.depth === 1;
    if (!isRegion && (node.depth === 0 || node.children)) continue;
    const width = textWidth(node);
    const fitsLeaf = boxInside(labelBox(node.x, node.y, width), node);
    const y = isRegion
      ? regionLabelY(node, width, regions, frame)
      : fitsLeaf
        ? node.y
        : null;
    if (y !== null) placements.push({ node, y });
  }
  return placements;
}
