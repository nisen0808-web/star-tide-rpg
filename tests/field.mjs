import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GameState, TideField as F, saveGame, loadGame, slotInfo } from 'tide-engine';

const mem=new Map();
globalThis.window={localStorage:{setItem:(k,v)=>mem.set(k,v),getItem:k=>mem.get(k)||null}};
const def={maps:{map1:{}},saveKey:'test'};
const s=new GameState();s.map='map1';
const legacy={...s}; delete legacy.field;
mem.set('test:1',JSON.stringify({v:1,state:legacy}));
assert.deepEqual(loadGame(def,1).field,F.restore());
function pass(api){
 const empty=api.restore();
 const f=api.trade(empty,{}, {coins:35,shards:2,allies:['member1']}).state;
 const choice=api.choose(f,'route','branch1',{skills:['skill1']},{coins:5});
 assert(choice.ok);assert.equal(choice.state.coins,30);
 assert(!api.choose(choice.state,'route','branch2').ok);
 assert(!api.deploy(empty,'member1').ok);
 const picked=api.deploy(choice.state,'member1').state;
 const start=api.accept(picked,'task1',2).state;
 assert(!api.accept(start,'task1',1).ok);
 assert(!api.claim(start,'task1',{coins:100}).ok);
 const done=api.progress(start,'task1',7).state;
 assert.equal(done.quests.task1.count,2);
 assert.equal(start.quests.task1.count,0);
 assert(!api.claim(done,'task1',{coins:999999}).ok);
 assert(!done.quests.task1.paid);
 const claim=api.claim(done,'task1',{shards:1,coins:10,flags:{visited:true}});assert(claim.ok);
 const reward=claim.state;
 assert(!api.claim(reward,'task1',{coins:10}).ok);
 assert(!api.trade(reward,{shards:4,coins:5},{coins:10}).ok);
 assert.equal(reward.coins,40);assert.equal(reward.shards,3);
 for(const x of [-1,.5,Infinity,NaN,9999999,'8',null])assert(!api.trade(reward,{coins:x},{}).ok);
 for(const id of ['constructor','__proto__','toString',''])assert(!api.accept(f,id,1).ok);
 assert(!api.upgrade(reward,'stat1',{coins:80}).ok);
 const raised=api.upgrade(reward,'stat1',{coins:20,shards:1},1).state;
 assert(!api.upgrade(raised,'stat1',{},1).ok);
 const reload=api.restore(JSON.parse(JSON.stringify(raised)));
 assert.deepEqual(reload,raised);
 assert(!api.claim(reload,'task1',{coins:10}).ok);
 const broken=api.restore({coins:-10,skills:'bad',ally:'x',ranks:{v:-2},quests:{q:{goal:1,count:0,paid:true}}});
 assert.equal(broken.coins,0);assert.equal(broken.ally,'');assert(!broken.quests.q.paid);
 return reload
}
s.field=pass(F);
assert(saveGame(def,s,2));assert.deepEqual(loadGame(def,2).field,s.field);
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
