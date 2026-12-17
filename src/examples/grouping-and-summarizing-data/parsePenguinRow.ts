import type { PenguinRow } from './PenguinRow';
import { parseMeasurement } from './parseMeasurement';

export function parsePenguinRow(
  rawRow: Record<string, string | undefined>,
  index: number,
): PenguinRow {
  return {
    id: index,
    species: rawRow.species ?? '',
    island: rawRow.island ?? '',
    bill_length_mm: parseMeasurement(rawRow.bill_length_mm),
    bill_depth_mm: parseMeasurement(rawRow.bill_depth_mm),
    flipper_length_mm: parseMeasurement(rawRow.flipper_length_mm),
    body_mass_g: parseMeasurement(rawRow.body_mass_g),
    sex: rawRow.sex ?? '',
    year: rawRow.year ?? '',
  };
}
