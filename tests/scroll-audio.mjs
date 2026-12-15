// Run after npm run build. Engine-only fixtures exercise the public ESM package.
import assert from 'node:assert/strict';
import { AudioSys, GameState, ListWidget, ShopScene } from 'tide-engine';

// Sell from the last row until the list is empty, including the transition to one page.
const state = new GameState();
const items = {};
for (let i = 0; i < 12; i++) {
  const id = 'item' + i;
  items[id] = { id, type: 'consumable', name: id, price: 10 };
  state.addItem(id);
}
let key;
const game = {
  state, def: { items }, terms: { currency: 'coins' }, audio: { sfx() {} },
  input: { pressed: k => key === k, repeat: k => key === k }, pop() {},
};
const shop = new ShopScene(game, 'Store', []);
async function tap(k) {
  key = k;
  shop.update(1 / 60);
  await Promise.resolve();
}
await tap('down');
await tap('confirm');
const list = shop.widgets.at(-1);
await tap('up');
for (let left = 12; left >= 0; left--) {
  assert.equal(list.scroll, Math.max(0, left - 8), 'scroll after selling to ' + left);
  assert.equal(list.cursor, Math.max(0, left - 1));
  assert.equal(list.item?.label, left ? 'item' + (left - 1) : undefined);
  await tap('confirm');
}
assert.equal(state.gold, 60);
await tap('cancel');
await tap('cancel');
await shop.closed;
const grid = new ListWidget({
  x: 0, y: 0, w: 500, cols: 2, rows: 3, start: 12, items: Object.values(items).map(i => ({ label: i.name })),
});
assert.equal(grid.scroll, 3);
grid.setItems(grid.o.items.slice(0, 7));
assert.equal(grid.scroll, 1);
grid.setItems([]);
assert.equal(grid.scroll, 0);

// Advance independent audio and timer clocks to emulate a throttled background tab.
let now = 0, schedule;
const starts = [];
const param = () => ({
  setValueAtTime(v) { this.value = v; },
  linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {},
});
const node = () => ({ connect() {}, disconnect() {} });
class AudioClock {
  state = 'running';
  get currentTime() { return now; }
  createGain() { return { ...node(), gain: param() }; }
  createDynamicsCompressor() { return node(); }
  createBiquadFilter() { return { ...node(), frequency: param() }; }
  createOscillator() {
    return { ...node(), frequency: param(), stop() {},
      start(at) {
        assert(at >= now && at < now + 0.4, 'only schedule within the live window');
        starts.push({ at, freq: this.frequency.value });
      },
    };
  }
}
globalThis.window = {
  AudioContext: AudioClock,
  setInterval(fn) { schedule = fn; return 1; },
  clearInterval() { schedule = undefined; },
};
const track = (notes, loop) => ({ bpm: 120, loop, voices: [{ notes, wave: 'sine', vol: 0.1 }] });
const bar = 'C4:0.5 -:0.5 E4:0.5 A4:0.5 ';
const audio = new AudioSys({
  loop: track(bar, true),
  once: track(bar.repeat(500), false),
  dense: track('C4:0.0001', true),
});
audio.unlock();
for (const [name, skipped] of [['loop', 3600], ['once', 300]]) {
  starts.length = 0;
  audio.playMusic(name);
  assert.equal(starts.length, 1);
  const start = starts[0].at;
  now = start + skipped + 0.54;
  schedule();
  schedule(); // No duplicate start on the same audio tick.
  assert.equal(starts.length, 2);
  assert.equal(starts[1].freq, 440);
  assert(Math.abs(starts[1].at - start - skipped - 0.75) < 1e-8);
  now += 0.24;
  schedule();
  assert.equal(starts.length, 3);
  assert(Math.abs(starts[2].at - start - skipped - 1) < 1e-8);
}
now += 700;
schedule();
assert.equal(starts.length, 3, 'do not restart an expired non-looping track');
starts.length = 0;
audio.playMusic('dense');
assert(starts.length > 0 && starts.length <= 32, 'bounded work for pathological input');
audio.stopMusic();
assert.equal(schedule, undefined);
console.log('PASS shop scroll, multi-column shrink, stalled music clock, one-shot expiry, scheduling bound');
