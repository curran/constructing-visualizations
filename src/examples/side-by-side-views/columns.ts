import type { PenguinRow } from './PenguinRow';

export interface NumericColumn {
  key: string;
  label: string;
  accessor: (row: PenguinRow) => number;
}

export const columns: NumericColumn[] = [
  {
    key: 'bill_length_mm',
    label: 'Bill Length (mm)',
    accessor: (row) => row.bill_length_mm,
  },
  {
    key: 'bill_depth_mm',
    label: 'Bill Depth (mm)',
    accessor: (row) => row.bill_depth_mm,
  },
  {
    key: 'flipper_length_mm',
    label: 'Flipper Length (mm)',
    accessor: (row) => row.flipper_length_mm,
  },
  {
    key: 'body_mass_g',
    label: 'Body Mass (g)',
    accessor: (row) => row.body_mass_g,
  },
];

export const defaultXKey = 'bill_length_mm';
export const defaultYKey = 'bill_depth_mm';

export function getColumn(key: string): NumericColumn {
  return columns.find((column) => column.key === key) ?? columns[0];
}

export function scatterAriaLabel(x: NumericColumn, y: NumericColumn) {
  return (
    `Scatter plot of Palmer Penguins with ${x.label} on the x axis ` +
    `and ${y.label} on the y axis`
  );
}
