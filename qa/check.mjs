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
const site=JSON.parse(await fs.readFile(path.join(root,'content/site.json'),'utf8'));
const pages=JSON.parse(await fs.readFile(path.join(root,'content/pages.json'),'utf8'));
const routes=['/',...pages.map(p=>`/${p.slug}/`)];
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.xml':'application/xml','.txt':'text/plain'};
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
const base=process.argv[2]||`http://127.0.0.1:${server.address().port}/`;
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
const report={base,browser:browser.version(),viewports:[],externalLinks:'href validation only; no calls or messages sent'};
try {
 for(const width of [320,390,768,1440,1920]){
  const context=await browser.newContext({viewport:{width,height:width<760?844:1000},isMobile:width<760,hasTouch:width<760,reducedMotion:'reduce'});
  const page=await context.newPage();
  const errors=[];const failures=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)failures.push([r.status(),r.url()]);});
  await page.goto(base,{waitUntil:'networkidle'});
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('.case').count(),4);
  assert.equal(await page.locator('.service').count(),4);
  assert.equal(await page.locator('.review-card').count(),4);
  assert.ok(await page.title());
  assert.equal(await page.locator('html').getAttribute('lang'),'ru');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  assert.equal(overflow,false,`horizontal overflow at ${width}`);
  const links=await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
  assert.ok(links.includes('tel:'+site.phone));
  assert.ok(links.includes(site.telegram));
  for(const href of links){
   if(href.startsWith('#'))assert.equal(await page.locator(href).count(),1,`missing anchor ${href}`);
   else if(!['tel:'+site.phone,site.telegram,site.avito].includes(href)){
    const target=new URL(href,page.url());
    assert.ok(routes.includes(target.pathname),`unapproved link ${href}`);
    if(target.hash && target.pathname==='/')assert.equal(await page.locator(target.hash).count(),1,`missing anchor ${href}`);
   }
  }
  assert.equal(await page.locator('img,svg,picture,meta[property="og:image"],link[rel="icon"]').count(),0);
  if(width<760){
   await page.getByRole('button',{name:'Меню'}).click();
   assert.equal(await page.getByRole('button',{name:'Меню'}).getAttribute('aria-expanded'),'true');
   await page.locator('nav').getByRole('link',{name:'Работы',exact:true}).click();
   assert.equal(await page.getByRole('button',{name:'Меню'}).getAttribute('aria-expanded'),'false');
   await page.getByRole('button',{name:'Меню'}).click();
   await page.keyboard.press('Escape');
   assert.equal(await page.getByRole('button',{name:'Меню'}).getAttribute('aria-expanded'),'false');
   assert.ok(await page.locator('.mobile-contact').isVisible());
  }
  for(const detail of await page.locator('details').all()){
   await detail.locator('summary').click();
   assert.equal(await detail.getAttribute('open'),'');
   assert.ok((await detail.locator('li').count())>=2);
   await detail.locator('summary').click();
  }
  await page.goto(base,{waitUntil:'networkidle'});
  const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
  assert.deepEqual(errors,[]);
  assert.deepEqual(failures,[]);
  await page.screenshot({path:path.join(out,`page-${width}.png`),fullPage:true});
  report.viewports.push({width,overflow,jsErrors:errors,networkFailures:failures,axeViolations:violations});
  console.log(JSON.stringify(report.viewports.at(-1)));
  assert.equal(violations.length,0,`axe violations at ${width}`);
  for(const item of pages){
   await page.goto(new URL(item.slug+'/',base).href,{waitUntil:'networkidle'});
   assert.equal(await page.locator('h1').count(),1);
   assert.equal(await page.locator('h1').innerText(),item.title);
   assert.equal(await page.locator('.detail-section').count(),item.sections.length);
   assert.equal(await page.locator('.detail-aside a').count(),3);
   assert.equal(await page.locator('img,svg,picture,meta[property="og:image"],link[rel="icon"]').count(),0);
   assert.ok(await page.title());
   assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),site.url+item.slug+'/');
   assert.equal(await page.locator('a[href="'+site.telegram+'"]').count(),1);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${item.slug} ${width}`);
   const serviceAxe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   assert.equal(serviceAxe.violations.length,0,`axe ${item.slug} ${width}: ${JSON.stringify(serviceAxe.violations.map(v=>v.id))}`);
   if(width===390||width===1440)await page.screenshot({path:path.join(out,`${item.slug}-${width}.png`),fullPage:true});
  }
  assert.deepEqual(errors,[]);
  assert.deepEqual(failures,[]);
  await context.close();
 }
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const page=await nojs.newPage();
 await page.goto(base);
 assert.equal(await page.locator('.case').count(),4);
 assert.ok(await page.locator('nav').isVisible());
 await page.locator('details summary').first().click();
 assert.equal(await page.locator('details').first().getAttribute('open'),'');
 for(const item of pages){
  await page.goto(new URL(item.slug+'/',base).href);
  assert.ok(await page.locator('nav').isVisible());
  assert.equal(await page.locator('.detail-section').count(),item.sections.length);
 }
 report.noJavaScript='all five pages and navigation visible; case disclosure passed';
 await nojs.close();
 console.log('QA PASSED');
} finally {
 await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
 await browser.close();
 await new Promise(resolve=>server.close(resolve));
}
