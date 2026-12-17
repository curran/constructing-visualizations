import {
  cluster,
  stratify,
  type HierarchyNode,
  type HierarchyPointNode,
} from 'd3-hierarchy';
import type { Row } from './parseRow.ts';
export { parseRow } from './parseRow.ts';
export type { Row } from './parseRow.ts';

export const code = (row: Row) => row.m49_code;
const parentCode = (row: Row) => row.parent_m49 || null;

export function buildHierarchy(rows: Row[]): HierarchyNode<Row> {
  return stratify<Row>()
    .id(code)
    .parentId(parentCode)(rows)
    .sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export const leafSpacing = 14;
export const minLabelSpacing = 13;
export const labelWidth = 220;

export function layoutDendrogram(
  root: HierarchyNode<Row>,
  depthExtent: number,
  breadthExtent: number,
): HierarchyPointNode<Row> {
  return cluster<Row>().size([breadthExtent, depthExtent])(root.copy());
}

export const contentHeight = (leafCount: number, viewportHeight: number) =>
  Math.max(viewportHeight, leafCount * leafSpacing);

export const ancestry = (node: HierarchyNode<Row>) =>
  node
    .ancestors()
    .reverse()
    .map((ancestor) => ancestor.data.name)
    .join(' / ') +
  (node.data.iso_alpha3 ? ' (' + node.data.iso_alpha3 + ')' : '');
