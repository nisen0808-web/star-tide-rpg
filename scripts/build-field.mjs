// Standalone edition for a classic-script Canvas host. No imports or scene globals.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
const root=fileURLToPath(new URL('../',import.meta.url));
const source=readFileSync(root+'src/engine/field.ts','utf8');
const output=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020,newLine:ts.NewLineKind.LineFeed}}).outputText;
if(!output.includes('export const TideField = {')||/^import /m.test(output))throw Error('Unexpected module structure');
const js='const TideField=(()=>{\n// Generated from the shared Tide Field rules, ES2020 browser build.\n'+output.replace('export const TideField = {','return {')+'\n})();\n';
new Function(js);
mkdirSync(root+'dist-field',{recursive:true});
writeFileSync(root+'dist-field/tide-field.js',js);
console.log('Field runtime', Buffer.byteLength(js),'bytes');
