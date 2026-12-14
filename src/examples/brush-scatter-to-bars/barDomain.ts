import { max } from 'd3-array';
import type { Measure } from './measures';
import type { PenguinRow } from './PenguinRow';
import { barYValue, type SpeciesDatum } from './speciesDatum';

type Column = 'body_mass_g' | 'flipper_length_mm' | 'bill_length_mm';

// The column each mean averages. Count has none.
const meanOf: Record<string, Column | undefined> = {
  mean_body_mass_g: 'body_mass_g',
  mean_flipper_length_mm: 'flipper_length_mm',
  mean_bill_length_mm: 'bill_length_mm',
};

// The tallest any bar can be, whatever the brush selects. A selection is
// part of a species, so its count is at most the species total. A mean is
// at most the largest value it averages, so the largest single
// measurement bounds the mean of every subset.
export function barDomainMax(
  rows: PenguinRow[] | null,
  total: SpeciesDatum[] | null,
  measure: Measure,
): number | undefined {
  const column = meanOf[measure.key];
  if (!column) return total ? max(total, barYValue) : undefined;
  return rows ? max(rows, (row) => row[column]) : undefined;
}
