// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q08.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('county paths gray, black on hover and accessible at mobile size', async ({ page }) => {
  await page.goto(example(33));
  const svg = page.getByRole('img', { name: /simple county map/i });
  const counties = svg.locator('path');
  await expect(counties).toHaveCount(3221);
  await expect(counties.first()).toHaveAttribute('fill','#d0d0d0');
  await counties.first().dispatchEvent('pointerenter');
  await expect(counties.first()).toHaveAttribute('fill','black');
  await counties.first().dispatchEvent('pointerleave');
  await expect(counties.first()).toHaveAttribute('fill','#d0d0d0');
  await expect(counties.first()).toHaveAttribute('stroke','black');
  await expect(page.locator('header, footer, svg text')).toHaveCount(0);
  await page.setViewportSize({ width: 375, height: 650 });
  await expect(svg).toHaveAttribute('width','375');
});
