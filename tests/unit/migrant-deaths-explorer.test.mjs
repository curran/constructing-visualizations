import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';
import * as timeFormat from 'd3-time-format';

const root = new URL('../../src/examples/migrant-deaths-explorer/', import.meta.url);

function load(name) {
  const source = readFileSync(new URL(name + '.ts', root), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  const require = (name) => {
    assert.equal(name, 'd3-time-format');
    return timeFormat;
  };
  vm.runInNewContext(outputText, { exports, require });
  return exports;
}

const { parseIncident } = load('parseIncident');
const { matchesDate, monthlyTotals } = load('dates');
const row = (date, total, coords) => ({
  'Reported Date': date,
  'Total Dead and Missing': total,
  'Location Coordinates': coords,
});
const january = Date.UTC(2019, 0, 1);
const february = Date.UTC(2019, 1, 1);
const march = Date.UTC(2019, 2, 1);

test('retains the raw row and parses UTC dates, counts and lon/lat', () => {
  const raw = row('January 01, 2019', '12', '35.2, -8.6');
  const incident = parseIncident(raw);
  assert.equal(incident.raw, raw);
  assert.equal(incident.date, january);
  assert.equal(incident.total, 12);
  assert.deepEqual(Array.from(incident.coordinates), [-8.6, 35.2]);
});

test('missing or invalid values never become a zero count or location', () => {
  const incident = parseIncident(row('February 29, 2019', '', ','));
  assert.equal(incident.date, null);
  assert.equal(incident.total, null);
  assert.equal(incident.coordinates, null);
  assert.equal(parseIncident(row('January 1, 2019', '0', '91, 120')).total, 0);
  assert.equal(parseIncident(row('January 1, 2019', '0', '91, 120')).coordinates, null);
});

test('bins include dated unlocated incidents and represent empty months', () => {
  const bins = monthlyTotals([
    parseIncident(row('January 01, 2019', '3', '')),
    parseIncident(row('March 01, 2019', '2', '1, 2')),
    parseIncident(row('unknown', '9', '1, 2')),
  ]);
  assert.deepEqual(Array.from(bins, (b) => [b.start, b.total]), [
    [january, 3], [february, 0], [march, 2],
  ]);
});

test('date filters are half-open and reset restores undated incidents', () => {
  assert.equal(matchesDate(january, [january, february]), true);
  assert.equal(matchesDate(february, [january, february]), false);
  assert.equal(matchesDate(null, [january, february]), false);
  assert.equal(matchesDate(null, null), true);
});

test('map and histogram each measure their own container', () => {
  for (const name of ['IncidentMap.tsx', 'TimeHistogram.tsx']) {
    const source = readFileSync(new URL(name, root), 'utf8');
    assert.match(source, /const \{ ref, dimensions \} = useDimensions\(\)/);
    assert.match(source, /<div ref=\{ref\}/);
  }
});
