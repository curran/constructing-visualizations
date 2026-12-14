import { census, totalArea, bothSexes, totalLanguage } from './census.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';

export const language = (row: LanguageCensusRow) => row.language;
export const population = (row: LanguageCensusRow) => row.population;
export const rankedCensusSlice = { ...census, area: totalArea, sex: bothSexes };

export function selectRankedLanguages(
  rows: LanguageCensusRow[],
  selection = rankedCensusSlice,
) {
  const filteredData = rows.filter(
    (row) =>
      row.country === selection.country &&
      row.year === selection.year &&
      row.area === selection.area &&
      row.sex === selection.sex,
  );
  const counts = new Map<string, number>();
  for (const row of filteredData)
    counts.set(row.language, (counts.get(row.language) ?? 0) + 1);
  const repeated = [...counts]
    .filter(([, count]) => count > 1)
    .map(([name]) => name)
    .sort();
  const total =
    filteredData.find((row) => row.language === totalLanguage) ?? null;
  const firstByLanguage = new Map<string, LanguageCensusRow>();
  for (const row of filteredData) {
    if (!firstByLanguage.has(row.language))
      firstByLanguage.set(row.language, row);
  }
  const parts = [...firstByLanguage.values()].filter(
    (row) => row.language !== totalLanguage,
  );
  const missing = parts
    .filter((row) => !Number.isFinite(population(row)))
    .map(language)
    .sort();
  const languages = parts.filter((row) => Number.isFinite(population(row)));
  languages.sort(
    (a, b) =>
      population(b) - population(a) || language(a).localeCompare(language(b)),
  );
  return { languages, total, missing, repeated };
}
