// Preserve evidence even when a numeric point estimate is unavailable.
export function percentage(raw, location) {
  if (raw == null) throw new Error('Missing source column at ' + location);
  const token = raw.trim();
  if (!token) return { raw, status: 'blank', value: '' };
  if (['—', '–', '-', 'NA', 'N/A', '*'].includes(token)) {
    return { raw, status: 'marker', value: '' };
  }
  const match = /^([<>]?)\s*(\d+(?:\.\d+)?)%?$/.exec(token);
  if (!match || Number(match[2]) > 100) {
    throw new Error('Unexpected percentage at ' + location + ': ' + raw);
  }
  if (match[1]) return { raw, status: 'bounded', value: '' };
  return { raw, status: 'reported', value: Number(match[2]) };
}

export function pair(first, second) {
  const result = {};
  for (const [year, cell] of [[2010, first], [2020, second]]) {
    result['pct_' + year] = cell?.value ?? '';
    result['raw_' + year] = cell?.raw ?? '';
    result['status_' + year] = cell?.status ?? 'absent-year';
  }
  return result;
}
