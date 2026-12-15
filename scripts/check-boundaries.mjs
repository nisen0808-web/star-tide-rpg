import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import ts from 'typescript';

// Include type-only imports and files not currently reachable from the ESM entry point.
const modules = new Set();
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory() && (dir !== 'src' || entry.name === 'engine')) await collect(path);
    else if (dir !== 'src' && entry.isFile() && path.endsWith('.ts')) modules.add(resolve(path));
    else throw Error('Unexpected engine source: ' + path);
  }
}
await collect('src');
for (const path of modules) {
  const source = ts.createSourceFile(path, await readFile(path, 'utf8'), ts.ScriptTarget.Latest);
  if (source.referencedFiles.length || source.typeReferenceDirectives.length) {
    throw Error('Use local ES module imports: ' + path);
  }
  function check(ref) {
    if (ref && ts.isStringLiteral(ref) && /^\.{1,2}\//.test(ref.text)) {
      const target = resolve(dirname(path), ref.text.replace(/\.[jt]s$/, '') + '.ts');
      if (modules.has(target)) return;
    }
    throw Error('Non-engine dependency in ' + path + ': ' + (ref?.getText(source) ?? 'dynamic'));
  }
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier)
      check(node.moduleSpecifier);
    if (ts.isImportTypeNode(node)) check(node.argument.literal);
    if (ts.isExternalModuleReference(node)) check(node.expression);
    if (ts.isCallExpression(node) &&
        (node.expression.kind === ts.SyntaxKind.ImportKeyword || node.expression.text === 'require'))
      check(node.arguments[0]);
    ts.forEachChild(node, visit);
  }
  visit(source);
}
console.log('Engine boundary OK:', modules.size, 'TypeScript modules with local dependencies only');
