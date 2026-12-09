const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v93.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{localStorage.setItem('jingi_phase_seen','1');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});closePanel();
 const o={};go({screen:'town',town:'kure'});o.tags=document.querySelectorAll('.tagmk').length;o.kure=SHIMA_DEF.filter(d=>d.town==='kure').length;
 o.bg=$('bg').src.split('/').pop();o.hiroBtn=getComputedStyle($('bZentai')).display;o.hiroOn=townOn('hiro');
 const ids=new Set(SHIMA_DEF.map(d=>d.id));o.adjOk=KURE_ADJ.every(p=>ids.has(p[0])&&ids.has(p[1]));o.adjAll=SHIMA_DEF.filter(d=>d.town==='kure').every(d=>adjOf(d.id).length>0);
 o.naguri=naguriTargets().every(d=>d.town==='kure');
 let bad=[];SHIMA_DEF.filter(d=>d.town==='kure').forEach(d=>{try{go({screen:'shima',id:d.id});if(!$('title').textContent.includes(d.name))bad.push(d.id);document.querySelector('#back,.back');}catch(e){bad.push(d.id+':'+e.message)}});o.bad=bad.join(',');
 return o});
const ap=await p.evaluate(()=>{try{JINGI.autoplay(480,5,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return 1}catch(e){return e.message}});
const ap2=await p.evaluate(()=>{try{JINGI.autoplay(360,6,false,{type:'A'});return 1}catch(e){return e.message}});
const ok=r.kure===15&&r.tags>=16&&r.bg==='kure_zentai_yoru2.jpg'&&r.hiroBtn==='none'&&!r.hiroOn&&r.adjOk&&r.adjAll&&r.naguri&&!r.bad&&ap===1&&ap2===1&&!errs.length;
if(!ok)fail++;console.log(w,h,JSON.stringify(r),ap,ap2,errs.length?errs.slice(0,3):'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
