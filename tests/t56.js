const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1024,768],[768,1024],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/jingi/jingi_v62.html');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{renderTitle();const m=[...document.querySelectorAll('.tml')].map(x=>x.textContent);startScreen('B');
[...document.querySelectorAll('#panel button')].find(b=>b.textContent.includes('トップにもどる')).click();
return document.querySelector('#menu,#tmenu,#top')?[...document.querySelectorAll('.tml')].map(x=>x.textContent).join(','):'none'});
const ok=r==='一人で,二人で,続きから';if(!ok||errs.length)fail++;console.log(w,h,r,errs.length?errs:'ok');await p.close()}
console.log('fail',fail);await b.close()})()
