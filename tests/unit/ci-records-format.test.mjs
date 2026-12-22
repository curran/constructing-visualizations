import test from 'node:test';
import assert from 'node:assert/strict';
import { cellClass, columnLabel, formatCell } from '../../src/examples/crossfiltering-records-table/formatCell.ts';

test('records table formatting preserves values and missing measurements', () => {
  assert.equal(formatCell('bill_length_mm', 42), '42.0');
  assert.equal(formatCell('body_mass_g', 4200), '4,200');
  assert.equal(formatCell('body_mass_g', NaN), '—');
  assert.equal(formatCell('body_mass_g', Infinity), '—');
  assert.equal(formatCell('species', 'Adelie'), 'Adelie');
  assert.equal(formatCell('body_mass_g', 0), '0');
  assert.equal(cellClass(42), 'px-3 py-1 text-right tabular-nums');
  assert.equal(cellClass('Adelie'), 'px-3 py-1');
  assert.equal(columnLabel('species'), 'Species');
});
