import { scaleOrdinal } from 'd3-scale';

const palette = [
  '#4c78a8',
  '#f58518',
  '#54a24b',
  '#7a2e4d',
  '#cc8fbd',
  '#72b7b2',
];

export const regionColor = (regions: Iterable<string>) =>
  scaleOrdinal<string, string>()
    .domain([...regions].sort())
    .range(palette);
