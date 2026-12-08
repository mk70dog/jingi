const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const c=await b.newContext({viewport:{width:w,height:h}});const A=await c.newPage(),B=await c.newPage();const errs=[];[A,B].forEach(x=>{x.on('pageerror',e=>errs.push(e.message));x.on('dialog',d=>d.accept())});
const u='file:///home/claude/jingi/jingi_v72.html#mpmock';await A.goto(u);await B.goto(u);
await A.evaluate(()=>{MP.pickHost();pick0.oya='広能昌三';renderStart();$('inName').value='甲組';$('inBoss').value='甲 一';pick0.oya='広能昌三';doStart()});
await A.waitForTimeout(800);const id=await A.evaluate(()=>S.mp.id);
const panel=await A.evaluate(()=>{MP.showPanel();return document.getElementById('panel').innerText});
await B.evaluate(id=>{MP.top_();document.getElementById('mpCode').value=id;return MP.pickJoin()},id);await B.waitForTimeout(500);
const ok=await B.evaluate(()=>document.body.textContent.includes('一派の名前'));
const okp=/鍵|合言葉/.test(panel)&&/コピー/.test(panel);const f=ok&&okp&&!errs.length&&id.length>=6;if(!f)fail++;console.log(w,h,id,ok,okp,errs.length?errs:'ok');await c.close()}
console.log('fail',fail);await b.close()})()
