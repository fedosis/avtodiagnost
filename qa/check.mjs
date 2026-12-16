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
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.xml':'application/xml','.txt':'text/plain','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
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
const publishedBaseline=JSON.parse(await fs.readFile(path.join(root,'qa/content-baseline.json'),'utf8'));

function allowed(href, pageKind){
  if(!href) return false;
  if(href.startsWith('#')) return true;
  if(href==='../') return pageKind==='variant';
  return href===`tel:${phone}` || href===telegram || href===avito;
}

async function axeClean(page, label){
  const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
  assert.equal(violations.length,0,`axe ${label}: ${JSON.stringify(violations)}`);
  return violations;
}

try {
  for(const width of [320,390,768,1024,1100,1280,1440,1599,1600,1601,1920,2560,3440]){
    const context=await browser.newContext({viewport:{width,height:width<921?844:1080},isMobile:width<921,hasTouch:width<921,reducedMotion:'reduce'});
    const page=await context.newPage();
    const errors=[]; const failures=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failures.push([r.status(),r.url()]);});
    await page.goto(origin+'/',{waitUntil:'networkidle'});
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('h1').innerText(),'Компьютерная диагностика авто в Мурманске');
    const title='Компьютерная диагностика авто в Мурманске — адаптация и прошивка';
    const description='Компьютерная диагностика авто в Мурманске на дилерском ПО. Адаптация после замены, скрытые функции и прошивка блоков. Напишите марку, год и задачу на Авито.';
    assert.equal(await page.title(),title);
    for(const selector of ['meta[property="og:title"]','meta[name="twitter:title"]'])
      assert.equal(await page.locator(selector).getAttribute('content'),title);
    for(const selector of ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'])
      assert.equal(await page.locator(selector).getAttribute('content'),description);
    const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.equal(schema.name,await page.locator('h1').innerText());
    assert.equal(schema.alternateName,'Автодиагностика Мурманск');
    assert.equal(await page.locator('meta[name="keywords"]').count(),0);
    const preserved=await page.evaluate(baseline=>{
      const collect=(doc,selector)=>[...doc.querySelectorAll(selector)].map(e=>e.textContent.trim().replace(/\s+/g,' '));
      return Object.entries(baseline).map(([selector,before])=>({selector,before,after:collect(document,selector)}));
    },publishedBaseline);
    for(const entry of preserved) assert.deepEqual(entry.after,entry.before,`changed source content ${entry.selector}`);
    assert.deepEqual(await page.locator('.direction-card').evaluateAll(nodes=>nodes.map(e=>e.getAttribute('href'))),['#diagnostika','#funktsii','#proshivka','#probeg']);
    assert.equal(await page.locator('.direction-card > svg').count(),4);
    assert.equal(await page.locator('.hero-features li').count(),3);
    assert.equal(await page.locator('.hero-features svg').count(),3);
    assert.equal(await page.locator('a[href*="wa.me"],a[href*="whatsapp"]').count(),0);
    assert.equal(await page.locator('form').count(),0);
    const cardColumns=await page.locator('.directions-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
    assert.equal(cardColumns,width>=1100?4:width>540?2:1);
    const markers=await page.locator('main h2').evaluateAll(nodes=>nodes.map(e=>({content:getComputedStyle(e,'::before').content,width:getComputedStyle(e,'::before').width})));
    for(const marker of markers){assert.equal(marker.content,'""');assert.equal(marker.width,'6px');}
    assert.equal(await page.locator('#diagnostika-title').innerText(),'Компьютерная диагностика автомобилей и адаптация после замены');
    assert.equal(await page.locator('#diagnostika-price-title').innerText(),'Стоимость компьютерной диагностики');
    assert.equal((await page.locator('#diagnostika-price-title + p').innerText()).replace(/\u00a0/g,' '),'Диагностика — от 1 200 ₽. В стоимость входят сканирование всех блоков автомобиля и PDF-отчёт об ошибках. Отправлю отчёт на почту или в мессенджер.');
    assert.equal(await page.locator('#diagnostika-travel-title').innerText(),'Выездная компьютерная диагностика в Мурманске');
    assert.equal((await page.locator('#diagnostika-travel-title + p').innerText()).replace(/\u00a0/g,' '),'Выезд оплачивается дополнительно к диагностике: по Мурманску — от 1 000 ₽ в зависимости от удалённости. Выезд по Мурманской области — по отдельной договорённости.');
    const flashing='Прошивка ЭБУ и обновление блоков управления';
    assert.equal(await page.locator('#proshivka-title').innerText(),flashing);
    assert.equal(schema.hasOfferCatalog.itemListElement[2].itemOffered.name,flashing);
    for(const [section,text] of [
      ['funktsii','Активация скрытых функций — от 3 000 ₽.'],
      ['proshivka','Прошивка блоков — от 5 000 ₽.'],
      ['probeg','Коррекция одометра — от 4 000 ₽.']
    ]){
      const price=page.locator(`#${section} .service-copy #${section}-price`);
      assert.equal((await price.innerText()).replace(/\u00a0/g,' '),text);
      await price.scrollIntoViewIfNeeded();
      assert.equal(await price.isVisible(),true);
    }
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'),'index,follow');
    assert.equal(await page.locator('.photo-slot').count(),7);
    assert.equal(await page.locator('.review-card').count(),4);
    assert.equal(await page.locator('.hero picture img').count(),1);
    assert.equal(await page.locator('#diagnostika img').count(),2);
    assert.equal(await page.locator('#funktsii img').count(),2);
    assert.equal(await page.locator('#proshivka img').count(),1);
    assert.equal(await page.locator('#probeg img').count(),2);
    const images=page.locator('.hero-bg img, .photo-slot img');
    assert.equal(await images.count(),8);
    for(const image of await images.all()){
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(img=>img.decode());
    }
    const imageFits=await images.evaluateAll(nodes=>nodes.map(img=>{
      const style=getComputedStyle(img);
      const rect=img.getBoundingClientRect();
      return {src:img.getAttribute('src'),loaded:img.complete&&img.naturalWidth>0,
        fit:style.objectFit,position:style.objectPosition,transform:style.transform,
        width:rect.width,height:rect.height};
    }));
    for(const image of imageFits){
      assert.equal(image.loaded,true,`image not loaded: ${image.src}`);
      assert.equal(image.fit,'contain',`image cropped: ${image.src}`);
      assert.equal(image.position,'50% 50%',`image not centered: ${image.src}`);
      assert.equal(image.transform,'none',`image transformed: ${image.src}`);
      assert.ok(image.width>0&&image.height>0,`empty image slot: ${image.src}`);
    }
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.deepEqual(await images.evaluateAll(nodes=>nodes.map(img=>getComputedStyle(img).transform)),Array(8).fill('none'));
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.evaluate(()=>window.scrollTo(0,0));
    const backgrounds=await page.locator('.photo-slot').evaluateAll(nodes=>nodes.map(e=>({color:getComputedStyle(e).backgroundColor,image:getComputedStyle(e).backgroundImage})));
    assert.equal(backgrounds.length,7);
    for(const bg of backgrounds){
      assert.equal(bg.color,'rgba(0, 0, 0, 0)');
      assert.equal(bg.image,'none');
    }
    const contentWidth=await page.locator('.header .container').evaluate(e=>e.getBoundingClientRect().width);
    assert.ok(Math.abs(contentWidth-Math.min(width-40,1440))<1,`container width ${width}: ${contentWidth}`);
    const heroGeometry=await page.locator('.hero').evaluate(hero=>{
      const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
      const copy=hero.querySelector('.hero-copy');
      const title=hero.querySelector('h1');
      const lead=hero.querySelector('.hero-lead');
      return {hero:rect(hero),picture:rect(hero.querySelector('.hero-bg')),container:rect(hero.querySelector('.container')),
        copy:rect(copy),paddingTop:getComputedStyle(copy).paddingTop,titleSize:parseFloat(getComputedStyle(title).fontSize),leadSize:getComputedStyle(lead).fontSize};
    });
    if(width>=1100){
      assert.ok(Math.abs(heroGeometry.picture.left-heroGeometry.container.left)<1);
      assert.ok(Math.abs(heroGeometry.picture.right-heroGeometry.container.right)<1);
      assert.ok(Math.abs(heroGeometry.copy.top-heroGeometry.container.top-heroGeometry.container.height*.1)<1,`hero vertical percentage ${width}`);
      assert.equal(heroGeometry.paddingTop,'0px');
      const shift=heroGeometry.container.width*.1;
      assert.ok(Math.abs(heroGeometry.copy.left-heroGeometry.container.left-shift)<1,`hero horizontal shift ${width}`);
      assert.ok(heroGeometry.copy.width<=Math.min(heroGeometry.container.width*.38,480)+1);
      assert.ok(heroGeometry.titleSize<=48);
      assert.equal(heroGeometry.leadSize,'17px');
    }else{
      assert.equal(heroGeometry.paddingTop,'36px');
      assert.equal(heroGeometry.leadSize,'17px');
      assert.ok(heroGeometry.picture.top>=heroGeometry.copy.bottom-1,'mobile hero copy overlaps photograph');
    }
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    assert.equal(overflow,false,`home overflow ${width}`);
    const links=await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
    assert.ok(links.includes('tel:'+phone));
    assert.ok(links.includes(telegram));
    assert.ok(links.includes(avito));
    for(const href of links){
      if(href.startsWith('#')) assert.equal(await page.locator(href).count(),1,`home missing ${href}`);
      else assert.ok(allowed(href,'home'),`home unapproved ${href}`);
    }
    if(width<921){
      assert.ok(await page.locator('.mobile-contact').isVisible());
    }
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),true);
    await page.locator('.direction-card').first().focus();
    assert.equal(await page.locator('.direction-card').first().evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
    await page.locator('.direction-card').first().click();
    assert.equal(new URL(page.url()).hash,'#diagnostika');
    await page.evaluate(()=>{history.replaceState(null,'',location.pathname);window.scrollTo(0,0);});
    const violations=await axeClean(page,`home ${width}`);
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
    await page.screenshot({path:path.join(out,`home-${width}.png`),fullPage:true});
    await page.locator('.hero').screenshot({path:path.join(out,`hero-${width}.png`)});
    report.pages.push({page:'home',width,overflow,axeViolations:violations,imageFits,backgrounds,contentWidth,heroGeometry});
    await context.close();
  }

  const drafts={
    current:'Автодиагностика и автоэлектроника в Мурманске',
    trust:'Сначала покажем, что не так',
    dispatch:'Напишите марку, год и задачу'
  };
  for(const [folder,h1] of Object.entries(drafts)){
    const width=390;
    const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const page=await context.newPage();
    await page.goto(`${origin}/${folder}/`,{waitUntil:'networkidle'});
    assert.equal(await page.locator('h1').innerText(),h1);
    assert.ok((await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')))).includes('../'));
    await context.close();
    report.pages.push({page:folder,width,draft:true});
  }
  console.log('QA PASSED');
} finally {
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
