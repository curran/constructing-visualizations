import type { LausRow } from './lausRow';
import type { ScaleChoice } from './types';

export const rateValue = (row: LausRow) => row.unemployment_rate;

export const title = 'County unemployment rate, 2016 annual average';
export const xLabel = 'Unemployment rate (%)';
export const year = 2016;

export const classCounts = [3, 4, 5, 6, 7];
export const defaultChoice: ScaleChoice = {
  kind: 'quantile',
  classCount: 4,
  palette: 'inferno',
};
export const rampSteps = 60;
export const binCount = 40;

export const missingColor = '#ccc';
export const tintAmount = 0.8;
export const barGap = 1;
export const seamOverlap = 0.5;
export const maskId = 'rate-histogram-mask';

export const valueTickSpacing = 70;
export const countTicks = 4;
export const labelFontSize = 13;
export const xLabelOffset = 6;
