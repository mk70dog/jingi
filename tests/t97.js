const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v91.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{localStorage.setItem('jingi_phase_seen','1');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});closePanel();
 const o={};const ks=S.members.filter(m=>!m.boss);o.bio=ks.every(m=>BIO[m.bio]);
 // 二つ名と相棒:同じ2人で探りを繰り返す
 S.money=99999;teamsEnsure();ks.forEach(m=>m.team=0);
 ks[0].pair={[ks[1].id]:40};ks[1].pair={[ks[0].id]:40};
 for(let k=0;k<16;k++){S.teams[0].card='sagu';nextJun(true);ks.forEach(m=>{m.st='元気';m.team=0})}
 o.nick=ks.map(m=>m.nick||'').join(',');o.aibo=ks.filter(m=>m.aibo).length;o.fs=ks[0].fs.length;
 // 死と相棒
 ks[0].st='死亡';nextJun(true);o.mourn=S.log.slice(0,40).some(x=>x.includes('死す'));o.aiboLost=(ks[1].fs||[]).some(x=>x.includes('相棒の'));
 o.nen=(S.nenpyo||[]).some(x=>x.includes('【子分】'));
 go({screen:'gumi'});o.link=!!document.querySelector('#panel a[onclick^="memberPanel"]');memberPanel(ks[1].id);o.panel=document.querySelector('#panel').textContent;
 return o});
await p.screenshot({path:'/tmp/v91_'+w+'.png'});
let ap=1;const x=await p.evaluate(()=>{try{JINGI.autoplay(360,3,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});const ms=S.members.filter(m=>!m.boss);return {n:ms.length,nick:ms.filter(m=>m.nick).length,aibo:ms.filter(m=>m.aibo).length,dead:ms.filter(m=>m.mourned).length,bio:ms.filter(m=>m.bio).length}}catch(e){return e.message}});if(typeof x==='string')ap=x;
const ok=r.bio&&r.nick.includes('地獄耳の')&&r.aibo===2&&r.fs>0&&r.mourn&&r.aiboLost&&r.nen&&r.link&&r.panel.includes('手柄帳')&&r.panel.includes('生まれ')&&ap===1&&!errs.length;
if(!ok)fail++;console.log(w,h,JSON.stringify(r).slice(0,600),JSON.stringify(x),errs.length?errs:'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
