// D3 computes these examples' geometry; React draws their marks in JSX.
// Only their axes hand a group to D3, because d3-axis generates the ticks.
// Examples whose marks later animate or take a behavior keep their joins.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const examples = [
  'responsive-pseudo-scatter-plot',
  'labeled-marks-and-channels',
  'ranked-population-bar-chart',
  'grouped-bar-chart',
  'stacked-bar-chart',
  'normalized-stacked-bar-chart',
];

for (const example of examples) {
  test(example + ' draws its marks without a D3 selection', () => {
    const directory = 'src/examples/' + example + '/';
    const sources = readdirSync(directory).filter(file => /\.tsx?$/.test(file));
    assert.ok(sources.includes('Marks.tsx') || sources.includes('ChannelPanel.tsx'));
    for (const file of sources) {
      if (file === 'Axes.tsx') continue;
      const source = readFileSync(directory + file, 'utf8');
      assert.doesNotMatch(source, /from 'd3-selection'/, directory + file);
      assert.doesNotMatch(source, /\.join\(/, directory + file);
    }
  });
}
