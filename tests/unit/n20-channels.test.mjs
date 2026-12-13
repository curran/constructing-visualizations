import test from 'node:test';
import assert from 'node:assert/strict';
import { hues, markArea } from '../../src/examples/labeled-marks-and-channels/channels.ts';
import { channelMarks } from '../../src/examples/labeled-marks-and-channels/channelMarks.ts';
test('hues vary only in angle and are displayable', () => {
  assert.equal(hues.length, 5);
  for (const [i, color] of hues.entries()) { assert.equal(color.h, i * 72); assert.equal(color.c, hues[0].c); assert.equal(color.l, 70); assert.ok(color.displayable()); }
  assert.ok(hues[0].c > 0);
});
test('marks use enlarged areas', () => {
  assert.equal(markArea('Shape', 0), 1170); assert.equal(markArea('Size (area)', 4), 1070); assert.equal(markArea('Hue', 0), 720); assert.equal(markArea('X position', 0), 150);
});
test('each panel draws five marks that vary only its channel', () => {
  const distinct = (channel, field) => new Set(channelMarks(channel).map(mark => mark[field])).size;
  assert.equal(channelMarks('Length').length, 5);
  assert.equal(channelMarks('Length')[1].d, 'M0,-10h19v20H0Z');
  assert.equal(distinct('Hue', 'd'), 1); assert.equal(distinct('Hue', 'fill'), 5);
  assert.equal(distinct('Shape', 'd'), 5); assert.equal(distinct('Shape', 'fill'), 1);
  assert.equal(distinct('Size (area)', 'd'), 5); assert.equal(distinct('Size (area)', 'transform'), 5);
  assert.equal(new Set(channelMarks('Y position').map(mark => mark.transform.split(',')[0])).size, 1);
  assert.equal(channelMarks('X position')[0].transform, 'translate(32,38)');
});
