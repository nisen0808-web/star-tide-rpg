// 素材自检：对照 assets.manifest.json，列出每张图是否就位、尺寸比例和透明底是否符合要求。
// 用法：npm run assets:check        （只报告）
//       npm run assets:check -- --strict   （级别 1 有缺失或有问题时以非零状态退出）
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'assets.manifest.json'), 'utf8'));
const dir = join(root, manifest.root);
const strict = process.argv.includes('--strict');

function probe(file) {
  const b = readFileSync(file);
  if (b.length > 24 && b.toString('latin1', 1, 4) === 'PNG') {
    const ct = b[25];
    // 调色板图是否透明要看 tRNS 块，这里简单搜一下
    const alpha = ct === 4 || ct === 6 || (ct === 3 && b.includes(Buffer.from('tRNS')));
    return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), alpha };
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5), alpha: false };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return { w: 0, h: 0, alpha: null }; // webp 等：只确认存在
}

function find(key) {
  for (const ext of manifest.formats) {
    const f = join(dir, `${key}.${ext}`);
    if (existsSync(f)) return f;
  }
  return null;
}

const rows = [];
const known = new Set();
for (const a of manifest.assets) {
  known.add(a.key);
  let file = find(a.key);
  // 动画图块允许只放分帧
  if (!file && a.kind === 'tile-ground') file = find(`${a.key}_0`);
  if (!file) { rows.push({ a, state: 'missing', notes: [] }); continue; }
  const p = probe(file);
  const notes = [];
  if (p.w && a.width && a.height) {
    const want = a.width / a.height, got = p.w / p.h;
    if (Math.abs(got / want - 1) > 0.03) notes.push(`宽高比应为 ${a.width}:${a.height}，实际 ${p.w}×${p.h}`);
    else if (p.w < a.width * 0.5) notes.push(`分辨率偏低：${p.w}×${p.h}，建议 ${a.width}×${a.height}`);
  }
  if (a.transparent && p.alpha === false) notes.push('需要透明底，但这张图没有透明通道');
  rows.push({ a, state: notes.length ? 'warn' : 'ok', notes, file: relative(root, file) });
}

const mark = { ok: '✅', warn: '⚠️ ', missing: '— ' };
let bad1 = 0;
for (const tier of [1, 2, 3]) {
  const list = rows.filter((r) => r.a.tier === tier);
  const ok = list.filter((r) => r.state === 'ok').length;
  console.log(`\n级别 ${tier}：${ok}/${list.length} 就位`);
  for (const r of list) {
    console.log(`  ${mark[r.state]} ${r.a.key.padEnd(26)} ${r.a.desc}${r.notes.length ? '\n       ' + r.notes.join('；') : ''}`);
    if (tier === 1 && r.state !== 'ok') bad1++;
  }
}

// 清单里没有的文件（多半是文件名写错了）
const extra = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const f = join(d, n);
    if (statSync(f).isDirectory()) walk(f);
    else if (/\.(png|jpe?g|webp)$/i.test(n)) {
      const key = relative(dir, f).replace(/\\/g, '/').replace(/\.[^.]+$/, '');
      if (!known.has(key) && !known.has(key.replace(/_\d$/, '')) && !/^portrait\/[a-z]+(_[a-z]+)?$/.test(key)) extra.push(key);
    }
  }
})(dir);
if (extra.length) console.log(`\n清单里没有这些文件，引擎不会用到它们（检查一下文件名）：\n  ${extra.join('\n  ')}`);

const total = rows.length, done = rows.filter((r) => r.state === 'ok').length;
console.log(`\n合计 ${done}/${total} 就位，${rows.filter((r) => r.state === 'warn').length} 张有问题。`);
if (strict && bad1) process.exit(1);
