// N47: examples 019 to 024 were split into publication-sized modules. These
// tests pin down behavior the split must not change, plus the accessibility
// roles chosen for static and interactive charts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const numeric = text => (text?.trim() ? Number(text) : NaN);
const data = csvParse(await read('public/datasets/palmer-penguins/penguins.csv'), row => ({
  ...row,
  bill_length_mm: numeric(row.bill_length_mm),
  bill_depth_mm: numeric(row.bill_depth_mm),
  flipper_length_mm: numeric(row.flipper_length_mm),
  body_mass_g: numeric(row.body_mass_g),
}));
const base = '../../src/examples/crossfiltered-histograms/';
const { histogramBins } = await import(base + 'bins.ts');
const { attributes, matches } = await import(base + 'config.ts');

test('bins come from the full data: finite counts, nice domains, stable boundaries', () => {
  const counts = {};
  for (const { key, value } of attributes) {
    const { baseline, domain } = histogramBins(data, value);
    counts[key] = [baseline.length, domain, baseline.reduce((n, bin) => n + bin.length, 0)];
  }
  assert.deepEqual(counts, {
    body_mass_g: [21, [2500, 6500], 342],
    bill_length_mm: [29, [32, 60], 342],
    bill_depth_mm: [19, [13, 22], 342],
    flipper_length_mm: [14, [170, 235], 342],
  });
});

test('missing values fail an active filter and pass when no filter is set', () => {
  const missing = data.find(row => !Number.isFinite(row.body_mass_g));
  assert.ok(matches(missing, {}));
  assert.ok(!matches(missing, { body_mass_g: [0, 10000] }));
});

test('intervals are closed and several filters intersect', () => {
  const count = filters => data.filter(row => matches(row, filters)).length;
  assert.equal(count({ body_mass_g: [3500, 4000] }), 99);
  assert.equal(count({ body_mass_g: [3500, 3500] }), 7);
  assert.equal(count({ body_mass_g: [4000, 4000] }), 5);
  assert.equal(count({ body_mass_g: [3500, 4000], bill_length_mm: [40, 45] }), 21);
  assert.equal(count({ body_mass_g: [3500, 4000], bill_length_mm: [43, 45] }), 2);
  assert.equal(count({}), data.length);
});

test('interactive charts are groups; static charts stay images', async () => {
  const roles = {
    'single-histogram/HistogramPlot.tsx': 'group',
    'basic-histogram/BasicHistogram.tsx': 'img',
    'small-multiples-histograms/Histogram.tsx': 'img',
    'histogram-with-brushing/HistogramPlot.tsx': 'group',
    'crossfiltered-histograms/HistogramPlot.tsx': 'group',
    'crossfiltering-records-table/HistogramPlot.tsx': 'group',
  };
  for (const [file, role] of Object.entries(roles)) {
    assert.match(await read('src/examples/' + file), new RegExp(`role="${role}"`), file);
  }
});

test('the three small-multiple and crossfilter layouts break at the same width', async () => {
  for (const file of ['small-multiples-histograms/SmallMultiplesHistograms.tsx', 'crossfiltered-histograms/CrossfilteredHistograms.tsx', 'crossfiltering-records-table/CrossfilteringRecordsTable.tsx']) {
    const source = await read('src/examples/' + file);
    assert.match(source, /sm:grid-cols-2/, file);
    assert.doesNotMatch(source, /lg:grid-cols-2/, file);
  }
});

test('example 024 passes its props explicitly and shows at most twenty rows', async () => {
  const main = await read('src/examples/crossfiltering-records-table/CrossfilteringRecordsTable.tsx');
  assert.match(main, /<RecordsTable filteredData=\{filteredData\} \/>/);
  assert.doesNotMatch(main, /\{\.\.\.\{/);
  const table = await read('src/examples/crossfiltering-records-table/RecordsTable.tsx');
  assert.match(table, /slice\(0, 20\)/);
  assert.match(table, /<tr key=\{row\.id\}/);
});
