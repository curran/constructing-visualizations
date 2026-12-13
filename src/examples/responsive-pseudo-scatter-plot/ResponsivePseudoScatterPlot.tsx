import { Marks } from './Marks';
import { useDimensions } from './useDimensions';

export function ResponsivePseudoScatterPlot() {
  const { ref: divRef, dimensions } = useDimensions();

  return (
    <div ref={divRef} className="relative w-full h-full">
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Responsive scatter plot showing 6 data points"
      >
        {dimensions && dimensions.width > 0 && dimensions.height > 0 ? (
          <Marks width={dimensions.width} height={dimensions.height} />
        ) : null}
      </svg>
    </div>
  );
}
