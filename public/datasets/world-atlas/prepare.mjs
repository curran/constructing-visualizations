import { copyFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
for (const name of ['land-110m.json', 'land-10m.json']) {
  const source = require.resolve('world-atlas/' + name);
  await copyFile(source, new URL(name, import.meta.url));
}
