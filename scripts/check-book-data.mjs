import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const examples = join(root, 'src/examples');
const commands = {
  'riaa-us-revenue': 'fetch-riaa-us-revenue.mjs',
  'migrant-deaths': 'fetch-migrant-deaths.mjs',
};
const paths = new Set();
for (const folder of readdirSync(examples, { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const manifest = join(examples, folder.name, 'datasets.json');
  if (!statSync(manifest, { throwIfNoEntry: false })) continue;
  for (const path of JSON.parse(readFileSync(manifest, 'utf8'))) paths.add(path);
}
if (!paths.size) throw new Error('No datasets declared');
for (const path of paths) {
  const file = statSync(join(root, 'public', path), { throwIfNoEntry: false });
  if (file?.isFile() && file.size) continue;
  const folder = path.split('/')[1];
  const command = commands[folder];
  console.error(path, command ? 'Run node public/datasets/' + folder + '/' + command
    : 'Check the dataset README and npm run validate:datasets:prepare');
  process.exitCode = 1;
}
console.log('Checked', paths.size, 'distinct dataset paths');
