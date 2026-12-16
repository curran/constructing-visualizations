import type { CountyJoin } from './countyIndicators';
import { formatCount } from './config.ts';

export function matrixSummary(
  join: CountyJoin | undefined,
  error: string | null,
) {
  if (!join) return error ? '' : 'Loading county indicators…';
  return (
    `${formatCount(join.counties.length)} counties matched ` +
    'on five-digit FIPS (' +
    `${join.acsOnly.length} ACS-only, ${join.cdcOnly.length} CDC-only). ` +
    'Each point is one county regardless of population; ' +
    'each panel uses every county with both values.'
  );
}
