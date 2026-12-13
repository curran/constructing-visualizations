import type { Dimensions } from './useDimensions';
import { useAggregatedData } from './useAggregatedData';
import { useBarScales } from './useBarScales';
import { margin } from './config';
import { barXValue, barYValue } from './speciesDatum';
import type { Measure } from './measures';
import type { PenguinRow } from './PenguinRow';

interface Options {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
  measure: Measure;
}

export function useBarView({ data, dimensions, measure }: Options) {
  const aggregated = useAggregatedData(data, measure);
  const scales = useBarScales({
    data: aggregated,
    dimensions,
    margin,
    xValue: barXValue,
    yValue: barYValue,
  });
  const ariaLabel =
    `Bar chart of Palmer Penguins showing ${measure.label} ` + 'by species';
  const text = { xAxisLabel: 'Species', yAxisLabel: measure.label };
  return { aggregated, scales, ariaLabel, text };
}
