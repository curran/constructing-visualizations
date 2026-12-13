import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { useScatterScales } from './useScatterScales';
import { filterRows } from './filterRows';
import { margin } from './config';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './PenguinRow';

interface Options {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
}

export function useScatterView(options: Options) {
  const { data, dimensions, xColumn, yColumn } = options;
  const filteredData = useMemo(
    () => filterRows(data, xColumn, yColumn),
    [data, xColumn, yColumn],
  );
  const scales = useScatterScales({
    data: filteredData,
    dimensions,
    margin,
    xValue: xColumn.accessor,
    yValue: yColumn.accessor,
  });
  const ariaLabel =
    `Scatter plot of Palmer Penguins showing ${xColumn.label} against ` +
    `${yColumn.label}, colored by species`;
  const text = { xAxisLabel: xColumn.label, yAxisLabel: yColumn.label };
  const values = { xValue: xColumn.accessor, yValue: yColumn.accessor };
  return { filteredData, scales, ariaLabel, text, values };
}
