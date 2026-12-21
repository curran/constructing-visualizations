import { utcFormat, utcParse } from 'd3-time-format';
import type { Incident } from './types';

const parseDay = utcParse('%B %d, %Y');
const formatDay = utcFormat('%B %-d, %Y');

function reportedDate(value: string): number | null {
  const match = /^(\w+) (\d{1,2}), (\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = `${match[1]} ${Number(match[2])}, ${match[3]}`;
  const date = parseDay(day);
  return date && formatDay(date) === day ? +date : null;
}

function coordinates(value: string): Incident['coordinates'] {
  const parts = value.split(',').map((part) => part.trim());
  if (parts.length !== 2 || parts.some((part) => part === '')) return null;
  const [lat, lon] = parts.map(Number);
  return Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lon) <= 180
    ? [lon, lat]
    : null;
}

export function parseIncident(raw: Record<string, string>): Incident {
  const count = raw['Total Dead and Missing']?.trim() ?? '';
  const total = /^\d+$/.test(count) ? Number(count) : null;
  return {
    raw,
    date: reportedDate(raw['Reported Date'] ?? ''),
    total: total !== null && Number.isSafeInteger(total) ? total : null,
    coordinates: coordinates(raw['Location Coordinates'] ?? ''),
  };
}
