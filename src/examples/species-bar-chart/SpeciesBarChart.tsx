import { useDimensions } from './useDimensions';
import { useMeasureState } from './useMeasureState';
import { useSpeciesBars } from './useSpeciesBars';
import { title, xAxisLabel } from './config';
import { MeasureHeader } from './MeasureHeader';
import { DataStatus } from './DataStatus';
import { Bars } from './Bars';
import { Axes } from './Axes';
import { Labels } from './Labels';

export function SpeciesBarChart() {
  const { ref: divRef, dimensions } = useDimensions();
  const menu = useMeasureState();
  const { measure } = menu;
  const bars = useSpeciesBars({ dimensions, measure });
  const { data, error, aggregated, scales } = bars;
  const ariaLabel = `Bar chart of ${title} by species showing ${measure.label}`;
  const format = measure.format;

  return (
    <div className="flex w-full h-full">
      <MeasureHeader {...menu} />
      <div ref={divRef} className="relative flex-1 min-w-0">
        <DataStatus data={data} error={error} />
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={ariaLabel}
        >
          {aggregated && scales && dimensions && (
            <>
              <Bars data={aggregated} scales={scales} />
              <Axes
                scales={scales}
                height={dimensions.height}
                yTickFormat={format}
              />
              <Labels
                {...dimensions}
                xAxisLabel={xAxisLabel}
                yAxisLabel={measure.label}
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
