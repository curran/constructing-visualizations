import { useMemo } from 'react';
import type { PenguinRow } from './PenguinRow';

export interface Summary {
  rows: number;
  columns: number;
}

// The parser adds `id` for keyed joins; it is not a CSV column.
const isDataColumn = (key: string) => key !== 'id';

export function useRowsAndColumnsSummary(
  data: PenguinRow[] | null,
): Summary | null {
  return useMemo(() => {
    if (!data) return null;
    const keys = data.length ? Object.keys(data[0]) : [];
    return {
      rows: data.length,
      columns: keys.filter(isDataColumn).length,
    };
  }, [data]);
}
