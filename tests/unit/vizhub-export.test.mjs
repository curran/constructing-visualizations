import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { exportVizzes } from '../../scripts/vizhub-export.mjs';

const entry = (vizId, to = `diagrams/${vizId}.svg`) => ({
  name: vizId,
  vizId,
  files: [{ from: 'diagram.svg', to }],
});

const respond = (files) => ({
  ok: true,
  status: 200,
  json: async () => ({ success: true, data: { files } }),
});
const withSvg = (text) =>
  respond({
    f1: { name: 'index.html', text: '<img>' },
    f2: { name: 'diagram.svg', text },
  });

function tempRoot(t) {
  const root = mkdtempSync(path.join(tmpdir(), 'vizhub-export-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

test('exports the latest version and reports what changed', async (t) => {
  const root = tempRoot(t);
  const urls = [];
  let svg = '<svg>one</svg>\n';
  const fetchImpl = async (url) => {
    urls.push(url);
    return withSvg(svg);
  };
  const run = () => exportVizzes([entry('a')], { root, fetchImpl });

  assert.deepEqual(await run(), [{ to: 'diagrams/a.svg', changed: true }]);
  assert.deepEqual(await run(), [{ to: 'diagrams/a.svg', changed: false }]);
  svg = '<svg>two</svg>\n';
  assert.deepEqual(await run(), [{ to: 'diagrams/a.svg', changed: true }]);
  assert.equal(readFileSync(path.join(root, 'diagrams/a.svg'), 'utf8'), svg);
  assert.equal(urls[0], 'https://vizhub.com/api/v1/vizzes/a/content');
});

test('a failure in any viz leaves every file unchanged', async (t) => {
  const root = tempRoot(t);
  const failures = [
    [{ ok: false, status: 404 }, /returned 404/],
    [respond(undefined), /no files/],
    [respond({ f1: { name: 'index.html', text: '' } }), /diagram\.svg/],
  ];
  for (const [failure, message] of failures) {
    const fetchImpl = async (url) =>
      url.includes('/good/') ? withSvg('<svg/>') : failure;
    await assert.rejects(
      exportVizzes([entry('good'), entry('bad')], { root, fetchImpl }),
      message,
    );
    assert.equal(existsSync(path.join(root, 'diagrams')), false);
  }
});

test('refuses to write outside the repository', async (t) => {
  const root = tempRoot(t);
  const fetchImpl = async () => withSvg('<svg/>');
  await assert.rejects(
    exportVizzes([entry('a', '../escape.svg')], { root, fetchImpl }),
    /outside the repository/,
  );
});

test('every configured export replaces a registered diagram', () => {
  const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
  const diagrams = new Set(
    read('docs/diagram-registry.json').map(
      ({ filename }) => 'public/diagrams/' + filename,
    ),
  );
  const targets = read('docs/vizhub-exports.json').flatMap(({ files }) =>
    files.map(({ to }) => to),
  );
  assert.equal(new Set(targets).size, targets.length);
  for (const target of targets) assert.ok(diagrams.has(target), target);
});
