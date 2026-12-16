import { Delaunay } from 'd3-delaunay';

export interface Sample {
  x: number;
  y: number;
  date: string;
  series: string;
  value: number;
  color: string;
}

export function makeGrid(
  points: Sample[],
  width: number,
  height: number,
  size: number,
) {
  const valid = [width, height, size].every(
    (n) => Number.isFinite(n) && n > 0,
  );
  const columns = Math.ceil(width / size);
  const cells = new Map<number, Sample | null>();
  const delaunay = Delaunay.from(
    points,
    (point) => point.x,
    (point) => point.y,
  );
  const cellAt = (x: number, y: number) =>
    valid && x >= 0 && y >= 0 && x < width && y < height
      ? Math.floor(y / size) * columns + Math.floor(x / size)
      : null;
  const sampleIn = (key: number) => {
    if (cells.has(key)) return cells.get(key) ?? null;
    const col = key % columns;
    const row = Math.floor(key / columns);
    const cx = (col * size + Math.min(width, (col + 1) * size)) / 2;
    const cy = (row * size + Math.min(height, (row + 1) * size)) / 2;
    const best = points.length ? points[delaunay.find(cx, cy, 0)] : null;
    cells.set(key, best);
    return best;
  };
  return { cellAt, sampleIn };
}

export type Grid = ReturnType<typeof makeGrid>;
