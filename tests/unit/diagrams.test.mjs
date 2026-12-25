import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('diagram registry matches the standalone SVG assets', () => {
  const diagrams = JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8'));
  assert.equal(diagrams.length, 46);
  assert.deepEqual([...new Set(diagrams.map(d => d.chapter))],
    Array.from({ length: 12 }, (_, i) => i + 1));
  assert.ok(diagrams.some(d => d.id === 'animation-frame-throttling' && d.chapter === 12));
  assert.equal(new Set(diagrams.map(d => d.id)).size, diagrams.length);
  assert.deepEqual(readdirSync('public/diagrams').sort(), diagrams.map(d => d.filename).sort());
  for (const d of diagrams) {
    const svg = readFileSync('public/diagrams/' + d.filename, 'utf8');
    assert.match(svg, /<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    assert.match(svg, /viewBox="[^"]+"/);
    assert.ok(svg.includes('>' + d.title + '</title>'));
    assert.ok(svg.includes('>' + d.description + '</desc>'));
    assert.match(d.id, /^[a-z][a-z0-9-]*$/);
    assert.doesNotMatch(svg, /<!|<image|<style|\bon\w+\s*=|href\s*=|src\s*=|url\s*\(|@import/i);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|(?:href|src)="https?:/i);
    assert.equal(d.filename, d.id + '.svg');
    assert.ok(d.title && d.description && d.chapter);
  }
});

test('diagram typography, artboards, ink and semantic exceptions', () => {
  const style = JSON.parse(readFileSync('docs/diagram-style.json', 'utf8'));
  const registry = JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8'));
  assert.equal(Object.keys(style.accents).length, 4);
  for (const { id, filename } of registry) {
    const svg = readFileSync('public/diagrams/' + filename, 'utf8');
    const attrs = tag => Object.fromEntries(
      [...tag.matchAll(/([\w-]+)="([^"]+)"/g)].map(([, k, v]) => [k, v])
    );
    const root = attrs(svg.split('>')[0]);
    const [x, y, width, height] = root.viewBox.split(' ').map(Number);
    assert.deepEqual([x, +root.width, +root.height], [0, width, height], id);
    // A wider diagram shrinks to the same printed width, and so does its text.
    assert.ok(width >= style.width, id);
    const printScale = style.width / width;
    assert.ok(Number.isFinite(y) && height > 0, id);
    assert.equal(root['aria-labelledby'], 'title description');
    assert.doesNotMatch(svg, /\b(?:style|marker-\w+)=|DejaVu|#192e40/i);
    const colors = new Set(Object.values(style.palette).concat('none'));
    const used = new Set();
    for (const [, key, value] of svg.matchAll(/\b(fill|stroke|stroke-width)="([^"]+)"/g)) {
      if (key === 'stroke-width') assert.ok(style.strokes.includes(+value), id);
      else if (!colors.has(value)) used.add(value);
    }
    assert.deepEqual(used, new Set(style.accents[id] ?? []), id);
    const labels = svg.match(/<text\b[^>]*>/g);
    assert.ok(labels?.length, id);
    for (const tag of labels) {
      const a = attrs(tag);
      const [family, minimumSize] = style.roles[a['data-role']] ?? [];
      assert.equal(a['font-family'], family, id);
      // Role sizes are printed minimums. A diagram may use larger text for emphasis.
      assert.ok(+a['font-size'] * printScale >= minimumSize, id);
      assert.ok(+a.x >= 0 && +a.x <= width && +a.y >= y + 9 && +a.y <= y + height - 2, id);
    }
  }
});

test('the same dependency graph completes in five parallel waves', () => {
  const svg = readFileSync('public/diagrams/dag-completion-waves.svg', 'utf8');
  const panels = svg.split(/<g data-wave="\d+"/).slice(1);
  const waves = ['', 'A', 'BCD', 'EF', 'G', 'H'];
  assert.equal(panels.length, waves.length);
  const geometry = (panel, wave) => {
    const offsetX = wave % 3 * 134 + 1;
    const offsetY = Math.floor(wave / 3) * 85;
    const xAtOrigin = value => String(Math.round((+value - offsetX) * 10) / 10);
    const yAtOrigin = value => String(Math.round((+value - offsetY) * 10) / 10);
    return {
      edges: [...panel.matchAll(/<path data-edge="([^"]+)" d="([^"]+)"/g)]
        .map(([, id, path]) => [id, path.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g,
          (_, command, x, y) => command + xAtOrigin(x) + ' ' + yAtOrigin(y))]),
      nodes: [...panel.matchAll(/<g data-scope="(.)"[^>]*>\s*<circle cx="([^"]+)" cy="([^"]+)"/g)]
        .map(([, id, x, y]) => [id, xAtOrigin(x), yAtOrigin(y)]),
    };
  };
  // The publication proof reads text x/y directly, not ancestor transforms.
  assert.doesNotMatch(svg, /\btransform=/);
  const base = geometry(panels[0], 0);
  assert.deepEqual(base.nodes.map(([id]) => id), [...'ABCDEFGH']);
  const edges = base.edges.map(([id]) => id);
  assert.deepEqual(edges, ['A-B', 'A-C', 'A-D', 'B-E', 'C-E', 'C-F', 'D-F', 'E-G', 'F-G', 'G-H']);
  const completed = new Set();
  panels.forEach((panel, w) => {
    assert.deepEqual(geometry(panel, w), base, 'node positions and arrows must stay fixed');
    const current = [...waves[w]];
    for (const [, parent, child] of edges.map(id => id.match(/^(.)-(.)$/))) {
      if (current.includes(child)) assert.ok(completed.has(parent), parent + ' before ' + child);
    }
    const nodes = [...panel.matchAll(/<g data-scope="(.)" data-state="([^"]+)">([\s\S]*?)<\/g>/g)];
    for (const [, id, state, drawing] of nodes) {
      const expected = current.includes(id) ? 'new' : completed.has(id) ? 'prior' : 'pending';
      assert.equal(state, expected);
      // The extra outline identifies the latest wave even without color.
      assert.equal((drawing.match(/<circle /g) ?? []).length, expected === 'new' ? 2 : 1);
    }
    current.forEach(id => completed.add(id));
    assert.ok(panel.includes(completed.size + ' of 8</text>'));
  });
  assert.equal(completed.size, 8);
});

test('unidirectional data flow keeps both parts of the loop and their labels', () => {
  const svg = readFileSync('public/diagrams/unidirectional-data-flow.svg', 'utf8');
  const flows = [...svg.matchAll(/<path data-flow="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(flows, ['interact-to-render', 'render-to-interact']);
  for (const label of ['render', 'interact', 'change state', 'event listener',
    'idempotent rendering', 'perception &amp; cognition', 'volition &amp; action']) {
    assert.ok(svg.includes('>' + label + '</text>'), label);
  }
  assert.doesNotMatch(svg, />Unidirectional Data Flow<\/text>/);
  assert.doesNotMatch(svg, /\btransform=/);
});
