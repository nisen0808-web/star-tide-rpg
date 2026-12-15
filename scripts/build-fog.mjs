import {transform} from 'esbuild';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const src = new URL('../fog-harbor/', import.meta.url);
const out = new URL('../dist-fog/', import.meta.url);
// The recovered game uses a single lexical scope. Preserve its order and identifiers.
const parts = ['save-management', 'kernel', 'state', 'city', 'residents', 'survival',
  'cooperation','streets','atmosphere','hosting','title','challenges','tutorial','interface'];
const files = await Promise.all(parts.map(path => readFile(new URL(path+'.js',src),'utf8')));
const {code} = await transform('(()=>{\n'+files.join('\n')+'\n})();', {
  charset:'utf8', legalComments:'inline', minifyWhitespace:true, target:'es2022'
});
const shell = await readFile(new URL('index.template.html',src),'utf8');
if(shell.split('__FOG_GZIP__').length !== 2) throw Error('Expected exactly one payload');
const html = shell.replace('__FOG_GZIP__',gzipSync(code,{level:9}).toString('base64'));
await mkdir(out,{recursive:true});
await writeFile(new URL('index.html',out),html);
console.log('dist-fog/index.html',Buffer.byteLength(html),'SHA-256',createHash('sha256').update(html).digest('hex'));
