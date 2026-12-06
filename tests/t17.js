// v10:貫禄(上の帯・組の画面・メニュー)、終わりの画面の番付、歴代の記録 を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v10.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  if(await q.locator('.tmi').count()){await q.locator('.tmi',{hasText:'一人で'}).click();await q.locator('.tmi',{hasText:'小さな組の組長'}).click()}else await q.locator('.ttlb button',{hasText:'はじめから'}).click();
  await q.locator('#panel button',{hasText:'A. 小さな組を選ぶ'}).click();
  await q.locator('#panel button',{hasText:'広能組'}).click();
  await q.locator('#panel button',{hasText:'この始め方で始める'}).click();
  const out=[];
  out.push('帯の貫禄:'+await q.evaluate(()=>document.getElementById('kan').textContent));
  // 殴りこみに勝つと+3(勝つまで何回か)
  const k0=await q.evaluate(()=>JINGI.kanOf(JINGI.S.player));
  await q.evaluate(()=>{const S=JINGI.S;const t=JINGI.SHIMA_DEF.find(d=>d.town==='kure'&&S.shima[d.id].owner&&S.shima[d.id].owner!==S.player&&S.shima[d.id].owner!=='gq'&&S.shima[d.id].owner!==S.parent);
    S.members.forEach(m=>{m.ude=95});S.teban=3;JINGI.attack(t.id,S.members.filter(m=>m.st==='元気').map(m=>m.id))});
  const k1=await q.evaluate(()=>({k:JINGI.kanOf(JINGI.S.player),h:(JINGI.S.kanHist||[])[0]}));
  out.push('殴りこみ '+k0+'→'+k1.k+' '+k1.h);
  // メニュー → 貫禄と番付
  await q.click('#bMenu');await q.locator('#panel button',{hasText:'貫禄と番付'}).click();
  out.push('番付:'+await q.evaluate(()=>[...document.querySelectorAll('#panel table tr')].slice(1).map(r=>r.textContent).join(' / ')));
  // 組の画面に貫禄
  await q.click('#bGumi');
  out.push('組の画面:'+await q.evaluate(()=>document.querySelector('#panel h3').textContent));
  // 終わりまで飛ばす(昭和31年2月下旬を進める)
  await q.evaluate(()=>{const S=JINGI.S;S.y=1956;S.m=2;S.jun=2;});
  await q.click('#bNext');
  const end=await q.evaluate(()=>({h3:document.querySelector('#panel h3')&&document.querySelector('#panel h3').textContent,res:JINGI.S.result,rows:document.querySelectorAll('#panel table tr').length,
    over:document.getElementById('panel').scrollWidth>document.getElementById('panel').clientWidth+2}));
  out.push('終わり '+JSON.stringify(end));
  await q.screenshot({path:'/tmp/t17_'+nm+'_end.png'});
  await q.locator('#panel button',{hasText:'歴代の記録'}).click();
  const rec=await q.evaluate(()=>({n:JSON.parse(localStorage.getItem('jingi_records')||'[]').length,txt:[...document.querySelectorAll('#panel table tr')].slice(1).map(r=>r.textContent).join(' / ')}));
  out.push('記録 '+JSON.stringify(rec));
  // もう一度進めても点は二重に入らない
  const k2=await q.evaluate(()=>{const a=JINGI.kanOf(JINGI.S.player);JINGI.nextJun(true);JINGI.finishKan();return [a,JINGI.kanOf(JINGI.S.player),JSON.parse(localStorage.getItem('jingi_records')).length]});
  out.push('二重にならない '+JSON.stringify(k2));
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
