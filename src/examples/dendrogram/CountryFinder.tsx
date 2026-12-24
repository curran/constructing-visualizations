import { useState } from 'react';

interface Place {
  name: string;
  m49_code: string;
  parent_m49: string;
  iso_alpha3: string;
}

interface Props {
  rows: Place[];
  missing?: string[];
}

export function CountryFinder({ rows, missing = [] }: Props) {
  const [code, setCode] = useState('KEN');
  const leaves = rows.filter((row) => row.iso_alpha3);
  const byId = new Map(rows.map((row) => [row.m49_code, row]));
  let place = leaves.find((row) => row.iso_alpha3 === code);
  const names: string[] = [];
  while (place && names.length < rows.length) {
    names.push(place.name);
    place = byId.get(place.parent_m49);
  }
  return (
    <div className="flex flex-wrap gap-2 px-2 text-sm">
      <label>
        Find country or area{' '}
        <select
          className="max-w-48 border"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        >
          {leaves.map((row) => (
            <option key={row.m49_code} value={row.iso_alpha3}>
              {row.name}
            </option>
          ))}
        </select>
      </label>
      <output>
        {names.join(' → ')}
        {missing.includes(code) && ' · No matching positive population'}
      </output>
      {!!missing.length && <span>{missing.length} omitted from layout</span>}
    </div>
  );
}
