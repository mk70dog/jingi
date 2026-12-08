const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v68.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{startScreen('B');const lbl=document.body.innerText.includes('一派の名前')||document.body.textContent.includes('一派の名前');pick0.oya='広能昌三';renderStart();$('inName').value='たけ組';$('inBoss').value='武田 剛';doStart();
const nm=gname(P());go({screen:'town',town:'kure'});const tags=[...document.querySelectorAll('.tagmk .tag')].map(x=>x.textContent.replace(/\s+/g,' '));
const mine=tags.find(t=>t.includes('一派'))||'',azu=tags.find(t=>t.includes('預かり'))||'';
const log=JSON.stringify(S.log||[]).includes('たけ一派');
addKan(P(),70,"t");const own=ownedBy(P()).length;const ok1=indepOK();
return {lbl,nm,mine,azu,log,own,ok1}});
const r2=await p.evaluate(()=>{const shs=Object.keys(S.shima).filter(k=>!S.shima[k].owner&&def(k));S.shima[shs[0]].owner=P();S.teban=3;const ok=indepOK();const did=nanIndep();return {ok,did,nm:gname(P()),indep:S.indep,tag:(()=>{go({screen:'town',town:'kure'});return [...document.querySelectorAll('.tagmk .tag')].map(x=>x.textContent.replace(/\s+/g,' ')).find(t=>t.includes('たけ組'))})()}});
await p.evaluate(()=>JINGI.autoplay(120,3,false,{type:'B',parent:'yamamori',oya:'矢野修司',nan:true,name:'たけ組',boss:'武田'}));const fin=await p.evaluate(()=>gname(P())+'/'+S.indep);
const ok=r.lbl&&r.nm==='たけ一派'&&/広能の若衆/.test(r.mine)&&/預かり/.test(r.azu)&&r.log&&r.ok1===false&&r2.ok&&r2.did&&r2.nm==='たけ組'&&/山守組の子分/.test(r2.tag||'')&&!errs.length;
if(!ok)fail++;console.log(w,h,JSON.stringify(r),JSON.stringify(r2),fin,errs.length?errs:'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
