import { test, expect } from '@playwright/test';
const url = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;
test('histogram hover changes gray to black and back', async ({page}) => {
  await page.goto(url(19));
  const bar = page.locator('.bars rect:not(.exiting)').first();
  await expect(bar).toHaveAttribute('fill','#d0d0d0');
  await bar.dispatchEvent('pointerenter');
  await expect(bar).toHaveAttribute('fill','#000');
  await bar.dispatchEvent('pointerleave');
  await expect(bar).toHaveAttribute('fill','#d0d0d0');
});
