import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import * as d3Geo from 'd3-geo';
import * as d3TimeFormat from 'd3-time-format';
// Node does not resolve this package's extensionless ESM index as Vite does.
// Use the very same implementation that the index re-exports for bundlers.
import geoAlbersUsaTerritories from 'd3-composite-projections/src/albersUsaTerritories.js';

const deps = {
  'd3-geo': d3Geo,
  'd3-time-format': d3TimeFormat,
  'd3-composite-projections': { geoAlbersUsaTerritories },
};

function load(example, file) {
  const url = new URL(`../../src/examples/${example}/${file}.ts`, import.meta.url);
  const source = readFileSync(url, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  const require = (name) => {
    assert.ok(Object.hasOwn(deps, name), name);
    return deps[name];
  };
  vm.runInNewContext(outputText, { exports, require });
  return exports;
}

for (const example of ['simple-line-chart', 'multi-line-chart', 'quantized-voronoi-tooltip']) {
  test(`${example} accepts true calendar dates at UTC midnight and sorts them`, () => {
    const { date, datedRows } = load(example, 'datedRows');
    const first = { date: '2020-02-29' };
    const second = { date: '2020-03-01' };
    assert.equal(+date(first), Date.UTC(2020, 1, 29));
    assert.ok(Number.isNaN(+date({ date: '2019-02-29' })));
    assert.ok(Number.isNaN(+date({ date: '2020-3-1' })));
    assert.ok(Number.isNaN(+date({ date: '2020-03-01T00:00:00Z' })));
    assert.deepEqual(datedRows([second, { date: 'bad' }, first]), [first, second]);
    assert.equal(datedRows(null), null);
  });
}

test('Palmer study area faces the viewer on a locally fitted orthographic globe', () => {
  const { makeProjection, sites } = load('palmer-penguins-islands', 'projection');
  const projection = makeProjection({ width: 800, height: 500 });
  const [lon, lat] = d3Geo.geoCentroid({
    type: 'MultiPoint', coordinates: sites.map((site) => site.point),
  });
  const [rx, ry] = projection.rotate();
  assert.ok(Math.abs(rx + lon) < 1e-6 && Math.abs(ry + lat) < 1e-6);
  for (const { point } of sites) {
    const [x, y] = projection(point);
    assert.ok(x >= 800 * .22 - .01 && x <= 800 * .78 + .01);
    assert.ok(y >= 500 * .19 - .01 && y <= 500 * .81 + .01);
  }
});

for (const example of ['simple-county-map', 'county-choropleth', 'color-scale-laboratory']) {
  test(`${example} renders a Puerto Rico geometry in the composite map`, () => {
    const { makePath } = load(example, 'projection');
    const puertoRico = {
      type: 'Feature', properties: {}, geometry: {
        type: 'Polygon', coordinates: [[[-66.2, 18.4], [-66.1, 18.4], [-66.1, 18.3], [-66.2, 18.3], [-66.2, 18.4]]],
      },
    };
    const geometry = { type: 'FeatureCollection', features: [
      { type: 'Feature', properties: {}, geometry: {
        type: 'Polygon', coordinates: [[[-97, 39], [-96, 39], [-96, 38], [-97, 38], [-97, 39]]],
      } },
      puertoRico,
    ] };
    assert.equal(makePath(geometry, 16, 160), null);
    const path = makePath(geometry, 600, 300);
    assert.match(path(puertoRico), /^M/);
  });
}
