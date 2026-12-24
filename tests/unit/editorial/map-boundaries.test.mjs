import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFileSync } from 'node:fs';

function helpers(file) {
  const source = readFileSync('src/examples/' + file + '.ts', 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const api = {};
  new Function('exports', js)(api);
  return api;
}

test('adjacent windows share no boundary incidents', () => {
  const { matchesDate } = helpers('migrant-deaths-explorer/dates');
  const [jan, feb, mar] = [0, 1, 2].map(m => Date.UTC(2019, m));
  assert.equal(matchesDate(feb, [jan, feb]), false);
  assert.equal(matchesDate(feb, [feb, mar]), true);
  assert.equal(matchesDate(null, [feb, mar]), false);
  assert.equal(matchesDate(null, null), true);
});

test('income lookup preserves leading zeros and drops invalid values', () => {
  const { incomeLookup } = helpers('county-choropleth/incomeLookup');
  const rows = [{ GEOID: '1001', median_household_income: 65000 },
    { GEOID: '01003', median_household_income: NaN }];
  assert.deepEqual([...incomeLookup(rows)], [['01001', 65000]]);
});

test('inclusive UTC date controls use the same half-open day boundaries', () => {
  const { dateInputRange, matchesDate } = helpers('migrant-deaths-explorer/dates');
  const before = Date.UTC(2019, 0, 31);
  const [first, through, after] = [1, 2, 3].map(day => Date.UTC(2019, 1, day));
  const range = dateInputRange('2019-02-01', '2019-02-02');
  assert.deepEqual(range, [first, after]);
  assert.equal(matchesDate(before, range), false);
  assert.equal(matchesDate(first, range), true);
  assert.equal(matchesDate(through, range), true);
  assert.equal(matchesDate(after, range), false);
  assert.deepEqual(dateInputRange('2019-02-01', '2019-02-01'), [first, through]);
  assert.equal(dateInputRange('2019-02-02', '2019-02-01'), null);
  assert.equal(dateInputRange('', '2019-02-01'), null);
  assert.equal(dateInputRange(null, '2019-02-01'), null);
  assert.equal(dateInputRange('2019-02-30', '2019-03-03'), null);
  assert.equal(dateInputRange('2019-02-01T12:00:00', '2019-03-03'), null);
});
