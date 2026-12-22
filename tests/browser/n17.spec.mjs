import { test, expect } from '@playwright/test';

const url = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=46';

test('network highlights neighbors on hover and keyboard focus', async ({page}) => {
  await page.goto(url);
  const graph = page.getByRole('group', {name: /Interactive Star Wars/});
  const nodes = graph.locator('circle');
  const edges = graph.locator('line');
  await expect(nodes).toHaveCount(21);
  await expect(edges).toHaveCount(60);
  await expect(nodes.first()).toHaveAttribute('aria-label', /neighbors/);
  const target = nodes.first();
  await target.dispatchEvent('pointerenter');
  await expect(graph.locator('circle[opacity="0.15"]').first()).toBeAttached();
  await expect(graph.locator('line[stroke-opacity="0.08"]').first()).toBeAttached();
  await target.dispatchEvent('pointerleave');
  await expect(graph.locator('circle[opacity="1"]')).toHaveCount(21);
  await target.focus();
  await expect(target).toHaveAttribute('stroke','#d95f02');
  await expect(graph.locator('circle[opacity="0.15"]').first()).toBeAttached();
  await target.press('Escape');
  await expect(graph.locator('circle[opacity="1"]')).toHaveCount(21);
  await expect(graph.locator('line[stroke-opacity="0.6"]')).toHaveCount(60);
});

test('network zoom and reset keep the same character and link counts', async ({page}) => {
  await page.goto(url);
  const graph = page.getByRole('group', {name: /Interactive Star Wars/});
  const layer = graph.locator('g').first();
  await expect(graph.locator('circle')).toHaveCount(21);
  await graph.hover({position:{x:20,y:20}});
  await page.mouse.wheel(0,-300);
  await expect(layer).toHaveAttribute('transform', /scale\((?!1\))/);
  await page.getByRole('button',{name:'Reset view'}).click();
  await expect(layer).toHaveAttribute('transform','translate(0,0) scale(1)');
  await expect(graph.locator('circle')).toHaveCount(21);
  await expect(graph.locator('line')).toHaveCount(60);
});
