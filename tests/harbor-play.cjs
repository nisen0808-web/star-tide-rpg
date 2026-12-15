// Node 22+, Chrome, Playwright. Input-only runs; no game hooks or simulated clock.
const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{resolve,join}=require('path'),fs=require('fs'),assert=require('node:assert/strict');
const entry=process.env.FOG_ENTRY||'dist-fog/index.html',root=process.env.FOG_OUTPUT||'dist-fog/play';
const cases=[
['纽约',1366,768,'guide'],['新加坡',390,844,'guide'],['东京',1440,900,'outdoors'],['波士顿',844,390,'pilot'],
['上海',1280,720,'home'],['伦敦',1536,864,'pilot'],['洛杉矶',1366,768,'creator'],['香港',412,915,'home'],
['巴黎',1280,800,'guide'],['曼谷',1600,900,'outdoors']];
async function play(i){
const [city,width,height,goal]=cases[i-1],mobile=width<900;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true});
const p=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,locale:'zh-CN',offline:true});
let logs=[],errors=[],t=Date.now(),dir=join(root,i+'-'+goal);
fs.mkdirSync(dir,{recursive:true});p.setDefaultTimeout(11000);
const log=(...args)=>{logs.push([Date.now()-t,...args]);console.log(i,...args);fs.writeFileSync(join(dir,'steps.json'),JSON.stringify(logs,null,1))};
p.on('pageerror',e=>{errors.push(e.message);log('PAGE ERROR',e.message)});
const el=s=>p.locator(s).first(), delay=n=>new Promise(f=>setTimeout(f,n)),tap=async s=>{let a=typeof s==='string'?el(s):s;let what=await a.evaluate(b=>b.id||b.dataset.cmd||b.textContent.trim().slice(0,14));if(mobile)await a.tap();else await a.click();log('tap',what);await delay(255)};
const cmd=s=>tap('[data-cmd="'+s+'"]:visible'),visible=s=>el(s).isVisible(),info=async s=> (await el(s).innerText()).trim().replace(/\s+/g,' ').slice(0,145);
const snap=async n=>p.screenshot({path:join(dir,n+'.jpg'),quality:77});
async function close(){if(await visible('#modal[open]'))await tap('#close')}
async function move(k,n){await p.keyboard.down(k);await delay(n);await p.keyboard.up(k);log('move',k,n)}
async function guide(){
 let last='',lastTime=0;
 for(let k=0;k<200;k++){
  const a=el('#firstSteps:visible b'), btn=el('#stepPin:visible,button.lessonTarget:visible,#firstSteps [data-cmd=lessonDone]:visible');
  const title=(await a.count())?await a.innerText().catch(()=>'-'):'-';
  if(last!==title){log('lesson',title);last=title;lastTime=Date.now()}
  if(await btn.isVisible()){
    if(title.includes('正在')||title.includes('走向')){await delay(400);continue}
    if(/建柜材料已齐|存入|睡|安家完成|选储物柜/.test(title))await snap('guide'+k);
    await tap(btn);
    if(title==='安家完成'){await delay(500);return}
    await delay(350);
  } else await delay(280);
  if(Date.now()-lastTime>16500)throw Error('lesson stalled '+title);
 }
 throw Error('guide not finished')
}
try{
 await p.goto(pathToFileURL(resolve(entry)).href);
 await tap('.harborSkip');await delay(1010);
 await snap('menu');await tap('[data-mode=solo]');
 await el('#find9').fill(city);await el('#find9').press('Enter');await delay(420);log(city,await info('#modal'));
 if(goal==='creator'||goal==='home'||i===1){await tap('#nextStep9');log('creation',await info('#modal'));await snap('creator');if(await visible('#modal input[type=text]:visible')){const name=el('#modal input[type=text]:visible');await name.fill('海岸'+i);await name.press('Tab')}await tap('#nextStep9');if(goal==='creator'){await tap('#next9');await tap('#prev9')}await snap('address')}
 await tap('#go9');await el('#firstSteps').waitFor();await delay(450);await snap('start');const hero=await info('#heroName');log('entered',hero,await info('#indoor'));
 if(goal==='guide'){await guide();await snap('taught')}
 else{
  if(goal!=='home'&&goal!=='creator') await cmd('lessonSkip');
  if(goal==='home'||goal==='creator'){
    await tap('#stepPin:visible,[data-cmd=starterDesk]:visible');await el('[data-cmd^="stashSweep:"]:visible').waitFor();await snap('loot');await tap('[data-cmd^="stashSweep:"]:visible');await close();
    if(await visible('[data-cmd=lessonSkip]'))await cmd('lessonSkip');await cmd('residence');await cmd('claim');await close();await delay(750);log('home',await info('#indoor'));await snap('home');
    await cmd('furnMenu');await tap('[data-cmd="furnPlace:cabinet"]');await delay(440);await snap('placement');if(await visible('[data-cmd=furnCancel]'))await cmd('furnCancel');else await p.keyboard.press('Escape');
  }
  if(goal==='outdoors'){
    await cmd('peek');await delay(720);await snap('window');await close();await p.keyboard.press('z');await delay(360);
    if(await visible('#indoor [data-cmd=exit]'))await tap('#indoor [data-cmd=exit]');else await p.keyboard.press('f');
    await delay(2300);await close();await move('d',1250);await move('s',1100);await p.keyboard.press('Space');await delay(520);await move('w',670);await snap('roam');log('roam',await info('#world'));
    await p.keyboard.press('n');await delay(550);await snap('noise');await close();await p.keyboard.press('h');await delay(2400);await close()
  }
  if(goal==='pilot'){
    await cmd('settings');await tap('#modal [data-cmd=auto9]');await snap('auto0');await delay(8500);await snap('auto1');await delay(9000);await snap('auto2');log('auto',await info('#world'));
    await cmd('settings');log('auto control',await info('#modal'));await tap('#modal [data-cmd=auto9]')
  }
 }
 for(const item of (goal==='creator'?['pack','gear','skills','notes','map']:['pack','skills','map'])){
   await close();await tap('#tools [data-cmd="'+item+'"]');await el('#modal[open]').waitFor();log('panel',await info('#head'));await snap(item);await close()
 }
 await cmd('settings');await tap('#modal [data-cmd=save]');await close();
 if(!(await visible('#modal[open]')))await cmd('settings');
 await tap('#modal [data-cmd=lobby9]');await el('[data-mode=continue]:enabled').waitFor();await delay(500);await snap('saved');
 await p.reload();await tap('.harborSkip');await tap('[data-mode=continue]');await el('#heroName').waitFor();await delay(950);
 await snap('resumed');log('resume',await info('#heroName'),(await info('body')).slice(-80));assert.equal(await info('#heroName'),hero);
 await close();await cmd('settings');assert.ok(await visible('[data-cmd=load]:enabled'));await tap('#modal [data-cmd=lobby9]');await el('[data-mode=continue]:enabled').waitFor();assert.deepEqual(errors,[]);log('PASS',city,goal,Date.now()-t)
} catch(e){log('FAIL',e.message.slice(0,500));await snap('failed');log('UI',(await p.locator('body').innerText()).slice(-400));process.exitCode=1}
finally{await browser.close()}}
(async()=>{const ids=process.argv.length>2?process.argv.slice(2).map(Number):cases.map((_,i)=>i+1);for(let j=0;j<ids.length;j+=2)await Promise.all(ids.slice(j,j+2).map(play))})()

