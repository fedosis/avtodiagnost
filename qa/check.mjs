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
  for(const [width,height] of [[320,800],[360,800],[390,844],[768,1024],[844,390],[1024,768],[1100,900],[1280,800],[1440,900],[1599,1080],[1600,1080],[1601,1080],[1920,1080],[2560,1440],[3440,1440]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
    const page=await context.newPage();
    const errors=[],failures=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failures.push([r.status(),r.url()]);});
    await page.goto(origin+'/',{waitUntil:'networkidle'});
    const facts=await page.evaluate(html=>{
      const old=new DOMParser().parseFromString(html,'text/html');
      const collect=(doc,selector)=>[...doc.querySelectorAll(selector)].map(e=>e.textContent.trim().replace(/\s+/g,' '));
      const selectors=['h1','.review-card'];
      return {copies:selectors.map(selector=>({selector,old:collect(old,selector),now:collect(document,selector)})),titleBefore:old.title,titleNow:document.title,
        schemaBefore:JSON.parse(old.querySelector('script[type="application/ld+json"]').textContent),schemaNow:JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
        externalBefore:[...new Set([...old.querySelectorAll('a[href]')].map(e=>e.getAttribute('href')).filter(s=>!s.startsWith('#')))].sort(),
        externalNow:[...new Set([...document.querySelectorAll('a[href]')].map(e=>e.getAttribute('href')).filter(s=>!s.startsWith('#')))].sort(),
        descriptionBefore:old.querySelector('meta[name="description"]').content,descriptionNow:document.querySelector('meta[name="description"]').content};
    },sourceHTML);
    for(const entry of facts.copies)assert.deepEqual(entry.now,entry.old,`source copy changed: ${entry.selector}`);
    assert.equal(facts.titleNow,facts.titleBefore);
    assert.equal(facts.descriptionNow,facts.descriptionBefore);
    assert.deepEqual({...facts.schemaNow,image:facts.schemaBefore.image},facts.schemaBefore);
    assert.equal(facts.schemaNow.image,'https://autodiag51.ru/assets/hero-new.jpg');
    assert.ok(facts.externalNow.some(h=>h.includes('avito.ru')));
    assert.ok(facts.externalNow.some(h=>h.includes('t.me/fedosis')));
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('.review-card').count(),4);
    assert.equal(await page.locator('.direction-card').count(),4);
    assert.equal(await page.locator('.directions').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(23, 27, 32)','direction cards must sit over the graphite backdrop');
    const directionsBackground=await page.locator('.directions').evaluate(e=>getComputedStyle(e).backgroundImage);
    if(width>=1100){
      assert.ok(directionsBackground.includes('linear-gradient')&&directionsBackground.includes('hero-new.webp'),'single-row directions must use the hero photo with a graphite overlay');
      const backgroundURL=directionsBackground.match(/url\(["']?(.*?)["']?\)/)[1];
      const backgroundSize=await page.evaluate(async url=>{const image=new Image();image.src=url;await image.decode();return [image.naturalWidth,image.naturalHeight];},backgroundURL);
      assert.deepEqual(backgroundSize,[2132,738]);
    }
    else assert.equal(directionsBackground,'none','multi-row directions must keep the solid graphite backdrop');
    assert.equal(await page.locator('.direction-card').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 255, 255)','direction cards must remain white and distinct');
    assert.equal(await page.locator('.direction-card').evaluateAll(cards=>cards.every(card=>card.getBoundingClientRect().bottom<=document.querySelector('.directions').getBoundingClientRect().bottom+1)),true,'all direction cards must remain inside the dark directions region');
    for(const id of ['diagnostics','activation','ecu-flashing','odometer']) assert.equal(await page.locator(`#${id}`).count(),1,`missing English service identifier #${id}`);
    assert.equal(await page.locator('[id="diagnostika"],[id="funktsii"],[id="proshivka"],[id="probeg"]').count(),0,'legacy transliterated service identifiers remain');
    assert.equal(await page.locator('.hero-points li').count(),3);
    const heroPointsLayout=await page.locator('.hero-points').evaluate(list=>{
      const style=getComputedStyle(list),items=[...list.children].map(node=>node.getBoundingClientRect());
      const gap=parseFloat(style.columnGap)||0;
      return {display:style.display,wrap:style.flexWrap,width:list.clientWidth,totalWidth:items.reduce((sum,item)=>sum+item.width,0)+gap*(items.length-1),tops:items.map(item=>item.top)};
    });
    assert.equal(heroPointsLayout.display,'flex');
    assert.equal(heroPointsLayout.wrap,'wrap');
    if(width>=1920){
      assert.equal(await page.locator('.hero-grid').evaluate(e=>e.getBoundingClientRect().width),1440,'hero grid must use the wider 1440px container');
      assert.ok(heroPointsLayout.tops.every(top=>Math.abs(top-heroPointsLayout.tops[0])<1),'hero highlights must stay on one row at 1920px and wider');
    }
    if(heroPointsLayout.totalWidth<=heroPointsLayout.width+1) assert.ok(heroPointsLayout.tops.every(top=>Math.abs(top-heroPointsLayout.tops[0])<1),'hero highlights wrap even though they fit in one row');
    assert.equal(await page.locator('.hero-lead').count(),0,'requested hero paragraph remains');
    assert.equal(await page.locator('.service-photo,.service-media,.service img').count(),0,'service images remain CSS backgrounds');
    assert.equal(await page.locator('#prices').count(),0);
    assert.equal(await page.locator('#odometer.service').count(),1);
    assert.ok(await page.locator('#ecu-flashing').evaluate(e=>e.classList.contains('light')&&!e.classList.contains('dark')));
    assert.ok(await page.locator('#odometer').evaluate(e=>e.classList.contains('light')&&!e.classList.contains('dark')),'odometer must share the light service treatment');
    assert.equal(await page.locator('#odometer-title').innerText(),'Коррекция одометра');
    assert.equal(await page.locator('.service-pair #ecu-flashing .service-copy').evaluate(e=>getComputedStyle(e).backgroundColor),await page.locator('.service-pair #odometer .service-copy').evaluate(e=>getComputedStyle(e).backgroundColor),'paired service copy panels must share the same light style');
    assert.ok(await page.locator('#reviews').evaluate(e=>e.classList.contains('dark')&&!e.classList.contains('light')),'Avito reviews must use the dark treatment');
    assert.ok(await page.locator('#contacts').evaluate(e=>e.classList.contains('light')&&!e.classList.contains('dark')),'contact footer must use the light treatment');
    assert.equal(await page.locator('#reviews').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(23, 27, 32)');
    assert.equal(await page.locator('#contacts').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(243, 245, 246)');
    assert.equal(await page.locator('.review-card').first().evaluate(e=>getComputedStyle(e).color),'rgb(32, 38, 45)','review-card text must remain dark on white');
    assert.equal(await page.locator('#contacts .contact-intro').evaluate(e=>getComputedStyle(e).color),'rgb(95, 109, 122)','contact guidance must remain readable on light');
    assert.equal(await page.locator('#contacts .button.outline').evaluate(e=>getComputedStyle(e).color),'rgb(32, 38, 45)','outline action must remain readable on light');
    assert.equal(await page.locator('.service').count(),4);
    assert.equal(await page.locator('.hero-line').evaluate(e=>getComputedStyle(e).whiteSpace),'normal');
    assert.equal(await page.locator('.hero-city').evaluate(e=>getComputedStyle(e).whiteSpace),'nowrap');
    assert.equal(await page.locator('.card-head').count(),4);
    assert.equal(await page.locator('form,a[href*="whatsapp"],a[href*="wa.me"]').count(),0);
    assert.equal(await page.locator('link[rel="stylesheet"]').count(),1);
    assert.equal(await page.locator('link[rel="stylesheet"]').getAttribute('href'),'design.css?v=fullwidth-unshifted');
    assert.equal(await page.locator('.hero-photo source').getAttribute('srcset'),'assets/hero-new.webp');
    assert.equal(await page.locator('.hero-photo img').getAttribute('src'),'assets/hero-new.jpg');
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'),'https://autodiag51.ru/assets/hero-new.jpg');
    assert.equal(await page.locator('meta[property="og:image:width"]').getAttribute('content'),'2132');
    assert.equal(await page.locator('meta[property="og:image:height"]').getAttribute('content'),'738');
    assert.equal(await page.locator('.directions .direction-card').count(),4);
    assert.equal(await page.locator('.hero-actions .button').count(),2);
    assert.equal(await page.locator('.hero-actions a[href^="tel:"]').count(),1);
    assert.equal(await page.locator('.hero-actions a[href*="avito.ru"]').count(),1);
    assert.equal(await page.locator('.contact-name').innerText(),'Илья');
    assert.equal(await page.locator('#contacts a[href*="avito.ru"]').count(),1);
    assert.equal(await page.locator('#contacts a[href="https://t.me/fedosis"]').count(),1);
    assert.equal(await page.locator('.card-more').count(),4);
    assert.equal(await page.locator('#contacts a:text("Позвонить")').count(),0);
    assert.equal(await page.locator('.location').count(),0);
    assert.equal(await page.locator('.mobile-contact').count(),1);
    assert.equal(await page.locator('body > footer#contacts').count(),1);
    for(const link of await page.locator('a[href^="#"]').all()){
      const href=await link.getAttribute('href');
      assert.equal(await page.locator(href).count(),1,`missing anchor ${href}`);
    }
    const images=page.locator('main img');
    assert.equal(await images.count(),1);
    for(const image of await images.all()){
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(e=>e.decode());
    }
    const imageMetrics=await images.evaluateAll(nodes=>nodes.map(e=>{
      const r=e.getBoundingClientRect(),s=getComputedStyle(e);
      return {src:e.getAttribute('src'),alt:e.getAttribute('alt'),attrWidth:e.getAttribute('width'),attrHeight:e.getAttribute('height'),width:r.width,height:r.height,naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight,fit:s.objectFit,transform:s.transform};
    }));
    for(const image of imageMetrics){
      assert.ok(image.naturalWidth>0&&image.width>0&&image.height>0);
      assert.equal(image.src,'assets/hero-new.jpg');
      assert.equal(image.naturalWidth,2132);
      assert.equal(image.naturalHeight,738);
      assert.equal(image.fit,'contain');
      assert.equal(await page.locator('main img').first().evaluate(e=>getComputedStyle(e).objectPosition),'50% 50%');
      assert.equal(image.transform,'none');
      assert.ok(image.alt&&Number(image.attrWidth)>0&&Number(image.attrHeight)>0);
    }
    const backgrounds=await page.locator('.service').evaluateAll(nodes=>nodes.map(e=>{
      const before=getComputedStyle(e,'::before'), after=getComputedStyle(e,'::after');
      return {id:e.id,image:before.backgroundImage,size:before.backgroundSize,position:before.backgroundPosition,overlay:after.backgroundImage};
    }));
    assert.equal(backgrounds.length,4);
    const expected={
      diagnostics:'diag-xentry-workshop.webp',
      activation:'mazda-infotainment-update.webp',
      'ecu-flashing':null,
      odometer:null
    };
    for(const bg of backgrounds){
      if(expected[bg.id]) assert.ok(bg.image.includes(expected[bg.id]),`missing background for ${bg.id}: ${bg.image}`);
      else assert.equal(bg.image,'none',`${bg.id} must not have a separate background`);
      assert.ok(bg.overlay.includes('linear-gradient'),`missing intensity gradient for ${bg.id}`);
      if(expected[bg.id]) {
        const offsets=await page.locator(`#${bg.id}`).evaluate(e=>{const image=getComputedStyle(e,'::before'),fade=getComputedStyle(e,'::after');return {image:image.getPropertyValue('--background-shift-x').trim(),fade:fade.getPropertyValue('--background-fade-shift-x').trim(),position:image.backgroundPosition,fadePosition:fade.backgroundPosition,transform:image.transform,opacity:image.opacity,insetStart:image.insetInlineStart,insetEnd:image.insetInlineEnd};});
        assert.equal(offsets.image,'',`obsolete rightward image shift remains: ${bg.id}`);
        assert.equal(offsets.fade,'',`obsolete fade custom property remains: ${bg.id}`);
        assert.equal(offsets.insetStart,'0px',`background layer is narrowed at its start: ${bg.id}`);
        assert.equal(offsets.insetEnd,'0px',`background layer is narrowed at its end: ${bg.id}`);
        assert.equal(offsets.fadePosition,'0% 0%',`color fade background-position must remain unset: ${bg.id}`);
        assert.equal(offsets.transform,'none',`background layer must not translate with the color fade: ${bg.id}`);
        assert.equal(offsets.opacity,'0.8');
        assert.match(await page.locator(`#${bg.id} .service-copy`).evaluate(e=>getComputedStyle(e).backgroundColor),/0\.6\)$/,'service text panel must be 60% opaque');
      }
      if(bg.id==='diagnostics') assert.equal(bg.position,'55% 50%');
      if(bg.id==='activation') assert.equal(bg.position,width>=1100?'85% 50%':'100% 50%');
      if(expected[bg.id]){
        const url=bg.image.match(/url\(["']?(.*?)["']?\)/)[1];
        const decoded=await page.evaluate(async url=>{const image=new Image();image.src=url;await image.decode();return {width:image.naturalWidth,height:image.naturalHeight};},url);
        assert.ok(decoded.width>0&&decoded.height>0,`background decode failed: ${bg.id}`);
        assert.equal(bg.size.replace(/\s+/g,' '),'cover',`background not cover: ${bg.id} ${bg.size}`);
      }
    }
    const sharedServiceBackground=await page.locator('.service-pair').evaluate(e=>({image:getComputedStyle(e,'::before').backgroundImage,mask:getComputedStyle(e,'::before').maskImage,bounds:{top:e.getBoundingClientRect().top,bottom:e.getBoundingClientRect().bottom},ecu:document.querySelector('#ecu-flashing').getBoundingClientRect(),odometer:document.querySelector('#odometer').getBoundingClientRect()}));
    assert.ok(sharedServiceBackground.image.includes('ecu-bench-open-module.webp'),'shared ECU/odometer parent background missing');
    assert.ok(sharedServiceBackground.mask.includes('linear-gradient'),'shared ECU/odometer background lacks a readability mask');
    const sharedOffsets=await page.locator('.service-pair').evaluate(e=>{const image=getComputedStyle(e,'::before'),fade=getComputedStyle(e.querySelector('#ecu-flashing'),'::after');return {image:image.getPropertyValue('--background-shift-x').trim(),fade:fade.getPropertyValue('--background-fade-shift-x').trim(),position:image.backgroundPosition,fadePosition:fade.backgroundPosition,transform:image.transform,opacity:image.opacity,insetStart:image.insetInlineStart,insetEnd:image.insetInlineEnd};});
    assert.equal(sharedOffsets.image,'');
    assert.equal(sharedOffsets.fade,'');
    assert.equal(sharedOffsets.position,'100% 50%');
    assert.equal(sharedOffsets.insetStart,'0px');
    assert.equal(sharedOffsets.insetEnd,'0px');
    assert.equal(sharedOffsets.fadePosition,'0% 0%','shared color fade background-position must remain unset');
    assert.equal(sharedOffsets.transform,'none');
    assert.equal(sharedOffsets.opacity,'0.8');
    assert.ok(sharedServiceBackground.bounds.top<=sharedServiceBackground.ecu.top&&sharedServiceBackground.bounds.bottom>=sharedServiceBackground.odometer.bottom,'shared background does not span both services');
    assert.equal(await page.locator('.service-pair').evaluate(e=>getComputedStyle(e.querySelector('#ecu-flashing'),'::before').backgroundImage),'none');
    assert.equal(await page.locator('.service-pair').evaluate(e=>getComputedStyle(e.querySelector('#odometer'),'::before').backgroundImage),'none');
    const subsectionSpacing=await page.evaluate(()=>({flashingBottom:parseFloat(getComputedStyle(document.querySelector('#ecu-flashing')).paddingBottom),odometerTop:parseFloat(getComputedStyle(document.querySelector('#odometer')).paddingTop)}));
    assert.ok(subsectionSpacing.flashingBottom>=12&&subsectionSpacing.flashingBottom<=20);
    assert.ok(subsectionSpacing.odometerTop>=12&&subsectionSpacing.odometerTop<=20);
    const prices=(await page.locator('body').innerText()).replace(/\u00a0/g,' ').replace(/\s+/g,' ').toLowerCase();
    for(const snippet of ['от 1 200','от 1 000','от 3 000','от 5 000','от 4 000']){
      assert.ok(prices.includes(snippet),`missing ${snippet}`);
    }
    if(width>=1100){
      const contacts=await page.evaluate(()=>{
        const rect=selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom};};
        return {phone:rect('.contact-phone'),intro:rect('.contact-intro'),channels:rect('.contact-channels')};
      });
      assert.ok(contacts.channels.top>=contacts.phone.bottom,'contact buttons are not below the phone');
      assert.ok(contacts.channels.left>=contacts.intro.right-1,'contact buttons do not share the intro row');
      assert.ok(Math.abs((contacts.channels.top+contacts.channels.bottom)/2-(contacts.intro.top+contacts.intro.bottom)/2)<2,'contact buttons are not aligned with the intro');
      const copyWidth=await page.locator('#diagnostics .service-copy').evaluate(e=>e.getBoundingClientRect().width);
      const zone=await page.locator('#diagnostics .container').evaluate(e=>e.getBoundingClientRect().width);
      assert.ok(Math.abs(copyWidth/zone-2/3)<.04,`diagnostics copy is not 2/3: ${copyWidth}/${zone}`);
      const activationCopy=await page.locator('#activation .service-copy').evaluate(e=>{
        const r=e.getBoundingClientRect();
        return {left:r.left,parentLeft:e.closest('.container').getBoundingClientRect().left};
      });
      assert.ok(Math.abs(activationCopy.left-activationCopy.parentLeft)<2,'activation copy is not left-aligned');
      const buttons=await page.locator('.contact-channels .button').evaluateAll(nodes=>nodes.map(e=>e.getBoundingClientRect().top));
      assert.equal(buttons[0],buttons[1],'desktop contact buttons do not share one row');
      const heading=await page.locator('#activation-title').evaluate(e=>getComputedStyle(e).textAlign);
      assert.ok(['left','start'].includes(heading),'activation heading is not left-aligned');
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    const geometry=await page.evaluate(()=>{
      const r=e=>{const x=e.getBoundingClientRect();return {left:x.left,right:x.right,top:x.top,bottom:x.bottom,width:x.width,height:x.height};};
      const copy=document.querySelector('.hero-copy');
      return {copy:r(copy),hero:r(document.querySelector('.hero')),layer:r(document.querySelector('.hero-grid')),visual:r(document.querySelector('.hero-visual')),image:r(document.querySelector('.hero-photo img')),photoOpacity:parseFloat(getComputedStyle(document.querySelector('.hero-visual')).opacity),position:getComputedStyle(copy).position,overflow:document.documentElement.scrollWidth>innerWidth,
        container:r(document.querySelector('.site-header .container')),viewport:document.documentElement.clientWidth};
    });
    assert.equal(geometry.overflow,false,`horizontal overflow at ${width}`);
    const phone=await page.locator('.contact-phone').evaluate(e=>({font:parseFloat(getComputedStyle(e).fontSize),height:e.getBoundingClientRect().height,href:e.getAttribute('href')}));
    const [minPhone,maxPhone]=width<=640?[18,18]:width<1100?[18,23]:[28,28];
    assert.ok(phone.font>=minPhone&&phone.font<=maxPhone&&phone.height>=44&&phone.href.startsWith('tel:'),'invalid footer phone sizing or hit target');
    const serviceHeadings=await page.locator('.service h2').evaluateAll(nodes=>nodes.map(e=>{
      const a=e.getBoundingClientRect(),b=e.nextElementSibling.querySelector('.service-copy')?.getBoundingClientRect()??e.nextElementSibling.getBoundingClientRect();
      return Math.abs(a.left-b.left)<1&&a.right<=b.right+1;
    }));
    assert.ok(serviceHeadings.every(Boolean),'a service heading extends beyond its copy column');
    if(width<1100){
      const alignment=await page.evaluate(()=>{
        const r=e=>{const x=e.getBoundingClientRect();return {left:x.left,right:x.right};};
        return {head:r(document.querySelector('.contacts-head')),title:r(document.querySelector('.contacts-head h2')),person:r(document.querySelector('.contacts-person'))};
      });
      assert.ok(Math.abs(alignment.title.left-alignment.head.left)<1,'contact title is not left-aligned');
      assert.ok(Math.abs(alignment.person.right-alignment.head.right)<1,'contact name and phone are not right-aligned');
      const channelsRight=await page.locator('.contact-channels').evaluate(e=>e.getBoundingClientRect().right);
      assert.ok(Math.abs(channelsRight-alignment.head.right)<1,'contact channels are not right-aligned');
    }
    const heroMinHeight=await page.locator('.hero-grid').evaluate(e=>parseFloat(getComputedStyle(e).minHeight));
    if(width<=640) assert.equal(heroMinHeight,0,'mobile hero has a forced minimum height');
    else if(width<1100) assert.ok(heroMinHeight<height,'tablet hero exceeds its viewport minimum');
    assert.equal(geometry.position,'static');
    assert.ok(Math.abs(geometry.container.left-(geometry.viewport-geometry.container.right))<1);
    assert.ok(Math.abs(geometry.visual.height-geometry.hero.height)<1,'hero background does not fill hero height');
    assert.ok(Math.abs(geometry.image.height-geometry.hero.height)<1,'hero photo does not fill hero height');
    assert.ok(geometry.copy.top>=geometry.visual.top&&geometry.copy.bottom<=geometry.visual.bottom+1,'hero text outside background layer');
    const heroCards=await page.evaluate(()=>{
      const a=document.querySelector('.hero-copy').getBoundingClientRect(),b=document.querySelector('.directions').getBoundingClientRect(),c=document.querySelector('.hero').getBoundingClientRect(),f=document.querySelector('#contacts').getBoundingClientRect();
      return {copyBottom:a.bottom,cardsTop:b.top,cardsBottom:b.bottom,heroBottom:c.bottom,footerHeight:f.height,footerMinHeight:getComputedStyle(document.querySelector('#contacts')).minHeight};
    });
    if(width<=640){
      assert.ok(heroCards.cardsTop>=heroCards.heroBottom-1&&heroCards.cardsTop>=heroCards.copyBottom-4,'mobile direction cards overlap hero copy');
    }else{
      assert.ok(heroCards.cardsTop>=heroCards.copyBottom-4&&heroCards.cardsTop<heroCards.heroBottom&&heroCards.cardsBottom>=heroCards.heroBottom-1,'direction cards do not overlap the lower hero area as designed');
    }
    assert.ok(parseFloat(heroCards.footerMinHeight)<1,'footer has a forced minimum height');
    assert.ok(heroCards.footerHeight<1080,'contacts still occupy an entire screen');
    assert.equal(geometry.photoOpacity,1,'hero photo is artificially dimmed');
    const cols=await page.locator('.directions-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
    assert.equal(cols,width>=1100?4:width>640?2:1);
    const heroPointDir=await page.locator('.hero-points li').first().evaluate(e=>getComputedStyle(e).flexDirection);
    assert.equal(heroPointDir,'row');
    if(width>=1100){
      const heights=await page.locator('.direction-card').evaluateAll(nodes=>nodes.map(e=>Math.round(e.getBoundingClientRect().height)));
      assert.ok(heights.every(h=>h===heights[0]),`uneven cards ${heights}`);
    }
    const iconSizes=await page.locator('svg.icon').evaluateAll(nodes=>nodes.map(e=>{const r=e.getBoundingClientRect();return {width:r.width,height:r.height};}).filter(r=>r.width||r.height));
    assert.ok(iconSizes.every(r=>r.width>0&&r.width<=36&&r.height>0&&r.height<=36),'oversized SVG icon');
    assert.equal(await page.locator('link[rel="stylesheet"]').evaluate(e=>!!e.sheet),true,'stylesheet failed to load');
    assert.equal(await page.locator('.direction-card p').first().evaluate(e=>getComputedStyle(e).display==='none'),false,'service card description hidden');
    if(width<=1099){
      assert.equal(await page.locator('.mobile-contact').evaluate(e=>e.getAttribute('aria-hidden')),'true');
      await page.evaluate(()=>window.scrollTo(0,document.querySelector('#diagnostics').offsetTop));
      await page.waitForTimeout(100);
      assert.ok(await page.locator('.mobile-contact').evaluate(e=>e.classList.contains('is-visible')),'mobile contact bar not shown after hero');
      await page.locator('#contacts').scrollIntoViewIfNeeded();
      await page.waitForTimeout(100);
      assert.equal(await page.locator('.mobile-contact').evaluate(e=>e.classList.contains('is-visible')),false,'mobile contact bar overlaps footer');
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    await page.locator('#contacts').scrollIntoViewIfNeeded();
    const scrollCheck=await page.evaluate(()=>({y:scrollY,footerTop:document.querySelector('#contacts').getBoundingClientRect().top,viewport:innerHeight}));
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
      await page.waitForFunction(expected=>location.hash===expected,href);
      assert.equal(new URL(page.url()).hash,href);
      const targetTop=await page.locator(href).evaluate(e=>e.getBoundingClientRect().top);
      const headerBottom=await page.locator('.site-header').evaluate(e=>e.getBoundingClientRect().bottom);
      assert.ok(targetTop>=Math.max(0,headerBottom)-1&&targetTop<900,`anchor obscured or offscreen: ${href} at ${width}`);
    }
    await page.evaluate(()=>{history.replaceState(null,'',location.pathname);window.scrollTo(0,0);});
    const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
    assert.deepEqual(violations,[],`axe ${width}: ${JSON.stringify(violations)}`);
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.equal(await page.locator('html').evaluate(e=>getComputedStyle(e).scrollSnapType),'none');
    assert.ok((await page.locator('.service,.reviews').evaluateAll(nodes=>nodes.map(e=>parseFloat(getComputedStyle(e).minHeight)))).every(h=>h===0),'section has a forced minimum height');
    assert.ok((await images.evaluateAll(nodes=>nodes.map(e=>getComputedStyle(e).transform))).every(s=>s==='none'));
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
    await page.screenshot({path:path.join(out,`page-${width}.png`),fullPage:true});
    await page.locator('.hero').screenshot({path:path.join(out,`hero-${width}.png`)});
    report.pages.push({width,height,geometry,imageMetrics,backgrounds,iconSizes,scrollCheck,axeViolations:violations,sourceContentPreserved:true,requestedHeroParagraphRemoved:true});
    await context.close();
  }
  console.log('PRODUCTION DESIGN QA PASSED');
}finally{
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
  await browser.close();await new Promise(resolve=>server.close(resolve));
}
