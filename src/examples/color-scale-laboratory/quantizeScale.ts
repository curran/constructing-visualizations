import { scaleQuantize } from 'd3-scale';
import type { ColorScale } from './ColorScale';

export function quantizeScale(
  min: number,
  max: number,
  colors: string[],
): ColorScale {
  const color = scaleQuantize<string>().domain([min, max]).range(colors);
  const thresholds = color.thresholds();
  return { color, colors, thresholds };
}
