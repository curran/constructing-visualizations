import test from 'node:test';
import assert from 'node:assert/strict';
import {
  labelPlacement,
  labelPosition,
} from '../../src/examples/palmer-penguins-islands/labelLayout.ts';

test('Palmer labels retain their site-specific anchors and offsets', () => {
  const dimensions = { width: 720, height: 375 };
  const expected = [
    ['end', { tx: 332, ty: 150, endX: 336 }],
    ['end', { tx: 332, ty: 214, endX: 336 }],
    ['start', { tx: 388, ty: 150, endX: 384 }],
    ['start', { tx: 388, ty: 210, endX: 384 }],
  ];
  for (const [index, [anchor, position]] of expected.entries()) {
    const placement = labelPlacement(index);
    assert.equal(placement.anchor, anchor);
    assert.deepEqual(
      labelPosition([360, 180], dimensions, placement, 15, 120),
      position,
    );
  }
  assert.deepEqual(labelPlacement(-1), labelPlacement(3));
  assert.deepEqual(labelPlacement(4), labelPlacement(3));
});

test('Palmer labels clamp to padded bounds at both viewport sizes', () => {
  for (const [width, height] of [[720, 375], [400, 182]]) {
    const dimensions = { width, height };
    const size = Math.min(15, width / 24, height / 15);
    const textWidth = 100;
    for (const index of [0, 1, 2, 3]) {
      const placement = labelPlacement(index);
      const x = placement.anchor === 'end' ? 0 : width;
      const y = placement.dy < 0 ? 0 : height;
      const { tx, ty, endX } = labelPosition(
        [x, y], dimensions, placement, size, textWidth,
      );
      assert.equal(tx, placement.anchor === 'end' ? 108 : width - 108);
      assert.equal(ty, placement.dy < 0 ? 8 + size / 2 : height - 8 - size / 2);
      assert.equal(endX, placement.anchor === 'end' ? tx + 4 : tx - 4);
    }
  }
});
