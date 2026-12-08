const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v74.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const out={};const names=Object.keys(OYA_FX);
 startScreen('B');const txt=document.body.textContent;out.desc=names.every(n=>txt.includes(OYA_FX[n].desc));
 for(const n of names){newGame({type:'B',parent:'yamamori',oya:n,nan:true,name:'たけ組',boss:'武田'});
  const ms=S.members.filter(m=>!m.boss);const av=k=>Math.round(ms.reduce((a,m)=>a+m[k],0)/ms.length);
  out[n]={ude:av('ude'),chu:av('chu'),dokyo:av('dokyo'),saikaku:av('saikaku'),bro:broCost(),teban:tebanMax(),fx:Object.keys(oyaFx()).length}}
 return out});
const o=r;const ok=o.desc&&o['槙原政吉'].chu<o['広能昌三'].chu&&o['山方新一'].bro===1800&&o['新開宇市'].teban>=o['坂井鉄也'].teban;
let ok2=true;for(const n of ['坂井鉄也','広能昌三','矢野修司','神原精一','槙原政吉','山方新一','新開宇市']){const e=[];await p.evaluate(({n})=>JINGI.autoplay(120,5,false,{type:'B',parent:'yamamori',oya:n,nan:true,name:'たけ組',boss:'武田'}),{n}).catch(x=>{ok2=false;e.push(n+x.message)})}
const f=!errs.length&&r.desc&&r['山方新一'].bro===1800&&r['槙原政吉'].chu<r['広能昌三'].chu&&ok2;if(!f)fail++;console.log(w,h,JSON.stringify(r),errs.length?errs:'ok',f);await p.close()}
console.log('fail',fail);await b.close()})()
