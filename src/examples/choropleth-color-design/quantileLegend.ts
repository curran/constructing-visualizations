import type { Swatch } from './Scheme';

const dollars = (value: number) => '$' + String(value);

export function quantileLegend(
  colors: readonly string[],
  thresholds: number[],
): Swatch[] {
  if (thresholds.some((value) => !Number.isFinite(value))) return [];
  return colors.flatMap((color, i) => {
    const lower = thresholds[i - 1];
    const upper = thresholds[i];
    const isEmptyInterval = lower !== undefined && lower === upper;
    if (isEmptyInterval) return [];
    const label =
      lower === undefined
        ? '< ' + dollars(upper)
        : upper === undefined
          ? '≥ ' + dollars(lower)
          : dollars(lower) + ' to < ' + dollars(upper);
    return [{ color, label }];
  });
}
