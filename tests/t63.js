const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/jingi/jingi_v67.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'山口組',boss:'山口 一'});go({screen:'hako'});return {bg:document.getElementById('bg').src.split('/').pop(),btn:document.querySelectorAll('.hkph button').length,sp:document.querySelectorAll('#hk .spot').length,yoru:S.yoru}});
await p.evaluate(()=>{for(let i=0;i<40;i++)nextJun(true);go({screen:'hako'})});const bg2=await p.evaluate(()=>document.getElementById('bg').src.split('/').pop());
await p.evaluate(()=>JINGI.autoplay(60,3,false,{type:'B',parent:'yamamori',oya:'矢野修司'}));
const ok=r.bg==='hako5_yoru.jpg'&&r.btn===0&&r.sp===20&&r.yoru===true&&bg2==='hako5_yoru.jpg'&&!errs.length;if(!ok)fail++;console.log(w,h,JSON.stringify(r),bg2,errs.length?errs:'ok');await p.close()}
console.log('fail',fail);await b.close()})()
