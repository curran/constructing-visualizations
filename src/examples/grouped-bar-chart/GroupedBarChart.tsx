import { Coverage } from './Coverage.tsx';
import { DataStatus } from './DataStatus.tsx';
import { useMemo } from 'react';
import { useDimensions } from './useDimensions.ts';
import { useReligionDataset } from './useReligionDataset.ts';
import { religionPopulations } from './model.ts';
import { GroupedBarPlot } from './GroupedBarPlot.tsx';
export function GroupedBarChart() {
  const { data, error } = useReligionDataset();
  const { ref, dimensions } = useDimensions();
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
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
        {!error && model?.bars.length && dimensions ? (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label={
              'Estimated religious populations in 2020. ' +
              `${model.missing.length} country and group combinations ` +
              'lack usable rows and have dashed outlines.'
            }
          >
            <GroupedBarPlot {...{ ...dimensions, model }} />
          </svg>
        ) : null}
      </div>
    </div>
  );
}
