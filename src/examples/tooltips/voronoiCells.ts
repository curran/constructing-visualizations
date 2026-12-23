import { representatives } from './sharedSites';
import { Delaunay } from 'd3-delaunay';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';
import { margin, xValue, yValue } from './config';

export function voronoiCells(
  data: PenguinRow[],
  { xScale, yScale }: Scales,
  width: number,
  height: number,
) {
  const { rows, indices } = representatives(data, xValue, yValue);
  const delaunay = Delaunay.from(
    rows,
    (d) => xScale(xValue(d)),
    (d) => yScale(yValue(d)),
  );
  const cells = delaunay.voronoi([
    margin.left,
    margin.top,
    width - margin.right,
    height - margin.bottom,
  ]);
  return {
    renderCell(index: number) {
      const site = indices.get(data[index]);
      return site === undefined ? null : cells.renderCell(site);
    },
  };
}
