import { useEffect, useRef } from 'react';
import { renderNetwork } from './renderNetwork';

export function NodesAndLinks() {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current) renderNetwork(ref.current);
  }, []);

  return (
    <svg
      className="w-full h-full"
      viewBox="0 0 600 300"
      role="img"
      aria-label="Luke, Leia, and Han are each linked to both others"
    >
      <g ref={ref} />
    </svg>
  );
}
