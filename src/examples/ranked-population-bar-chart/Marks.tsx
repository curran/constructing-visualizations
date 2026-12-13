import type { Population } from './parsePopulation.ts';
import type { makeScales } from './makeScales.ts';
import { country, population } from './rankCountries.ts';

export function Marks({
  rows,
  scales,
}: {
  rows: Population[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
}) {
  const { x, y } = scales;
  return (
    <g className="marks">
      {rows.map((row) => (
        <rect
          key={country(row)}
          x={x(0)}
          y={y(country(row)) ?? 0}
          height={y.bandwidth()}
          width={x(population(row)) - x(0)}
          fill="black"
        />
      ))}
    </g>
  );
}
