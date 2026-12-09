const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto('file:///home/claude/jingi/jingi_v94.html');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{localStorage.setItem('jingi_phase_seen','1');localStorage.removeItem('jingi_phase_easy');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});closePanel();go({screen:'town',town:'kure'});const o={ph1:phGet(),bg1:$('bg').src.split('/').pop()};phSet('kodo');go({screen:'town',town:'kure'});o.ph2=phGet();o.bg2=$('bg').src.split('/').pop();phSet('junbi');go({screen:'town',town:'kure'});return o});
await p.waitForTimeout(300);await p.screenshot({path:'/tmp/y94_'+w+'.png'});
const ap=await p.evaluate(()=>{try{JINGI.autoplay(360,7,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return 1}catch(e){return e.message}});
const ok=r.bg1==='kure_zentai_yugata.jpg'&&r.bg2==='kure_zentai_yoru2.jpg'&&ap===1&&!errs.length;if(!ok)fail++;console.log(w,JSON.stringify(r),ap,errs,ok)}
console.log('fail',fail);await b.close()})()
