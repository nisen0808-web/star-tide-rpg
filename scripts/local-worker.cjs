'use strict';
// The local world runs entirely inside one worker. No server credentials or hosted saves.
const kernel = require('./local-kernel.cjs');
const { grantItem } = require('@phyrex/core/item-engine');
const PERIOD = 30000;
const ID = 'observer';
const DB = 'phyrex.tide.lantern.1';
const SLOT = 'island';
let db, saved, catchUp = 0;
const open = () => new Promise((ok, fail) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore('checkpoint');
  r.onerror = () => fail(Error('storage_unavailable'));
  r.onblocked = () => fail(Error('storage_blocked'));
  r.onsuccess = () => ok(r.result);
});
function load() {
  return new Promise((ok,fail) => {
    const r = db.transaction('checkpoint').objectStore('checkpoint').get(SLOT);
    r.onerror = () => fail(Error('storage_read_failed'));
    r.onsuccess = () => ok(r.result);
  });
}
async function commit(next) {
  const row = { rev:next.rev, text:JSON.stringify(next) };
  await new Promise((ok,fail) => {
    const tx = db.transaction('checkpoint','readwrite');
    const store = tx.objectStore('checkpoint');
    const old = store.get(SLOT);
    let conflict = false;
    old.onsuccess = () => {
      if ((old.result?.rev ?? -1) !== (saved?.rev ?? -1)) {
        conflict = true;
        tx.abort();
      } else store.put(row,SLOT);
    };
    tx.onabort = () => fail(Error(conflict ? 'world_changed_in_other_tab' : 'storage_write_failed'));
    tx.oncomplete = () => ok();
  });
  saved = next;
}
function projection() {
  const view = kernel.view(saved.world,saved.rev,ID);
  const localName=name=>name?.replace(/^Child (\d+)$/, '小汐 · $1') ?? null;
  for(const p of view.surroundings.people)p.name=localName(p.name);
  for(const event of view.surroundings.events)for(const a of event.actors)a.name=localName(a.name);
  const hero = view.character && saved.world.entities[view.character.id];
  if(hero) for(const k of ['herbs','metal']) view.character.resources[k] = hero.resources[k] || 0;
  const town = saved.world.locations[view.location?.id];
  const trades=Object.values(saved.world.opportunities?.byId || {})
    .filter(o=>o.type==='trade'&&o.status==='claimed'&&o.claimedByEntityId===hero?.id&&o.reward?.currency>0)
    .map(o=>({tick:o.claimedAt,amount:o.reward.currency})).sort((a,b)=>b.tick-a.tick).slice(0,6);
  view.island = { ...saved.story, catchUp, trades,
    stock:{herbs:town?.resources?.herbs ?? 0,metal:town?.resources?.metal ?? 0},
    population:Object.values(saved.world.entities).filter(e=>e.status==='alive').length };
  return view;
}
async function start() {
  if(saved) return;
  db = await open();
  const old = await load();
  if(!old) {
    await commit({version:1,rev:0,world:JSON.parse(WORLD_SEED_JSON),time:Date.now(),
      story:{lit:false,trial:false,herbs:false}, receipts:[]});
  } else {
    const next = JSON.parse(old.text);
    if(next.version!==1 || next.rev!==old.rev || next.world?.id!=='tiny-island-world')
      throw Error('incompatible_save');
    saved=next;
  }
  catchUp = await idle();
}
async function idle() {
  const due = Math.min(6,Math.floor((Date.now()-saved.time)/PERIOD));
  if(due<=0) return 0;
  const next = structuredClone(saved);
  for(let i=0;i<due;i++) kernel.advance(next.world);
  next.time=Date.now(); next.rev++;
  await commit(next);
  return due;
}
function response(input, status, outcome) {
  return { id:input.id, status:'applied',result:{status,outcome:{...outcome,commandId:input.id}} };
}
function islandAction(next,input) {
  const w=next.world, hero=w.entities[w.players.byId[ID].activeEntityId];
  const fail=reason=>response(input,'rejected',{ok:false,completed:true,reason});
  if(!hero || hero.status!=='alive') return fail('no_hero');
  if(input.type==='light_beacon') {
    if(next.story.lit) return fail('already_lit');
    if(hero.locationId!=='island_village' || !next.story.herbs || !next.story.trial ||
       !(hero.resources.herbs>=3) || !(hero.resources.metal>=3) || !hero.meta.equipment?.armor)
      return fail('need_supplies');
    if(kernel.view(w,next.rev,ID).inventory.itemCount>=128) return fail('bag_full');
    const item=grantItem(w,'entity',hero.id,'tide_compass',1);
    hero.resources.herbs-=3;
    hero.resources.metal-=3;
    next.story.lit=true;
    return response(input,'completed',{ok:true,completed:true,value:{itemId:item.id}});
  }
  const trial=input.type==='echo_trial';
  if(trial && (hero.locationId!=='echo_cave'||!hero.meta.equipment?.armor))return fail('need_armor');
  const op=trial?{id:input.id,type:'gather',payload:{resource:'metal'}}:input;
  if(!['work','move','buy_item','sell_item','use_item','equip_item','unequip_item','gather','rest','train','interact'].includes(op.type))
    return fail('unsupported_action');
  if(op.type==='gather'&&!trial&&(op.payload.resource!=='herbs'||hero.locationId!=='palm_beach'))return fail('not_here');
  kernel.submit(w,ID,op);
  kernel.advance(w);
  const done=kernel.result(w,ID,input.id);
  if(!done || done.status==='accepted') throw Error('local_action_not_settled');
  if(done.status==='completed') {
    if(trial)next.story.trial=true;
    if(!trial&&op.type==='gather')next.story.herbs=true;
  }
  return response(input,done.status,done.result);
}
async function handle(method,input) {
  if(!saved)await start();
  if(method==='read'){await idle(); return projection();}
  if(method==='receipt') {
    const prior=saved.receipts.find(r=>r.input.id===input);
    if(!prior)throw Error('command_not_found');
    return prior.receipt;
  }
  if(method!=='submit'||!/^tide-[0-9a-f-]{36}$/i.test(input?.id))throw Error('invalid_request');
  const prior=saved.receipts.find(r=>r.input.id===input.id);
  if(prior) {
    if(JSON.stringify(prior.input)!==JSON.stringify(input))throw Error('command_id_conflict');
    return prior.receipt;
  }
  if(saved.world.commands?.byId?.[input.id])throw Error('expired_receipt');
  const next=structuredClone(saved);
  const receipt=islandAction(next,input);
  next.receipts.push({input,receipt});
  next.receipts=next.receipts.slice(-512);
  next.rev++;
  await commit(next);
  return receipt;
}
let sequence=Promise.resolve();
self.onmessage=({data:{key,method,input}})=>{
  sequence=sequence.then(async()=>{
    try { self.postMessage({key,ok:true,data:await handle(method,input)}); }
    catch(err){self.postMessage({key,ok:false,error:err.message||'world_error'});}
  });
};
