import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('course panels and UTC validation use independent inputs', async () => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { prepareHistograms } = await server.ssrLoadModule(
      '/src/examples/small-multiples-histograms/prepareHistograms.ts',
    );
    const row = { body_mass_g: 4000, flipper_length_mm: 180,
      bill_length_mm: 40, bill_depth_mm: 17 };
    const { histograms } = prepareHistograms([
      row, { ...row, body_mass_g: 3500, bill_depth_mm: NaN },
    ]);
    for (const panel of histograms) {
      const count = panel.bins.reduce((sum, bin) => sum + bin.length, 0);
      assert.equal(count, panel.id === 'bill-depth' ? 1 : 2, panel.id);
    }
    const { datedRows } = await server.ssrLoadModule(
      '/src/examples/simple-line-chart/datedRows.ts',
    );
    const dates = ['2025-03-01', '2025-02-29', '2024-02-29'];
    const sorted = datedRows(dates.map(date => ({ date })));
    assert.deepEqual(sorted.map(r => r.date), ['2024-02-29', '2025-03-01']);
  } finally {
    await server.close();
  }
});
