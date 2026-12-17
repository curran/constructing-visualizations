// The book's listings print no comments, so the sources it prints must not
// have any. docs/publication-listing-sources.json mirrors the book's
// manifests/listings.json: update it when a listing is added or removed.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

export function findComments(path, text) {
  const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  const ranges = new Map();
  const jsxText = [];
  const collect = (found) => {
    for (const range of found ?? []) ranges.set(range.pos, range.end);
  };
  const visit = (node) => {
    if (node.kind === ts.SyntaxKind.JsxText) {
      jsxText.push([node.pos, node.end]);
      return;
    }
    if (ts.isJSDoc(node)) return;
    const children = node.getChildren(file);
    if (children.length) return children.forEach(visit);
    collect(ts.getLeadingCommentRanges(text, node.pos));
    collect(ts.getTrailingCommentRanges(text, node.end));
  };
  visit(file);
  return [...ranges]
    .filter(([pos]) => !jsxText.some(([a, b]) => pos >= a && pos < b))
    .sort(([a], [b]) => a - b)
    .map(([pos, end]) => ({
      line: file.getLineAndCharacterOfPosition(pos).line + 1,
      text: text.slice(pos, end),
    }));
}

// The book drops whole-line // comments for entries marked stripLineComments.
const stripLineComments = (source) =>
  source.replace(/^[ \t]*\/\/[^\n]*$/gm, '');

function main() {
  const manifest = JSON.parse(
    readFileSync('docs/publication-listing-sources.json', 'utf8'),
  );
  const stripped = new Set(manifest.stripLineComments);
  const allowed = new Set(
    manifest.allow.map((a) => `${a.path}\n${a.comment}`),
  );
  let count = 0;
  let failures = 0;
  for (const [directory, names] of Object.entries(manifest.sources)) {
    for (const name of names) {
      const path = `src/examples/${directory}/${name}`;
      let text = readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
      if (stripped.has(path)) text = stripLineComments(text);
      count++;
      for (const comment of findComments(path, text)) {
        if (allowed.has(`${path}\n${comment.text}`)) continue;
        console.error(`${path}:${comment.line}: ${comment.text}`);
        failures++;
      }
    }
  }
  if (failures) {
    console.error(`${failures} comment(s) in sources the book prints.`);
    process.exitCode = 1;
  } else {
    console.log(`${count} listed sources have no comments.`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
