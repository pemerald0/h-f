const {chromium}=require('playwright');const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), out=process.env.SCREENSHOT_DIR||'/tmp', base='https://hf-preview.test/';
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.webmanifest':'application/manifest+json'};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 for (const [width,height] of [[390,844],[1440,1000]]){
   const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,locale:'tr-TR'});
   await ctx.route('**/*',async r=>{const url=new URL(r.request().url()),rel=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1)),f=path.resolve(root,rel);return url.origin===new URL(base).origin&&f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f,contentType:mime[path.extname(f)]||'application/octet-stream'}):r.fulfill({status:404,body:'Not found'});});
   const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
   await p.goto(base+'?lang=tr-TR');await p.evaluate(()=>document.fonts.ready);assert.equal(await p.locator('html').getAttribute('lang'),'tr-TR');assert.equal(await p.locator('.directory-footnote').count(),0);
   await p.locator('.trade-stage').scrollIntoViewIfNeeded();await p.locator('.trade-stage[data-live]').waitFor({timeout:20000});assert.equal(await p.locator('.trade-pause').textContent(),'Dönüşü duraklat');
   await p.locator('[data-market=turkiye]').click();await p.waitForTimeout(500);assert.equal(await p.locator('.trade-pause').textContent(),'Dönüşü sürdür');assert.equal(await p.locator('#trade-market-title').textContent(),'Türkiye · Pazar örneği');
   await p.locator('#trade-figure').screenshot({path:path.join(out,'HF-Turkish-'+width+'-globe.png')});
   await p.locator('#language-trigger').click();await p.locator('[data-lang=fa]').click();assert.equal(await p.locator('[data-profile="5"]').textContent(),'ژیان خالقی');assert.equal(await p.locator('[data-profile="5"]').getAttribute('dir'),'rtl');assert.equal(await p.locator('.trade-pause').textContent(),'ادامه چرخش');
   await p.locator('#contact').scrollIntoViewIfNeeded();assert.ok((await p.locator('#contact-address').textContent()).includes('بن‌بست شبنم، مجتمع شبنم'));await p.locator('#contact').screenshot({path:path.join(out,'HF-Persian-'+width+'-contact.png')});
   assert.deepEqual(errs,[]);await ctx.close();
 }
 await browser.close();console.log('PASS 2 live-WebGL Turkish regional locale and Persian-switch checks');
})().catch(e=>{console.error(e);process.exit(1)});
