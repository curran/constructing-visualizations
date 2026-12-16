import type { Dimensions } from './useDimensions';

interface Placement {
  dx: number;
  dy: number;
  anchor: 'start' | 'end';
}

// In site order: Dream, Torgersen, Palmer Station, Biscoe.
// Labels point toward open water and away from each other.
const placements: Placement[] = [
  { dx: -28, dy: -30, anchor: 'end' },
  { dx: -28, dy: 34, anchor: 'end' },
  { dx: 28, dy: -30, anchor: 'start' },
  { dx: 28, dy: 30, anchor: 'start' },
];
// Space between the leader and text, and between the text and edges.
const gap = 4;
const pad = 8;

export const labelPlacement = (index: number) =>
  placements[index] ?? placements[3];

export function labelPosition(
  [x, y]: [number, number],
  { width, height }: Dimensions,
  { dx, dy, anchor }: Placement,
  size: number,
  textWidth: number,
) {
  // End-anchored labels extend left; start-anchored labels extend right.
  const [low, high] =
    anchor === 'end'
      ? [pad + textWidth, width - pad]
      : [pad, width - pad - textWidth];
  const tx = Math.max(low, Math.min(x + dx, high));
  const ty = Math.max(
    pad + size / 2,
    Math.min(y + dy, height - pad - size / 2),
  );
  // Stop the leader just short of the nearer end of the text.
  const endX = anchor === 'end' ? tx + gap : tx - gap;
  return { tx, ty, endX };
}
