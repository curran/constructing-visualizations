import { stack, stackOffsetWiggle, stackOrderInsideOut } from 'd3-shape';
import type { Revenue } from './parseRevenue';

export const groupColors = new Map([
  ['Disc', '#25a9e0'],
  ['Tape', '#ff9f1c'],
  ['Vinyl', '#f15b83'],
  ['Other', '#b4a7d6'],
  ['Download', '#a57aff'],
  ['Streaming', '#39cf80'],
]);

export interface AnnualRevenue {
  year: number;
  values: Map<string, number>;
}

export function prepareMusic(rows: Revenue[]) {
  const annual = new Map<number, AnnualRevenue>();
  const groups = new Map<string, string>();
  for (const { year, format, group, revenue } of rows) {
    const row = annual.get(year) ?? { year, values: new Map<string, number>() };
    if (row.values.has(format)) throw new Error('Duplicate year and format');
    row.values.set(format, revenue);
    annual.set(year, row);
    groups.set(format, group);
  }
  const years = [...annual.values()].sort((a, b) => a.year - b.year);
  const formats = [...groups.keys()];
  if (years.some(({ values }) => values.size !== formats.length)) {
    throw new Error('Incomplete year and format grid');
  }
  const layers = stack<AnnualRevenue>()
    .keys(formats)
    .value((row, key) => row.values.get(key)!)
    .order(stackOrderInsideOut)
    .offset(stackOffsetWiggle)(years);
  const color = (format: string) =>
    groupColors.get(groups.get(format)!) ?? '#b4a7d6';
  return { years, formats, layers, color };
}

export type MusicModel = ReturnType<typeof prepareMusic>;
