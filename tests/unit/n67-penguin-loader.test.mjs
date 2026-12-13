import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parseMeasurement } from '../../src/examples/loading-and-summarizing-data/parseMeasurement.ts';

const dir = 'src/examples/';
const read = (path) => readFileSync(dir + path, 'utf8');
const examples = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
const loaderFiles = [
  'useDataset.ts',
  'PenguinRow.ts',
  'parseMeasurement.ts',
  'parsePenguinRow.ts',
  'DataStatus.tsx',
];

test('every penguin example copies the loader, parser and status of 006', () => {
  const penguinExamples = examples.filter((example) =>
    existsSync(dir + example + '/useDataset.ts'),
  );
  assert.equal(penguinExamples.length, 22);
  for (const file of loaderFiles) {
    const reference = read('loading-and-summarizing-data/' + file);
    for (const example of penguinExamples) {
      assert.equal(read(example + '/' + file), reference, example + '/' + file);
    }
  }
});

test('every penguin loader caller reads the error state', () => {
  for (const example of examples) {
    for (const file of readdirSync(dir + example)) {
      if (!/\.tsx?$/.test(file)) continue;
      const source = read(example + '/' + file);
      assert.ok(
        !/\buseDataset(?:<PenguinRow>)?\(dataURL, parsePenguinRow\)/.test(source) ||
          /\{ data, error \} =\s*useDataset(?:<PenguinRow>)?\(dataURL, parsePenguinRow\)/.test(source),
        example + '/' + file,
      );
    }
  }
});

test('no example only logs a failed request', () => {
  for (const example of examples) {
    for (const file of readdirSync(dir + example)) {
      if (!/\.tsx?$/.test(file)) continue;
      assert.ok(
        !read(example + '/' + file).includes('console.error'),
        example + '/' + file,
      );
    }
  }
});

test('a blank measurement is missing, not zero', () => {
  assert.ok(Number.isNaN(parseMeasurement('')));
  assert.ok(Number.isNaN(parseMeasurement('  ')));
  assert.ok(Number.isNaN(parseMeasurement('NA')));
  assert.ok(Number.isNaN(parseMeasurement(undefined)));
  assert.equal(parseMeasurement('0'), 0);
  assert.equal(parseMeasurement('3750'), 3750);
});
