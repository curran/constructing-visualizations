import { useDimensions } from './useDimensions';
import { useEncodingState } from './useEncodingState';
import { useMenuScatter } from './useMenuScatter';
import { scatterAriaLabel } from './columns';
import { EncodingMenus } from './EncodingMenus';
import { DataStatus } from './DataStatus';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';

export function ScatterPlotWithMenus() {
  const { ref: divRef, dimensions } = useDimensions();
  const encoding = useEncodingState();
  const { xColumn, yColumn } = encoding;
  const { data, error, filteredData, scales } = useMenuScatter({
    dimensions,
    xColumn,
    yColumn,
  });
  const values = { xValue: xColumn.accessor, yValue: yColumn.accessor };

  return (
    <div className="flex w-full h-full">
      <EncodingMenus {...encoding} />
      <div ref={divRef} className="relative flex-1 min-w-0">
        <DataStatus data={data} error={error} />
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={scatterAriaLabel(xColumn, yColumn)}
        >
          {filteredData && scales && dimensions && (
            <>
              <Marks data={filteredData} scales={scales} {...values} />
              <Axes scales={scales} height={dimensions.height} />
              <Labels
                {...dimensions}
                xAxisLabel={xColumn.label}
                yAxisLabel={yColumn.label}
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
