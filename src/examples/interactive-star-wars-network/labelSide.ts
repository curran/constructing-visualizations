import type { NetworkNode } from './network';

const characterWidth = 7.5;
const halfLineHeight = 6;

export function labelSide(
  node: NetworkNode,
  nodes: NetworkNode[],
  radius: (scenes: number) => number,
  gap: number,
) {
  const isFree = (side: 1 | -1) => {
    const near = node.x + side * (radius(node.scenes) + gap);
    const far = near + side * node.id.length * characterWidth;
    return !nodes.some(
      (other) =>
        other !== node &&
        Math.abs(other.y - node.y) < radius(other.scenes) + halfLineHeight &&
        other.x + radius(other.scenes) > Math.min(near, far) &&
        other.x - radius(other.scenes) < Math.max(near, far),
    );
  };
  return !isFree(1) && isFree(-1) ? -1 : 1;
}
