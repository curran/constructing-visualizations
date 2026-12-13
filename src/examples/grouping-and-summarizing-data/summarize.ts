import { rollups } from 'd3-array';
import type { PenguinRow } from './PenguinRow';
import { hasBillMeasurements } from './measurements';

const species = (row: PenguinRow) => row.species;

function countRows(rows: PenguinRow[]) {
  const filteredData = rows.filter(hasBillMeasurements);
  return { total: rows.length, measured: filteredData.length };
}

export function summarize(data: PenguinRow[]) {
  return rollups(data, countRows, species);
}
