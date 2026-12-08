const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];let al=0;p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{al++;d.accept()});
await p.goto('file:///home/claude/jingi/jingi_v76.html');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{startScreen('B');pick0.oya='広能昌三';renderStart();const noName=!document.getElementById('inName');doStart();const a1=true;
 $('inBoss').value='加藤';doStart();const n1=gname(P());const b1=S.members.find(m=>m.boss).name;
 startScreen('B');pick0.oya='矢野修司';renderStart();$('inBoss').value='武田 剛';doStart();return {noName,n1,b1,n2:gname(P()),b2:S.members.find(m=>m.boss).name}});
await p.evaluate(()=>JINGI.autoplay(60,4,false,{type:'B',parent:'yamamori',oya:'新開宇市',nan:true,name:'武田',boss:'武田 剛'}));
const ok=r.noName&&al>=1&&r.n1==='加藤一派'&&r.n2==='武田一派'&&r.b2==='武田 剛'&&!errs.length;if(!ok)fail++;console.log(w,h,JSON.stringify(r),al,errs.length?errs:'ok',ok);await p.close()}
console.log('fail',fail);await b.close()})()
