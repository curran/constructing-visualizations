import type { DateRange, Incident } from './types';
import { day, matchesDate } from './dates';

interface Props {
  rows: Incident[];
  range: DateRange | null;
  set: (range: DateRange | null) => void;
}

const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

export function DateControls({ rows, range, set }: Props) {
  const selected = rows.filter((row) => matchesDate(row.date, range));
  const mapped = selected.filter((row) => row.coordinates);
  const unknown = mapped.filter((row) => row.total === null);
  const start = range ? iso(range[0]) : '';
  const end = range ? iso(range[1] - day) : '';
  return (
    <form
      key={start + end}
      className="flex flex-wrap gap-2 text-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const first = Date.parse(String(form.get('first')));
        const last = Date.parse(String(form.get('last')));
        if (first <= last) set([first, last + day]);
        else window.alert('Choose an end date on or after the start.');
      }}
    >
      <label>
        From <input type="date" name="first" defaultValue={start} required />
      </label>
      <label>
        Through <input type="date" name="last" defaultValue={end} required />
      </label>
      <button className="border px-2">Apply UTC dates</button>
      <button type="button" onClick={() => set(null)}>
        All dates
      </button>
      <output>
        {selected.length} incidents · {mapped.length} mapped · {unknown.length}
        {' '}hollow circles with unknown counts
      </output>
    </form>
  );
}
