// v52:町の地図は夜だけ・昼夜の札なし・名札が小さい
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v55.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];let q0;const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
q0=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();
for(const [w,h,nm] of [[1133,744,'mini'],[1024,768,'ipad4'],[812,375,'phone']]){
const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(''+e));q.on('requestfailed',r=>errs.push('req '+r.url()));
await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'})});
for(const [day,rain] of [[false,false],[true,false]]){
 await q.evaluate(([y])=>{S.yoru=y;S.y=1946;S.m=3;go({screen:'town',town:'kure'})},[day]);await q.waitForTimeout(500);
 const r=await q.evaluate(()=>{const st=document.getElementById('stage').getBoundingClientRect();const bg=document.getElementById('bg');const t=[...document.querySelectorAll('.tagmk')].map(e=>{const r=e.getBoundingClientRect();return r.left<st.left-1||r.right>st.right+1||r.top<st.top-1||r.bottom>st.bottom+1});const b=document.querySelector('.tagmk .tag .tx b');return {src:bg.getAttribute('src'),ok:bg.complete&&bg.naturalWidth>0,btn:!!document.querySelector('.yorubtn'),n:t.length,out:t.filter(x=>x).length,fs:b?parseFloat(getComputedStyle(b).fontSize):0}});
 console.log(nm,day?'夜設定':'昼設定',JSON.stringify(r));
 ck(/kure_yama_yoru2/.test(r.src)&&r.ok,'夜の絵 '+nm);ck(!r.btn,'札なし '+nm);ck(r.n>=11&&r.out===0,'名札が内 '+nm);ck(r.fs<=12,'小さい '+nm+r.fs)}
await q.screenshot({path:'/tmp/t47_'+nm+'.png'});
// 広島の町・シマ画面の昼夜札は残る
await q.evaluate(()=>{S.yoru=false;go({screen:'shima',id:'k_nakadori'})});await q.waitForTimeout(300);
ck(await q.evaluate(()=>!!document.querySelector('.yorubtn')),'シマ画面の札は残る '+nm);
}
await q0.goto(base+F);await q0.evaluate(()=>localStorage.clear());await q0.reload();await q0.waitForTimeout(400);const tt=await q0.evaluate(()=>({t:document.title,l:(document.querySelector('.tlogo')||{}).textContent,s:(document.querySelector('.tsub')||{}).textContent}));console.log(JSON.stringify(tt));ck(tt.t==='山守の盃'&&tt.l==='山守の盃'&&true&&/昭和二十一年〜/.test(tt.s),'題名');
console.log('errors',errs.length,errs.slice(0,3),'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
