import { representatives } from './sharedSites';
import { Delaunay } from 'd3-delaunay';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';
import { margin } from './config';

export interface Placement extends Scales {
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
}

export function voronoiCells(
  data: PenguinRow[],
  { xScale, yScale, xValue, yValue }: Placement,
  width: number,
  height: number,
) {
  const right = width - margin.right;
  const bottom = height - margin.bottom;
  if (right <= margin.left || bottom <= margin.top) return null;
  const { rows, indices } = representatives(data, xValue, yValue);
  const delaunay = Delaunay.from(
    rows,
    (d) => xScale(xValue(d)),
    (d) => yScale(yValue(d)),
  );
  const cells = delaunay.voronoi([margin.left, margin.top, right, bottom]);
  return {
    renderCell(index: number) {
      const site = indices.get(data[index]);
      return site === undefined ? null : cells.renderCell(site);
    },
  };
}
