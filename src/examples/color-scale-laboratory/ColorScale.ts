export interface ColorScale {
  color: (value: number) => string;
  colors: string[];
  thresholds: number[];
}

export interface ColorBand {
  x0: number;
  x1: number;
  color: string;
}
