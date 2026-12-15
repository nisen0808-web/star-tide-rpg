/** Isolated Chrome regression for Fog Harbor build d9193184 (test hooks injected only in memory). */
const {resolve}=require('node:path');
const {readFileSync}=require('node:fs');
const {pathToFileURL}=require('node:url');
const {gunzipSync}=require('node:zlib');
const {chromium}=require('playwright');
async function test(browser){
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.context().setOffline(true);
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
  const entry=resolve(process.argv[2]||'dist-fog/index.html');
  const html=readFileSync(entry,'utf8');
  const b64=html.match(/atob\('([A-Za-z0-9+/=]+)'\)/)?.[1];
  const js=gunzipSync(Buffer.from(b64,'base64')).toString('utf8').trimEnd();
  if(!js.endsWith('})();'))throw Error('Unexpected JS wrapper');
  const probe=js.slice(0,-5)+';globalThis.review={di,fh,Xe,Cx,wb,eh,th,vb,ql,jE,Kr,X0,U4,vd,Vb,Gb};})();';
  await page.goto(pathToFileURL(entry).href);
  await page.setContent(html.replace(/<script>[\s\S]*?<\/script>/,''));
  await page.addScriptTag({content:probe});
  const rows=await page.evaluate(()=>{
    const {di,fh,Xe,Cx,wb,eh,th,vb,ql,jE,Kr,X0,Vb,Gb}=review;
    const report=[];
    const check=(id,ok,detail)=>report.push({id,ok:!!ok,detail});
    const cabinet=(floor=0,type='cabinet')=>({id:'closet',type,x:1,y:1,floor,level:1,contents:{},items:[]});
    function create(home='team'){
      const g=new di(null,true,true), d=g.d;
      g.started=true;
      Object.assign(g.bag,{meds:0,serum:0,parts:0,fiber:0});
      Object.assign(g.stock,{meds:0,serum:0,parts:0,fiber:0});
      for(const c of Object.values(d.containers))c.items=[];
      d.hunger=d.thirst=d.stamina=100;
      if(home==='private'){
        d.baseId='other-building';
        d.personalHomes={[g.controlId]:{id:d.inside.id,floor:0,furniture:{pieces:[]}}};
      }else d.baseId=d.inside.id;
      return g;
    }
    const bite=g=>{const d=g.d;d.bites[g.controlId]={end:d.time+180};d.infect=2};
    const run=(g,secs=1)=>{fh(g,true);for(let i=0;i<30*secs;i++)g.step(1/30)};
    for(const source of ['cabinet','stock','bag','fridge','split','deposited','private','stack']) for(const mode of ['manual','auto']){
      const g=create(source==='private'?'private':'team'), d=g.d;
      const box=cabinet(0,source==='fridge'?'fridge':'cabinet');
      (source==='private'?d.personalHomes[g.controlId]:d).furniture.pieces.push(box);
      switch(source){
        case 'split': g.bag.meds=1;g.stock.parts=1;box.contents.fiber=1;break;
        case 'deposited': d.containers.room_haven_1.items=Object.keys(vb).map(k=>({k,n:1,deposited:true}));break;
        case 'stack': box.items=Object.keys(vb).map(k=>({k,n:1}));break;
        default:Object.assign(source==='bag'?g.bag:source==='stock'?g.stock:box.contents,vb);
      }
      const id=g.controlId;
      bite(g);
      const row={source,mode,blocked:wb(g)};
      if(mode==='manual'){row.make=eh(g);row.use=th(g,id)}
      else run(g);
      row.remaining=Object.keys(vb).map(k=>g.materialCount(k));
      row.infected=!!d.bites[id];
      row.treatment=g.materialCount('serum');
      row.active=d.autoAction;
      check('treatment/'+source+'/'+mode, !row.blocked && !row.infected && !row.remaining.some(Boolean) && !row.treatment && d.inside, row);
    }
    for(const block of ['packed','peer','shared','foreign','expired','notDeposited','lowStamina','transaction','no-link','removed','privateFull','partial']){
      const g=create(block==='privateFull'?'private':'team'),d=g.d,b=cabinet();
      (block==='privateFull'?d.personalHomes[g.controlId]:d).furniture.pieces.push(b);
      if(['notDeposited','expired'].includes(block)){
        d.containers.room_haven_1.items=Object.keys(vb).map(k=>({k,n:1,deposited:block==='expired',expires:block==='expired'?d.time-1:undefined}));
      } else Object.assign(b.contents,vb);
      if(['packed','peer','shared'].includes(block))b[block]=true;
      if(block==='transaction')d.swapPending=true;
      if(block==='foreign')d.baseId='other-building';
      if(block==='no-link')d.pairEpoch='test';
      if(block==='removed')d.removed[b.id]=true;
      if(block==='lowStamina'){d.stamina=0;g.bag.food=0;g.bag.grain=0;g.bag.water=0;g.stock.food=0;g.stock.grain=0;g.stock.water=0;}
      if(block==='partial')delete b.contents.parts;
      if(block==='privateFull')g.bag.wood=500;
      bite(g);
      const before=JSON.stringify([b,d.containers.room_haven_1]), why=wb(g);
      const act=Cx(g), needs=Vb(g);
      const expected=block==='partial'?['serum','parts']:['lowStamina','privateFull'].includes(block)?[]:null;
      check('block/'+block,why && !!d.bites[g.controlId] && before===JSON.stringify([b,d.containers.room_haven_1]) && (!expected||JSON.stringify(needs)===JSON.stringify(expected)),{why,act,needs});
    }
    for(const item of ['serum','food','meds','water','grain']){
      const g=create(),d=g.d,b=cabinet();
      d.furniture.pieces.push(b);
      for(const src of [g.bag,g.stock])Object.assign(src,{serum:0,food:0,meds:0,water:0,grain:0});
      b.contents[item]=2;
      if(item==='serum')bite(g);
      if(item==='food'||item==='grain')d.hunger=30;
      if(item==='water')d.thirst=30;
      if(item==='meds')g.hp=26;
      const action=Cx(g);
      check('use/'+item, action && b.contents[item]===1 && !d.bites[g.controlId] && d.thirst>30 && d.hunger>30 && g.hp>26,{action});
    }
    {
      const g=create(), d=g.d, b=cabinet();
      d.furniture.pieces.push(b);
      g.bag.serum=g.stock.serum=b.contents.serum=1;
      bite(g);Cx(g);
      check('backpack-first',g.bag.serum===0 && g.stock.serum===1 && b.contents.serum===1 && !d.bites[g.controlId]);
      bite(g);Cx(g);
      check('stock-next',g.bag.serum===0 && g.stock.serum===0 && b.contents.serum===1 && !d.bites[g.controlId]);
    }
    for(const privateLocker of [false,true])for(const teamLocker of [false,true]){
      const g=create('private'), d=g.d;
      d.furniture.pieces=teamLocker?[cabinet()]:[];
      d.personalHomes[g.controlId].furniture.pieces=privateLocker?[cabinet()]:[];
      Object.assign(g.bag,{wood:3,parts:1});
      X0(g);
      const room=Xe(g);
      const step=jE(g,room,d.firstSteps,document.getElementById('modal'));
      check('tutorial/'+privateLocker+'/'+teamLocker,step?.n===(privateLocker?5:4) && (!privateLocker||step.spot?.id==='closet'),{title:step?.title,n:step?.n,spot:step?.spot?.id});
      const dialog=document.createElement('dialog');dialog.open=true;
      dialog.innerHTML='<button data-cmd="furnPlace:cabinet">制作</button>';
      const modal=jE(g,room,d.firstSteps,dialog);
      check('menu/'+privateLocker+'/'+teamLocker,privateLocker?modal===null:modal?.n===4,{title:modal?.title});
    }
    {
      const g=create('private'),d=g.d;
      d.furniture.pieces=[cabinet()];
      d.personalHomes[g.controlId].furniture.pieces=[cabinet(1)];
      Object.assign(g.bag,{wood:3,parts:1});X0(g);
      const room=Xe(g);
      room.stairs=[];
      const step=()=>jE(g,room,d.firstSteps,document.getElementById('modal'));
      check('no-phantom-stairs',step()===null,{title:step()?.title});
      room.stairs=[{id:'up'}];
      const hint=document.getElementById('hint');hint.innerHTML='<button data-cmd="stairs:up">上楼</button>';
      const cue=step();
      check('private-floor',cue?.button?.dataset?.cmd==='stairs:up',{title:cue?.title,cmd:cue?.button?.dataset?.cmd});
    }
    return report;
  });
  rows.push({id:'errors',ok:!errors.length,detail:errors});
  console.log(JSON.stringify({cases:rows.length,passed:rows.filter(x=>x.ok).length,failures:rows.filter(x=>!x.ok),rows},null,2));
  if(rows.some(x=>!x.ok))process.exitCode=1;
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true});
  try {await test(browser)} finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=2});
