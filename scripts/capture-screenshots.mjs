import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { scenarios } from './screenshot-scenarios.mjs';

const args = new Map(
  process.argv.slice(2).map((argument) => {
    const [key, value = 'true'] = argument.replace(/^--/, '').split('=');
    return [key, value];
  }),
);
const output = path.resolve(args.get('output') || 'screenshots');
const baseUrl =
  args.get('base-url') ||
  process.env.SCREENSHOT_BASE_URL ||
  'http://127.0.0.1:5173/constructing-visualizations/';
const width = Number(args.get('width') || 1920);
const height = Number(args.get('height') || 1080);
const waitMs = Number(args.get('wait-ms') || 1000);
const registry = JSON.parse(
  await readFile('docs/example-registry.json', 'utf8'),
);
const examples = registry
  .filter((entry) => /^\d+$/.test(entry.id))
  .sort((a, b) => Number(a.id) - Number(b.id));
const selectedIds = args.get('example')
  ? new Set(
      args
        .get('example')
        .split(',')
        .map((id) => id.padStart(3, '0')),
    )
  : null;
const targets = selectedIds
  ? examples.filter((entry) => selectedIds.has(entry.id))
  : examples;

if (!targets.length) throw new Error('No matching examples');
if (![width, height, waitMs].every(Number.isFinite)) {
  throw new Error('Width, height, and wait-ms must be numbers');
}

// An empty suffix replaces the idle capture; other suffixes add an image.
function shotsFor(id) {
  const extra = scenarios[id] ?? [];
  return extra.some((shot) => shot.suffix === '')
    ? extra
    : [{ suffix: '' }, ...extra];
}

await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH,
});
// Reduced motion lets transitions settle before each capture.
const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
const results = [];

for (const example of targets) {
  const id = example.id.padStart(3, '0');
  for (const { suffix, run } of shotsFor(id)) {
    const errors = [];
    const onPageError = (error) => errors.push(`pageerror: ${error.message}`);
    const onConsole = (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    };
    page.on('pageerror', onPageError);
    page.on('console', onConsole);
    const screenshot = path.join(output, `example-${id}${suffix}.png`);
    const scenario = run?.name ?? null;

    try {
      const url = new URL(baseUrl);
      url.searchParams.set('example', String(Number(example.id)));
      url.searchParams.delete('hideSidebar');
      await page.goto(url.href, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });
      const sidebar = page.locator('nav[aria-label="Examples"]');
      await sidebar.waitFor({ state: 'visible', timeout: 10000 });
      await page.keyboard.press('Escape');
      await sidebar.waitFor({ state: 'detached', timeout: 5000 });
      await page.waitForTimeout(waitMs);
      await run?.(page);
      await page.screenshot({ path: screenshot, fullPage: true });
      results.push({ id, title: example.title, scenario, screenshot, errors });
      console.log(`Captured ${id}${suffix}: ${example.title}`);
    } catch (error) {
      results.push({
        id,
        title: example.title,
        scenario,
        screenshot,
        errors,
        error: String(error),
      });
      console.error(`Failed ${id}${suffix}: ${error.message}`);
    } finally {
      page.removeListener('pageerror', onPageError);
      page.removeListener('console', onConsole);
      await page.mouse.move(0, 0);
    }
  }
}

await writeFile(
  path.join(output, 'manifest.json'),
  JSON.stringify(
    {
      baseUrl,
      viewport: { width, height },
      sidebar: 'closed via Escape',
      reducedMotion: 'reduce',
      results,
    },
    null,
    2,
  ),
);
await browser.close();

const failures = results.filter((result) => result.error);
console.log(
  `Done: ${results.length} screenshots, ${failures.length} failed, output ${output}`,
);
if (failures.length) process.exitCode = 1;
