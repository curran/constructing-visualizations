import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = path => readFileSync(path, 'utf8');
const registry = JSON.parse(read('docs/diagram-registry.json'));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1160, height: 900 } });
  await page.setContent('<style>body{font:14px serif}section{display:flex;gap:30px}svg{width:33pc;height:auto}svg+svg{filter:grayscale(1)}</style>');
  const issues = [];
  for (const { id, filename } of registry) {
    // Keep each pair isolated from the other diagrams.
    const source = read('public/diagrams/' + filename);
    const problems = await page.evaluate(async ({ id, source }) => {
      const title = document.createElement('h2');
      title.textContent = id;
      const row = document.createElement('section');
      document.body.append(title, row);
      const root = row.attachShadow({ mode: 'open' });
      root.innerHTML = '<style>svg{width:33pc;height:auto}svg+svg{filter:grayscale(1)}</style>' + source + source;
      const svg = root.querySelector('svg');
      await document.fonts.ready;
      const box = svg.getBBox();
      const v = svg.viewBox.baseVal;
      const gaps = [box.y - v.y, v.y + v.height - box.y - box.height];
      const errors = [];
      if (Math.min(...gaps) < 0 || box.x < 0 || box.x + box.width > v.width) errors.push('clipped');
      if (Math.max(...gaps) > 12) errors.push('vertical whitespace');
      const labels = [...svg.querySelectorAll('text')];
      labels.forEach((node, i) => {
        const a = node.getBBox();
        for (const other of labels.slice(0, i)) {
          const b = other.getBBox();
          if (a.x < b.x + b.width && b.x < a.x + a.width &&
              a.y < b.y + b.height && b.y < a.y + a.height)
            errors.push(node.textContent + ' overlaps ' + other.textContent);
        }
      });
      return errors.map(error => id + ': ' + error);
    }, { id, source });
    issues.push(...problems);
  }
  await page.screenshot({ path: 'diagram-proof.png', fullPage: true });
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
