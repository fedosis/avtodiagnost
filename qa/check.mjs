import { chromium } from '/home/shtorm/landings/main-site/qa/node_modules/playwright/index.mjs';
import AxeBuilder from '/home/shtorm/landings/main-site/qa/node_modules/@axe-core/playwright/dist/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'qa/artifacts');
await fs.mkdir(out,{recursive:true});
const phone='+79633588255';
const telegram='https://t.me/fedosis';
const avito='https://www.avito.ru/user/ee82c628a846fa024b07d4356a659414/profile?src=sharing';
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.xml':'application/xml','.txt':'text/plain'};
const server=http.createServer(async(req,res)=>{
 try {
  const name=decodeURIComponent(new URL(req.url,'http://local').pathname);
  const pathname=name==='/'?'/index.html':name.endsWith('/')?name+'index.html':name;
  const file=path.resolve(root,'.'+pathname);
  if(!file.startsWith(root+path.sep))throw Error('Invalid path');
  const data=await fs.readFile(file);
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
const report={origin,browser:browser.version(),pages:[],externalLinks:'href validation only; no calls or messages sent'};

function allowed(href, pageKind){
  if(!href) return false;
  if(href.startsWith('#')) return true;
  if(href==='../') return pageKind==='variant';
  if(['current/','workshop/','trust/','dispatch/'].includes(href)) return pageKind==='chooser';
  return href===`tel:${phone}` || href===telegram || href===avito;
}

async function axeClean(page, label){
  const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
  assert.equal(violations.length,0,`axe ${label}: ${JSON.stringify(violations)}`);
  return violations;
}

try {
  for(const width of [390,1440]){
    const context=await browser.newContext({viewport:{width,height:width<921?844:1000},isMobile:width<921,hasTouch:width<921,reducedMotion:'reduce'});
    const page=await context.newPage();
    const errors=[]; const failures=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failures.push([r.status(),r.url()]);});
    await page.goto(origin+'/',{waitUntil:'networkidle'});
    assert.equal(await page.locator('h1').innerText(),'Какой лендинг оставляем');
    const chooserLinks=await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
    for(const href of chooserLinks) assert.ok(allowed(href,'chooser'),`chooser unapproved ${href}`);
    for(const folder of ['current/','workshop/','trust/','dispatch/']) assert.ok(chooserLinks.includes(folder),`missing ${folder}`);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    assert.equal(overflow,false,`chooser overflow ${width}`);
    await page.screenshot({path:path.join(out,`chooser-${width}.png`),fullPage:true});
    const violations=await axeClean(page,`chooser ${width}`);
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
    report.pages.push({page:'chooser',width,overflow,axeViolations:violations});
    await context.close();
  }

  const variants={
    current:'Автодиагностика и автоэлектроника в Мурманске',
    workshop:'Сложные случаи по диагностике в Мурманске',
    trust:'Сначала покажем, что не так',
    dispatch:'Напишите марку, год и задачу'
  };
  for(const [folder,h1] of Object.entries(variants)){
    for(const width of [390,1440]){
      const context=await browser.newContext({viewport:{width,height:width<921?844:1000},isMobile:width<921,hasTouch:width<921,reducedMotion:'reduce'});
      const page=await context.newPage();
      const errors=[]; const failures=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failures.push([r.status(),r.url()]);});
      await page.goto(`${origin}/${folder}/`,{waitUntil:'networkidle'});
      assert.equal(await page.locator('h1').count(),1);
      assert.equal(await page.locator('h1').innerText(),h1);
      assert.equal(await page.locator('.photo-slot').count(),5);
      assert.equal(await page.locator('.review-card').count(),4);
      assert.equal(await page.locator('html').getAttribute('lang'),'ru');
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
      assert.equal(overflow,false,`${folder} overflow ${width}`);
      const links=await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
      assert.ok(links.includes('tel:'+phone));
      assert.ok(links.includes(telegram));
      assert.ok(links.includes(avito));
      assert.ok(links.includes('../'));
      for(const href of links){
        if(href.startsWith('#')) assert.equal(await page.locator(href).count(),1,`${folder} missing ${href}`);
        else assert.ok(allowed(href,'variant'),`${folder} unapproved ${href}`);
      }
      assert.equal(await page.locator('img,svg,picture,meta[property="og:image"],link[rel="icon"]').count(),0);
      if(width<921){
        await page.getByRole('button',{name:'Меню'}).click();
        assert.equal(await page.getByRole('button',{name:'Меню'}).getAttribute('aria-expanded'),'true');
        await page.locator('nav').getByRole('link',{name:'Отзывы',exact:true}).click();
        assert.equal(await page.getByRole('button',{name:'Меню'}).getAttribute('aria-expanded'),'false');
        assert.ok(await page.locator('.mobile-contact').isVisible());
      }
      const violations=await axeClean(page,`${folder} ${width}`);
      assert.deepEqual(errors,[]);
      assert.deepEqual(failures,[]);
      await page.screenshot({path:path.join(out,`${folder}-${width}.png`),fullPage:true});
      report.pages.push({page:folder,width,overflow,axeViolations:violations});
      await context.close();
    }
  }
  console.log('QA PASSED');
} finally {
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
