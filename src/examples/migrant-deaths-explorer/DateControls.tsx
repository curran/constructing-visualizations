import { useEffect, useRef } from 'react';
import type { DateRange, Incident } from './types';
import { day, matchesDate, dateInputRange } from './dates';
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
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => formRef.current?.reset(), [start, end]);
  function clear() {
    formRef.current?.reset();
    set(null);
  }
  return (
    <form
      ref={formRef}
      className="flex flex-wrap gap-2 text-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const next = dateInputRange(form.get('first'), form.get('last'));
        if (next) set(next);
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
      <button type="button" onClick={clear}>
        All dates
      </button>
      <output>
        {selected.length} incidents · {mapped.length} mapped · {unknown.length}
        {' '}hollow circles with unknown counts
      </output>
    </form>
  );
}
