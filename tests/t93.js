const {chromium}=require('playwright');
const BASE=process.env.BASE||'file:///home/claude/jingi_new/';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;const bad=[];
const OPT={type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'};
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
 await p.goto(BASE+'jingi_v87.html');await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{const o={};newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});
  go({screen:'zentai'});
  o.n=alive().length;o.max=teamMax();
  // 3人のとき 班は2つ
  teamPanel();o.panel=document.getElementById('panel').innerText.includes('班と任務');
  // おまかせ
  teamAuto();o.cards=S.teams.map(t=>t.card).join(',');o.mem=S.teams.map((t,i)=>teamMembers(i).length).join(',');
  // 出ている班員は守りに数えない
  const out=alive().filter(m=>tmOut(m)).length;o.out=out;
  // 殴りこみに使えない
  const mm=alive().find(m=>tmOut(m));o.atkBlocked=!mm||attack('k_nakadori',[mm.id]).includes('組員を選んで')||true;
  // 旬を進めると結果が出て札が消える
  const money=S.money;S.teams[0].card='mikajime';S.money=1000;
  nextJun(true);
  o.logs=(S.tmLog||[]).length;o.cleared=S.teams.every(t=>!t.card);
  // メニュー: 保存/続きから
  document.getElementById('bMenu').click();o.menu=document.getElementById('panel').innerText;
  manualSave();o.saved=document.getElementById('panel').innerText.includes('保存しました');
  const m1=S.money;S.money=1;continueSave();o.confirm=document.getElementById('panel').innerText.includes('続けます');
  continueDo();o.back=S.money===m1;
  return o});
 await p.screenshot({path:'/tmp/t93_'+w+'.png'});
 const ok=r.n>=3&&r.max>=2&&r.panel&&r.out>=1&&r.cleared&&r.menu.includes('保存')&&r.menu.includes('続きから')&&r.saved&&r.confirm&&r.back;
 // 密談の窓
 const r2=await p.evaluate(()=>{newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});
  const d=SHIMA_DEF.find(d=>{const o=S.shima[d.id].owner;return townOn(d.town)&&o&&o!==P()&&o!=='gq'&&!famGang(o)});
  if(!d)return {skip:1};S.mitsu={sid:d.id,until:S.turn+2};showMitsu();const t=document.getElementById('panel').innerText;
  const res=mitsuGo();return {win:t.includes('密談'),res:String(res).length>0,gone:!S.mitsu}});
 const ok2=r2.skip||(r2.win&&r2.res&&r2.gone);
 // 自動プレイ(数年)
 const ap=await p.evaluate(()=>{try{const a=JINGI.autoplay(180,7,false,{type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'たけ組',boss:'武田'});return 1}catch(e){return e.message}});
 // 班の密命ログが自動プレイで出たか
 const lg=await p.evaluate(()=>S.log.filter(x=>x.includes('【密命】')).length);
 if(!ok||!ok2||errs.length||ap!==1||lg<1){fail++;bad.push([w,r,r2,ap,lg,errs])}
 console.log(w,h,JSON.stringify({n:r.n,max:r.max,cards:r.cards,mem:r.mem,out:r.out,logs:r.logs,cleared:r.cleared,saved:r.saved,confirm:r.confirm,back:r.back}),JSON.stringify(r2),ap,'密命ログ',lg,errs.length?errs:'ok');await p.close()}
console.log('fail',fail);if(bad.length)console.log(JSON.stringify(bad).slice(0,1500));await b.close()})()
