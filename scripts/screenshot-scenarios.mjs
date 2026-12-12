// Interaction states for screenshots of interactive examples, so that each
// screenshot shows its topic rather than an idle view. Each scenario writes
// example-<id><suffix>.png; an empty suffix replaces the default image.
// Selectors mirror the book's scripts/capture-scenarios.mjs, which drives the
// same example code.

const timeout = 10_000;
const wait = (page, ms) => page.waitForTimeout(ms);

async function center(locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error('Element is not visible');
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

// 009: click the fourth circle, which selects it.
async function clickCircle(page) {
  const { x, y } = await center(page.locator('svg circle:nth-of-type(4)').first());
  await page.mouse.click(x + 6, y + 8);
  await page.evaluate(() => document.activeElement?.blur());
  await page.waitForSelector('svg circle[fill="white"]', { timeout });
}

// 010: hover near a circle, not on it. Its Voronoi cell still picks it up,
// and the other circles fade.
async function hoverNearCircle(page) {
  const { x, y } = await center(page.locator('svg circle:nth-of-type(4)').first());
  await page.mouse.move(x + 36, y + 30);
  await page.waitForSelector('svg circle[opacity="0.2"]', { timeout });
}

// 011, 012, 015: hover the mark nearest the middle of the plot to open its
// tooltip.
async function hoverCentralMark(page) {
  const point = await page.evaluate(() => {
    const svg = document.querySelector('.marks')?.ownerSVGElement;
    if (!svg) return null;
    const plot = svg.getBoundingClientRect();
    const cx = plot.left + plot.width / 2;
    const cy = plot.top + plot.height / 2;
    let nearest = null;
    let best = Infinity;
    for (const circle of svg.querySelectorAll('.marks circle')) {
      const box = circle.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const distance = (x - cx) ** 2 + (y - cy) ** 2;
      if (distance < best) [nearest, best] = [{ x, y }, distance];
    }
    return nearest;
  });
  if (!point) throw new Error('Missing marks');
  await page.mouse.move(point.x, point.y);
  await page.waitForSelector('[role="tooltip"]', { timeout });
  await wait(page, 500);
}

// 013: hover Gentoo, the second legend entry; the other species fade.
async function legendHover(page) {
  const swatch = page.locator('.color-legend g.tick:nth-of-type(2) circle');
  const { x, y } = await center(swatch.first());
  await page.mouse.move(x, y);
  await page.waitForFunction(
    () => document.querySelectorAll('.marks circle[style*="opacity: 0.2"]').length > 0,
    null,
    { timeout },
  );
  await wait(page, 500);
}

// Center of the first bar whose datum passes `test`, as a page position.
async function barPoint(page, test) {
  const point = await page.evaluate((source) => {
    const match = new Function('d', `return (${source})(d)`);
    const bar = [...document.querySelectorAll('.bars rect')].find(
      (rect) => rect.__data__ && match(rect.__data__),
    );
    if (!bar) return null;
    const box = bar.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height * 0.6 };
  }, test.toString());
  if (!point) throw new Error('Missing bar');
  return point;
}

const someMarkFaded = () =>
  [...document.querySelectorAll('.marks circle')].some(
    (circle) => Number.parseFloat(getComputedStyle(circle).opacity) < 1,
  );

// 017: hover the Gentoo bar; Gentoo marks grow and the rest fade.
async function hoverGentooBar(page) {
  const { x, y } = await barPoint(page, (d) => d.species === 'Gentoo');
  await page.mouse.move(x, y);
  await page.waitForFunction(someMarkFaded, null, { timeout });
  await wait(page, 800);
}

// 019: hover the tallest body-mass bar, 3,400 to 3,600 g.
async function hoverTallestBar(page) {
  const { x, y } = await barPoint(page, (d) => d.x0 === 3400);
  await page.mouse.move(x, y);
  await page.waitForFunction(
    () => document.body.innerText.includes(': 40 penguins'),
    null,
    { timeout },
  );
}

// Position of a data value on an axis, interpolated from its end ticks.
function interpolate(ticks, value) {
  const [a, b] = [ticks[0], ticks.at(-1)];
  return a.x + ((value - a.value) * (b.x - a.x)) / (b.value - a.value);
}

// 018: brush bill lengths 40-50 mm and bill depths 15-19 mm.
async function billBrush(page) {
  const axes = await page.evaluate(() => {
    const overlay = document.querySelector('.brush-overlay .overlay');
    if (!overlay) return null;
    const svg = overlay.ownerSVGElement;
    const ticks = (axis, key) =>
      [...svg.querySelectorAll(`.${axis} .tick`)]
        .map((tick) => ({
          value: Number(tick.querySelector('text').textContent.replace(/,/g, '')),
          x: tick.getScreenCTM()[key],
        }))
        .sort((a, b) => a.value - b.value);
    return { x: ticks('x-axis', 'e'), y: ticks('y-axis', 'f') };
  });
  if (!axes) throw new Error('Missing brush overlay');
  const [x0, x1] = [40, 50].map((value) => interpolate(axes.x, value));
  const [y0, y1] = [19, 15].map((value) => interpolate(axes.y, value));
  await page.mouse.move(x0, y0);
  await page.mouse.down();
  await page.mouse.move(x1, y1, { steps: 12 });
  await page.mouse.up();
  await page.waitForFunction(someMarkFaded, null, { timeout });
  await wait(page, 1500);
}

