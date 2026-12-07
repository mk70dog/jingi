// v40:外側だけの店(劇場・演芸館・デパート)。押すと説明の窓。中には入らない
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi_new/';const F=process.env.F||'jingi_v40.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});S.y=1950;S.m=6;S.yoru=false;go({screen:'shima',id:'k_nakadori'})});await q.waitForTimeout(500);
  // 昼でも(閉)と出ない
  const plates=await q.evaluate(()=>[...document.querySelectorAll('#layer *')].map(x=>x.textContent).filter(t=>/劇場|演芸館|デパート/.test(t)&&t.length<30));
  console.log(nm,'名札',plates.join('|'));ck(plates.length>=5&&!plates.some(t=>/閉/.test(t)),'外側の店は昼も(閉)なし');
  // 押す
  await q.evaluate(()=>{const el=[...document.querySelectorAll('#layer *')].find(x=>x.textContent==='第一劇場');el.click()});await q.waitForTimeout(300);
  const p1=await q.evaluate(()=>({show:document.getElementById('panel').classList.contains('show'),t:document.getElementById('panel').innerText,scr:view.screen}));
  ck(p1.show&&/第一劇場/.test(p1.t)&&/昭和20年/.test(p1.t)&&p1.scr==='shima','窓が開く '+p1.scr);
  await q.screenshot({path:'/tmp/t35_'+nm+'_out.png'});
  await q.evaluate(()=>{document.querySelector('#panel .closebtn').click()});await q.waitForTimeout(200);
  const p2=await q.evaluate(()=>({show:document.getElementById('panel').classList.contains('show'),og:view.outGid}));ck(!p2.show&&!p2.og,'とじる');
  // 自分のシマなら、しのぎ(興行)が窓に出る
  await q.evaluate(()=>{S.shima.k_nakadori.owner=P();S.money=50000;S.teban=3;view.outGid='k_nakadori:gekijo2';render()});await q.waitForTimeout(300);
  const p3=await q.evaluate(()=>document.getElementById('panel').innerText);
  ck(/しのぎ/.test(p3)&&/興行/.test(p3)&&/みかじめ/.test(p3),'自分のシマなら興行 '+p3.slice(0,80));
  await q.screenshot({path:'/tmp/t35_'+nm+'_own.png'});
  // 人や新人は外側の店に出ない
  const bad=await q.evaluate(()=>{let n=0;for(let i=0;i<60;i++){S.turn++;computeWhere&&computeWhere()}return typeof enterShops==='function'?enterShops().some(x=>x.sh.out):'nofn'});ck(bad===false,'enterShops に外側の店が混ざる');
  // 中の店はこれまでどおり入れる
  await q.evaluate(()=>{view.outGid=null;go({screen:'shop',gid:'k_nakadori:palace'})});await q.waitForTimeout(300);
  ck(await q.evaluate(()=>/パレス/.test(document.body.innerText)),'パレスは中に入れる');
 }
 const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 for(const seed of [1,2,3]){const r=await q.evaluate(seed=>{const a=JINGI.autoplay(120,seed,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});return {errs:a.errs.slice(0,2),date:JINGI.S.y+'/'+JINGI.S.m}},seed);console.log('auto',seed,JSON.stringify(r));ck(r.errs.length===0,'auto')}
 console.log('fail',fail.length,fail);console.log('errors',errs.length,errs.slice(0,4));await b.close();
})();
