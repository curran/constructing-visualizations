import { mkdir, readFile, readdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import ts from 'typescript';

const id = String(process.argv[2] || '').padStart(3, '0');
const registry = JSON.parse(await readFile('docs/example-registry.json', 'utf8'));
const example = registry.find((item) => item.id === id);
if (!example) throw new Error('Unknown example ID');
const destination = path.resolve('dist-vizhub', id);
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
const manifest = JSON.parse(await readFile(path.join(example.directory, 'datasets.json'), 'utf8'));
const hashes = {};
const originalSourcePaths = new Set();
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
async function put(relative, content) {
  const target = path.resolve(destination, relative);
  if (!target.startsWith(destination + path.sep)) throw new Error('Unsafe path');
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
  hashes[relative] = sha(content);
}
async function sourceFiles(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    const relative = path.join(prefix, entry.name);
    if (entry.isDirectory()) await sourceFiles(file, relative);
    else if (entry.isFile() && /\.(ts|tsx|js|jsx|css|json)$/.test(entry.name) && entry.name !== 'datasets.json') {
      const code = await readFile(file, 'utf8');
      if (/\.tsx?$/.test(entry.name)) {
        // Keep exact educational source separately; browser entry uses transpiled ESM.
        await put('source/' + relative, code);
        originalSourcePaths.add(relative);
        if (entry.name.endsWith('.d.ts')) continue;
        const result = ts.transpileModule(code.replaceAll('import.meta.env.BASE_URL', "'./'"), {
          fileName: relative,
          reportDiagnostics: true,
          compilerOptions: { rewriteRelativeImportExtensions: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
        });
        if (result.diagnostics?.some(d => d.category === ts.DiagnosticCategory.Error)) throw new Error('Cannot transpile ' + relative);
        const compiled = result.outputText.replace(/(from\s+['"]|import\s*['"])(\.\.?\/[^'"]+)(['"])/g, (_, a, b, c) => a + (b.match(/\.[a-z]+$/i) ? b : b + '.js') + c);
        await put(relative.replace(/\.tsx?$/, '.js'), compiled);
      } else await put(relative, code);
    }
  }
}
await sourceFiles(example.directory);
for (const item of manifest) {
  if (!item.startsWith('datasets/') || item.includes('..') || item.includes('\\')) throw new Error('Unsafe dataset path');
  await put(item, await readFile(path.join('public', item)));
}
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
const imports = {};
const tailwindVersion = lock.packages['node_modules/tailwindcss']?.version;
if (!tailwindVersion) throw new Error('Missing Tailwind version');
for (const name of Object.keys(pkg.dependencies)) {
  if (name === 'topojson-client' || name.startsWith('d3-') || name === '@floating-ui/react-dom' || name === 'react' || name === 'react-dom') {
    const version = lock.packages['node_modules/' + name]?.version;
    if (!version) throw new Error('Missing locked dependency ' + name);
    imports[name] = 'https://esm.sh/' + name + '@' + version + (name.startsWith('react') || name.startsWith('@floating-ui') ? '?external=react,react-dom' : '');
    if (name === 'react') imports['react/jsx-runtime'] = 'https://esm.sh/react@' + version + '/jsx-runtime';
    if (name === 'react-dom') imports['react-dom/client'] = 'https://esm.sh/react-dom@' + version + '/client?external=react,react-dom';
  }
}
await put('index.html', '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@' + tailwindVersion + '"></script><script type="importmap">' + JSON.stringify({imports}) + '</script><style>html,body,#root{margin:0;width:100%;height:100%;}</style></head><body><div id="root"></div><script type="module" src="./index.js"></script></body></html>');
await put('index.js', "import { createRoot } from 'react-dom/client';\nimport { " + example.component + " } from './" + example.component + ".js';\nimport { jsx } from 'react/jsx-runtime';\ncreateRoot(document.getElementById('root')).render(jsx(" + example.component + ", {}));\n");
await writeFile(path.join(destination, 'package-manifest.json'), JSON.stringify({example, hashes, originalSourcePaths: [...originalSourcePaths]}, null, 2));
console.log('Packaged', destination, '(requires browser validation before import)');
