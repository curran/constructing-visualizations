import { countyId, type Counties } from './geo';

interface Props {
  geometry: Counties;
  rows: { GEOID: string }[];
  lookup: Map<string, number>;
}

export function Coverage({ geometry, rows, lookup }: Props) {
  const keys = new Set(rows.map((row) => row.GEOID.padStart(5, '0')));
  let matched = 0;
  let invalid = 0;
  let unmatched = 0;
  for (const feature of geometry.features) {
    const id = countyId(feature);
    if (lookup.has(id)) matched++;
    else if (keys.has(id)) invalid++;
    else unmatched++;
  }
  return (
    <p className="px-2 text-center text-sm">
      Boundaries · {matched} with income · {invalid} without a usable value ·{' '}
      {unmatched} without a matching ID
    </p>
  );
}
