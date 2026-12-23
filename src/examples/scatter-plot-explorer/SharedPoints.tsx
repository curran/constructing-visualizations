import type { PenguinRow } from './PenguinRow';
import { useInteraction } from './InteractionContext';

export function SharedPoints({ rows }: { rows: PenguinRow[] | null }) {
  const { xColumn, yColumn } = useInteraction();
  const xValue = xColumn.accessor;
  const yValue = yColumn.accessor;
  const groups = new Map<string, PenguinRow[]>();
  for (const row of rows ?? []) {
    const site = xValue(row) + ', ' + yValue(row);
    const group = groups.get(site) ?? [];
    group.push(row);
    groups.set(site, group);
  }
  const shared = [...groups].filter(([, group]) => group.length > 1);
  if (!shared.length) return null;
  return (
    <details
      className="absolute left-1 top-1 z-10 max-h-[45%] overflow-auto
        bg-white p-1 text-sm shadow"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary')?.focus();
        }
      }}
    >
      <summary className="cursor-pointer">
        {shared.length} shared positions
      </summary>
      {shared.map(([site, group]) => (
        <details key={site}>
          <summary className="cursor-pointer">
            ({site}) · {group.length} birds
          </summary>
          {group.map((d) => (
            <p key={d.id}>
              Row {d.id + 1} · {d.species}, {d.island}, {d.year} ·{' '}
              {d.body_mass_g} g · flipper {d.flipper_length_mm} mm
            </p>
          ))}
        </details>
      ))}
    </details>
  );
}
