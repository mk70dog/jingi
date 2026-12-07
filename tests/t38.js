// v43:小話の部品組みあわせ
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v43.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
 const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();q.on('pageerror',e=>errs.push(''+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});S.y=1950;S.m=6;S.jun=1;go({screen:'town',town:'kure'})});await q.waitForTimeout(300);
 // 1) 1000本つくる(冷却なし)
 const g=await q.evaluate(()=>{const m=new Map();let bad=0,n=0,none=0;const fr={},pl={};
  for(let i=0;i<1000;i++){S.y=1946+(i%11);S.m=1+(i%12);const st=JINGI.kbGen({dry:true,nocool:true,nocombo:true});if(!st){none++;continue}n++;
   const t=st.s.join('/')+'#'+st.c.map(c=>c.t+c.r).join('/');m.set(t,(m.get(t)||0)+1);if(/[{}]/.test(t)||/undefined|NaN/.test(t))bad++;fr[st.id]=(fr[st.id]||0)+1;pl[st.shop]=(pl[st.shop]||0)+1}
  return {n,none,uniq:m.size,bad,fr,pl:Object.keys(pl).length}});
 console.log('gen',JSON.stringify(g));ck(g.n>=990,'作れる '+g.n);ck(g.bad===0,'穴うめ漏れ '+g.bad);ck(g.uniq/g.n>=0.9,'同文が1割以下 '+g.uniq);ck(Object.keys(g.fr).length===14,'骨組み14(modoru除く) '+Object.keys(g.fr).length);
 // 2) 組みあわせの記録:同じキーは二度と出ない
 const c=await q.evaluate(()=>{S.y=1950;S.m=6;S.kb=null;kbInit();const keys=new Set();let dup=0,n=0;for(let i=0;i<300;i++){S.turn=i*20;const st=JINGI.kbGen();if(!st)continue;n++;if(keys.has(st.key))dup++;keys.add(st.key)}return {n,dup}});
 console.log('combo',JSON.stringify(c));ck(c.dup===0,'重複 '+c.dup);
 // 3) 預けもの→戻り
 const bk=await q.evaluate(()=>{S.kb=null;kbInit();S.turn=100;S.y=1950;S.m=6;S.money=99999;let found=null;
  for(let i=0;i<60&&!found;i++){S.turn=100+i*13;const st=JINGI.kbGen({nocool:true});if(st&&st.id==='g:azuke')found=st}
  if(!found)return {ok:false};S.kb.q.push({id:found.id,nm:found.nm,when:'x',res:null,gen:found});const before=S.kb.back.length;
  S.kb.q[0].res=koApply(found,0,found.nm);const after=S.kb.back.length;
  S.turn+=10;kobanTick();const hasModoru=S.kb.q.some(x=>x.id==='g:modoru');return {ok:true,before,after,hasModoru,backLeft:S.kb.back.length}});
 console.log('back',JSON.stringify(bk));ck(bk.ok&&bk.after===bk.before+1&&bk.hasModoru&&bk.backLeft===0,'預けもの→戻り');
 // 4) 画面に出る(3サイズ)
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  await q.setViewportSize({width:w,height:h});
  await q.evaluate(()=>{S.kb=null;kbInit();S.y=1951;S.m=11;S.money=5000;const st=JINGI.kbGen({nocool:true,nocombo:true});S.kb.q.push({id:st.id,nm:st.nm,when:nengo(),res:null,gen:st});koHideTurn=-5;go({screen:'town',town:'kure'});render();showKo()});await q.waitForTimeout(400);
  const vis=await q.evaluate(()=>{const e=document.getElementById('ko');return e.classList.contains('show')&&e.querySelectorAll('button').length>=4});ck(vis,'小話が出る '+nm);
  await q.screenshot({path:'/tmp/t37_'+nm+'.png'});
  await q.evaluate(()=>koAnswer(0));await q.waitForTimeout(200);
  ck(await q.evaluate(()=>!!S.kb.q[0].res&&/つづける/.test(document.getElementById('ko').innerText)),'答えると結果 '+nm);
  await q.evaluate(()=>koNext());
 }
 // 5) 10年自動プレイ
 for(const seed of [1,2,3,5]){const r=await q.evaluate(seed=>{const a=JINGI.autoplay(120,seed,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const k=JINGI.S.kb;const L=k.log;const fx=new Set(KOBAN.map(x=>x.t));const gen=L.filter(e=>!fx.has(e.t)).length;const dupT=gen>Object.keys(k.combo).length?1:0;
   const fr={};L.forEach(e=>{const x=e.t.split('(')[0];fr[x]=(fr[x]||0)+1});
   return {errs:a.errs.slice(0,2),y:JINGI.S.y,n:L.length,dupT,fr,gen,combo:Object.keys(k.combo).length,jr:k.jr}},seed);
  console.log('auto',seed,JSON.stringify(r));ck(!r.errs.length,'autoplay errs '+seed);ck(r.n>=60||r.y<1950,'本数 '+r.n);ck(r.dupT===0||r.y<1950,'組みあわせ記録と生成数が合わない '+r.dupT)}
 // 6) 古いセーブ(v41)の読みこみ
 await q.evaluate(()=>{const s=JSON.parse(JSON.stringify(JINGI.S));delete s.kb.jr;delete s.kb.combo;delete s.kb.cool;delete s.kb.back;localStorage.clear();localStorage.setItem('jingi_save_v42',JSON.stringify(s))});await q.reload();await q.waitForTimeout(300);
 const ok=await q.evaluate(()=>{try{load();kbInit();return !!S&&Array.isArray(S.kb.back)&&JINGI.kbGen({dry:true})!=null}catch(e){return String(e)}});ck(ok===true,'v41のセーブ '+ok);
 console.log('errors',errs.length,errs.slice(0,3),'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
