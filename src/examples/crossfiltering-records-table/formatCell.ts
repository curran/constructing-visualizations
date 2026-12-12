import { attributes } from './config.ts';
import type { PenguinRow } from './PenguinRow';

type Column = keyof PenguinRow;
type Value = PenguinRow[Column];

export function columnLabel(key: Column) {
  return (
    attributes.find((a) => a.key === key)?.label ??
    key.charAt(0).toUpperCase() + key.slice(1)
  );
}

// Measurement headers sit right-aligned over their right-aligned numbers.
export function headerClass(key: Column) {
  return attributes.some((a) => a.key === key)
    ? 'p-1 text-right'
    : 'p-1 text-left';
}

export function cellClass(value: Value) {
  return typeof value === 'number' ? 'p-1 text-right tabular-nums' : 'p-1';
}

export function formatCell(column: Column, value: Value) {
  if (typeof value !== 'number') return value;
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('en-US', {
    minimumFractionDigits: column.startsWith('bill_') ? 1 : 0,
    maximumFractionDigits: 1,
  });
}
