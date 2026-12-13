export function parseMeasurement(value: string | undefined): number {
  return value?.trim() ? Number(value) : NaN;
}
