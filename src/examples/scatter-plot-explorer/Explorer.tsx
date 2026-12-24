import { SharedPoints } from './SharedPoints';
import { useDimensions } from './useDimensions';
import { useExplorerScatter } from './useExplorerScatter';
import { ExplorerHeader } from './ExplorerHeader';
import { DataStatus } from './DataStatus';
import { Marks } from './Marks';
import { VoronoiOverlay } from './VoronoiOverlay';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { TooltipLayer } from './TooltipLayer';

export function Explorer() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error, filteredData, scales, ariaLabel, axisLabels } =
    useExplorerScatter(dimensions);

  return (
    <div className="flex w-full h-full">
      <ExplorerHeader />
      <div ref={divRef} className="relative flex-1 min-w-0">
        <SharedPoints rows={filteredData} />
        <DataStatus data={data} error={error} />
        <svg
          className="absolute inset-0 w-full h-full"
          role="group"
          aria-label={ariaLabel}
        >
          {filteredData && scales && dimensions && (
            <>
              <Marks data={filteredData} scales={scales} />
              <VoronoiOverlay
                data={filteredData}
                scales={scales}
                {...dimensions}
              />
              <Axes scales={scales} height={dimensions.height} />
              <Labels {...dimensions} {...axisLabels} />
            </>
          )}
        </svg>
        {filteredData && <TooltipLayer data={filteredData} />}
      </div>
    </div>
  );
}
