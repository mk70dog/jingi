const {chromium}=require('playwright');
const BASE=process.env.BASE||'file:///home/claude/jingi_new/';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;const bad=[];
const OPT={type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'};
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
 await p.goto(BASE+'jingi_v88.html');await p.waitForTimeout(400);
 const r=await p.evaluate(async()=>{const o={};const sl=ms=>new Promise(r=>setTimeout(r,ms));
  newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});go({screen:'zentai'});
  await sl(200);
  o.help=document.getElementById('panel').innerText.includes('1旬の流れ');   // はじめての案内
  closePanel();render();
  const nx=()=>document.getElementById('bNext').textContent, chip=()=>[...document.querySelectorAll('#phase .chip.on')].map(x=>x.textContent).join();
  o.p1=chip();o.l1=nx();o.vis=getComputedStyle(document.getElementById('phase')).display;
  const t0=S.turn;
  document.getElementById('bNext').click();o.p2=chip();o.l2=nx();o.sameTurn=S.turn===t0;
  document.getElementById('bNext').click();o.p3=chip();o.l3=nx();o.adv=S.turn===t0+1;o.res=document.getElementById('panel').classList.contains('show');
  S.evq=[];if(S.kb)S.kb.q=[];closePanel();document.getElementById('bNext').click();o.p4=chip();o.same=S.turn===t0+1;
  // チップで行動へ
  document.querySelectorAll('#phase .chip')[1].click();o.p5=chip();
  // 手番0の案内
  S.teban=0;render();o.hint0=document.getElementById('phase').innerText.includes('使いきりました');
  // かんたん
  phToggleEasy();o.easy=localStorage.getItem('jingi_phase_easy')==='1';
  document.getElementById('bNext').click();document.getElementById('bNext').click();// 行動→結果?
  o.menu=(document.getElementById('bMenu').click(),document.getElementById('panel').innerText);
  const bb=document.getElementById('phase').getBoundingClientRect();o.box=[Math.round(bb.left),Math.round(bb.top),Math.round(bb.right),Math.round(bb.bottom)];
  o.fit=bb.left>=0&&bb.right<=innerWidth;
  return o});
 await p.screenshot({path:'/tmp/t94_'+w+'.png'});
 const ok=r.help&&r.p1==='①準備'&&r.l1==='準備OK ▶'&&r.vis==='block'&&r.p2==='②行動'&&r.l2==='旬を進める'&&r.sameTurn&&r.p3==='③結果'&&r.l3==='次の旬へ ▶'&&r.adv&&r.res&&r.p4==='①準備'&&r.same&&r.p5==='②行動'&&r.hint0&&r.easy&&r.menu.includes('遊び方')&&r.menu.includes('フェイズ')&&r.fit;
 const ap=await p.evaluate(()=>{try{JINGI.autoplay(150,11,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return 1}catch(e){return e.message}});
 if(!ok||errs.length||ap!==1){fail++;bad.push([w,r,ap,errs])}
 console.log(w,h,JSON.stringify({help:r.help,p:[r.p1,r.p2,r.p3,r.p4,r.p5],l:[r.l1,r.l2,r.l3],adv:r.adv,res:r.res,hint0:r.hint0,easy:r.easy,fit:r.fit,box:r.box}),ap,errs.length?errs:'ok');await p.close()}
console.log('fail',fail);if(bad.length)console.log(JSON.stringify(bad).slice(0,2000));await b.close()})()
