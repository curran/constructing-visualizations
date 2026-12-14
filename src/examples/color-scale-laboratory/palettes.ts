import {
  interpolateBlues,
  interpolateInferno,
  interpolateViridis,
} from 'd3-scale-chromatic';

export type PaletteId = 'inferno' | 'viridis' | 'blues';

export const paletteOptions: { value: PaletteId; label: string }[] = [
  { value: 'inferno', label: 'Inferno' },
  { value: 'viridis', label: 'Viridis' },
  { value: 'blues', label: 'Blues' },
];

const palettes: Record<
  PaletteId,
  { interpolate: (t: number) => string; range: [number, number] }
> = {
  inferno: { interpolate: interpolateInferno, range: [0, 0.95] },
  viridis: { interpolate: interpolateViridis, range: [0, 1] },
  blues: { interpolate: interpolateBlues, range: [0.15, 1] },
};

export function paletteInterpolator(id: PaletteId) {
  const { interpolate, range } = palettes[id];
  const [start, end] = range;
  return (t: number) => interpolate(start + (end - start) * t);
}

export function paletteColors(id: PaletteId, count: number) {
  const interpolate = paletteInterpolator(id);
  return Array.from({ length: count }, (_, i) => interpolate(i / (count - 1)));
}
