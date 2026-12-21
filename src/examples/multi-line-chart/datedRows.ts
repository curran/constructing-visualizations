import { utcFormat, utcParse } from 'd3-time-format';
import type { MacroRow } from './parseMacroRow';

const parseDay = utcParse('%Y-%m-%d');
const formatDay = utcFormat('%Y-%m-%d');

export function date(row: MacroRow): Date {
  const parsed = parseDay(row.date);
  return parsed && formatDay(parsed) === row.date ? parsed : new Date(NaN);
}

export function datedRows(data: MacroRow[] | null) {
  return (
    data
      ?.filter((row) => Number.isFinite(+date(row)))
      .sort((a, b) => +date(a) - +date(b)) ?? null
  );
}
