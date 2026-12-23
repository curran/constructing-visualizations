import type { NetworkNode } from './network';

const characterWidth = 7.5;
const halfLineHeight = 6;

export function labelPlacement(
  node: NetworkNode,
  nodes: NetworkNode[],
  radius: (scenes: number) => number,
  gap: number,
) {
  const offset = radius(node.scenes) + gap;
  const width = node.id.length * characterWidth;
  const right = { x: node.x + offset, y: node.y, anchor: 'start' };
  const left = { x: node.x - offset, y: node.y, anchor: 'end' };
  const below = { x: node.x, y: node.y + offset + 2, anchor: 'start' };
  const isFree = ({ x, y, anchor }: typeof right) => {
    const start = anchor === 'end' ? x - width : x;
    return !nodes.some((other) => {
      const size = radius(other.scenes);
      return (
        other !== node &&
        Math.abs(other.y - y) < size + halfLineHeight &&
        other.x + size > start &&
        other.x - size < start + width
      );
    });
  };
  return [right, left, below].find(isFree) ?? right;
}
