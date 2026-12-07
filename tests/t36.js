// v41:小話・箱庭(新しい絵・20軒・拡大/移動)
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v41.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h},hasTouch:false})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));q.on('console',m=>{if(m.type()==='error')errs.push(nm+' console '+m.text())});
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});S.y=1950;S.m=6;S.jun=1;go({screen:'hako'})});await q.waitForTimeout(600);
  // 20軒
  const n=await q.evaluate(()=>document.querySelectorAll('#hk .spot').length);console.log(nm,'spots',n);ck(n===20,'20軒 '+n);
  const ph=await q.evaluate(()=>({img:document.getElementById('bg').getAttribute('src'),t:document.getElementById('title').textContent}));console.log(nm,ph.img,ph.t);
  ck(/hako[56]_/.test(ph.img),'新しい絵');
  await q.screenshot({path:'/tmp/t36_'+nm+'_hako_day.png'});
  // 夕・夜
  for(const k of ['eve','night','day']){await q.evaluate(k=>hakoSet(k),k);await q.waitForTimeout(300);const s=await q.evaluate(()=>document.getElementById('bg').getAttribute('src'));console.log(nm,k,s);
   ck(k==='eve'?/yugata/.test(s):k==='night'?/yoru/.test(s):/(hako6_ame|hako5_hiru)/.test(s),'時間の絵 '+k+' '+s);
   if(k!=='day')await q.screenshot({path:'/tmp/t36_'+nm+'_hako_'+k+'.png'})}
  // 外側だけの店(質屋)
  await q.evaluate(()=>{[...document.querySelectorAll('#hk .spot .lab')].find(x=>x.textContent==='質屋').parentElement.click()});await q.waitForTimeout(300);
  const pn=await q.evaluate(()=>document.getElementById('panel').innerText);ck(/質屋営業法/.test(pn)&&/外側だけ/.test(pn),'質屋の窓');
  await q.evaluate(()=>closePanel());
  // 中に入れる店(床屋)→戻る
  await q.evaluate(()=>{[...document.querySelectorAll('#hk .spot .lab')].find(x=>/床屋/.test(x.textContent)).parentElement.click()});await q.waitForTimeout(300);
  ck(await q.evaluate(()=>view.screen==='bld'&&view.id==='tokoya'),'床屋に入る');
  await q.evaluate(()=>go({screen:'hako'}));await q.waitForTimeout(300);
  // 拡大
  await q.evaluate(()=>hzStep(2));await q.waitForTimeout(200);
  const z=await q.evaluate(()=>({s:hz.s,t:document.getElementById('bg').style.transform,t2:document.getElementById('hk').style.transform}));console.log(nm,'zoom',JSON.stringify(z));
  ck(z.s>1.9&&z.t===z.t2&&/scale/.test(z.t),'拡大');
  await q.screenshot({path:'/tmp/t36_'+nm+'_hako_zoom.png'});
  // ドラッグ(マウス)
  const box=await q.evaluate(()=>{const r=document.getElementById('stage').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
  const x0=await q.evaluate(()=>hz.x);
  await q.mouse.move(box.x,box.y);await q.mouse.down();await q.mouse.move(box.x+60,box.y+30,{steps:6});await q.mouse.up();
  const x1=await q.evaluate(()=>hz.x);console.log(nm,'drag',x0,'->',x1);ck(x1!==x0,'ドラッグで動く');
  await q.evaluate(()=>hzReset());ck(await q.evaluate(()=>hz.s===1),'元に戻す');
  // 小話
  await q.evaluate(()=>{go({screen:'town',town:'kure'});S.kb=null;kbInit();S.kb.q.push({id:'h01',nm:kbFree()[0].name,when:nengo(),res:null});S.y=1947;render()});await q.waitForTimeout(400);
  const ko=await q.evaluate(()=>({show:document.getElementById('ko').classList.contains('show'),t:document.getElementById('ko').innerText}));console.log(nm,'koban',ko.t.replace(/\n/g,' | ').slice(0,140));
  ck(ko.show&&/腹ぺこ/.test(ko.t)&&!/\{m\}/.test(ko.t),'小話が出る');
  await q.screenshot({path:'/tmp/t36_'+nm+'_koban.png'});
  // 答える前は旬が進まない
  const t0=await q.evaluate(()=>S.turn);await q.evaluate(()=>document.getElementById('bNext').click());await q.waitForTimeout(200);ck(await q.evaluate(t=>S.turn===t,t0),'答える前は進まない');
  await q.evaluate(()=>{koAnswer(0)});await q.waitForTimeout(200);
  const kr=await q.evaluate(()=>document.getElementById('ko').innerText);ck(/つづける/.test(kr)&&/▶/.test(kr),'結果が出る');
  await q.screenshot({path:'/tmp/t36_'+nm+'_koban_res.png'});
  await q.evaluate(()=>koNext());ck(await q.evaluate(()=>!document.getElementById('ko').classList.contains('show')&&S.kb.log.length===1),'つづける→記録');
  // 年表の小さな記録
  await q.evaluate(()=>showNenpyo());ck(await q.evaluate(()=>/小さな記録/.test(document.getElementById('panel').innerText)),'年表に小さな記録');
  // お店つきの小話の絵(質屋)
  await q.evaluate(()=>{closePanel();S.kb.q.push({id:'s05',nm:kbFree()[0].name,when:nengo(),res:null});koHideTurn=-2;render()});await q.waitForTimeout(300);
  ck(await q.evaluate(()=>/kimg/.test(document.getElementById('ko').innerHTML)),'お店の絵つき');
  await q.screenshot({path:'/tmp/t36_'+nm+'_koban_shop.png'});
  await q.evaluate(()=>{koAnswer(1)});await q.evaluate(()=>koNext());
  ck(await q.evaluate(()=>S.kb.fl.shichi!=null),'旗が立つ');
  // 保存→読み込み
  await q.evaluate(()=>save());await q.reload();await q.evaluate(()=>{JINGI.S;});
 }
 // 旗でつながる話:旗を立ててから gap 旬あとに出る
 const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();q.on('pageerror',e=>errs.push('chain '+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 const ch=await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});S.y=1950;S.m=6;kbInit();
  S.kb.fl.shichi=S.turn;const a=KOBAN.find(x=>x.id==='h06');const r0=kbOK(a);S.turn+=4;const r1=kbOK(a);S.kb.fl.kasa=S.turn-3;const w=KOBAN.find(x=>x.id==='m01');const m6=KOBAN.find(x=>x.id==='m06');
  return {r0,r1,m6:kbOK(m6)}});console.log('chain',JSON.stringify(ch));ck(ch.r0===false&&ch.r1===true&&ch.m6===true,'旗の話');
 // 数年分の自動プレイ(小話が詰まらない・同じ話が続かない)
 for(const seed of [1,2,3]){const r=await q.evaluate(seed=>{const a=JINGI.autoplay(120,seed,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const S2=JINGI.S;const L=S2.kb?S2.kb.log:[];const cnt={};L.forEach(e=>cnt[e.t]=(cnt[e.t]||0)+1);
   const ids=new Set(L.map(e=>e.t));return {errs:a.errs.slice(0,2),date:S2.y+'/'+S2.m,n:L.length,kinds:ids.size,max:Math.max(0,...Object.values(cnt))}},seed);console.log('auto',seed,JSON.stringify(r));ck(r.errs.length===0,'auto err');ck(r.n>=15&&r.kinds>=12,'小話が出る '+r.n+' '+r.kinds)}
 // 25年分(旧)でなく10年: 全期間
 const r2=await q.evaluate(()=>{const a=JINGI.autoplay(140,7,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const L=JINGI.S.kb.log;return {errs:a.errs.slice(0,2),n:L.length,kinds:new Set(L.map(e=>e.t)).size,all:KOBAN.length}});console.log('long',JSON.stringify(r2));ck(r2.errs.length===0,'long err');
 console.log('fail',fail.length,fail);console.log('errors',errs.length,errs.slice(0,6));await b.close();
})();
