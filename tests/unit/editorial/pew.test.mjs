import test from 'node:test';
import assert from 'node:assert/strict';
import { percentage, pair } from '../../../public/datasets/pew-religion/percentage.mjs';

test('two reported zeroes survive and an absent year has no value', () => {
  const zero = percentage('0.0', 'A');
  assert.equal(pair(zero, zero).pct_2020, 0);
  assert.equal(pair(zero, zero).raw_2010, '0.0');
  assert.equal(pair(zero).status_2020, 'absent-year');
  assert.equal(pair(zero).pct_2020, '');
});

test('preserve uncertainty and reject malformed prefixes', () => {
  assert.equal(percentage('  ', 'A').status, 'blank');
  assert.equal(percentage('*', 'A').status, 'marker');
  assert.equal(percentage('<0.1%', 'A').status, 'bounded');
  assert.equal(percentage('<0.1%', 'A').value, '');
  assert.equal(percentage('79.4%', 'A').value, 79.4);
  for (const input of ['5bad', '101', undefined]) {
    assert.throws(() => percentage(input, 'country/year/key'), /country\/year\/key/);
  }
});
