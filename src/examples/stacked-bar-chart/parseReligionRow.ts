export interface ReligionRow {
  country: string;
  iso3: string;
  region: string;
  year: number;
  religion: string;
  pct_2010: number;
  pct_2020: number;
  status_2020?: string;
  raw_2020?: string;
  population_2010: number;
  population_2020: number;
  diversity_index: number;
}

const number = (value: string | undefined) =>
  value?.trim() ? Number(value) : NaN;

export function parseReligionRow(row: Record<string, string>): ReligionRow {
  return {
    country: row.country,
    iso3: row.iso3,
    region: row.region,
    year: number(row.year),
    religion: row.religion,
    pct_2010: number(row.pct_2010),
    ...(row.status_2020 && { status_2020: row.status_2020 }),
    ...(row.raw_2020 && { raw_2020: row.raw_2020 }),
    pct_2020:
      row.status_2020 && row.status_2020 !== 'reported'
        ? NaN
        : number(row.pct_2020),
    population_2010: number(row.population_2010),
    population_2020: number(row.population_2020),
    diversity_index: number(row.diversity_index),
  };
}
