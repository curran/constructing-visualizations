import { useMemo } from 'react';
import { rollup } from 'd3-array';
import type { PenguinRow } from './PenguinRow';
import type { SpeciesDatum } from './speciesDatum';
import type { Measure } from './measures';

export function useAggregatedData(
  data: PenguinRow[] | null,
  measure: Measure,
): SpeciesDatum[] | null {
  return useMemo(() => {
    if (!data) return null;

    const grouped = rollup(
      data,
      (rows) => measure.aggregate(rows),
      (row) => row.species,
    );

    return Array.from(grouped, ([species, value]) => ({ species, value }));
  }, [data, measure]);
}
