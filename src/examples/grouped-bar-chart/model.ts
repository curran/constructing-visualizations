import { rollup } from 'd3-array';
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
  const cells = countries.flatMap((group) =>
    religionKeys.map((key) => ({
      group,
      key,
      count: counts.get(group)?.get(key),
    })),
  );
  // An absent lookup cannot establish a measured zero.
  const bars = cells.flatMap(({ group, key, count }) =>
    count === undefined ? [] : [{ group, key, low: 0, high: count }],
  );
  const missing = cells.filter(({ count }) => count === undefined);
  return { countries, religionKeys, bars, missing };
}
export type Model = ReturnType<typeof religionPopulations>;
