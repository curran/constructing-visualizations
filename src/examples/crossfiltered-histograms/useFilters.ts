import { useMemo, useState } from 'react';
import { matches, type Filters, type Interval, type Key } from './config';
import type { PenguinRow } from './PenguinRow';

export function useFilters(data: PenguinRow[] | null) {
  const [filters, setFilters] = useState<Filters>({});
  const filteredData = useMemo(
    () => data?.filter((row) => matches(row, filters)) ?? null,
    [data, filters],
  );
  function change(key: Key, range: Interval | null) {
    setFilters((previous) => {
      const next = { ...previous };
      if (range) next[key] = range;
      else delete next[key];
      return next;
    });
  }
  function preset() {
    setFilters({ body_mass_g: [3500, 4000], bill_length_mm: [40, 45] });
  }
  const clear = () => setFilters({});
  return { filters, filteredData, change, clear, preset };
}