// 022-024: drag across the histogram whose label contains `label`.
async function brushHistogram(page, label, low, high) {
  const brush = await page.evaluate((label) => {
    const svg = [...document.querySelectorAll('svg[aria-label*="histogram"]')].find(
      (el) => el.getAttribute('aria-label').toLowerCase().includes(label),
    );
    if (!svg) return null;
    const overlay = svg.querySelector('.overlay');
    overlay.scrollIntoView({ block: 'center' });
    const box = overlay.getBoundingClientRect();
    const axis = [...svg.querySelectorAll(':scope > g')].find(
      (g) =>
        g.querySelector('.tick') &&
        g.getAttribute('transform')?.startsWith('translate(0,'),
    );
    const ticks = [...axis.querySelectorAll('.tick')]
      .map((tick) => ({
        value: Number(tick.querySelector('text').textContent.replace(/,/g, '')),
        x: tick.getScreenCTM().e,
      }))
      .sort((a, b) => a.value - b.value);
    return { y: box.top + box.height / 2, ticks };
  }, label);
  if (!brush) throw new Error(`Missing ${label} histogram`);
  await page.mouse.move(interpolate(brush.ticks, low), brush.y);
  await page.mouse.down();
  await page.mouse.move(interpolate(brush.ticks, high), brush.y, { steps: 12 });
  await page.mouse.up();
}

async function waitForMatches(page, limit) {
  await page.waitForFunction(
    (limit) => {
      const count = document.body.innerText.match(/(\d+) of (\d+) matching records/);
      return count && +count[1] > 0 && +count[1] < limit;
    },
    limit,
    { timeout },
  );
}

async function bodyMassBrush(page) {
  await brushHistogram(page, 'body mass', 3500, 4000);
  await waitForMatches(page, 344);
  await wait(page, 1000);
}

async function bodyMassAndBillBrush(page) {
  await bodyMassBrush(page);
  await brushHistogram(page, 'bill length', 40, 45);
  await waitForMatches(page, 60);
  await wait(page, 1000);
}

// 041: 40-pixel cells, overlay on (V), pointer on the first series.
async function quantizedLookup(page) {
  await page.locator('select').first().selectOption('40');
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('v');
  await page.waitForSelector('[data-testid="voronoi-overlay"] rect', { timeout });
  const point = await page.evaluate(() => {
    const line = document.querySelector('svg path[stroke="#4e79a7"]');
    if (!line) return null;
    const p = line.getPointAtLength(line.getTotalLength() * 0.3);
    const m = line.getScreenCTM();
    return { x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f };
  });
  if (!point) throw new Error('Missing first series');
  await page.mouse.move(point.x, point.y);
  await wait(page, 300);
}

// 046: hover Luke; his neighbors stay dark and the rest fade.
async function hoverLuke(page) {
  const point = await page.evaluate(() => {
    const circle = [...document.querySelectorAll('svg circle')].find(
      (node) => node.__data__?.id === 'LUKE',
    );
    if (!circle) return null;
    const box = circle.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  });
  if (!point) throw new Error('Missing LUKE circle');
  await page.mouse.move(point.x, point.y);
  await page.waitForSelector('svg circle[opacity="0.15"]', { timeout });
  await wait(page, 300);
}

// 049 and 056: turn on the first checkbox (alternative palette, show values).
async function checkFirstBox(page) {
  await page.getByRole('checkbox').first().check();
  await page.evaluate(() => document.activeElement?.blur());
  await wait(page, 500);
}

export const scenarios = {
  '009': [{ suffix: '', run: clickCircle }],
  '010': [{ suffix: '', run: hoverNearCircle }],
  '011': [{ suffix: '', run: hoverCentralMark }],
  '012': [{ suffix: '', run: hoverCentralMark }],
  '013': [{ suffix: '', run: legendHover }],
  '015': [{ suffix: '', run: hoverCentralMark }],
  '017': [{ suffix: '', run: hoverGentooBar }],
  '018': [{ suffix: '', run: billBrush }],
  '019': [{ suffix: '', run: hoverTallestBar }],
  '022': [{ suffix: '', run: bodyMassBrush }],
  '023': [{ suffix: '', run: bodyMassAndBillBrush }],
  '024': [{ suffix: '', run: bodyMassAndBillBrush }],
  '041': [{ suffix: '', run: quantizedLookup }],
  '046': [{ suffix: '', run: hoverLuke }],
  '049': [{ suffix: '-checked', run: checkFirstBox }],
  '056': [{ suffix: '-values', run: checkFirstBox }],
};
