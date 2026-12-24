import type { PenguinRow } from './PenguinRow';

interface Props {
  id: string;
  row: PenguinRow | null;
  index: number | null;
  count: number;
}

export function PointDetails({ id, row, index, count }: Props) {
  return (
    <div
      className="min-h-12 border-t p-2 text-sm"
      aria-live="polite"
      aria-atomic="true"
    >
      {row && index !== null ? (
        <div id={id}>
          Record {index + 1} of {count}: {row.species}, {row.island}. Bill
          length {row.bill_length_mm} mm; bill depth {row.bill_depth_mm} mm.
          {' '}Year {row.year}. Mass {row.body_mass_g} g.
        </div>
      ) : (
        'No record selected.'
      )}
    </div>
  );
}
