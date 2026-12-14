import { scaleSequential } from 'd3-scale';
import type { ColorScale } from './ColorScale';

export function sequentialScale(
  min: number,
  max: number,
  interpolate: (t: number) => string,
  steps: number,
): ColorScale {
  const color = scaleSequential(interpolate).domain([min, max]);
  const step = (max - min) / steps;
  const at = (i: number) => min + step * i;
  return {
    color,
    colors: Array.from({ length: steps }, (_, i) => color(at(i + 0.5))),
    thresholds: Array.from({ length: steps - 1 }, (_, i) => at(i + 1)),
  };
}
