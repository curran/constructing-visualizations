import type { PenguinRow } from './PenguinRow';

type Value = (row: PenguinRow) => number;

export function sharedSites(rows: PenguinRow[], x: Value, y: Value) {
  const groups = new Map<string, PenguinRow[]>();
  for (const row of rows) {
    const site = x(row) + ', ' + y(row);
    const group = groups.get(site) ?? [];
    group.push(row);
    groups.set(site, group);
  }
  return groups;
}

// Translate a site back to the first matching input index for highlighting.
export function representatives(data: PenguinRow[], x: Value, y: Value) {
  const rows = [...sharedSites(data, x, y).values()].map(([row]) => row);
  const indices = new Map(rows.map((row, i) => [row, i]));
  return { rows, indices };
}
