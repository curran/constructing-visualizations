import { cellOpacity } from './renderCells';

interface RegionKeyProps {
  regions: string[];
  color: (region: string) => string;
}

export function RegionKey({ regions, color }: RegionKeyProps) {
  return (
    <ul
      className="flex flex-wrap justify-center gap-x-4 gap-y-1 pb-2 text-sm"
      aria-label="Regions"
    >
      {regions.map((region) => (
        <li key={region} className="flex items-center gap-1">
          <span
            className="inline-block h-3 w-3 rounded-full"
            style={{ background: color(region), opacity: cellOpacity }}
          />
          {region}
        </li>
      ))}
    </ul>
  );
}
