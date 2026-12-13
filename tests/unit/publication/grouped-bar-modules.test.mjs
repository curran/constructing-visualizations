import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {measure} from '../../../scripts/source-metrics.mjs';
test('grouped bar listing modules fit whole-file budget',()=>{
 for(const name of ['GroupedBarChart.tsx','model.ts','scales.ts','Labels.tsx','Marks.tsx']){
  const [lines,width]=measure(readFileSync('src/examples/grouped-bar-chart/'+name,'utf8'));
  assert.ok(lines<=50&&width<=80,name);
 }
});
