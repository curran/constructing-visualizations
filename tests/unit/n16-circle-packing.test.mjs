import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
import { pack } from 'd3-hierarchy';
import { buildPopulationModel, parsePopulation } from '../../src/examples/circle-packing/populationModel.ts';
const read = path => readFileSync(new URL('../../public/datasets/' + path, import.meta.url), 'utf8');
const population = csvParse(read('world-bank-population/world_bank_population.csv'), parsePopulation);
const hierarchy = csvParse(read('un-m49/un_m49_hierarchy.csv'));
test('reviewed population totals and missing coverage', () => {
  const model = buildPopulationModel(population, hierarchy);
  assert.equal(model.root.value, 8038834288);
  assert.equal(model.matchedLeaves, 215);
  assert.equal(model.missing.length, 34);
  assert.deepEqual(Object.fromEntries(model.regionTotals), { Africa: 1478961489, Americas: 1034627795, Asia: 4740398099, Europe: 739077966, Oceania: 45768939 });
  for (const size of [[900, 600], [350, 750]]) {
    const root = pack().size(size).padding(5)(model.root.copy());
    for (const node of root.descendants()) if (node.parent) {
      assert.ok(Math.hypot(node.x - node.parent.x, node.y - node.parent.y) + node.r <= node.parent.r + 1e-6, node.data.name);
    }
  }
});
