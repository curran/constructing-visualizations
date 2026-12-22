import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('diagram registry matches the standalone SVG assets', () => {
  const diagrams = JSON.parse(readFileSync('docs/diagram-registry.json', 'utf8'));
  assert.ok(diagrams.length >= 43);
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
    assert.deepEqual([x, width, +root.width, +root.height], [0, style.width, width, height], id);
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
      assert.deepEqual([a['font-family'], +a['font-size']], style.roles[a['data-role']], id);
      assert.ok(+a.x >= 0 && +a.x <= width && +a.y >= y + 9 && +a.y <= y + height - 2, id);
    }
  }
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
