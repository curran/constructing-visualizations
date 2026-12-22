import type { PenguinRow } from './PenguinRow';
import type { Margin } from './margin';

export const margin: Margin = { top: 60, right: 30, bottom: 60, left: 88 };
export const title = 'Palmer Penguins';
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const xAxisLabelOffset = 40;
export const yAxisLabelOffset = 58;

export const markRadius = 3;
export const hoveredMarkRadius = 5;

export const fadedOpacity = 0.25;
export const transitionDuration = 300;

export const circleStaggerMaxDelay = 500;
export const circleDuration = 800;
export const axisTransitionDelay = 100;
export const axisTransitionDuration = 600;

export const colorValue = (row: PenguinRow) => row.species;
export const colorRange = ['#4E79A7', '#F28E2B', '#59A14F'];
