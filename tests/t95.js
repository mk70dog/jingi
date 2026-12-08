const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v89.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});go({screen:'town',town:'kure'});
 const o={};const bar=document.querySelector('#bar .info');o.bar=bar.textContent;o.fit=bar.scrollWidth<=bar.parentNode.clientWidth+2;
 const G=()=>{const x=document.querySelector('#phase .gl');return x&&x.offsetParent?x.textContent:($('goal').offsetParent?$('goal').textContent:'')};o.goal=G();const pr=$('phase').getBoundingClientRect(),st=$('stage').getBoundingClientRect();o.goalOk=pr.left>=st.left&&pr.right<=st.right+1;
 o.nira0=$('nira').textContent;S.heatAdd=25;render();o.nira1=$('nira').textContent;S.heatAdd=0;
 const k0=kaoVal();addKan(P(),10,'t');o.kaoUp=kaoVal()-k0;
 o.plan=planHas('attack');o.hint=$('phase')?$('phase').textContent:'';
 S.nan.done=2;render();o.goal2=G();S.indep=true;render();o.goal3=G();return o});
await p.screenshot({path:'/tmp/v89_'+w+'.png'});
const ap=await p.evaluate(()=>{try{JINGI.autoplay(400,5,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return 1}catch(e){return e.message}});
const ok=r.bar.includes('金')&&r.bar.includes('顔')&&r.bar.includes('にらみ')&&!r.bar.includes('貫禄')&&r.goal.includes('0/3')&&r.goal2.includes('2/3')&&r.goal3.includes('二幕')&&r.nira0==='静か'&&r.nira1!=='静か'&&r.kaoUp===10&&!r.plan&&!r.hint.includes('方針')&&r.goalOk&&ap===1&&!errs.length;
if(!ok)fail++;console.log(w,h,JSON.stringify(r),ap,errs.length?errs:'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
