import { useCallback, useMemo, useState } from 'react';
import { useThrottledCallback } from './useThrottledCallback';
import { filterByBrush, type DomainRect } from './brushPredicate';
import { brushThrottleInterval } from './brushConfig';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './PenguinRow';

interface Encoding {
  xColumn: NumericColumn;
  yColumn: NumericColumn;
  setXKey: (key: string) => void;
  setYKey: (key: string) => void;
}

export function useBrushSelection(data: PenguinRow[] | null, enc: Encoding) {
  const { xColumn, yColumn, setXKey, setYKey } = enc;
  const [brushRange, setBrushRange] = useState<DomainRect | null>(null);

  const { run: onBrush, cancel } = useThrottledCallback(
    setBrushRange,
    brushThrottleInterval,
  );
  const onXChange = useCallback(
    (key: string) => {
      cancel();
      setXKey(key);
      setBrushRange(null);
    },
    [setXKey, cancel],
  );
  const onYChange = useCallback(
    (key: string) => {
      cancel();
      setYKey(key);
      setBrushRange(null);
    },
    [setYKey, cancel],
  );

  const filteredData = useMemo(
    () => filterByBrush(data, brushRange, xColumn.accessor, yColumn.accessor),
    [data, brushRange, xColumn, yColumn],
  );

  const setters = { setXKey: onXChange, setYKey: onYChange };
  return { brushRange, onBrush, setters, filteredData };
}
