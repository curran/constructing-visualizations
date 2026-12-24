import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// These pure modules have type-only imports. Support Node versions before
// native TS loading using the course compiler.
async function example(name) {
  const url = new URL('../../../src/examples/' + name + '.ts', import.meta.url);
  try {
    return await import(url.href);
  } catch (error) {
    if (error.code !== 'ERR_UNKNOWN_FILE_EXTENSION') throw error;
    const { default: ts } = await import('typescript');
    const { outputText } = ts.transpileModule(readFileSync(url, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    return import('data:text/javascript,' + encodeURIComponent(outputText));
  }
}

// Both frozen numeric tables are unquoted. Fail if that assumption changes.
function table(path) {
  const csv = readFileSync('public/datasets/' + path, 'utf8').trim();
  assert.ok(!csv.includes('"'));
  const [header, ...lines] = csv.split(/\r?\n/);
  const keys = header.split(',');
  return lines.map(line => {
    const cells = line.split(',');
    assert.equal(cells.length, keys.length);
    return Object.fromEntries(keys.map((key, i) => [key, cells[i]]));
  });
}

const { parseMeasurement } = await example('brush-scatter-to-bars/parseMeasurement');
const { filterByBrush } = await example('brush-scatter-to-bars/brushPredicate');
const { matches, attributes } = await example('crossfiltered-histograms/config');
const birds = table('palmer-penguins/penguins.csv').map(row => {
  for (const { key } of attributes) row[key] = parseMeasurement(row[key]);
  return row;
});
const x = row => row.bill_length_mm;
const y = row => row.bill_depth_mm;
const brush = rect => filterByBrush(birds, rect, x, y);
const select = filters => birds.filter(row => matches(row, filters));

test('records, complete pairs and unique locations differ', () => {
  assert.equal(brush(null).length, 344);
  const pairs = brush({ x: [0, 100], y: [0, 100] });
  assert.equal(pairs.length, 342);
  assert.equal(new Set(pairs.map(r => x(r) + '/' + y(r))).size, 338);
  const twins = pairs.filter(r => x(r) === 37.9 && y(r) === 18.6);
  assert.deepEqual(twins.map(r => r.body_mass_g), [3150, 2925]);
});

test('exact bounds versus illustrative inward edges, independent of pixels', () => {
  assert.equal(brush({ x: [40, 50], y: [15, 19] }).length, 111);
  assert.equal(brush({ x: [40, 49.99], y: [15.01, 19] }).length, 99);
  const mass = { body_mass_g: [3500, 4000] };
  assert.equal(select(mass).length, 99);
  assert.equal(select({ body_mass_g: [3500, 3999] }).length, 94);
  assert.equal(select({ ...mass, bill_length_mm: [40, 45] }).length, 21);
  assert.equal(select({ ...mass, bill_length_mm: [43, 45] }).length, 2);
  assert.equal(birds.filter(r => r.body_mass_g >= 3400 && r.body_mass_g < 3600).length, 40);
});

test('a single missing measurement fails only its active test', () => {
  const row = { ...birds[0], bill_depth_mm: NaN };
  assert.equal(matches(row, { bill_length_mm: [30, 60] }), true);
  assert.equal(matches(row, { bill_depth_mm: [10, 30] }), false);
});

test('FRED retains the interior gap and missing endpoint', async () => {
  const { parseMacroRow } = await example('simple-line-chart/parseMacroRow');
  const rows = table('fred-macro/fred_macro.csv').map(parseMacroRow);
  assert.equal(rows.length, 313);
  const gaps = key => rows.filter(r => Number.isNaN(r[key])).map(r => r.date);
  assert.deepEqual(gaps('unemployment_rate'), ['2025-10-01']);
  assert.deepEqual(gaps('treasury_10y'), ['2026-01-01']);
});

for (const family of ['tooltips', 'vanilla-tooltips', 'scatter-plot-explorer']) {
  test(family + ' keeps coincident birds accessible but uses one representative per site', async () => {
    const { sharedSites, representatives } = await example(family + '/sharedSites');
    const rows = brush({ x: [0, 100], y: [0, 100] });
    const groups = sharedSites(rows, x, y);
    const sites = representatives(rows, x, y);
    assert.equal(groups.size, 338);
    assert.equal(sites.rows.length, 338);
    assert.equal(sites.indices.size, 338);
    const twins = groups.get('37.9, 18.6');
    assert.deepEqual(twins.map(row => row.body_mass_g), [3150, 2925]);
    const index = sites.indices.get(twins[0]);
    assert.equal(sites.rows[index], twins[0]);
    assert.equal(sites.indices.has(twins[1]), false);
  });
}
