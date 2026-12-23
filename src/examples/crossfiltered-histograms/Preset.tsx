import { clearButton } from './clearButton';

interface Props {
  count: number;
  total: number;
  preset: () => void;
}

export function Preset({ count, total, preset }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <output>
        {count} of {total} matching records
      </output>
      <button className={clearButton} onClick={preset}>
        Set mass 3,500–4,000 g and bill length 40–45 mm
      </button>
    </div>
  );
}
