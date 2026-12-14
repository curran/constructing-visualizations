import { missingColor, tintAmount } from './config';
import { countyId, type CountyFeature } from './geo';
import { tint } from './tint';

export interface CountyFill {
  value: number | undefined;
  color: string;
  dimmed: string;
}

export function countyFills(
  features: CountyFeature[],
  lookup: Map<string, number>,
  color: (value: number) => string,
): CountyFill[] {
  return features.map((feature) => {
    const value = lookup.get(countyId(feature));
    if (value === undefined) {
      return { value, color: missingColor, dimmed: missingColor };
    }
    const base = color(value);
    return { value, color: base, dimmed: tint(base, tintAmount) };
  });
}
