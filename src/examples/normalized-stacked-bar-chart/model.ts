import { rollup } from 'd3-array';
import { stack, stackOffsetExpand } from 'd3-shape';
import type { ReligionRow } from './parseReligionRow.ts';
import { filterRows } from './filterRows.ts';

const country = (row: ReligionRow) => row.iso3;
const religion = (row: ReligionRow) => row.religion;
const population = (row: ReligionRow) => row.population_2020;
const share = (row: ReligionRow) => row.pct_2020;

export function religionPopulations(data: ReligionRow[]) {
  const filteredData = filterRows(data);
  const totals = rollup(filteredData, (rows) => population(rows[0]), country);
  const countries = [...totals]
    .sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b))
    .slice(0, 10)
    .map(([code]) => code);
  const keys = new Set(data.map(religion).filter(Boolean));
  const religionKeys = [...keys].sort();
  const counts = rollup(
    filteredData,
    (rows) => (population(rows[0]) * share(rows[0])) / 100,
    country,
    religion,
  );
  const layers = stack<string>()
    .keys(religionKeys)
    .value((group, key) => counts.get(group)?.get(key) ?? 0)
    .offset(stackOffsetExpand)(countries);
  const bars = layers.flatMap((layer) =>
    layer.map((point) => ({
      group: point.data,
      key: layer.key,
      low: point[0],
      high: point[1],
    })),
  );
  return { countries, religionKeys, bars };
}

export type Model = ReturnType<typeof religionPopulations>;
