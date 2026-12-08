const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v78.html');await p.waitForTimeout(300);
await p.evaluate(()=>{startScreen('B');pick0.oya='坂井鉄也';renderStart();$('inBoss').value='加藤 隆';doStart();go({screen:'town',town:'kure'})});await p.waitForTimeout(500);
await p.click('#bMenu');await p.click('#panel >> text=⚙ 設定');await p.waitForTimeout(300);const a=await p.evaluate(()=>/文字の大きさ/.test((document.getElementById('gpop')||document.getElementById('tpop')).textContent)&&!!document.querySelector('#gpop .tpopin'));
if(w===1133)await p.screenshot({path:'/tmp/s/m1.png'});
await p.click('#gpop .closebtn');await p.click('#bMenu');await p.click('#panel >> text=⟳ アプリ更新');await p.waitForTimeout(1500);const t=await p.evaluate(()=>(document.getElementById('gpop')||document.getElementById('tpop')).textContent);
console.log(w,h,a,/アプリ更新/.test(t),errs.length?errs:'ok');await p.close()}await b.close()})()
