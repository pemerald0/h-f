const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const dest=process.env.SCREENSHOT_DIR || '/tmp/';
(async()=>{
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
for(const l of ['en','fa','ar','zh','de','ru','tr']) for(const width of [320,390,1440]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}); const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:5097/?lang='+l);
 await p.evaluate(()=>document.fonts.ready);
 assert.equal(await p.locator('html').getAttribute('dir'),['fa','ar'].includes(l)?'rtl':'ltr');
 assert.equal(await p.locator('.brand-lockup > strong').textContent(),'HAMBAZAN FARHIKHTEH');
 assert.equal(await p.locator('#contact-phone-link').getAttribute('href'),'tel:+982634938062');
 assert.equal(await p.locator('#contact-email-entry').isVisible(),false);
 assert.equal(await p.locator('#contact-direct-link').getAttribute('href'),'tel:+989149419414');
 assert.ok((await p.locator('#contact-address').textContent()).length>20);
 assert.equal(await p.locator('canvas').count(),0);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true,l+' '+width);
 assert.deepEqual(errs,[]);
 await p.close();
}
for (const [label,width] of [['Desktop',1440],['Mobile',390]]) {
 const p=await browser.newPage({viewport:{width,height:label==='Mobile'?844:950}}); const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:5097/?lang=fa');await p.evaluate(()=>document.fonts.ready);
 await p.locator('#about').scrollIntoViewIfNeeded();
 await p.locator('.trade-stage[data-live]').waitFor({timeout:10000});
 const c=p.locator('canvas');
 const f=(await c.screenshot()).toString('base64');
 await p.waitForTimeout(450);
 assert.notEqual((await c.screenshot()).toString('base64'),f);
 const pause=p.locator('.trade-pause'); await pause.focus(); await p.keyboard.press('Enter');
 assert.equal(await pause.getAttribute('data-paused'),'true');
 await c.scrollIntoViewIfNeeded();
 await p.waitForTimeout(250);
 const held=await c.getAttribute('data-pose');
 await p.waitForTimeout(200);
 assert.ok(held); assert.equal(await c.getAttribute('data-pose'),held);
 await pause.blur();
 await p.locator('#about').screenshot({path:dest+'Hambazan-About-'+label+'.png', timeout:20000});
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.locator(".trade-fallback").waitFor({state:"visible"});
 assert.equal(await p.locator('.trade-fallback').isVisible(),true);
 assert.equal(await pause.isVisible(),false);
 assert.deepEqual(errs,[]);
 await p.close();
}
const fallback=await browser.newPage();
await fallback.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.startsWith('webgl')?null:get.call(this,type,...args);};});
await fallback.goto('http://127.0.0.1:5097/?lang=en');
await fallback.locator('#about').scrollIntoViewIfNeeded();await fallback.waitForTimeout(250);
assert.equal(await fallback.locator('.trade-stage canvas').count(),0);
assert.equal(await fallback.locator('.trade-fallback').isVisible(),true);
await browser.close();console.log('PASS 21 locale/width layouts; desktop/mobile motion and keyboard pause; reduced motion and no WebGL fallbacks');
})().catch(e=>{console.error(e);process.exit(1)});
