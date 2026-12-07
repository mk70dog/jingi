const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1024,768],[768,1024],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v62.html');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{startScreen('B');const n=document.querySelectorAll('button.oya').length,im=document.querySelectorAll('button.oya img.eface').length;pick0.oya='広能昌三';renderStart();
const v=[$('inName').value,$('inBoss').value];const bg=document.getElementById('bg').src;
$('inName').value='';doStart();const noStart=!(S&&S.turn>0&&S.oya==='広能昌三');
$('inName').value='山口組';$('inBoss').value='山口 一';doStart();return {n,im,v,bg:/title/.test(bg),noStart,oya:S.oya,name:gname(P())}});
const ok=r.n===7&&r.im===7&&r.v[0]===''&&r.v[1]===''&&r.bg&&r.oya==='広能昌三'&&r.name==='山口組';
if(!ok||errs.length)fail++;console.log(w,h,JSON.stringify(r),errs.length?errs:'ok');
await p.evaluate(()=>JINGI.autoplay(60,3,false,{type:'B',parent:'yamamori',oya:'矢野修司'}));await p.close()}
console.log('fail',fail);await b.close()})()
