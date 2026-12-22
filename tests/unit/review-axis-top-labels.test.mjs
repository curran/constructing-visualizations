// The top of each value axis should carry a labeled tick.
import test from 'node:test';
import assert from 'node:assert/strict';
import { scaleLinear } from 'd3-scale';
import { makeScales as ranked } from '../../src/examples/ranked-population-bar-chart/makeScales.ts';
import { makeScales as grouped } from '../../src/examples/grouped-bar-chart/scales.ts';
import { makeScales as stacked } from '../../src/examples/stacked-bar-chart/scales.ts';
import { makeScales as languages } from '../../src/examples/language-population-grouped-bars/makeScales.ts';

const assertTopTick = (scale, count, top) => {
  assert.equal(scale.domain()[1], top);
  assert.equal(scale.ticks(count).at(-1), top);
};

const religion = (high) => ({
  countries: ['A'],
  religionKeys: ['x'],
  bars: [{ high }],
});

test('ranked population labels 1.6 billion', () => {
  const rows = [{ iso_code: 'A', total_population: 1.45e9 }];
  assertTopTick(ranked(rows, 800, 600).x, 8, 1.6e9);
});

test('grouped religion bars end on a labeled 1.4 billion', () => {
  assertTopTick(grouped(religion(1.3e9), 800, 600).y, 5, 1.4e9);
});

test('stacked religion bars label 1.6 billion', () => {
  assertTopTick(stacked(religion(1.5e9), 800, 600).y, 8, 1.6e9);
});

test('grouped language shares run from 0 to 100%', () => {
  const model = { languages: ['A'], groups: ['x'] };
  const cells = [{ count: 17500, share: 0.86 }];
  assertTopTick(languages(model, cells, 'share', 800, 600).y, 5, 1);
  assertTopTick(languages(model, cells, 'count', 800, 600).y, 10, 18000);
});

test('eight ticks label a 16% unemployment axis in twos', () => {
  const scale = scaleLinear().domain([0, 14.8]).nice();
  assertTopTick(scale, 8, 16);
});
