import type { HierarchyCircularNode } from 'd3-hierarchy';
import type { PopulationNode } from './populationTypes.ts';

export type Circle = HierarchyCircularNode<PopulationNode>;

export interface Box {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export const labelHeight = 12;

export const labelGap = 1;

export const labelBox = (x: number, y: number, width: number): Box => ({
  x0: x - width / 2,
  x1: x + width / 2,
  y0: y - labelHeight / 2,
  y1: y + labelHeight / 2,
});

export const boxInside = (box: Box, circle: Circle) =>
  [box.x0, box.x1].every((x) =>
    [box.y0, box.y1].every(
      (y) => Math.hypot(x - circle.x, y - circle.y) <= circle.r,
    ),
  );

export function boxClears(box: Box, circle: Circle) {
  const dx = Math.max(box.x0 - circle.x, 0, circle.x - box.x1);
  const dy = Math.max(box.y0 - circle.y, 0, circle.y - box.y1);
  return Math.hypot(dx, dy) > circle.r + labelGap;
}
