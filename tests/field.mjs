// node tests/field.mjs · 仅依赖 package.json 的 TypeScript。持久化、交易、委托与跨宿主一致性。
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
require.extensions['.ts'] = (mod, path) => {
  const options = { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS };
  mod._compile(ts.transpileModule(readFileSync(path, 'utf8'), { compilerOptions: options }).outputText, path);
};
const {GameState,TideField:F,saveGame,loadGame}=require('../src/engine/index.ts');
const mem=new Map();
globalThis.window={localStorage:{setItem:(k,v)=>mem.set(k,v),getItem:k=>mem.get(k)||null}};
const def={maps:{harbor:{}},saveKey:'test'};
const s=new GameState();s.map='harbor';
const legacy={...s}; delete legacy.field;
mem.set('test:1',JSON.stringify({v:1,state:legacy}));
assert.deepEqual(loadGame(def,1).field,F.restore());
function pass(api){
 const empty=api.restore();
 const f=api.trade(empty,{}, {coins:35,shards:2,allies:['tern']}).state;
 const choice=api.choose(f,'route','sea',{skills:['wave']},{coins:5});
 assert(choice.ok);assert.equal(choice.state.coins,30);
 assert(!api.choose(choice.state,'route','sky').ok);
 assert(!api.deploy(empty,'tern').ok);
 const picked=api.deploy(choice.state,'tern').state;
 const start=api.accept(picked,'pearl',2).state;
 assert(!api.accept(start,'pearl',1).ok);
 assert(!api.claim(start,'pearl',{coins:100}).ok);
 const done=api.progress(start,'pearl',7).state;
 assert.equal(done.quests.pearl.count,2);
 assert.equal(start.quests.pearl.count,0);
 assert(!api.claim(done,'pearl',{coins:999999}).ok);
 assert(!done.quests.pearl.paid);
 const claim=api.claim(done,'pearl',{shards:1,coins:10,flags:{visited:true}});assert(claim.ok);
 const reward=claim.state;
 assert(!api.claim(reward,'pearl',{coins:10}).ok);
 assert(!api.trade(reward,{shards:4,coins:5},{coins:10}).ok);
 assert.equal(reward.coins,40);assert.equal(reward.shards,3);
 for(const x of [-1,.5,Infinity,NaN,9999999,'8',null])assert(!api.trade(reward,{coins:x},{}).ok);
 for(const id of ['constructor','__proto__','toString',''])assert(!api.accept(f,id,1).ok);
 assert(!api.upgrade(reward,'grip',{coins:80}).ok);
 const raised=api.upgrade(reward,'grip',{coins:20,shards:1},1).state;
 assert(!api.upgrade(raised,'grip',{},1).ok);
 const reload=api.restore(JSON.parse(JSON.stringify(raised)));
 assert.deepEqual(reload,raised);
 assert(!api.claim(reload,'pearl',{coins:10}).ok);
 const broken=api.restore({coins:-10,skills:'bad',ally:'x',ranks:{v:-2},quests:{q:{goal:1,count:0,paid:true}}});
 assert.equal(broken.coins,0);assert.equal(broken.ally,'');assert(!broken.quests.q.paid);
 return reload
}
s.field=pass(F);
assert(saveGame(def,s,2));assert.deepEqual(loadGame(def,2).field,s.field);
const {slotInfo}=require('../src/engine/state.ts');
const persist=window.localStorage.setItem;
const old=mem.get('test:2');
window.localStorage.setItem=()=>{throw Error('quota');};
for(const gold of [500,999]){
  s.gold=gold;s.playTime=gold;
  assert.equal(saveGame(def,s,2),false);
  assert.equal(loadGame(def,2).gold,gold);
  assert.equal(slotInfo(def,2).playTime,gold);
  assert.equal(mem.get('test:2'),old);
}
assert.equal(saveGame(def,s,3),false);
assert.equal(loadGame(def,3).gold,999);
window.localStorage.setItem=persist;
s.gold=123;
assert(saveGame(def,s,2));
assert.equal(loadGame(def,2).gold,123);
mem.set('test:2',old); // Simulate a write by another tab.
assert.equal(loadGame(def,2).gold,JSON.parse(old).state.gold);
assert.equal(loadGame(def,3).gold,999);
const js=readFileSync(new URL('../dist-field/tide-field.js',import.meta.url),'utf8');
const host=new Function(js+'\nreturn TideField;')();
assert.deepEqual(pass(host),s.field);
console.log('Field runtime parity OK: legacy and current saves, invalid data, choice, deploy, claim once, affordability and rank limits');
