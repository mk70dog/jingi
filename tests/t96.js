const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v90.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{localStorage.setItem('jingi_phase_seen','1');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});closePanel();
 const o={};o.teban=S.teban;o.cards=Object.keys(TCARD).length;
 // 手で殴りこみ・人集め・守りは不可
 const tg=naguriTargets()[0];o.manual=attack(tg.id,[S.members.find(m=>!m.boss).id]);o.rec=recruit();
 // 親分の札
 const pp=Object.values(S.people).find(p=>canPoach(p));S.money=50000;o.poachNo=poach(pp.name);setOyaCard('au');o.poachYes=!!poach(pp.name);o.tebanAfter=S.teban;
 // 話すは●いらず・同じ人は1旬1回
 const q=Object.values(S.people).find(p=>p.st==='元気'&&p.gang!==P());const t0=S.teban;talkTo(q.name);o.talkFree=S.teban===t0;o.talk2=talkTo(q.name);
 // 班の札:殴りこみ・人さがし・闇市
 teamAuto();S.teams[0].card='naguri';S.teams[0].tgt=tg.id;if(S.teams[1])S.teams[1].card='hito';
 const n0=alive().length;teamPanel();o.panel=document.querySelector('#panel').textContent.includes('親分の札');
 nextJun(false);o.log=S.log.slice(0,12).join('|').includes('【密命】A班');o.oyaReset=S.oyaCard===null;o.teban2=S.teban;
 return o});
await p.screenshot({path:'/tmp/v90_'+w+'.png'});
let ap=1;for(const sd of [1,2]){const x=await p.evaluate((sd)=>{try{JINGI.autoplay(360,sd,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return {y:S.y,m:S.money,n:alive().length,sh:ownedBy(P()).length,ind:!!S.indep}}catch(e){return e.message}},sd);if(typeof x==='string')ap=x;console.log(' auto',sd,JSON.stringify(x))}
const ok=r.teban===2&&r.cards===7&&r.manual.includes('札')&&r.rec===false&&!r.poachNo&&r.poachYes&&r.talkFree&&r.talk2.includes('もう話した')&&r.panel&&r.log&&r.oyaReset&&r.teban2===2&&ap===1&&!errs.length;
if(!ok)fail++;console.log(w,h,JSON.stringify(r),ap,errs.length?errs:'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
