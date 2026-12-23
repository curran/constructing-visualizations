import type { PenguinRow } from './PenguinRow';

export type Interval = [number, number];
export const attributes = [
  {
    key: 'body_mass_g',
    label: 'Body Mass (g)',
    value: (r: PenguinRow) => r.body_mass_g,
  },
  {
    key: 'bill_length_mm',
    label: 'Bill Length (mm)',
    value: (r: PenguinRow) => r.bill_length_mm,
  },
  {
    key: 'bill_depth_mm',
    label: 'Bill Depth (mm)',
    value: (r: PenguinRow) => r.bill_depth_mm,
  },
  {
    key: 'flipper_length_mm',
    label: 'Flipper Length (mm)',
    value: (r: PenguinRow) => r.flipper_length_mm,
  },
] as const;
export type Key = (typeof attributes)[number]['key'];
export type Filters = Partial<Record<Key, Interval>>;
export function matches(row: PenguinRow, filters: Filters) {
  return attributes.every(({ key, value }) => {
    const range = filters[key];
    if (!range) return true;
    const n = value(row);
    return Number.isFinite(n) && n >= range[0] && n <= range[1];
  });
}
