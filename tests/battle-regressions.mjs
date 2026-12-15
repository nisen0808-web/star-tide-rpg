// node tests/battle-regressions.mjs (Node 20.6+). Keep native ESM initialization order.
import assert from 'node:assert/strict';
import { register } from 'node:module';

const loader = `
  import { readFile } from 'node:fs/promises';
  import ts from ${JSON.stringify(import.meta.resolve('typescript'))};
  const src = ${JSON.stringify(new URL('../src/', import.meta.url).href)};
  export function resolve(id, ctx, next) {
    if (ctx.parentURL?.startsWith(src) && id.startsWith('.') && !id.endsWith('.ts')) id += '.ts';
    return next(id, ctx);
  }
  export async function load(url, ctx, next) {
    if (!url.startsWith(src) || !url.endsWith('.ts')) return next(url, ctx);
    const compilerOptions = { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 };
    const { outputText } = ts.transpileModule(await readFile(new URL(url), 'utf8'), { compilerOptions });
    return { format: 'module', source: outputText, shortCircuit: true };
  }
`;
register('data:text/javascript;base64,' + Buffer.from(loader).toString('base64'));
await import('../src/engine/game.ts');
await import('../src/engine/scenes.ts');
const { GameState } = await import('../src/engine/state.ts');
const { BattleScene } = await import('../src/engine/battle.ts');
const { items, skills, combos } = await import('../src/game/data.ts');

const fighter = name => ({ name, max: { hp: 100, mp: 20 }, hp: 30, mp: 20, status: {}, skills: [], enemy: false });
const a = fighter('A'), b = fighter('B'), c = fighter('C');
const noop = () => {};
const state = new GameState();
const battle = Object.assign(Object.create(BattleScene.prototype), {
  game: { state, def: { items, skills, combos }, audio: { sfx: noop }, input: { down: () => false } },
  o: {}, party: [a, b], enemies: [], queue: [], fx: { spawn: noop },
  step: noop, stepBack: noop, wait: noop, popup: noop, say: noop, close: noop, pickTarget: list => list[0],
});

// Try the last item, cancel back through the second actor, then reassign the item.
async function plan(count, choices) {
  state.inventory = { i_dew: count };
  const remaining = [];
  battle.open = opts => ({
    wait() {
      assert(choices.length, 'unexpected menu prompt');
      const i = choices.shift();
      if (opts.title === '道具') {
        const item = opts.items[0];
        remaining.push(item.right);
        assert.equal(Boolean(item.disabled), item.right === '×0');
        assert(i < 0 || !item.disabled);
      }
      return i;
    },
  });
  const actions = await battle.command();
  assert.equal(choices.length, 0);
  assert.equal(state.count('i_dew'), count, 'planning must not mutate inventory');
  return { actions, remaining };
}
const one = await plan(1, [2, 0, 2, -1, 3]);
assert.deepEqual(one.remaining, ['×1', '×0']);
assert.deepEqual(one.actions.map(x => x.type), ['item', 'guard']);
const back = await plan(1, [2, 0, -1, 3, 2, 0]);
assert.deepEqual(back.remaining, ['×1', '×1']);
assert.deepEqual(back.actions.map(x => x.type), ['guard', 'item']);
const two = await plan(2, [2, 0, 2, 0]);
assert.deepEqual(two.remaining, ['×2', '×1']);
for (const action of two.actions) await battle.perform(action);
assert.equal(state.count('i_dew'), 0);

battle.party = [a, b, c];
c.hp = 0;
state.inventory = { i_core: 2 };
const revive = user => ({ type: 'item', user, item: items.i_core, target: c });
const cast = user => ({ type: 'skill', user, skill: skills.s_return, target: c });
await battle.perform(revive(a));
assert.equal(c.hp, 40);
await battle.perform(revive(b));
await battle.perform(cast(b));
assert.equal(state.count('i_core'), 1);
assert.equal(b.mp, 20);
assert.equal(c.hp, 40);
// A different fallen teammate remains a valid fallback.
a.hp = 0;
await battle.perform(cast(b));
assert.equal(a.hp, 50);
assert.equal(b.mp, 6);
a.hp = 0;
await battle.perform(revive(b));
assert.equal(a.hp, 40);
assert.equal(state.count('i_core'), 0);
console.log('PASS: native ESM, item reservations, cancellation, valid and stale revives');
