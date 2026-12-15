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
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.xml':'application/xml','.txt':'text/plain'};
const server=http.createServer(async(req,res)=>{
 try {
  const name=decodeURIComponent(new URL(req.url,'http://local').pathname);
  const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));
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
   else assert.ok(['tel:'+site.phone,site.telegram,site.avito].includes(href),`unapproved link ${href}`);
  }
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
  await context.close();
 }
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const page=await nojs.newPage();
 await page.goto(base);
 assert.equal(await page.locator('.case').count(),4);
 assert.ok(await page.locator('nav').isVisible());
 await page.locator('details summary').first().click();
 assert.equal(await page.locator('details').first().getAttribute('open'),'');
 report.noJavaScript='content, navigation and case disclosures passed';
 await nojs.close();
 console.log('QA PASSED');
} finally {
 await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
 await browser.close();
 await new Promise(resolve=>server.close(resolve));
}
