// Compile each ENGINE.md sample as an independent module under src/, in memory.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = new URL('../', import.meta.url);
const path = name => fileURLToPath(new URL(name, root)).replaceAll('\\', '/');
const text = readFileSync(path('docs/ENGINE.md'), 'utf8');
const samples = new Map();
for (const match of text.matchAll(/^```ts\s*\r?\n([\s\S]*?)^```\s*$/gm)) {
  const line = text.slice(0, match.index).split('\n').length + 1;
  samples.set(path(`src/ENGINE.md-line-${line}.ts`), match[1]);
}
if (!samples.size) throw Error('No TypeScript examples in docs/ENGINE.md');
const config = ts.readConfigFile(path('tsconfig.json'), ts.sys.readFile);
if (config.error) throw Error(String(config.error.messageText));
const { options, errors } = ts.parseJsonConfigFileContent(config.config, ts.sys, path('.'));
options.rootDir = path("src");
const host = ts.createCompilerHost(options);
const read = host.readFile;
host.readFile = file => samples.get(file.replaceAll('\\', '/')) ?? read(file);
const program = ts.createProgram([...samples.keys()], options, host);
const diagnostics = [...errors, ...ts.getPreEmitDiagnostics(program)];
if (diagnostics.length) throw Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, host));
console.log(`ENGINE.md: ${samples.size} TypeScript examples passed`);
