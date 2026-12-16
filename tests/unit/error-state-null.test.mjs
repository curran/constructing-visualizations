import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// Error state starts at null, as in Chapter 2's useDataset and every
// DataStatus copy (error: string | null); '' only works by being falsy.
const root = new URL('../../src/examples/', import.meta.url);
const emptyErrorState =
  /\[\s*\w+\s*,\s*set\w*(?:Error|Failure)\s*\]\s*=\s*useState(?:<string>)?\(\s*(?:''|"")\s*\)/;

test('no example starts an error state as an empty string', () => {
  const files = readdirSync(root, { recursive: true })
    .map(String)
    .filter((path) => /\.tsx?$/.test(path));
  assert.ok(files.length > 100, 'examples were found');
  const offenders = files.filter((path) =>
    emptyErrorState.test(readFileSync(new URL(path, root), 'utf8')),
  );
  assert.deepEqual(offenders, []);
});
