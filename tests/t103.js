const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto('file:///home/claude/jingi_new/jingi_v97.html');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{localStorage.setItem('jingi_phase_seen','1');localStorage.removeItem('jingi_phase_easy');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});closePanel();
 const bg=()=>{go({screen:'town',town:'kure'});return $('bg').src.split('/').pop()};const o={};
 phSet('junbi');o.a=bg();phSet('kodo');o.b=bg();S.y=1950;phSet('junbi');o.c=bg();phSet('kodo');o.d=bg();S.y=1946;phSet('junbi');
 o.tags=document.querySelectorAll('.tagmk').length;return o});
await p.waitForTimeout(200);await p.screenshot({path:'/tmp/v97_'+w+'.png'});
const ap=await p.evaluate(()=>{try{JINGI.autoplay(400,8,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return [S.y,S.fukkoMsg,(S.nenpyo||[]).some(x=>x.includes('焼け跡が消えた'))]}catch(e){return e.message}});
const ok=r.a==='kure_B_yugata_m.jpg'&&r.b==='kure_A_yoru_m.jpg'&&r.c==='kure_D_yugata_m.jpg'&&r.d==='kure_C_yoru_m.jpg'&&Array.isArray(ap)&&!errs.length;if(!ok)fail++;console.log(w,JSON.stringify(r),JSON.stringify(ap),errs,ok)}
console.log('fail',fail);await b.close()})()
