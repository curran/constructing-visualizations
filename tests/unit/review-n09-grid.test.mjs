import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGrid } from '../../src/examples/quantized-voronoi-tooltip/grid.ts';
import { matchesFilters } from '../../src/examples/parallel-coordinates-with-brushing/openRouterModels.ts';
const lookup = (grid, x, y) => {
  const cell = grid.cellAt(x, y);
  return cell === null ? null : grid.sampleIn(cell);
};
test('invalid or empty grids and clipped boundary cells', () => {
  const point = (x,y) => ({x,y,date:'2024',series:'A',value:1,color:'black'});
  const a=point(1,1),b=point(9,9);
  for (const size of [0,-1,NaN,Infinity]) assert.equal(makeGrid([a],10,10,size).cellAt(1,1),null);
  assert.equal(lookup(makeGrid([],10,10,3),1,1),null);
  const grid=makeGrid([a,b],10,10,3);
  assert.equal(lookup(grid,0,0),a);
  assert.equal(lookup(grid,9.9,9.9),b);
  assert.equal(grid.cellAt(10,9),null);
  assert.equal(grid.cellAt(NaN,1),null);
});
test('positions in one cell share a key; the next cell has another', () => {
  const grid = makeGrid([{ x: 1, y: 1 }], 40, 40, 12);
  assert.equal(grid.cellAt(0, 0), 0);
  assert.equal(grid.cellAt(11.9, 11.9), 0);
  assert.notEqual(grid.cellAt(11.9, 0), grid.cellAt(12, 0));
  assert.equal(grid.cellAt(12, 12), Math.ceil(40 / 12) + 1);
  assert.equal(grid.sampleIn(0), grid.sampleIn(grid.cellAt(5, 5)));
});
test('independent axis filters intersect and clear', () => {
  const row = {context_length:1000,prompt_price_per_token:0.000001,completion_price_per_token:0.000002};
  assert.equal(matchesFilters(row,{context:[900,1100],input:[1,1]}),true);
  assert.equal(matchesFilters(row,{context:[900,1100],output:[3,4]}),false);
  assert.equal(matchesFilters(row,{}),true);
});
