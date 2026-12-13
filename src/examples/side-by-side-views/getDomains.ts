import { extent } from 'd3-array';
import type { PenguinRow } from './PenguinRow';

export interface Accessor {
  (row: PenguinRow): number;
}

export function getDomains(
  data: PenguinRow[] | null,
  xValue: Accessor,
  yValue: Accessor,
) {
  const valid = data?.filter(
    (d) => Number.isFinite(xValue(d)) && Number.isFinite(yValue(d)),
  );
  if (!valid?.length) return null;
  const [xMin, xMax] = extent(valid, xValue);
  const [yMin, yMax] = extent(valid, yValue);
  if (
    xMin === undefined ||
    xMax === undefined ||
    yMin === undefined ||
    yMax === undefined
  )
    return null;
  const padded = (min: number, max: number) => {
    const padding = (max - min) * 0.03 || Math.abs(min) * 0.03 || 1;
    return [min - padding, max + padding];
  };
  return { xDomain: padded(xMin, xMax), yDomain: padded(yMin, yMax) };
}
