import { Coverage } from './Coverage.tsx';
import { DataStatus } from './DataStatus.tsx';
import { useMemo } from 'react';
import { useDimensions } from './useDimensions.ts';
import { useReligionDataset } from './useReligionDataset.ts';
import { religionPopulations } from './model.ts';
import { makeScales, margin } from './scales.ts';
import { StackedBarPlot } from './StackedBarPlot.tsx';
const { left, right, top, bottom } = margin;
export function NormalizedStackedBarChart() {
  const { data, error } = useReligionDataset();
  const { ref, dimensions } = useDimensions();
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
  );
  const scales = useMemo(
    () =>
      model?.bars.length &&
      dimensions &&
      dimensions.width > left + right &&
      dimensions.height > top + bottom
        ? makeScales(model, dimensions.width, dimensions.height)
        : null,
    [model, dimensions],
  );
  return (
    <div className="flex h-full w-full flex-col">
      {data && model && <Coverage rows={data} model={model} />}
      <div ref={ref} className="relative min-h-0 flex-1">
        <DataStatus
          data={model?.bars ?? null}
          error={error}
          loadingMessage="Loading religion data…"
          emptyMessage="No religion records"
        />
        {!error && model && scales && dimensions ? (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Shares of represented religious estimates, 2020"
          >
            <StackedBarPlot {...{ model, scales, ...dimensions }} />
          </svg>
        ) : null}
      </div>
    </div>
  );
}
