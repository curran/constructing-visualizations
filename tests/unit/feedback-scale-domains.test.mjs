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
];

const dependencies = {
  react: { useMemo: (fn) => fn() },
  'd3-array': { extent },
  'd3-scale': { scaleLinear },
};

const margin = { top: 10, right: 10, bottom: 10, left: 10 };
const dimensions = { width: 100, height: 100 };

for (const [dir, name] of hooks) {
  test(dir + ': domains are the exact extents of the items', () => {
    const source = readFileSync(
      new URL('../../src/examples/' + dir + '/' + name + '.ts', import.meta.url),
      'utf8',
    );
    assert.doesNotMatch(source, /getDomains/);
    const js = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText;
    const context = { exports: {}, require: (id) => dependencies[id] };
    vm.runInNewContext(js, context);
    const run = (data, size = dimensions) =>
      context.exports[name]({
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
    assert.deepEqual([...scales.xScale.domain()], [2, 4]);
    assert.deepEqual([...scales.yScale.domain()], [9, 12]);

    const constant = run([{ x: 5, y: 5 }]);
    const [start, end] = constant.xScale.range();
    assert.equal(constant.xScale(5), (start + end) / 2);
  });
}
