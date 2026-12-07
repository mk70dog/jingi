// v35:呉の繁華街の店が、できる年から出る。3サイズで、シマの地図と店の画面を見る
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi_new/';const F=process.env.F||'jingi_v35.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'})});
  const at=async(y,m)=>q.evaluate(([y,m])=>{S.y=y;S.m=m;const o={};['k_yamiichi','k_nakadori','k_sakaigawa'].forEach(id=>o[id]=shopsOf(id).map(s=>s.id).join(','));o.inc=income('k_nakadori');return o},[y,m]);
  const a=await at(1946,1),c=await at(1946,9),d=await at(1951,2),e=await at(1950,1);
  console.log(nm,JSON.stringify(a),'\n  46/9',JSON.stringify(c),'\n  51/2',JSON.stringify(d));
  ck(a.k_nakadori==='kissa,koryo,toko,shichi,gekijo1','21/1 中通 '+a.k_nakadori);
  ck(/gekijo2/.test(c.k_nakadori)&&/palace/.test(c.k_nakadori)&&!/engei/.test(c.k_nakadori),'46/9 中通');
  ck(/engei/.test(e.k_nakadori)&&/depart/.test(d.k_nakadori),'50 演芸館/デパート');
  ck(!/beer/.test(c.k_yamiichi)&&/beer/.test(d.k_yamiichi)&&/cabaret/.test(c.k_yamiichi),'四つ道路 ビヤホール51');
  ck(a.inc>0&&d.inc>0,'income');
  // 画面:51年2月の中通りの地図
  await q.evaluate(()=>{S.y=1951;S.m=2;go({screen:'shima',id:'k_nakadori'})});await q.waitForTimeout(500);
  const sp=await q.evaluate(()=>document.querySelectorAll('#layer .spot, #layer [class*=spot]').length);
  const nameplates=await q.evaluate(()=>[...document.querySelectorAll('#layer *')].map(x=>x.textContent).filter(t=>/劇場|パレス|演芸館|デパート/.test(t)&&t.length<30).length);
  console.log(nm,'地図の印',sp,'名札(劇場など)',nameplates);ck(nameplates>=5,'名札 '+nameplates);
  await q.screenshot({path:'/tmp/t33_'+nm+'_nakadori.png'});
  // 店に入る(新しい店)
  await q.evaluate(()=>{go({screen:'shop',gid:'k_nakadori:gekijo2'})});await q.waitForTimeout(400);
  await q.screenshot({path:'/tmp/t33_'+nm+'_gekijo.png'});
  const ok=await q.evaluate(()=>/第二劇場/.test(document.body.innerText));ck(ok,'shop screen');
  await q.evaluate(()=>{S.y=1951;S.m=2;go({screen:'shima',id:'k_yamiichi'})});await q.waitForTimeout(400);
  await q.screenshot({path:'/tmp/t33_'+nm+'_yotsu.png'});
  // 開店ログ
  const lg=await q.evaluate(()=>{S.y=1946;S.m=5;const n0=S.log.length;if(typeof monthEnd==='function'){}return 0});
 }
 // 自動プレイ(数年)
 const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 for(const seed of [1,2,3]){
  const r=await q.evaluate(seed=>{const o={};
    try{const a=JINGI.autoplay(84,seed,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});o.errs=a.errs.slice(0,2);o.date=JINGI.S.y+'/'+JINGI.S.m;o.shima=Object.values(JINGI.S.shima).filter(x=>x.owner===JINGI.S.me||x.owner===P()).length;o.opened=JINGI.S.log.filter(l=>/ができた。/.test(JSON.stringify(l))).length}catch(e){o.err=String(e)}
    return o},seed);
  console.log('auto',seed,JSON.stringify(r));ck(!r.err&&r.errs&&r.errs.length===0,'auto err '+JSON.stringify(r));
 }
 console.log('fail',fail.length,fail);console.log('errors',errs.length,errs.slice(0,4));await b.close();
})();
