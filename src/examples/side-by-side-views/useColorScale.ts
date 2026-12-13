import { useMemo } from 'react';
import { scaleOrdinal } from 'd3-scale';
import type { ScaleOrdinal } from 'd3-scale';
import type { PenguinRow } from './PenguinRow';
import { colorRange, colorValue } from './config';

export function useColorScale(
  data: PenguinRow[] | null,
): ScaleOrdinal<string, string> | null {
  return useMemo(() => {
    if (!data) return null;

    const domain = Array.from(new Set(data.map(colorValue)));

    return scaleOrdinal<string, string>().domain(domain).range(colorRange);
  }, [data]);
}
