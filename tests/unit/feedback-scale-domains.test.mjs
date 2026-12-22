import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import ts from 'typescript';

const hooks = [
  ['scatterplot-basic', 'useScales'],
  ['scatter-plot', 'useScales'],
  ['tooltips', 'useScales'],
  ['vanilla-tooltips', 'useScales'],
  ['interactive-color-legend', 'useScales'],
  ['scatter-plot-with-menus', 'useScales'],
  ['scatter-plot-explorer', 'useScales'],
  ['side-by-side-views', 'useScatterScales'],
  ['scatter-plot-and-bar-chart', 'useScatterScales'],
  ['brush-scatter-to-bars', 'useScatterScales'],
  ['accessible-scatter-plot', 'useScales'],
];

const dependencies = {
  react: { useMemo: (fn) => fn() },
  'd3-array': { extent },
  'd3-scale': { scaleLinear },
};

const margin = { top: 10, right: 10, bottom: 10, left: 10 };
const dimensions = { width: 100, height: 100 };

for (const [dir, name] of hooks) {
  test(dir + ': domains leave room around every item', () => {
    const source = readFileSync(
      new URL('../../src/examples/' + dir + '/' + name + '.ts', import.meta.url),
      'utf8',
    );
    assert.doesNotMatch(source, /getDomains/);
    const load = (code, modules) => {
      const js = ts.transpileModule(code, {
        compilerOptions: { module: ts.ModuleKind.CommonJS },
      }).outputText;
      const context = { exports: {}, require: (id) => modules[id] };
      vm.runInNewContext(js, context);
      return context.exports;
    };
    const helper = load(
      readFileSync(
        new URL('../../src/examples/' + dir + '/paddedExtent.ts', import.meta.url),
        'utf8',
      ),
      dependencies,
    );
    const hook = load(source, { ...dependencies, './paddedExtent': helper });
    const run = (data, size = dimensions) =>
      hook[name]({
        data,
        dimensions: size,
        margin,
        xValue: (d) => d.x,
        yValue: (d) => d.y,
      });

    assert.equal(run(null), null);
    assert.equal(run([]), null);
    assert.equal(run([{ x: 1, y: 2 }], null), null);

    const scales = run([
      { x: 4, y: 9 },
      { x: 2, y: 12 },
      { x: 3, y: NaN },
    ]);
    // Padded by 3% of the extent, then rounded outward to tick values.
    assert.deepEqual([...scales.xScale.domain()], [1.8, 4.2]);
    assert.deepEqual([...scales.yScale.domain()], [8.5, 12.5]);

    const constant = run([{ x: 5, y: 5 }]);
    const [start, end] = constant.xScale.range();
    assert.equal(constant.xScale(5), (start + end) / 2);
  });
}
