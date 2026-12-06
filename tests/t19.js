// v13:トップ画面(一人で/二人で/挑戦/続きから、設定、歴代の記録)と挑戦 を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v13.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  const items=async()=>q.evaluate(()=>[...document.querySelectorAll('.tmi')].map(e=>(e.classList.contains('dis')?'×':'')+e.textContent.slice(0,14)).join(' / '));
  const fit=async()=>q.evaluate(()=>{const t=document.querySelector('#top .tleft');const r=t.getBoundingClientRect();const last=[...document.querySelectorAll('.tmi,.tfoot')].pop().getBoundingClientRect();return r.height>=last.bottom-1&&document.documentElement.scrollWidth<=innerWidth+1});
  out.push('トップ:'+await items()+' 収まる'+await fit());
  await q.screenshot({path:'/tmp/t19_'+nm+'_top.png'});
  await q.locator('.tmi',{hasText:'二人で'}).click();out.push('二人で:'+await q.evaluate(()=>document.getElementById('tpop').textContent.slice(0,30)));await q.locator('#tpop .closebtn').click();
  await q.locator('.tmi',{hasText:'一人で'}).click();out.push('一人で:'+await items()+' 収まる'+await fit());
  await q.screenshot({path:'/tmp/t19_'+nm+'_solo.png'});
  await q.locator('.tmi',{hasText:'大きな組から独立'}).click();
  out.push('始め方:'+await q.evaluate(()=>[...document.querySelectorAll('#panel button')].map(b=>b.textContent).filter(t=>/組\(/.test(t)).map(t=>t.split('(')[0]).join('・')+' topHidden '+(getComputedStyle(document.getElementById('top')).display==='none')));
  await q.locator('#panel button',{hasText:'トップにもどる'}).click();
  out.push('もどる:'+await items());
  await q.locator('.tmi.back').click();
  // 設定
  await q.locator('#top button',{hasText:'設定'}).click();await q.locator('#tpop button',{hasText:'大きめ'}).click();
  out.push('大きめ:'+await q.evaluate(()=>document.body.classList.contains('big')));await q.locator('#tpop button',{hasText:'ふつう'}).click();await q.locator('#tpop .closebtn').click();
  // 挑戦
  await q.locator('.tmi',{hasText:'挑戦'}).click();out.push('挑戦:'+await items());
  await q.locator('.tmi',{hasText:'愚連隊から組へ'}).click();
  const c=await q.evaluate(()=>({ch:JINGI.S.challenge,g:JINGI.S.gurentai,date:document.getElementById('date').textContent}));
  out.push('挑戦開始:'+JSON.stringify(c));
  // 成功させる(シマを3つにして旬を進める)
  await q.evaluate(()=>{const S=JINGI.S;JINGI.SHIMA_DEF.filter(d=>d.town==='kure'&&S.shima[d.id].owner&&S.shima[d.id].owner!=='gq').slice(0,3).forEach(d=>S.shima[d.id].owner=S.player)});
  await q.click('#bNext');
  const r=await q.evaluate(()=>({res:JINGI.S.chalResult,over:JINGI.S.gameover,h3:document.querySelector('#panel h3')&&document.querySelector('#panel h3').textContent,txt:document.getElementById('panel').textContent.slice(0,60),rec:JSON.parse(localStorage.getItem('jingi_records')||'[]').map(x=>x.chal)}));
  out.push('挑戦の結果:'+JSON.stringify(r));
  // 失敗の例(期限を過ぎる)
  const f=await q.evaluate(()=>{JINGI.startChallenge('c1');const S=JINGI.S;S.y=1949;S.m=12;S.jun=2;JINGI.nextJun(true);return {res:S.chalResult,over:S.gameover}});
  out.push('期限切れ:'+JSON.stringify(f));
  // トップへ → 続きから(終わったゲームは×)
  await q.evaluate(()=>{JINGI.go({screen:'title'})});out.push('終わったあとのトップ:'+await items());
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
