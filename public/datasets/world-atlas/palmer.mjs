// Rebuild the small, generalized regional extract from SCAR ADD 7.12.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const output = new URL('palmer.json', import.meta.url);
if (existsSync(output) && !process.argv.includes('--refresh')) process.exit(0);
const source = 'https://ramadda.data.bas.ac.uk/repository/entry/get/add_coastline_high_res_polygon_v7_12.shp.zip?entryid=synth%3A13c4d2f1-8903-4d7f-8977-592121975554%3AL2FkZF9jb2FzdGxpbmVfaGlnaF9yZXNfcG9seWdvbl92N18xMi5zaHAuemlw';
const cwd = mkdtempSync(join(tmpdir(), 'palmer-'));
try {
  execFileSync('curl', ['-fLsS', '--retry', '2', '--max-time', '120', source, '-o', 'add.zip'], { cwd });
  execFileSync('npx', ['--yes', 'mapshaper@0.6.113', 'add.zip',
    '-proj', 'wgs84', '-clip', 'bbox=-64.62,-64.96,-63.38,-64.56',
    '-simplify', 'dp', 'interval=45m', 'keep-shapes',
    '-filter-fields', '', '-o', 'format=geojson', 'precision=0.0001',
    'regional.json'], { cwd, stdio: 'inherit' });
  const raw = JSON.parse(readFileSync(join(cwd, 'regional.json')));
  const features = raw.features ?? raw.geometries?.map(geometry => ({geometry}));
  if (!features?.length) throw Error('Missing regional polygons');
  const data = JSON.stringify({ type: 'GeometryCollection', geometries: features.map(f => f.geometry) });
  writeFileSync(output, data + '\n');
  console.log('Palmer extract:', features.length, 'features,', data.length, 'bytes');
  if (process.env.GITHUB_ACTIONS && data.length < 480000) {
    for (const part of data.match(/.{1,3000}/g)) console.log('Palmer GeoJSON:', part);
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
