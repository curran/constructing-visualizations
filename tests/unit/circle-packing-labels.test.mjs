import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
import { pack } from 'd3-hierarchy';
import { buildPopulationModel, parsePopulation } from '../../src/examples/circle-packing/populationModel.ts';
import { placeCircleLabels } from '../../src/examples/circle-packing/placeCircleLabels.ts';

const read = path => readFileSync(new URL('../../public/datasets/' + path, import.meta.url), 'utf8');
const population = csvParse(read('world-bank-population/world_bank_population.csv'), parsePopulation);
const hierarchy = csvParse(read('un-m49/un_m49_hierarchy.csv'));
const model = buildPopulationModel(population, hierarchy);

// Generous width estimate for 11 px text (bold for regions).
const textWidth = node => node.data.name.length * (node.depth === 1 ? 7.5 : 6.5);
const halfHeight = 6;

// Independent rectangle-circle distance check.
const distance = (x, y, w, c) => Math.hypot(
  Math.max(x - w / 2 - c.x, 0, c.x - x - w / 2),
  Math.max(y - halfHeight - c.y, 0, c.y - y - halfHeight),
);
const cornersInside = (x, y, w, c) => [x - w / 2, x + w / 2].every(cx =>
  [y - halfHeight, y + halfHeight].every(cy => Math.hypot(cx - c.x, cy - c.y) <= c.r + 1e-9));

for (const size of [[1920, 1000], [900, 600], [350, 750], [640, 360]]) {
  test('circle packing labels clear child circles at ' + size.join('x'), () => {
    const root = pack().size(size).padding(5)(model.root.copy());
    const nodes = root.descendants();
    const placements = placeCircleLabels(nodes, textWidth);
    const regions = nodes.filter(n => n.depth === 1);
    for (const { node, y } of placements) {
      const w = textWidth(node);
      assert.ok(y - halfHeight >= 0, node.data.name + ' is on screen');
      if (node.depth !== 1) {
        assert.equal(node.children, undefined);
        assert.ok(cornersInside(node.x, y, w, node), node.data.name + ' fits its circle');
        continue;
      }
      if (cornersInside(node.x, y, w, node)) {
        for (const child of node.children)
          assert.ok(distance(node.x, y, w, child) > child.r, node.data.name + ' clears ' + child.data.name);
      } else {
        assert.ok(y < node.y - node.r, node.data.name + ' sits above its circle');
        for (const other of regions) if (other !== node)
          assert.ok(distance(node.x, y, w, other) > other.r, node.data.name + ' clears ' + other.data.name);
      }
    }
    const ids = placements.map(p => p.node.data.id);
    assert.equal(new Set(ids).size, ids.length);
  });
}
