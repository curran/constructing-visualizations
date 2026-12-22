import { extent } from 'd3-array';

// Leaves some room so that no circle sits on an axis.
const padding = 0.03;

export function paddedExtent<Item>(
  items: Item[],
  value: (item: Item) => number,
): [number, number] {
  const [min, max] = extent(items, value) as [number, number];
  const room = (max - min) * padding;
  return [min - room, max + room];
}
