// Copy files from public VizHub vizzes into this repository.
// VizHub is the source of truth. Every run takes the latest saved version.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const VIZHUB_URL = 'https://vizhub.com';

async function fetchVizFiles({ name, vizId }, fetchImpl) {
  const url = `${VIZHUB_URL}/api/v1/vizzes/${encodeURIComponent(vizId)}/content`;
  const response = await fetchImpl(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) {
    throw new Error(`${name}: VizHub returned ${response.status} for ${url}`);
  }
  const files = (await response.json())?.data?.files;
  if (!files) throw new Error(`${name}: VizHub returned no files`);
  return Object.values(files);
}

function resolveTarget(root, to) {
  const target = path.resolve(root, to);
  if (!target.startsWith(path.resolve(root) + path.sep)) {
    throw new Error(`Export target is outside the repository: ${to}`);
  }
  return target;
}

export async function exportVizzes(entries, { root, fetchImpl = fetch }) {
  // Collect everything first, so a failure leaves the repository unchanged.
  const pending = [];
  for (const entry of entries) {
    const vizFiles = await fetchVizFiles(entry, fetchImpl);
    for (const { from, to } of entry.files) {
      const text = vizFiles.find((file) => file.name === from)?.text;
      if (!text) throw new Error(`${entry.name}: missing or empty ${from}`);
      pending.push({ to, target: resolveTarget(root, to), text });
    }
  }

  const results = [];
  for (const { to, target, text } of pending) {
    const current = await readFile(target, 'utf8').catch((error) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (current !== text) {
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, text);
    }
    results.push({ to, changed: current !== text });
  }
  return results;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const root = path.resolve(import.meta.dirname, '..');
  const entries = JSON.parse(
    await readFile(path.join(root, 'docs/vizhub-exports.json'), 'utf8'),
  );
  for (const { to, changed } of await exportVizzes(entries, { root })) {
    console.log(`${changed ? 'updated  ' : 'unchanged'} ${to}`);
  }
}
