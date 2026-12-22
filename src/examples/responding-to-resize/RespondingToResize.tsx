import { useDimensions } from './useDimensions';

export function RespondingToResize() {
  const { ref: divRef, dimensions } = useDimensions();

  return (
    <div ref={divRef} className="relative w-full h-full">
      {dimensions && (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Two crossing diagonal lines that fill the window"
        >
          <line
            x1={0}
            y1={dimensions.height}
            x2={dimensions.width}
            y2={0}
            stroke="black"
            strokeWidth={30}
            opacity={0.5}
          />
          <line
            x1={0}
            y1={0}
            x2={dimensions.width}
            y2={dimensions.height}
            stroke="black"
            strokeWidth={30}
            opacity={0.5}
          />
        </svg>
      )}
    </div>
  );
}
