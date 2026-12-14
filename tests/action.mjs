// node tests/action.mjs · 仅依赖 package.json 的 TypeScript。真实引擎逻辑，替换 DOM 和绘制设备。
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
require.extensions['.ts'] = (mod, path) => {
  const options = { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS };
  mod._compile(ts.transpileModule(readFileSync(path, 'utf8'), { compilerOptions: options }).outputText, path);
};
const { Game, ScriptAPI, runAction } = require('../src/engine/index.ts');

const ctx = {
  save() {}, restore() {}, setTransform() {}, fillRect() {}, fillText() {},
};
const canvas = Object.assign(new EventTarget(), { style: {}, getContext: () => ctx });
canvas.getBoundingClientRect = () => ({ left: 40, top: 60, width: 640, height: 360 });
globalThis.window = new EventTarget();
globalThis.document = Object.assign(new EventTarget(), { createElement: () => canvas, hidden: false });
const g = new Game({ saveKey: 'test', music: {} }, { appendChild() {} });
let baseTicks = 0;
const map = { update: () => { ++baseTicks; }, draw() {} };
g.reset(map);
const api = new ScriptAPI(g, map);
const tick = (n = 1, dt = 1 / 60) => {
  for (let i = 0; i < n; ++i) g.tick(dt);
};
function send(code, type = 'keydown', repeat = false) {
  window.dispatchEvent(Object.assign(new Event(type), { code, repeat }));
}
const up = (code) => send(code, 'keyup');
const tap = (code) => { send(code); up(code); };

// 最小脚本示例：连续向右移动，抵达目标后打两次，超时返回失败。
function trial() {
  let x = 0, hits = 0, time = 0;
  return {
    step(dt, input) {
      time += dt;
      x += (Number(input.down('right')) - Number(input.down('left'))) * dt * 120;
      if (x >= 120 && input.pressed('attack') && ++hits === 2) return 'win';
      if (time >= 3) return 'lose';
    },
    draw(c) { c.fillRect(x, 200, 20, 20); c.fillRect(120, 220, 80, 10); },
  };
}

send('Enter');
const round = api.action(trial);
assert(!g.input.down('confirm'), '入场不继承确认键');
assert.equal(await api.action(() => assert.fail('重复触发')), 'aborted');
assert.equal(g.scenes.length, 2);
send('KeyD');
tick(26, 1 / 25);
up('KeyD');
send('KeyJ'); tick(3); up('KeyJ');
assert.equal(g.scenes.length, 2, '长按只产生一次按下事件');
tap('KeyJ'); tick();
assert.equal(await round, 'win');
assert.equal(baseTicks, 0);
assert.equal(g.top, map);
assert(!g.input.pressed('confirm'));
const timeout = api.action(trial, { hz: 120 });
tick(61, 1 / 20);
assert.equal(await timeout, 'lose');
assert.equal(g.top, map);
console.log('Action script: win / lose / re-entry / stack isolation OK');

function instrument() {
  const samples = [];
  let pauses = 0, exits = 0;
  const controller = {
    step(dt, input) {
      const edges = ['attack', 'heavy', 'skill', 'dodge'].filter((k) => input.pressed(k));
      samples.push({ dt, edges, moving: input.down('left') });
    },
    draw(c, alpha) { assert(alpha >= 0 && alpha < 1); },
    suspend() { ++pauses; },
    dispose() { ++exits; },
  };
  return { controller, samples, pauses: () => pauses, exits: () => exits };
}

