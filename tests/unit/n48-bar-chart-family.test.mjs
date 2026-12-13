// N48: examples 026 to 029, 042 and 043 were split into publication-sized
// modules. These tests keep the files the book prints once from drifting
// apart, and keep the whole family inside the source budget.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { measure } from '../../scripts/source-metrics.mjs';

const root = new URL('../../src/examples/', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

const families = {
  'all six bar examples': [
    ['ranked-population-bar-chart', 'grouped-bar-chart',
      'stacked-bar-chart', 'normalized-stacked-bar-chart',
      'ranked-languages-by-census-population',
      'language-population-grouped-bars'],
    ['DataStatus.tsx', 'useDimensions.ts'],
  ],
  'Pew religion examples': [
    ['grouped-bar-chart', 'stacked-bar-chart',
      'normalized-stacked-bar-chart'],
    ['filterRows.ts', 'parseReligionRow.ts', 'useReligionDataset.ts'],
  ],
  'stacked bar examples': [
    ['stacked-bar-chart', 'normalized-stacked-bar-chart'],
    ['Legend.tsx', 'Marks.tsx', 'StackedBarPlot.tsx'],
  ],
  'language census examples': [
    ['ranked-languages-by-census-population',
      'language-population-grouped-bars'],
    ['census.ts', 'parseLanguageCensusRow.ts', 'useLanguageCensusDataset.ts'],
  ],
};

for (const [name, [directories, files]] of Object.entries(families)) {
  test(`${name} share byte-identical copies`, async () => {
    for (const file of files) {
      const [first, ...rest] = await Promise.all(
        directories.map(directory => read(`${directory}/${file}`)),
      );
      rest.forEach((source, index) =>
        assert.equal(source, first,
          `${directories[index + 1]}/${file} differs from ${directories[0]}`));
    }
  });
}

test('every bar example source file fits the publication budget', async () => {
  const over = [];
  for (const directory of families['all six bar examples'][0]) {
    for (const file of await readdir(new URL(directory + '/', root))) {
      if (!/\.tsx?$/.test(file)) continue;
      const [lines, width] = measure(await read(`${directory}/${file}`));
      if (lines > 50 || width > 80) over.push(`${directory}/${file}`);
    }
  }
  assert.deepEqual(over, []);
});
