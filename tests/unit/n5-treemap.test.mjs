// N5: 037 treemap reconciliation against docs/data-reviews/m49-population.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
import {
  buildTreemapModel, credit, observationYear, parsePopulation, populationByCode, rootLabel,
} from '../../src/examples/treemap/treemapModel.ts';

const read = path => readFile(new URL('../../' + path, import.meta.url), 'utf8');
const population = csvParse(await read('public/datasets/world-bank-population/world_bank_population.csv'), parsePopulation);
const hierarchy = csvParse(await read('public/datasets/un-m49/un_m49_hierarchy.csv'));
const model = buildTreemapModel(population, hierarchy);

const reviewedMissing = ['ALA', 'AIA', 'ATA', 'BES', 'BVT', 'IOT', 'CXR', 'CCK', 'COK', 'FLK', 'GUF', 'ATF', 'GLP',
  'GGY', 'HMD', 'VAT', 'JEY', 'MTQ', 'MYT', 'MSR', 'NIU', 'NFK', 'PCN', 'REU', 'BLM', 'SHN', 'SPM', 'SGS', 'SJM',
  'TWN', 'TKL', 'UMI', 'WLF', 'ESH'].sort();
const reviewedRegions = new Map([
  ['Africa', 1478961489], ['Americas', 1034627795], ['Asia', 4740398099], ['Europe', 739077966], ['Oceania', 45768939],
]);
const reviewedRoot = 8038834288;

test('uses the reviewed observation year and labels the root as matched coverage', () => {
  assert.equal(observationYear, 2023);
  assert.equal(rootLabel, 'Population of matched countries and areas, 2023');
  assert.match(credit, /WDI/);
  assert.match(credit, /M49/);
});

test('population snapshot has one positive observation per identifier in 2023', () => {
  const rows = population.filter(row => row.year === 2023);
  assert.equal(rows.length, 261);
  assert.equal(new Set(rows.map(row => row.iso_code)).size, 261);
  assert.equal(populationByCode(population, 2023).size, 261);
});

test('hierarchy has unique codes, resolved parents and unique ISO3 leaves', () => {
  const codes = new Set(hierarchy.map(row => row.m49_code));
  assert.equal(codes.size, 279);
  assert.ok(hierarchy.every(row => !row.parent_m49 || codes.has(row.parent_m49)));
  const leaves = hierarchy.filter(row => row.iso_alpha3);
  assert.equal(leaves.length, 249);
  assert.equal(new Set(leaves.map(row => row.iso_alpha3)).size, 249);
  const parents = new Set(hierarchy.map(row => row.parent_m49));
  assert.ok(leaves.every(row => !parents.has(row.m49_code)), 'ISO3 rows are leaves');
});

test('joins 215 leaves and lists the 34 reviewed missing leaves', () => {
  assert.equal(model.matchedLeaves, 215);
  assert.equal(model.root.leaves().length, 215);
  assert.deepEqual(model.missing, reviewedMissing);
});

test('reproduces the reviewed region and root totals exactly', () => {
  assert.deepEqual(new Map([...model.regionTotals].sort()), reviewedRegions);
  assert.equal(model.root.value, reviewedRoot);
  const regionSum = [...model.regionTotals.values()].reduce((a, b) => a + b, 0);
  assert.equal(regionSum, reviewedRoot);
  const childSum = (model.root.children ?? []).reduce((sum, child) => sum + (child.value ?? 0), 0);
  assert.equal(childSum, reviewedRoot);
});

test('every parent equals the sum of its children; every leaf is positive', () => {
  model.root.each(node => {
    if (node.children) {
      assert.equal(node.data.population, null);
      assert.equal(node.value, node.children.reduce((sum, child) => sum + (child.value ?? 0), 0), node.data.name);
    } else {
      assert.ok(node.data.population > 0, node.data.name);
      assert.equal(node.value, node.data.population);
    }
  });
});

test('missing leaves are absent, not zero, and no parent is empty', () => {
  const missing = new Set(model.missing);
  const leafCodes = new Set(hierarchy.filter(row => row.iso_alpha3).map(row => [row.m49_code, row.iso_alpha3]))
  const byCode = new Map([...leafCodes]);
  model.root.each(node => {
    assert.ok(!missing.has(byCode.get(node.data.id)), 'missing leaf drawn: ' + node.data.name);
    assert.ok((node.value ?? 0) > 0, 'empty node: ' + node.data.name);
  });
});

