import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('zero, missing and bounded shares remain distinguishable', async () => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    for (const dir of ['grouped', 'stacked', 'normalized-stacked']) {
      const base = '/src/examples/' + dir + '-bar-chart/';
      const { parseReligionRow } = await server.ssrLoadModule(base + 'parseReligionRow.ts');
      const { religionPopulations } = await server.ssrLoadModule(base + 'model.ts');
      const row = (iso3, religion, pct_2020, status_2020 = 'reported') =>
        parseReligionRow({ iso3, religion, country: iso3, population_2020: '100',
          pct_2020, status_2020 });
      const data = [row('AAA', 'a', '40'), row('AAA', 'b', '0'),
        row('AAA', 'c', '0', 'bounded'), row('BBB', 'a', '0')];
      assert.ok(Number.isNaN(data[2].pct_2020));
      assert.equal(data[1].pct_2020, 0);
      const model = religionPopulations(data);
      assert.ok(model.bars.every(b => Number.isFinite(b.high)));
      if (dir === 'grouped') assert.equal(model.missing.length, 3);
      if (dir === 'normalized-stacked') {
        const total = code => model.bars.filter(b => b.group === code)
          .reduce((sum, b) => sum + b.high - b.low, 0);
        assert.equal(total('AAA'), 1);
        assert.equal(total('BBB'), 0);
      }
    }
  } finally {
    await server.close();
  }
});
