import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const registry = JSON.parse(read('docs/example-registry.json'));
const { nodes } = JSON.parse(read('docs/course-curriculum.json'));

test('bridge examples precede the lessons that use them', () => {
  for (const [first, next] of [
    ['006', '059'], ['059', '060'], ['059', '007'], ['060', '016'],
    ['016', '061'], ['061', '017'], ['062', '035'],
  ]) {
    const from = registry.find(row => row.id === first);
    const to = registry.find(row => row.id === next);
    assert.ok(from.chapter < to.chapter ||
      (from.chapter === to.chapter && from.teachingOrder < to.teachingOrder));
    assert.ok(to.prerequisites.includes(from.dagNodeId));
    const node = nodes.find(item => item.id === to.dagNodeId);
    assert.deepEqual(node.prerequisites, to.prerequisites);
  }
});
