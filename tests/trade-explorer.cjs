const {chromium}=require('playwright');
const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), output=process.env.SCREENSHOT_DIR||'/tmp', base='https://hf-preview.test/';
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.webmanifest':'application/manifest+json'};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const summary=[];
 async function pageFor(locale,width,height,reducedMotion='reduce',noGL=false){
  const ctx=await browser.newContext({viewport:{width,height},reducedMotion,deviceScaleFactor:1});
  await ctx.route('**/*',async route=>{
   const url=new URL(route.request().url()),rel=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1)),file=path.resolve(root,rel);
   if(url.origin!==new URL(base).origin||!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404,body:'Not found'});
   return route.fulfill({path:file,contentType:mime[path.extname(file)]||'application/octet-stream'});
  });
  const p=await ctx.newPage(),errs=[]; p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
  if(noGL) await p.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t.startsWith('webgl')?null:original.call(this,t,...a);};});
  await p.goto(base+'?lang='+locale); await p.evaluate(()=>document.fonts.ready);return {p,ctx,errs};
 }
 for(const locale of ['en','fa','ar','de','ru','zh']) for(const width of [320,390,1440]){
   const {p,ctx,errs}=await pageFor(locale,width,900);
   for(const selector of ['#hero-title','[data-i18n=heroLead]','[data-i18n=heroPrimary]','[data-i18n=selectedTopic]','.topic-continue','[data-profile="5"]','#trade-title','#trade-market-title']){const txt=await p.locator(selector).first().textContent();assert.ok(txt.trim()&&!txt.includes('undefined'),locale+' '+selector);}
   assert.equal(await p.locator('[data-profile="5"]').textContent(),'Zh.Khaleghi');
   assert.equal(await p.locator('#contact-direct-link').getAttribute('href'),'tel:+989149419414');
   assert.equal(await p.locator('#contact-email-entry').isVisible(),false);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,locale+' '+width+' overflow');
   await p.locator('[data-market="russia"]').click();
   assert.equal(await p.locator('[data-market="russia"]').getAttribute('aria-pressed'),'true');
   assert.ok((await p.locator('.trade-fallback').getAttribute('src')).includes('globe-russia'));
   assert.equal(await p.locator('.trade-tools').isVisible(),false);
   await p.locator('.topic-button').nth(1).click();await p.locator('.topic-continue').click();
   assert.equal(await p.locator('.topic-summary').isVisible(),true);assert.deepEqual(errs,[]);
   if(['en','fa'].includes(locale)&&[390,1440].includes(width)){
    await p.locator('[data-market="overview"]').click();await p.evaluate(()=>window.scrollTo(0,0)); await p.screenshot({path:path.join(output,'HF-After-'+locale+'-'+width+'-full.png'),fullPage:true});
   }
   summary.push(locale+' '+width+' accessible layout');await ctx.close();
 }
 for(const [locale,width,height] of [['en',1440,1000],['fa',390,844]]){
   const {p,ctx,errs}=await pageFor(locale,width,height,'no-preference');
   await p.locator('.trade-stage').scrollIntoViewIfNeeded();
   await p.locator('.trade-stage[data-live]').waitFor({timeout:20000});
   const canvas=p.locator('.trade-stage canvas'), pose=await canvas.getAttribute('data-pose');
   await p.waitForTimeout(500);assert.notEqual(await canvas.getAttribute('data-pose'),pose);
   const pause=p.locator('.trade-pause');await pause.focus();await p.keyboard.press('Enter');assert.equal(await pause.getAttribute('data-paused'),'true');await p.waitForTimeout(400);const held=await canvas.getAttribute('data-pose');await p.waitForTimeout(300);assert.equal(await canvas.getAttribute('data-pose'),held);
   await p.locator('[data-market="iran"]').click();await p.waitForTimeout(650);
   assert.equal(await p.locator('[data-market="iran"]').getAttribute('aria-pressed'),'true');assert.ok(Math.abs(Number(await canvas.getAttribute('data-pose'))+50.94*Math.PI/180)<.15);
   await p.locator('[data-map-action=in]').click();await p.locator('[data-map-action=out]').click();
   const b=await canvas.boundingBox();await p.mouse.move(b.x+b.width*.5,b.y+b.height*.5);await p.mouse.down();await p.mouse.move(b.x+b.width*.66,b.y+b.height*.52,{steps:8});await p.mouse.up();assert.notEqual(await canvas.getAttribute('data-pose'),held);
   await p.locator('[data-market="overview"]').click();await p.waitForTimeout(400);await p.locator('.trade-pause').click();await p.waitForTimeout(400);
   await p.locator('#trade-figure').screenshot({path:path.join(output,'HF-After-'+locale+'-'+width+'-globe.png')});
   await p.locator('#about').screenshot({path:path.join(output,'HF-After-'+locale+'-'+width+'-about.png')});
   await p.emulateMedia({reducedMotion:'reduce'});await p.locator('.trade-fallback').waitFor({state:'visible'});assert.equal(await p.locator('.trade-tools').isVisible(),false);assert.deepEqual(errs,[]);
   summary.push(locale+' '+width+' real 3D motion, keyboard pause, market focus, zoom, drag, reduced motion');await ctx.close();
 }
 const {p,ctx,errs}=await pageFor('en',390,844,'no-preference',true);await p.locator('.trade-stage').scrollIntoViewIfNeeded();await p.waitForTimeout(350);assert.equal(await p.locator('.trade-fallback').isVisible(),true);await p.locator('[data-market="turkiye"]').click();assert.ok((await p.locator('.trade-fallback').getAttribute('src')).includes('turkiye'));assert.deepEqual(errs,[]);await ctx.close();
 summary.push('No WebGL fallback market selection');
 fs.writeFileSync(path.join(output,'HF-Verification.json'),JSON.stringify(summary,null,2));
 await browser.close();console.log('PASS '+summary.length+' cases');
})().catch(err=>{console.error(err);process.exit(1)});
