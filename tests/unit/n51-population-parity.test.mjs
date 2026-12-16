import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { csvParse } from 'd3-dsv';
import { treemap, pack } from 'd3-hierarchy';
import { buildTreemapModel, parsePopulation } from '../../src/examples/treemap/treemapModel.ts';
import { buildPopulationModel } from '../../src/examples/circle-packing/populationModel.ts';
const read = path => readFileSync(new URL('../../'+path,import.meta.url),'utf8');
test('population model modules are independent identical local copies',()=>{
  for(const file of ['population.ts','populationRow.ts','populationTypes.ts','populationByCode.ts','keptAncestors.ts','buildPopulationHierarchy.ts','regionColor.ts']){
    assert.equal(read('src/examples/treemap/'+file),read('src/examples/circle-packing/'+file));
  }
  const population=csvParse(read('public/datasets/world-bank-population/world_bank_population.csv'),parsePopulation);
  const hierarchy=csvParse(read('public/datasets/un-m49/un_m49_hierarchy.csv'));
  const t=buildTreemapModel(population,hierarchy),p=buildPopulationModel(population,hierarchy);
  assert.equal(t.root.value,p.root.value);
  assert.deepEqual(t.missing,p.missing);
  assert.deepEqual(t.root.descendants().map(n=>n.data.id),p.root.descendants().map(n=>n.data.id));
  // Compare the exact padded layout on both independent model copies.
  // D3 may collapse tiny children beyond a padded parent's bounds.
  const layout = () => treemap().size([900,600]).paddingOuter(3)
    .paddingTop(n=>n.depth<=1?20:2).paddingInner(2);
  const rectangles = layout()(t.root.copy());
  const peer = layout()(p.root.copy());
  const geometry = root => root.descendants().map(n =>
    [n.data.id, n.x0, n.y0, n.x1, n.y1]);
  assert.deepEqual(geometry(rectangles), geometry(peer));
  for (const node of rectangles.descendants()) {
    assert.ok([node.x0,node.y0,node.x1,node.y1].every(Number.isFinite));
    assert.ok(node.x0 <= node.x1 && node.y0 <= node.y1);
  }
  const circles=pack().size([900,600]).padding(5)(p.root.copy());
  assert.equal(circles.leaves().length,rectangles.leaves().length);
});
