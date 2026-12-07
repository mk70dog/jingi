// v48:呉の町の雨の絵
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v48.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();q.on('pageerror',e=>errs.push(''+e));q.on('requestfailed',r=>errs.push('req '+r.url()));
await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'})});
// 雨の旬と晴れの旬を探す
const f=await q.evaluate(()=>{let a=null,h=null;for(let y=1946;y<=1950&&!(a&&h);y++)for(let m=1;m<=12;m++)for(let j=0;j<3;j++){S.y=y;S.m=m;S.jun=j;const w=JINGI.hakoWeather();if(w==='ame'&&!a)a=[y,m,j];if(w==='hare'&&!h)h=[y,m,j]}return {a,h}});
console.log(JSON.stringify(f));
for(const k of ['a','h']){await q.evaluate(([y,m,j])=>{S.y=y;S.m=m;S.jun=j;S.yoru=false;go({screen:'town',town:'kure'})},f[k]);await q.waitForTimeout(500);
 const r=await q.evaluate(()=>{const bg=document.getElementById('bg');return {src:bg.getAttribute('src'),ok:bg.complete&&bg.naturalWidth>0}});console.log(k,JSON.stringify(r));
 ck(k==='a'?/kure_yama_ame/.test(r.src):/kure_yama_hiru/.test(r.src),'絵 '+k);ck(r.ok,'読めた '+k);
 if(k==='a')await q.screenshot({path:'/tmp/t43_ame.png'});
 if(k==='a'){await q.evaluate(()=>{S.yoru=true;render()});await q.waitForTimeout(300);ck(await q.evaluate(()=>/kure_yama_yoru2/.test(document.getElementById('bg').getAttribute('src'))),'雨でも夜は夜の絵')}}
console.log('errors',errs.length,errs.slice(0,3),'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
