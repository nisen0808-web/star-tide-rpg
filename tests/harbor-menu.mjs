// Chrome, isolated test origin, no network. Seed obsolete formats only for migration tests.
import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const pageHtml = await readFile(new URL('../dist-fog/index.html',import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
const errors=[];
const ctx=await browser.newContext({reducedMotion:'reduce',locale:'zh-CN'});
await ctx.route('**/*', r=> r.request().isNavigationRequest()?r.fulfill({contentType:'text/html',body:pageHtml}):r.abort());
const open=async()=>{
  const p=await ctx.newPage();
  p.setDefaultTimeout(9000);
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto('https://test.invalid/star-tide-rpg/fog-harbor/');
  await p.locator('nav [data-mode=challenges]').waitFor();
  return p
};
const read=p=>p.evaluate(()=>({...localStorage}));
try {
const p=await open();
const pair='fogharbor.pair.v9.0123456789abcdef01234567';
const keep={'fogport.editor.draft':'ok','tide:0':'ok','other':'ok','fogport.city.v1.backup.note':'ok'};
const labels=['继续游戏','单机新游戏','联机游戏','港区挑战'];
const buttons=p.locator('.harborMenu nav button');
assert.deepEqual((await buttons.allInnerTexts()).map(t=>t.trim().slice(0,4+(t.includes('单机')?1:0))),labels);
assert.equal(await p.getByText('港区挑战',{exact:true}).count(),1);
const sizes=[[1920,1080],[1366,768],[7680,2160],[1280,720],[1024,768],[900,760],[768,1024],[390,844],[393,852],[412,915],[360,640],[320,568],[667,375],[844,390],[568,320],[480,320],[430,430],[520,568],[600,550],[800,600]];
for(const [width,height] of sizes){
  await p.setViewportSize({width,height});
  const problems=await p.evaluate(()=>{
    const rects=[...document.querySelectorAll('.harborMenu nav button, .fhMenuLinks button,.harborName,.harborMenu h1')].map(x=>[x.innerText||x.tagName,x.getBoundingClientRect()]);
    const issues=[];
    for(let i=0;i<rects.length;i++){
      const [label,a]=rects[i];
      if(a.top<0||a.bottom>innerHeight+1||a.left<0||a.right>innerWidth+1||a.height<1)issues.push([label,'outside']);
      for(const [other,b] of rects.slice(i+1)) if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)issues.push([label,other]);
    }
    return issues;
  });
  if(problems.length)errors.push([width,height,problems]);
}
console.log('layouts',sizes.length,errors);
await p.setViewportSize({width:1366,height:768});
await buttons.nth(1).focus();
for(const n of [2,3,1]){await p.keyboard.press('ArrowDown');assert.equal(await buttons.nth(n).evaluate(b=>b.matches(':focus')),true)}
await p.keyboard.press('ArrowUp');await p.keyboard.press('Enter');await p.locator('.portEntries').waitFor();
await p.locator('#close').click();
const data={...keep};for(const k of [0,1,2,3,4,54321])data['fogport.city.v1:'+k]='save';
for(const k of [pair+':0',pair+':2',pair+'.info','fogport.field.v2:0','fogport.free.v1:1','fogport.survival.best','fogport.trial.v1.dusk','fogport.trial.v1.echo'])data[k]='old';
await p.evaluate(d=>Object.assign(localStorage,d)&&null,data);
await p.reload();
const manage=()=>p.locator('.fhManageSaves').click();
const action=txt=>p.getByRole('button',{name:txt,exact:true}).click();
await manage();await action('取消');assert.deepEqual(await read(p),data);
await manage();await action('确认清空');await action('撤销清空');
let current=await read(p);delete current['fogport.reset.generation'];assert.deepEqual(current,data);
await p.evaluate(()=>localStorage.setItem('fogport.city.v1.hosting.v1','{}'));
await manage();await p.getByText('请先结束云端托管').waitFor();await action('返回');
await p.evaluate(()=>localStorage.removeItem('fogport.city.v1.hosting.v1'));
await manage();await action('确认清空');await action('返回主菜单');
current=await read(p);delete current['fogport.reset.generation'];assert.deepEqual(current,keep);
assert.ok(await buttons.nth(0).isDisabled());
await buttons.nth(1).click();await p.locator('#go9').click();await p.locator('#firstSteps').waitFor();
const other=await open();assert.ok(await other.locator('[data-mode=continue]').isEnabled());
await other.locator('.fhManageSaves').click();
await Promise.all([p.waitForEvent('domcontentloaded'),other.getByRole('button',{name:'确认清空'}).click()]);
await p.locator('nav [data-mode=solo]').waitFor();
assert.ok(await buttons.nth(0).isDisabled());await other.close();
await buttons.nth(1).click();await p.locator('#go9').click();await p.locator('#firstSteps').waitFor();
await p.reload();await p.locator('[data-mode=continue]:enabled').waitFor();
assert.ok((await read(p))['fogport.city.v1:0']?.length>500);
assert.deepEqual(errors,[]);console.log('PASS keyboard, cancel, undo, active hosting, scope, stale tab, new saves');
}finally{await browser.close()}
