import { chromium } from '/home/shtorm/landings/main-site/qa/node_modules/playwright/index.mjs';
import AxeBuilder from '/home/shtorm/landings/main-site/qa/node_modules/@axe-core/playwright/dist/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const draft=path.dirname(fileURLToPath(import.meta.url));
const root=path.dirname(draft);
const out=path.join(draft,'artifacts');
await fs.mkdir(out,{recursive:true});
const sourceHTML=await fs.readFile(path.join(root,'qa/pre-redesign-source.html'),'utf8');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://local');
    let name=decodeURIComponent(url.pathname);
    if(name.endsWith('/')) name+='index.html';
    const file=path.resolve(root,'.'+name);
    if(!file.startsWith(root+path.sep))throw Error('Invalid path');
    const content=await fs.readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(content);
  }catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
const report={pages:[],externalActions:'No calls, messages or submissions; internal anchors tested only.'};
try{
  for(const width of [320,390,768,1024,1100,1280,1440,1599,1600,1601,1920,2560,3440]){
    const context=await browser.newContext({viewport:{width,height:1080},reducedMotion:'reduce'});
    const page=await context.newPage();
    const errors=[],failures=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failures.push([r.status(),r.url()]);});
    await page.goto(origin+'/',{waitUntil:'networkidle'});
    const facts=await page.evaluate(html=>{
      const old=new DOMParser().parseFromString(html,'text/html');
      const collect=(doc,selector)=>[...doc.querySelectorAll(selector)].map(e=>e.textContent.trim().replace(/\s+/g,' '));
      const selectors=['h1','.service-copy','.review-card','.contact-intro'];
      return {copies:selectors.map(selector=>({selector,old:collect(old,selector),now:collect(document,selector)})),titleBefore:old.title,titleNow:document.title,
        schemaBefore:JSON.parse(old.querySelector('script[type="application/ld+json"]').textContent),schemaNow:JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
        externalBefore:[...new Set([...old.querySelectorAll('a[href]')].map(e=>e.getAttribute('href')).filter(s=>!s.startsWith('#')))].sort(),
        externalNow:[...new Set([...document.querySelectorAll('a[href]')].map(e=>e.getAttribute('href')).filter(s=>!s.startsWith('#')))].sort(),
        descriptionBefore:old.querySelector('meta[name="description"]').content,descriptionNow:document.querySelector('meta[name="description"]').content};
    },sourceHTML);
    for(const entry of facts.copies)assert.deepEqual(entry.now,entry.old,`source copy changed: ${entry.selector}`);
    assert.equal(facts.titleNow,facts.titleBefore);
    assert.equal(facts.descriptionNow,facts.descriptionBefore);
    assert.deepEqual(facts.schemaNow,facts.schemaBefore);
    assert.deepEqual(facts.externalNow,facts.externalBefore);
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('.review-card').count(),4);
    assert.equal(await page.locator('.direction-card').count(),4);
    assert.equal(await page.locator('.hero-points li').count(),3);
    assert.equal(await page.locator('.hero-lead').count(),0,'requested hero paragraph remains');
    assert.equal(await page.locator('.service-photo').count(),4,'expected one visible photo per service');
    assert.equal(await page.locator('.service-copy--split .service-what, .service-copy--split .service-cost').count(),2);
    assert.equal(await page.locator('form,a[href*="whatsapp"],a[href*="wa.me"]').count(),0);
    assert.equal(await page.locator('link[rel="stylesheet"]').count(),1);
    assert.equal(await page.locator('link[rel="stylesheet"]').getAttribute('href'),'design.css?v=photos4');
    for(const link of await page.locator('a[href^="#"]').all()){
      const href=await link.getAttribute('href');
      assert.equal(await page.locator(href).count(),1,`missing anchor ${href}`);
    }
    const images=page.locator('main img');
    assert.equal(await images.count(),5);
    for(const image of await images.all()){
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(e=>e.decode());
    }
    const imageMetrics=await images.evaluateAll(nodes=>nodes.map(e=>{
      const r=e.getBoundingClientRect(),s=getComputedStyle(e);
      return {src:e.getAttribute('src'),width:r.width,height:r.height,naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight,fit:s.objectFit,transform:s.transform};
    }));
    for(const image of imageMetrics){
      assert.ok(image.naturalWidth>0&&image.width>0&&image.height>0);
      assert.equal(image.transform,'none');
    }
    assert.equal(imageMetrics[0].fit,'cover');
    const servicePhotos=await page.locator('.service-photo img').evaluateAll(nodes=>nodes.map(e=>{
      const r=e.getBoundingClientRect();
      return {id:e.closest('.service').id,src:e.getAttribute('src'),width:r.width,height:r.height,naturalWidth:e.naturalWidth,fit:getComputedStyle(e).objectFit};
    }));
    assert.deepEqual(servicePhotos.map(p=>p.id),['diagnostika','funktsii','proshivka','probeg']);
    assert.ok(servicePhotos[0].src.includes('diagnostika-xentry'));
    assert.ok(servicePhotos[1].src.includes('code-carman-trucks'));
    assert.ok(servicePhotos[2].src.includes('flash-headunit-bright'));
    assert.ok(servicePhotos[3].src.includes('odo-cluster-truck-bright'));
    assert.equal(servicePhotos[0].fit,'cover');
    assert.equal(servicePhotos[1].fit,'contain');
    assert.equal(servicePhotos[2].fit,'contain');
    assert.equal(servicePhotos[3].fit,'contain');
    const splitCols=await page.locator('.service-copy--split').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').filter(Boolean).length);
    assert.equal(splitCols,width>900?2:1,'diagnostics copy is not two columns');
    if(width>=1100){
      const other=Math.max(servicePhotos[1].width,servicePhotos[2].width);
      assert.ok(other>0);
      assert.ok(servicePhotos[3].width<=other/2.2+2,`odometer photo not scaled down: ${servicePhotos[3].width} vs ${other}`);
    }
    const mutedBackgrounds=await page.locator('.service').evaluateAll(nodes=>nodes.map(e=>getComputedStyle(e,'::before').backgroundImage));
    assert.ok(mutedBackgrounds.every(s=>s==='none'),'muted CSS section backgrounds remain');
    await page.evaluate(()=>window.scrollTo(0,0));
    const geometry=await page.evaluate(()=>{
      const r=e=>{const x=e.getBoundingClientRect();return {left:x.left,right:x.right,top:x.top,bottom:x.bottom,width:x.width,height:x.height};};
      const copy=document.querySelector('.hero-copy');
      return {copy:r(copy),hero:r(document.querySelector('.hero')),layer:r(document.querySelector('.hero-grid')),visual:r(document.querySelector('.hero-visual')),image:r(document.querySelector('.hero-photo img')),photoOpacity:parseFloat(getComputedStyle(document.querySelector('.hero-visual')).opacity),position:getComputedStyle(copy).position,overflow:document.documentElement.scrollWidth>innerWidth,
        container:r(document.querySelector('.site-header .container')),viewport:document.documentElement.clientWidth};
    });
    assert.equal(geometry.overflow,false,`horizontal overflow at ${width}`);
    assert.equal(geometry.position,'static');
    assert.ok(Math.abs(geometry.container.left-(geometry.viewport-geometry.container.right))<1);
    assert.ok(Math.abs(geometry.visual.height-geometry.hero.height)<1,'hero background does not fill section height');
    assert.ok(Math.abs(geometry.image.height-geometry.hero.height)<1,'hero photo does not fill section height');
    assert.ok(geometry.copy.top>=geometry.visual.top&&geometry.copy.bottom<=geometry.visual.bottom+1,'hero text outside background layer');
    assert.ok(Math.abs(geometry.photoOpacity-Math.max(.24,Math.min(width/2000,.94)))<.01,'hero opacity does not adapt to viewport');
    const cols=await page.locator('.directions-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
    assert.equal(cols,width>=1100?4:width>640?2:1);
    assert.equal(await page.locator('.mobile-contact').isVisible(),width<=900);
    const iconSizes=await page.locator('svg.icon').evaluateAll(nodes=>nodes.map(e=>{const r=e.getBoundingClientRect();return {width:r.width,height:r.height};}).filter(r=>r.width||r.height));
    assert.ok(iconSizes.every(r=>r.width>0&&r.width<=36&&r.height>0&&r.height<=36),'oversized SVG icon');
    assert.equal(await page.locator('link[rel="stylesheet"]').evaluate(e=>!!e.sheet),true,'stylesheet failed to load');
    await page.locator('footer').scrollIntoViewIfNeeded();
    const scrollCheck=await page.evaluate(()=>({y:scrollY,footerTop:document.querySelector('footer').getBoundingClientRect().top,viewport:innerHeight}));
    assert.ok(scrollCheck.y>0&&scrollCheck.footerTop<scrollCheck.viewport,'cannot scroll to footer');
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),true);
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash,'#main');
    for(const card of await page.locator('.direction-card').all()){
      await card.focus();
      assert.equal(await card.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      const href=await card.getAttribute('href');
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash,href);
    }
    await page.evaluate(()=>{history.replaceState(null,'',location.pathname);window.scrollTo(0,0);});
    const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
    assert.deepEqual(violations,[],`axe ${width}: ${JSON.stringify(violations)}`);
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.ok((await images.evaluateAll(nodes=>nodes.map(e=>getComputedStyle(e).transform))).every(s=>s==='none'));
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
    await page.screenshot({path:path.join(out,`page-${width}.png`),fullPage:true});
    await page.locator('.hero').screenshot({path:path.join(out,`hero-${width}.png`)});
    report.pages.push({width,geometry,imageMetrics,servicePhotos,iconSizes,scrollCheck,axeViolations:violations,sourceContentPreserved:true,requestedHeroParagraphRemoved:true});
    await context.close();
  }
  console.log('PRODUCTION DESIGN QA PASSED');
}finally{
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
  await browser.close();await new Promise(resolve=>server.close(resolve));
}
