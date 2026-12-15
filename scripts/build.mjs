import { build } from 'esbuild';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Keep declarations loadable by NodeNext consumers as well as browser bundlers.
for (const file of await readdir('dist', { recursive: true })) {
  if (!file.endsWith('.d.ts')) continue;
  const path = join('dist', file);
  const original = await readFile(path, 'utf8');
  const linked = original.replace(/(\bfrom\s+|\bimport\()(['"])(\.\.?\/[\w/-]+)\2/g, '$1$2$3.js$2');
  if (linked !== original) await writeFile(path, linked);
}

const result = await build({
  entryPoints: ['src/engine/index.ts'], bundle: true, format: 'esm', platform: 'browser',
  target: 'es2022', outfile: 'dist/index.js', metafile: true, write: false,
});
const file = result.metafile.outputs['dist/index.js'];
if (!file || file.imports.length || result.outputFiles.length !== 1) {
  throw Error('The engine must build as one self-contained ES module.');
}
await writeFile('dist/index.js', result.outputFiles[0].contents);
console.log('Tide Engine ESM', file.bytes, 'bytes,', file.exports.length, 'exports');
