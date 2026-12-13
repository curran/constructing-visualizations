import type { PenguinRow } from './PenguinRow';
import type { NumericColumn } from './columns';

export function filterRows(
  data: PenguinRow[] | null,
  xColumn: NumericColumn,
  yColumn: NumericColumn,
) {
  return (
    data?.filter(
      (row) =>
        Number.isFinite(xColumn.accessor(row)) &&
        Number.isFinite(yColumn.accessor(row)),
    ) ?? null
  );
}
