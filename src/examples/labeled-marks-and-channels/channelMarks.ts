import {
  symbol,
  symbolCircle,
  symbolSquare,
  symbolTriangle,
  symbolDiamond,
  symbolCross,
} from 'd3-shape';
import { hsl } from 'd3-color';
import { hues, markArea } from './channels.ts';
import type { Channel } from './channelConfig.ts';

const steps = [0, 1, 2, 3, 4];
const shapes = [
  symbolCircle,
  symbolSquare,
  symbolTriangle,
  symbolDiamond,
  symbolCross,
];

function position(channel: Channel, i: number) {
  const x = channel === 'Y position' ? 200 : 32 + 76 * i;
  const y = channel === 'Y position' ? 144 - 30 * i : 38;
  return `translate(${x},${y})`;
}

function fill(channel: Channel, i: number) {
  if (channel === 'Hue') return hues[i].formatHex();
  if (channel === 'Lightness') return hsl(210, 0, 0.14 + 0.17 * i).formatHex();
  if (channel === 'Saturation') return hsl(210, i / 4, 0.5).formatHex();
  return '#333';
}

export function channelMarks(channel: Channel) {
  const shape = symbol<number>()
    .type((i) => (channel === 'Shape' ? shapes[i] : symbolCircle))
    .size((i) => markArea(channel, i));

  return steps.map((i) => ({
    d: channel === 'Length' ? `M0,-10h${10 + 9 * i}v20H0Z` : (shape(i) ?? ''),
    transform: position(channel, i),
    fill: fill(channel, i),
  }));
}
