import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

test('changing axes cancels trailing work and resets the leading edge', t => {
  const source = readFileSync('src/examples/brush-scatter-to-bars/throttle.ts', 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const api = {};
  new Function('exports', js)(api);
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  const values = [];
  const brush = api.throttle(v => values.push(v), 100);
  brush.run('first');
  brush.run('stale');
  brush.cancel();
  brush.run('new axis');
  assert.deepEqual(values, ['first', 'new axis']);
  brush.run('middle');
  brush.run('final');
  t.mock.timers.tick(100);
  assert.deepEqual(values, ['first', 'new axis', 'final']);
  brush.run('pending');
  brush.cancel();
  t.mock.timers.tick(100);
  assert.equal(values.length, 3);
});
