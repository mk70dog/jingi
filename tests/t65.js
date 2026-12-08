const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v68.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{startScreen('B');pick0.oya='広能昌三';renderStart();$('inName').value='加藤';$('inBoss').value='加藤 一';doStart();
const r0=S.members.find(m=>m.boss).rank;addKan(P(),70,'t');const sh=Object.keys(S.shima).filter(k=>!S.shima[k].owner&&def(k));S.shima[sh[0]].owner=P();S.teban=3;nanIndep();const r1=S.members.find(m=>m.boss).rank;
return {r0,r1,nm:gname(P())}});
await p.evaluate(()=>JINGI.autoplay(120,3,false,{type:'B',parent:'yamamori',oya:'矢野修司',nan:true,name:'たけ',boss:'武田'}));
const ok=r.r0==='頭'&&r.r1==='組長'&&r.nm==='加藤組'&&!errs.length;if(!ok)fail++;console.log(w,h,JSON.stringify(r),errs.length?errs:'ok');await p.close()}
console.log('fail',fail);await b.close()})()
