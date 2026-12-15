// Importing the ESM library must not mount a canvas, open a session or assume a DOM.
import assert from 'node:assert/strict';
import * as engine from 'tide-engine';

for (const name of [
  'Game', 'GameState', 'MapScene', 'UIScene', 'BattleScene', 'TitleScene', 'GameOverScene',
  'ScriptAPI', 'Input', 'runAction', 'WorldSession', 'DurableWorldPort', 'projectLocation',
  'browserJournal', 'saveGame', 'loadGame', 'inspectSlot', 'createMember', 'statsOf',
]) assert.equal(typeof engine[name], 'function', name);
assert.equal(typeof engine.TideField.restore, 'function');
assert.equal(typeof globalThis.window, 'undefined');
assert.equal(typeof globalThis.document, 'undefined');

const place = { id: 'A', name: null };
const view = {
  location: place,
  surroundings: {
    people: [{ id: 'P', current: true }, { id: 'Q', current: false }],
    neighbors: [{ id: 'B' }],
  },
};
const layout = {
  floor: { grid: ['..'], legend: { '.': { ground: 'tile' } }, music: '', battleBg: '' },
  person: p => ({ id: p.id, x: 0, y: 0 }),
  exit: p => ({ id: p.id, x: 1, y: 0 }),
};
const projected = engine.projectLocation(view, layout);
assert.equal(projected.name, place.id);
assert.deepEqual(projected.entities.map(e => e.id), ['Q', 'B']);
assert.throws(() => engine.projectLocation({ ...view, location: null }, layout), /no_location/);
for (const invalid of [{ id: 'Q', x: 1, y: 0 }, { id: 'B', x: 2, y: 0 }])
  assert.throws(() => engine.projectLocation(view, { ...layout, exit: () => invalid }), /invalid_world_layout/);

// Validate slots against the supplied definitions, including unknown or damaged input.
const mem = new Map();
globalThis.window = { localStorage: {
  getItem: k => mem.get(k) ?? null,
  setItem: (k, v) => mem.set(k, v),
} };
const stats = { hp: 10, mp: 5, atk: 1, def: 1, mag: 1, res: 1, spd: 1 };
const def = {
  saveKey: 'test', maps: { A: projected }, items: {}, skills: {},
  actors: { P: { base: stats, growth: stats, equip: {}, learn: [] } },
};
const state = new engine.GameState();
state.map = 'A';
state.party = [engine.createMember(def, 'P')];
assert(engine.saveGame(def, state, 0));
assert.equal(engine.loadGame(def, 0).party[0].hp, 10);
const saved = mem.get('test:0');
for (const damage of [
  s => { s.map = 'constructor'; }, s => { s.x = 2; }, s => { s.flags = []; },
  s => { s.party[0].hp = -1; }, s => { s.party[0].skills = ['invalid']; },
  s => { s.party.push(s.party[0]); }, s => { s.inventory.invalid = 1; },
]) {
  const envelope = JSON.parse(saved);
  damage(envelope.state);
  mem.set('test:0', JSON.stringify(envelope));
  assert.equal(engine.loadGame(def, 0), null);
  assert.deepEqual(engine.inspectSlot(def, 0), { info: null, occupied: true, temporary: false });
}
console.log('PASS ESM import, world projection, public entry points and save validation');
