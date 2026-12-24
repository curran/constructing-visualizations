import { expect, test } from '@playwright/test';

const open = (page, id) => page.goto('?hideSidebar=true&example=' + id);

test('023 exposes the exact preset and can clear it with the keyboard', async ({ page }) => {
  await open(page, 23);
  const count = page.locator('output').filter({ hasText: 'matching records' });
  const preset = page.getByRole('button', { name: /Set mass 3,500/ });
  await expect(count).toHaveText('344 of 344 matching records');
  await preset.focus();
  await preset.press('Enter');
  await expect(count).toHaveText('21 of 344 matching records');
  const clear = page.getByRole('button', { name: 'Clear filters' });
  await clear.focus();
  await clear.press('Enter');
  await expect(count).toHaveText('344 of 344 matching records');
});

for (const id of [11, 12, 15]) {
  test(id + ' discloses both coincident birds without pointer input', async ({ page }) => {
    await open(page, id);
    const shared = page.locator('summary').filter({ hasText: /shared positions/ });
    await shared.focus();
    await shared.press('Enter');
    const twins = page.locator('summary').filter({ hasText: '(37.9, 18.6)' });
    await twins.focus();
    await twins.press('Enter');
    const group = twins.locator('..');
    await expect(group.getByText(/3150 g · flipper/)).toBeVisible();
    await expect(group.getByText(/2925 g · flipper/)).toBeVisible();
    await twins.press('Escape');
    await expect(shared).toBeFocused();
    await expect(shared.locator('..')).not.toHaveAttribute('open', '');
  });
}

test('052 resets unsubmitted dates, applies inclusive dates, and keeps focus', async ({ page }) => {
  await page.route('**/migrant-deaths/*.csv', route => route.fulfill({
    contentType: 'text/csv',
    body: [
      'Reported Date,Total Dead and Missing,Location Coordinates',
      '"January 1, 2019",2,"10, 20"',
      '"January 2, 2019",,"30, 40"',
      '"January 3, 2019",4,',
      '"January 4, 2019",3,"50, 60"',
    ].join('\n'),
  }));
  await page.route('**/world-country-geometry/countries-110m.geojson', route =>
    route.fulfill({ json: { type: 'FeatureCollection', features: [] } }),
  );
  await open(page, 52);
  const from = page.locator('input[name="first"]');
  const through = page.locator('input[name="last"]');
  const all = page.getByRole('button', { name: 'All dates' });
  const apply = page.getByRole('button', { name: 'Apply UTC dates' });
  const count = page.locator('form output');
  const map = page.getByRole('img', { name: 'Map of reported migrant incidents' });
  await expect(count).toContainText('4 incidents · 3 mapped · 1');
  await from.fill('2019-01-02');
  await through.fill('2019-01-03');
  await all.click();
  await expect(from).toHaveValue('');
  await expect(through).toHaveValue('');
  await expect(count).toContainText('4 incidents · 3 mapped · 1');
  await from.fill('2019-01-02');
  await through.fill('2019-01-03');
  await apply.focus();
  await apply.press('Enter');
  await expect(apply).toBeFocused();
  await expect(count).toContainText('2 incidents · 1 mapped · 1');
  await expect(map.locator('circle')).toHaveCount(1);
  await expect(map.locator('circle')).toHaveAttribute('fill', 'white');
  await all.focus();
  await all.press('Enter');
  await expect(all).toBeFocused();
  await expect(from).toHaveValue('');
  await expect(through).toHaveValue('');
  await expect(map.locator('circle')).toHaveCount(3);
});

for (const id of [36, 37, 44, 45]) {
  test(id + ' exposes ancestry without hovering', async ({ page }) => {
    await open(page, id);
    await page.getByLabel('Find country or area').selectOption('DNK');
    await expect(page.locator('output')).toContainText('Denmark');
    await expect(page.locator('output')).toContainText('Northern Europe');
    await expect(page.locator('output')).toContainText('World');
  });
}

test('046 names actual shared-scene counts independently of visual hover', async ({ page }) => {
  await open(page, 46);
  const picker = page.getByLabel('Shared scenes with');
  await picker.selectOption('LUKE');
  await expect(page.locator('output')).toContainText('LEIA (17)');
  await picker.selectOption('LEIA');
  await expect(page.locator('output')).toContainText('LUKE (17)');
});
