// v56:始め方=幹部7人のだれかの子分として独立するだけ
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v57.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
for(const [w,h,nm] of [[1133,744,'mini'],[1024,768,'ipad4'],[812,375,'phone']]){
const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(''+e));q.on('requestfailed',r=>errs.push('req '+r.url()));
await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
const tm=await q.evaluate(()=>{go({screen:'title'});return [...document.querySelectorAll('#top .tmi')].map(e=>e.innerText.replace(/◆/g,'').trim().split(/\s+/)[0])});console.log(nm,JSON.stringify(tm));ck(tm.includes('一人で')&&tm.includes('二人で')&&tm.includes('続きから')&&!tm.includes('挑戦'),'メニュー '+nm);
await q.evaluate(()=>{const e=[...document.querySelectorAll('#top .tmi')].find(x=>/一人で/.test(x.innerText));e.click()});await q.waitForTimeout(300);
let r=await q.evaluate(()=>({n:document.querySelectorAll('#panel button[data-w]').length,ready:!!document.querySelector('#panel .main'),txt:document.getElementById('panel').innerText.slice(0,60)}));
console.log(nm,JSON.stringify(r));ck(r.n===7,'幹部7人 '+nm);ck(!r.ready,'選ぶ前は始められない '+nm);ck(!/愚連隊|小さな組を選ぶ/.test(await q.evaluate(()=>document.getElementById('panel').innerText)),'ほかの始め方なし '+nm);
ck(await q.evaluate(()=>{MP.pickHost();return document.querySelectorAll('#panel button[data-w]').length===7}),'二人で:幹部7人 '+nm);
await q.evaluate(()=>{MP.clear&&MP.clear();startScreen('B')});await q.waitForTimeout(200);
await q.click('#panel button[data-w="矢野修司"]');await q.waitForTimeout(200);
ck(await q.evaluate(()=>!!document.querySelector('#panel .main')),'選ぶと始められる '+nm);
await q.screenshot({path:'/tmp/t50_'+nm+'.png'});
await q.click('#panel .main');await q.waitForTimeout(500);
const g=await q.evaluate(()=>({oya:S.oya,start:S.start,parent:S.parent,log:S.log.slice(0,3).map(x=>typeof x==='string'?x:JSON.stringify(x)).join('|')}));
console.log(JSON.stringify(g));ck(g.oya==='矢野修司'&&g.start==='B'&&g.parent==='yamamori'&&/矢野修司の子分/.test(g.log),'始まり '+nm);
if(w===1133){const e=await q.evaluate(()=>{try{JINGI.autoplay(60,3,false,{});return 'ok '+S.y}catch(e){return 'ERR '+e}});console.log(e);ck(/^ok/.test(e),'自動プレイ')}
}
console.log('errors',errs.length,errs.slice(0,3),'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