const a = instrument();
const controls = api.action(() => a.controller, { keys: { KeyV: 'skill' } });
tap('KeyJ'); tap('KeyK'); tap('KeyV'); tap('Space');
tick(3, 1 / 240); assert.equal(a.samples.length, 0);
tick(1, 1 / 240);
assert.deepEqual(a.samples[0].edges, ['attack', 'heavy', 'skill', 'dodge']);
tick(1, 1 / 20); assert.equal(a.samples.length, 4);
assert(a.samples.slice(1).every((x) => !x.edges.length));
assert(a.samples.every((x) => x.dt === 1 / 60));
send('KeyA'); send('ArrowLeft'); up('KeyA'); tick();
assert(a.samples.at(-1).moving, '同一方向的第二个来源仍有效');
up('ArrowLeft');
g.input.tap('confirm'); g.input.tap('cancel'); tick();
assert.deepEqual(a.samples.at(-1).edges, ['attack', 'dodge']);
assert(!a.samples.at(-1).moving);
const at = a.samples.length;
tap('KeyK'); tick(1, 1 / 120);
send('KeyA');
window.dispatchEvent(new Event('blur'));
document.hidden = true;
document.dispatchEvent(new Event('visibilitychange'));
document.hidden = false;
document.dispatchEvent(new Event('visibilitychange'));
tick(8);
assert.equal(a.pauses(), 1);
assert.equal(a.samples.length, at, '失焦后等待玩家手动继续');
tap('Enter'); tick();
send('KeyA', 'keydown', true); tick();
assert.equal(a.samples.length, at + 1);
assert(!a.samples.at(-1).moving);
assert.deepEqual(a.samples.at(-1).edges, []);
tap('Escape'); tick(); tap('KeyX'); tick();
assert.equal(await controls, 'escape');
assert.equal(a.exits(), 1);
assert.equal(g.top, map);
tap('KeyK'); assert(g.input.pressed('cancel'), '离场恢复原键位');
tick();
console.log('Input: short edges, exact substeps, keyboard aliases, pad, focus and escape OK');

const b = instrument();
const interrupted = runAction(g, () => b.controller, { canEscape: false });
tap('Escape'); tick(); tap('KeyX'); tick();
assert.notEqual(g.top, map);
tap('Enter'); tick();
tap('KeyJ'); tick(1, 1 / 240);
const overlay = { update() {}, draw() {} };
g.push(overlay);
assert.equal(await runAction(g, () => assert.fail('遮挡中重复进入')), 'aborted');
tick(12); assert.equal(b.samples.length, 0);
g.pop(overlay); tick(1, 100);
assert.equal(b.samples.length, 15, '长帧补算有上限');
assert(b.samples.every((s) => !s.edges.length));
send('KeyA');
g.reset(map);
assert.equal(await interrupted, 'aborted');
assert(!g.input.down('left'));
assert.equal(b.exits(), 1);
const c = instrument();
const removed = api.action(() => c.controller);
g.pop(); assert.equal(await removed, 'aborted'); assert.equal(c.exits(), 1);
assert.equal(g.top, map);
console.log('Lifecycle: overlay, disabled retreat, capped backlog, external reset and pop OK');

const d = instrument();
let nested;
const touch = api.action(() => {
  nested = api.action(() => assert.fail('工厂内重复创建'));
  return d.controller;
}, { pauseButton: { x: 1100, y: 655, w: 150, h: 50 } });
assert.equal(await nested, 'aborted');
function pointer(x, y, button = 0) {
  const e = Object.assign(new Event('pointerdown'), { clientX: x, clientY: y, button });
  canvas.dispatchEvent(e);
  tick();
}
pointer(628, 399);
assert.equal(d.pauses(), 1);
assert.equal(d.samples.length, 0);
pointer(200, 200); tick();
assert.equal(d.samples.length, 1);
assert.deepEqual(d.samples[0].edges, []);
pointer(200, 200);
assert.deepEqual(d.samples[1].edges, ['attack']);
pointer(200, 200, 2);
assert.deepEqual(d.samples[2].edges, []);
canvas.dispatchEvent(new Event('contextmenu')); tick();
assert.deepEqual(d.samples[3].edges, ['dodge']);
g.pop(); assert.equal(await touch, 'aborted');
console.log('Pointer: logical hit test, click-to-resume, no right-click attack OK');

for (const stage of ['step', 'draw', 'dispose', 'suspend']) {
  const fault = { draw() {}, step() {}, [stage]() { throw new Error(stage); } };
  const pending = api.action(() => fault);
  if (stage === 'dispose') g.pop();
  if (stage === 'suspend') window.dispatchEvent(new Event('blur'));
  tick();
  await assert.rejects(pending, { message: stage });
  assert.equal(g.top, map);
}
console.log('Controller errors reject the script promise without stopping the game frame OK');
