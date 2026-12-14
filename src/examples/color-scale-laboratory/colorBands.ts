import type { ColorBand, ColorScale } from './ColorScale';

export function colorBands(
  { colors, thresholds }: ColorScale,
  domain: number[],
): ColorBand[] {
  const [min, max] = domain;
  const limits = [min, ...thresholds, max];
  return colors.map((color, i) => ({
    x0: limits[i],
    x1: limits[i + 1],
    color,
  }));
}
