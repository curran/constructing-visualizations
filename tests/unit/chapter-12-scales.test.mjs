import test from 'node:test';
import assert from 'node:assert/strict';
import { ordinal, sequential, diverging, quantize, quantile } from '../../src/examples/color-scale-types/scales.ts';
import { createScheme } from '../../src/examples/choropleth-color-design/schemes.ts';
import { divergingDomain } from '../../src/examples/choropleth-color-design/incomeValues.ts';
import { quantileLegend } from '../../src/examples/choropleth-color-design/quantileLegend.ts';
import { quantileScale } from '../../src/examples/color-scale-laboratory/quantileScale.ts';
import { createColorScale } from '../../src/examples/color-scale-laboratory/createColorScale.ts';
import { binValues } from '../../src/examples/color-scale-laboratory/bins.ts';
import { renderMarks } from '../../src/examples/color-vision-simulation/renderMarks.ts';
import { data } from '../../src/examples/color-vision-simulation/data.ts';
import { throttle } from '../../src/examples/color-scale-laboratory/throttle.ts';
import { original, alternative } from '../../src/examples/color-vision-simulation/data.ts';
import { simulate } from '../../src/examples/color-vision-simulation/simulate.ts';

test('scale types encode discrete, continuous and centered domains', () => {
  assert.equal(new Set(ordinal.domain().map(ordinal)).size, 5);
  assert.notEqual(sequential(0), sequential(100));
  assert.deepEqual(diverging.domain(), [-1, 0, 1]);
  assert.deepEqual(quantize.thresholds(), [25, 50, 75]);
  assert.notDeepEqual(quantile.quantiles(), quantize.thresholds());
});

test('quantile ties never invent boundaries or split equal values', () => {
  const scale = quantileScale([2, 2, 2, 2], ['a', 'b', 'c']);
  assert.deepEqual(scale.thresholds, [2, 2]);
  assert.equal(scale.color(2), 'c');
  assert.deepEqual(quantileLegend(['a', 'b', 'c'], [2, 2]), [
    { color: 'a', label: '< $2' },
    { color: 'c', label: '≥ $2' },
  ]);
});

test('income schemes use a fixed sequential domain and an observed midpoint', () => {
  const values = [40000, 60000, 90000];
  for (const id of ['sequential', 'viridis']) {
    const { color } = createScheme(id, values);
    assert.equal(color(1000), color(25000));
    assert.equal(color(200000), color(125000));
  }
  const { color, legend } = createScheme('diverging', values);
  assert.equal(legend[2].color, color(60000));
  assert.match(legend[2].label, /Median/);
  assert.deepEqual(divergingDomain([200000, NaN], [25000, 125000]),
    [25000, 200000, 200001]);
  assert.deepEqual(divergingDomain([], [25000, 125000]),
    [25000, 75000, 125000]);
});

test('quantile legend matches colors at exact thresholds', () => {
  const { color, legend } = createScheme('quantile', [10, 20, 30, 40, 50, 60]);
  assert.equal(legend.length, 5);
  for (const swatch of legend.slice(1)) {
    const lower = Number(swatch.label.match(/\$(\d+(?:\.\d+)?)/)[1]);
    assert.equal(color(lower), swatch.color);
  }
});

test('brush throttling coalesces and flushes final selection', (t) => {
  // Node has no browser frame scheduler. Advance frames explicitly instead
  // of relying on wall-clock timers or a fixed display refresh rate.
  const frames = new Map();
  let nextId = 0;
  const install = (name, fn) => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, {
      configurable: true,
      writable: true,
      value: fn,
    });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  };
  install('requestAnimationFrame', (callback) => {
    const id = nextId++;
    frames.set(id, callback);
    return id;
  });
  install('cancelAnimationFrame', (id) => frames.delete(id));
  const advanceFrame = () => {
    for (const [id, callback] of [...frames]) {
      if (frames.delete(id)) callback(0);
    }
  };

  const seen = [];
  const update = throttle((value) => seen.push(value));
  update(1);
  update(2);
  update(3);
  assert.deepEqual(seen, []);
  assert.equal(frames.size, 1);
  advanceFrame();
  assert.deepEqual(seen, [3]);
  assert.equal(frames.size, 0);

  update(4);
  update(5);
  update.flush(6);
  assert.deepEqual(seen, [3, 6]);
  assert.equal(frames.size, 0);
  advanceFrame();
  assert.deepEqual(seen, [3, 6]);

  update(7);
  update(8);
  update.cancel();
  assert.equal(frames.size, 0);
  advanceFrame();
  assert.deepEqual(seen, [3, 6]);

  update(9);
  advanceFrame();
  assert.deepEqual(seen, [3, 6, 9]);
});

test('original vision preserves both palettes and simulations produce colors', () => {
  for (const palette of [original, alternative]) {
    assert.deepEqual(palette.map((color) => simulate(color, 'Original')), palette);
    for (const color of palette) {
      assert.match(simulate(color, 'Deuteranopia'), /^#[0-9a-f]{6}$/);
    }
  }
});

test('constant and invalid rates have safe color and histogram domains', () => {
  for (const kind of ['sequential', 'quantize', 'quantile']) {
    const choice = { kind, classCount: 4, palette: 'viridis' };
    assert.equal(createColorScale([NaN, Infinity], choice), null);
    const scale = createColorScale([4, 4, NaN], choice);
    assert.equal(scale.colors.length, 1);
    assert.deepEqual(scale.thresholds, []);
    assert.equal(scale.color(4), scale.colors[0]);
  }
  const bins = binValues([4, 4, NaN]);
  assert.equal(bins.reduce((sum, bin) => sum + bin.count, 0), 2);
  assert.ok(bins.at(-1).x1 > bins[0].x0);
  assert.deepEqual(binValues([NaN]), []);
});

test('palette and redundant shapes change separate mark attributes', () => {
  function render(palette, redundant) {
    const attrs = {};
    const selection = {
      selectAll: () => selection,
      data: (points) => {
        assert.deepEqual(points, data);
        return selection;
      },
      join: () => selection,
      attr: (name, value) => {
        attrs[name] = data.map((d, i) =>
          typeof value === 'function' ? value(d, i) : value);
        return selection;
      },
    };
    renderMarks(selection, { vision: 'Original', palette, redundant });
    return attrs;
  }
  const base = render(original, false);
  const recolor = render(alternative, false);
  const reshaped = render(original, true);
  assert.deepEqual(base.transform, recolor.transform);
  assert.deepEqual(base.transform, reshaped.transform);
  assert.deepEqual(base.d, recolor.d);
  assert.notDeepEqual(base.fill, recolor.fill);
  assert.deepEqual(base.fill, reshaped.fill);
  assert.notDeepEqual(base.d, reshaped.d);
});
