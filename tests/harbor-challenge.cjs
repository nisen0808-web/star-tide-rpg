const fs=require('node:fs'), path=require('node:path'), {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const file=path.resolve(process.argv[2]||'dist-fog/index.html');
const dest=path.resolve(process.argv[3]||('dist-fog/challenge-'+Date.now()));
fs.mkdirSync(dest,{recursive:true});
async function play(name,city){
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined});
 const page=await browser.newPage({viewport:{width:1366,height:768},locale:'zh-CN'});
 const clock=Date.now(), rows=[], errors=[], snaps=[];
 let t0=0;
 const log=(action,detail='')=>{const t=Date.now();const row={ms:t-clock,elapsed:t0?t-t0:null,action,detail};rows.push(row);
 if(action!=='state' || rows.length%12===0)console.log(name,Math.round((t-(t0||clock))/100)/10,action,detail);
 fs.appendFileSync(path.join(dest,name+'-events.jsonl'),JSON.stringify(row)+'\n')};
 const snap=async label=>{let file=path.join(dest,name+'-'+label+'.png');await page.screenshot({path:file});snaps.push(path.basename(file));};
 const btn=text=>page.getByRole('button',{name:text});
 const click=async(loc,desc)=>{await loc.click({timeout:12000});log('click',desc)};
 const delay=n=>new Promise(r=>setTimeout(r,n));
 page.on('pageerror',e=>{errors.push(e.message);log('error',e.message)});
 page.setDefaultTimeout(10000);
 const trial=page.locator('#portRun');
 const mask=trial.locator('.portMask');
 const pointer=btn('追踪最近目标');
 try{
  await page.goto(pathToFileURL(file).href);
  await btn(/跳过片头|港区挑战/).first().waitFor();
  if(await btn(/跳过片头/).isVisible())await click(btn(/跳过片头/),'跳过片头');
  await btn(/港区挑战/).waitFor();
  await snap('menu');
  await click(btn(/港区挑战/),'港区挑战');
  await page.locator('.portEntries').waitFor();
  await snap('select');
  await click(page.locator('.portEntries section').filter({hasText:name==='echo'?'雾中的另一边':'最后一班渡轮'}).getByRole('button',{name:'选择街区'}),'选择街区');
  const input=page.locator('#find9');
  await input.click();await input.pressSequentially(city);await input.press('Enter');
  log('search',city);
  await snap('map');
  await click(page.locator('#go9'),'从此处开始');
  await btn('开始挑战').waitFor();await snap('brief');
  await click(btn('开始挑战'),'开始挑战');t0=Date.now();
  const down=async key=>{await page.keyboard.down(key);log('keydown',key)};
  const up=async key=>{await page.keyboard.up(key);log('keyup',key)};
  const press=async key=>{await page.keyboard.press(key);log('press',key)};
  await down('Space');
  if(name==='echo')await down('Shift');
  let lastTarget=-Infinity,lastBonus=-Infinity,lastSnap=-Infinity,previous='',lastState=-Infinity;
  const processed=new Set();
  while(Date.now()-t0<300000){
    const elapsed=Date.now()-t0;
    if(await mask.isVisible()){
      const title=await mask.locator('h2').innerText();
      if(title==='已暂停'){await click(mask.getByRole('button',{name:'继续'}),'继续');await down('Space');if(name==='echo')await down('Shift');continue;}
      break;
    }
    const current=(await trial.locator('.portTop').innerText()).replace(/\s+/g,' ');
    if(current!==previous && elapsed-lastState>500){log('state',current);previous=current;lastState=elapsed;}
    const progress=current.match(/(?:第|转化) (\d+) \/ [56]/)?.[1];
    const hp=+(current.match(/生命 (\d+)/)?.[1]||100);
    if(elapsed-lastBonus>1000 && ((name==='echo' && current.includes('疾行 就绪'))||(name==='dusk'&&hp<=65&&await trial.locator('[data-op=bonus]').isEnabled()))){await press('KeyE');lastBonus=elapsed;}
    if(elapsed-lastTarget>(name==='echo'?600:2200) && await pointer.isVisible()){
      const bounds=await pointer.boundingBox();
      if(bounds){
       const x=Math.round(bounds.x+bounds.width/2),y=Math.round(bounds.y+bounds.height/2);
       await page.mouse.click(x,y);log('track',{x,y});lastTarget=elapsed;
      }
    }
    if(progress && !processed.has(progress) && elapsed-lastSnap>500){
      processed.add(progress);await snap('stage-'+progress);lastSnap=elapsed;
    }
    await delay(125);
  }
  await up('Space');if(name==='echo')await up('Shift');
  await mask.waitFor({timeout:5000});
  const durationMs=Date.now()-t0;
  const result=await mask.innerText();log('result',result);
  if(!result.includes('本轮')||!result.includes('再来一局'))throw Error('Missing final score');
  await snap('result');
  await click(mask.getByRole('button',{name:'回首页'}),'回首页');
  await btn(/港区挑战/).waitFor();await snap('returned');
  await click(btn(/港区挑战/),'查看最高分');
  const best=await page.locator('.portEntries section').filter({hasText:name==='echo'?'雾中的另一边':'最后一班渡轮'}).innerText();
  log('best',best);await snap('best');
  fs.writeFileSync(path.join(dest,name+'.json'), JSON.stringify({name,city,durationMs,result,best,snaps,errors},null,2));
  if(errors.length || !result.includes('挑战成功') || !best.includes('最高 '+result.match(/本轮 (\d+)/)?.[1]+' 分'))process.exitCode=1;
 }catch(e){console.error(name,e.message);await snap('error').catch(()=>{});console.error((await page.locator('body').innerText().catch(()=>'' )).slice(-750));process.exitCode=1;}
 finally{await browser.close();}
}
console.log('Evidence',dest);
const cases=[['dusk','新加坡'],['echo','东京']].filter(([name])=>!process.argv[4]||process.argv[4]===name);
Promise.all(cases.map(c=>play(...c))).catch(e=>{console.error(e);process.exitCode=1});
