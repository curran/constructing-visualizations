import test from 'node:test';
import assert from 'node:assert/strict';
import { makeGrid } from '../../src/examples/quantized-voronoi-tooltip/grid.ts';
import { overlayCells } from '../../src/examples/quantized-voronoi-tooltip/overlayCells.ts';
const makeLookup = (...args) => {
  const grid = makeGrid(...args);
  return (x, y) => {
    const cell = grid.cellAt(x, y);
    return cell === null ? null : grid.sampleIn(cell);
  };
};
const points = [{ x: 1, y: 1, color: 'red' }, { x: 22, y: 19, color: 'blue' }];
test('overlay covers clipped cells and agrees with lookup at centers', () => {
  for (const size of [4, 12, 40]) {
    const cells = overlayCells(points, 31, 23, size);
    const lookup = makeLookup(points, 31, 23, size);
    assert.equal(cells.length, Math.ceil(31 / size) * Math.ceil(23 / size));
    for (const c of cells) assert.equal(c.sample, lookup(c.x + c.width / 2, c.y + c.height / 2));
  }
});

test('exact ties resolve to the same point as the lookup', () => {
  const points = [{ x: 0, y: 2, color: 'red' }, { x: 4, y: 2, color: 'blue' }];
  const [cell] = overlayCells(points, 4, 4, 4);
  assert.equal(cell.sample, makeLookup(points, 4, 4, 4)(2, 2));
});

test('ties away from the seed can choose the later sample', () => {
  for (const samples of [
    [{ series: 'First' }, { series: 'Second' }],
    [{ date: '2020-01-01' }, { date: '2020-02-01' }],
  ]) {
    const tied = [
      { x: 0, y: 0 },
      { x: 180, y: 182, ...samples[0] },
      { x: 184, y: 182, ...samples[1] },
    ];
    const lookup = makeLookup(tied, 188, 188, 4);
    const chosen = lookup(182, 182);
    const overlay = overlayCells(tied, 188, 188, 4)
      .find(cell => cell.x === 180 && cell.y === 180);
    assert.equal(chosen, tied[2]);
    assert.equal(chosen, overlay.sample);
  }
});
