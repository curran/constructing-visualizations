import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { geoPath, geoContains } from 'd3-geo';
import { merge } from 'topojson-client';
import * as world from '../../src/examples/simple-world-map/projection.ts';
import * as local from '../../src/examples/palmer-penguins-islands/projection.ts';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
for (const [slug, map, resolution] of [
  ['simple-world-map', world, '110m'],
  ['palmer-penguins-islands', local, '10m'],
]) {
  test(slug + ' projects its own atlas and sites at two sizes', t => {
    const files = read('src/examples/' + slug + '/datasets.json');
    assert.equal(files[0], 'datasets/world-atlas/land-' + resolution + '.json');
    const atlas = read('public/' + files[0]);
    const land = merge(atlas, atlas.objects.land.geometries);
    assert.equal(land.type, 'MultiPolygon');
    assert.equal(map.sites.length, map === world ? 1 : 4);
    for (const [width, height] of [[720, 375], [320, 480]]) {
      const project = map.makeProjection({ width, height });
      const d = geoPath(project)(land);
      assert.ok(d && !/NaN|Infinity/.test(d));
      const pixels = new Set();
      for (const site of map.sites) {
        const [x, y] = project(site.point);
        assert.ok(x > 0 && x < width && y > 0 && y < height);
        pixels.add([Math.round(x), Math.round(y)].join());
      }
      assert.equal(pixels.size, map.sites.length);
    }
    if (map === local) {
      const detail = read('public/' + files[1]);
      const islands = new Set();
      for (const site of map.sites) {
        const index = detail.coordinates.findIndex(coordinates =>
          geoContains({ type: 'Polygon', coordinates }, site.point));
        assert.ok(index >= 0, site.name);
        islands.add(index);
        const polygon = land.coordinates.findIndex(coordinates =>
          geoContains({ type: 'Polygon', coordinates }, site.point));
        t.diagnostic(site.name + ' containing polygon (-1 if omitted): ' + polygon);
      }
      assert.equal(islands.size, 4);
    }
  });
}
