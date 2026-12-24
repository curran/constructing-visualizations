import type { DateRange, Incident, MonthBin } from './types';

export const day = 86_400_000;

export function matchesDate(date: number | null, selected: DateRange | null) {
  return (
    selected === null ||
    (date !== null && date >= selected[0] && date < selected[1])
  );
}

function utcInputDay(value: unknown) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return NaN;
  const date = new Date(value);
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value
    ? +date
    : NaN;
}

export function dateInputRange(
  first: unknown,
  last: unknown,
): DateRange | null {
  const start = utcInputDay(first);
  const end = utcInputDay(last);
  return start <= end ? [start, end + day] : null;
}
const monthStart = (date: number, offset = 0) => {
  const utc = new Date(date);
  return Date.UTC(utc.getUTCFullYear(), utc.getUTCMonth() + offset);
};

export function monthlyTotals(data: Incident[]): MonthBin[] {
  const totals = new Map<number, number>();
  for (const row of data) {
    if (row.date === null) continue;
    const month = monthStart(row.date);
    totals.set(month, (totals.get(month) ?? 0) + (row.total ?? 0));
  }
  const months = [...totals.keys()].sort((a, b) => a - b);
  if (!months.length) return [];
  const bins: MonthBin[] = [];
  for (let start = months[0]; start <= months.at(-1)!;) {
    const end = monthStart(start, 1);
    bins.push({ start, end, total: totals.get(start) ?? 0 });
    start = end;
  }
  return bins;
}
