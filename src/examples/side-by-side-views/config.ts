import type { PenguinRow } from './PenguinRow';
import type { Margin } from './margin';

export const margin: Margin = { top: 60, right: 30, bottom: 60, left: 80 };
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 40;

export const scatterTitle = 'Palmer Penguins';
export const barChartTitle = 'Species Summary';

export const scatterStaggerMaxDelay = 500;
export const scatterDuration = 800;
export const barDuration = 800;
export const barStaggerMaxDelay = 300;
export const axisTransitionDelay = 100;
export const axisTransitionDuration = 600;

export const markRadius = 3;
export const barPadding = 0.25;

export const colorRange = ['#4E79A7', '#F28E2B', '#59A14F'];
export const colorValue = (row: PenguinRow) => row.species;
