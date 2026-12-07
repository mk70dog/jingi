// v44:昼夜の札
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v44.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
 const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(''+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});go({screen:'town',town:'kure'})});await q.waitForTimeout(400);
 const t=await q.evaluate(()=>[...document.querySelectorAll('.yorubtn button')].map(x=>x.textContent+(x.classList.contains('on')?'*':'')));console.log(nm,t.join(' '));
 ck(t.length===2&&/昼\*/.test(t[0]),'昼が選ばれている '+nm);
 await q.click('.yorubtn button:nth-child(2)');await q.waitForTimeout(400);
 const t2=await q.evaluate(()=>({y:JINGI.S.yoru,b:[...document.querySelectorAll('.yorubtn button')].map(x=>x.classList.contains('on'))}));ck(t2.y===true&&t2.b[1]&&!t2.b[0],'夜になる '+nm);
 await q.screenshot({path:'/tmp/t39_'+nm+'.png'});
 await q.click('.yorubtn button:nth-child(1)');await q.waitForTimeout(300);ck(await q.evaluate(()=>!JINGI.S.yoru),'昼にもどる '+nm);
}
console.log('errors',errs.length,'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
