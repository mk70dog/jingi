const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v85.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});S.hiroOn=true;
 const o={};go({screen:'town',town:'hiro'});o.n1=document.querySelectorAll('.tagmk').length;o.bg1=$('bg').src.split('/').pop();
 go({screen:'town',town:'hiro',side:'higashi'});o.n2=document.querySelectorAll('.tagmk').length;o.bg2=$('bg').src.split('/').pop();
 o.names=[...document.querySelectorAll('.tagmk b')].map(x=>x.textContent).join(',');return o});
const ok=r.bg1.includes('nishi')&&r.bg2.includes('higashi')&&!r.names.includes('焼け跡');
await p.screenshot({path:'/tmp/h_'+w+'.png'});
await p.evaluate(()=>go({screen:'town',town:'hiro'}));await p.screenshot({path:'/tmp/hn_'+w+'.png'});
const ap=await p.evaluate(()=>{try{JINGI.autoplay(300,5,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return 1}catch(e){return e.message}});
if(!ok||errs.length||ap!==1)fail++;console.log(w,h,JSON.stringify(r),ap,errs.length?errs:'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
