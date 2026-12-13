import type { PenguinRow } from './PenguinRow';

const billLength = (row: PenguinRow) => row.bill_length_mm;
const billDepth = (row: PenguinRow) => row.bill_depth_mm;

export function hasBillMeasurements(row: PenguinRow) {
  return Number.isFinite(billLength(row)) && Number.isFinite(billDepth(row));
}
