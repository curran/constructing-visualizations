import type { PenguinRow } from './PenguinRow';
import { useInteraction } from './InteractionContext';

interface Props {
  rows: PenguinRow[] | null;
  row: PenguinRow;
}

export function SiteCount({ rows, row }: Props) {
  const { xColumn, yColumn } = useInteraction();
  const xValue = xColumn.accessor;
  const yValue = yColumn.accessor;
  const count = rows?.filter(
    (r) => xValue(r) === xValue(row) && yValue(r) === yValue(row),
  ).length;
  if (!count || count < 2) return null;
  return <p>One of {count} birds here. See shared positions.</p>;
}
