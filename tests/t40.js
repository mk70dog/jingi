// v45:町の地図を寄せる
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v45.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
 const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(''+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});go({screen:'town',town:'kure'})});await q.waitForTimeout(400);
 const r=await q.evaluate(()=>{const st=document.getElementById('stage').getBoundingClientRect();const t=[...document.querySelectorAll('.tagmk')].map(e=>{const r=e.getBoundingClientRect();return {n:e.innerText.split('\n')[0],in:r.left>=st.left-2&&r.right<=st.right+2&&r.top>=st.top-2&&r.bottom<=st.bottom+2}});return {tf:document.getElementById('bg').style.transform,n:t.length,out:t.filter(x=>!x.in).map(x=>x.n)}});
 console.log(nm,JSON.stringify(r));ck(/scale\(1.2\)/.test(r.tf),'寄せる '+nm);ck(r.n>=10,'名札 '+nm);ck(r.out.length===0,'名札が画面の外 '+r.out);
 await q.screenshot({path:'/tmp/t40_'+nm+'.png'});
 // シマの画面を開いて、戻る
 await q.evaluate(()=>go({screen:'shima',id:'k_yamiichi'}));await q.waitForTimeout(300);ck(await q.evaluate(()=>!/scale\(1.2\)/.test(document.getElementById('bg').style.transform)),'シマの画面は寄せない '+nm);
 await q.evaluate(()=>go({screen:'town',town:'hiro'}));await q.waitForTimeout(300);
}
console.log('errors',errs.length,'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