test('aggregates such as WLD never enter the tree', () => {
  const isoLeaves = new Set(hierarchy.filter(row => row.iso_alpha3).map(row => row.m49_code));
  for (const leaf of model.root.leaves()) assert.ok(isoLeaves.has(leaf.data.id));
  const names = new Set(model.root.leaves().map(leaf => leaf.data.name));
  assert.ok(!names.has('World'));
});

const synthetic = [
  { m49_code: '001', parent_m49: '', name: 'World', level: '1', region_name: '', iso_alpha3: '' },
  { m49_code: '100', parent_m49: '001', name: 'Region A', level: '2', region_name: '', iso_alpha3: '' },
  { m49_code: '110', parent_m49: '100', name: 'Sub A', level: '3', region_name: 'Region A', iso_alpha3: '' },
  { m49_code: '111', parent_m49: '110', name: 'X', level: '4', region_name: 'Region A', iso_alpha3: 'XXX' },
  { m49_code: '112', parent_m49: '110', name: 'Y', level: '4', region_name: 'Region A', iso_alpha3: 'YYY' },
  { m49_code: '113', parent_m49: '110', name: 'W', level: '4', region_name: 'Region A', iso_alpha3: 'WWW' },
  { m49_code: '200', parent_m49: '001', name: 'Region B', level: '2', region_name: '', iso_alpha3: '' },
  { m49_code: '210', parent_m49: '200', name: 'Z', level: '4', region_name: 'Region B', iso_alpha3: 'ZZZ' },
];
const observation = (iso_code, year, total_population) => parsePopulation({ iso_code, year: String(year), total_population });

test('synthetic: zero, blank and other-year observations are missing, and empty regions are pruned', () => {
  const result = buildTreemapModel([
    observation('XXX', 2023, '10'),
    observation('XXX', 2022, '999'),
    observation('YYY', 2023, '0'),
    observation('WWW', 2023, ''),
    observation('ZZZ', 2022, '5'),
    observation('WLD', 2023, '1000'),
  ], synthetic, 2023);
  assert.deepEqual(result.missing, ['WWW', 'YYY', 'ZZZ']);
  assert.equal(result.matchedLeaves, 1);
  assert.equal(result.root.value, 10);
  assert.deepEqual(result.root.children.map(child => child.data.name), ['Region A']);
  assert.deepEqual([...result.regionTotals], [['Region A', 10]]);
});

test('synthetic: the year parameter selects observations and totals still reconcile', () => {
  const rows = [observation('XXX', 2022, '7'), observation('ZZZ', 2022, '5'), observation('XXX', 2023, '10')];
  const result = buildTreemapModel(rows, synthetic, 2022);
  assert.equal(result.root.value, 12);
  assert.deepEqual(result.missing, ['WWW', 'YYY']);
  assert.equal([...result.regionTotals.values()].reduce((a, b) => a + b, 0), result.root.value);
});

test('parsePopulation keeps blanks as NaN, never zero', () => {
  const row = parsePopulation({ iso_code: 'AAA', year: '2023', total_population: ' ' });
  assert.ok(Number.isNaN(row.total_population));
  assert.ok(Number.isNaN(row.median_age));
});

test('manifest lists exactly the files 037 loads and no Penguins loader remains', async () => {
  const manifest = JSON.parse(await read('src/examples/treemap/datasets.json'));
  assert.deepEqual(manifest, ['datasets/world-bank-population/world_bank_population.csv', 'datasets/un-m49/un_m49_hierarchy.csv']);
  const files = await readdir(new URL('../../src/examples/treemap/', import.meta.url));
  assert.ok(!files.includes('usePenguinsDataset.ts'));
  for (const file of files.filter(name => /\.tsx?$/.test(name))) {
    assert.doesNotMatch(await read('src/examples/treemap/' + file), /penguin/i, file);
  }
});

test('the component uses the shared year and label instead of a hard-coded 2024', async () => {
  const source = await read('src/examples/treemap/Treemap.tsx');
  assert.doesNotMatch(source, /2024/);
  assert.match(source, /rootLabel/);
  assert.doesNotMatch(source, /\?\? 0\) : 0/);
});
