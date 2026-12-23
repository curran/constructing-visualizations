import type { ReligionRow } from './parseReligionRow.ts';
import type { Model } from './model.ts';
import { filterRows } from './filterRows.ts';

interface Props {
  rows: ReligionRow[];
  model: Model;
}

export function Coverage({ rows, model }: Props) {
  const list = new Intl.ListFormat('en', { type: 'unit' });
  const valid = new Set(filterRows(rows));
  const entries = model.countries.map((code) => {
    const group = rows.filter((row) => row.iso3 === code);
    const notes = model.religionKeys.flatMap((key) => {
      const row = group.find((item) => item.religion === key);
      if (!row) return [key + ' (no row)'];
      if (!valid.has(row)) return [key + ' (' + (row.raw_2020 || 'gap') + ')'];
      if (row.pct_2020 !== 0) return [];
      return [key + (row.status_2020 ? ' (reported 0)' : ' (legacy 0)')];
    });
    const count = group.filter((row) => valid.has(row)).length;
    return { code, name: group[0]?.country, notes, count };
  });
  const partial = entries.filter((d) => d.count < model.religionKeys.length);
  return (
    <details className="max-h-32 overflow-auto px-2 text-sm">
      <summary className="cursor-pointer">
        Country key ·{' '}
        {list.format(partial.map((d) => d.code)) || 'None'}{' '}
        incomplete · shares use represented totals
      </summary>
      Legacy zeros may reflect rounding or missing source values.
      {entries.map(({ code, name, notes, count }) => (
        <p key={code}>
          {code} · {name} · {count}/{model.religionKeys.length} usable ·{' '}
          {list.format(notes)}
        </p>
      ))}
    </details>
  );
}
