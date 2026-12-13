import { mean } from 'd3-array';
import type { PenguinRow } from './PenguinRow';

import { integerFormat, oneDecimalFormat } from './formats';

export interface Measure {
  key: string;
  label: string;
  aggregate: (rows: PenguinRow[]) => number;
  format: (value: number) => string;
}

export const measures: Measure[] = [
  {
    key: 'count',
    label: 'Count',
    aggregate: (rows) => rows.length,
    format: (value) => integerFormat.format(value),
  },
  {
    key: 'mean_body_mass_g',
    label: 'Mean Body Mass (g)',
    aggregate: (rows) => mean(rows, (row) => row.body_mass_g) ?? 0,
    format: (value) => integerFormat.format(value),
  },
  {
    key: 'mean_flipper_length_mm',
    label: 'Mean Flipper Length (mm)',
    aggregate: (rows) => mean(rows, (row) => row.flipper_length_mm) ?? 0,
    format: (value) => oneDecimalFormat.format(value),
  },
  {
    key: 'mean_bill_length_mm',
    label: 'Mean Bill Length (mm)',
    aggregate: (rows) => mean(rows, (row) => row.bill_length_mm) ?? 0,
    format: (value) => oneDecimalFormat.format(value),
  },
];

export const defaultMeasureKey = 'count';

export function getMeasure(key: string): Measure {
  return measures.find((measure) => measure.key === key) ?? measures[0];
}
