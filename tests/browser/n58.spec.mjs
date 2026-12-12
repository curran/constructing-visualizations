import { test, expect } from '@playwright/test';
test('activity legend has reserved space and highlights bands in both modes', async ({page}) => {
  await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=32');
  const ticks = page.locator('.color-legend .tick');
  const marks = page.locator('.marks path');
  await expect(ticks.first()).toBeVisible();
  await expect(marks).toHaveCount(18);
  await expect(ticks).toHaveCount(18);
  for (const stream of [false, true]) {
    await page.getByRole('checkbox', {name:'Streamgraph'}).setChecked(stream);
    await ticks.first().dispatchEvent('pointerenter');
    await expect(marks.first()).toHaveAttribute('opacity','1');
    await expect(marks.nth(1)).toHaveAttribute('opacity','0.2');
    await ticks.first().dispatchEvent('pointerleave');
    await expect(marks.nth(1)).toHaveAttribute('opacity','1');
  }
  await page.setViewportSize({width:800,height:1250});
  const legend = page.getByLabel('Activity legend');
  await expect.poll(() => legend.evaluate(
    element => element.clientHeight >= element.scrollHeight,
  )).toBe(true);
  await page.setViewportSize({width:375,height:650});
  await expect(ticks.first()).toBeVisible();
  await ticks.last().focus();
  await expect(ticks.last()).toBeFocused();
  await expect(marks.last()).toHaveAttribute('opacity', '1');
  await expect(marks.first()).toHaveAttribute('opacity', '0.2');
  await expect(page.locator('details')).toHaveCount(0);
});
