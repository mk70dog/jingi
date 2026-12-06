// v17:出来事(回想)・広島弁の口ぐせ・危ない気配を3サイズで+自動プレイ
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v17.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  await q.evaluate(()=>{JINGI.newGame({type:'D',who:'広能昌三'});JINGI.go({screen:'town',town:'kure'})});
  // 昭和21年2月下旬まで進めて、3月上旬の闇市の出来事
  await q.evaluate(()=>{const S=JINGI.S;S.m=2;S.jun=2;});
  await q.click('#bNext');
  out.push('出来事:'+await q.evaluate(()=>document.getElementById('ev').classList.contains('show')+' '+document.querySelector('#ev .etitle')?.textContent));
  await q.screenshot({path:'/tmp/t24_'+nm+'_ev1.png'});
  const t0=await q.evaluate(()=>JINGI.S.turn);await q.click('#bNext');
  out.push('答える前は進まない:'+(await q.evaluate(()=>JINGI.S.turn)===t0));
  await q.locator('#ev button',{hasText:'割って入って'}).click();
  out.push('結果:'+await q.evaluate(()=>document.querySelector('#ev .eres')?.textContent));
  await q.locator('#ev button',{hasText:'つづける'}).click();
  out.push('閉じた:'+await q.evaluate(()=>!document.getElementById('ev').classList.contains('show')));
  // 土居の夜(昭和24年10月中旬):山守の下なので引き受ける
  await q.evaluate(()=>{const S=JINGI.S;S.y=1949;S.m=10;S.jun=0;S.evDone.kyodai=1;S.evDone.tobaku=1;S.evDone.chusai=1});
  await q.click('#bNext');
  out.push('土居:'+await q.evaluate(()=>document.querySelector('#ev .etitle')?.textContent+' / '+[...document.querySelectorAll('#ev button')].map(b=>b.textContent).join('|')+' 顔絵:'+document.querySelectorAll('#ev img.eface').length));
  await q.screenshot({path:'/tmp/t24_'+nm+'_ev4.png'});
  await q.locator('#ev button',{hasText:'引き受ける'}).click();
  out.push('土居の結果:'+await q.evaluate(()=>JINGI.S.people['土居清'].st+' 信用'+JINGI.S.d.shin+' 気配:'+(JINGI.dangerOn()?JINGI.dangerOn().why:'なし')));
  await q.locator('#ev button',{hasText:'つづける'}).click();
  // 危ない気配のボタンとパネル
  await q.evaluate(()=>{JINGI.setDanger('doi',4,'テスト');JINGI.S.teban=3;JINGI.render()});
  out.push('気配ボタン:'+await q.locator('.dangerbtn').count());
  await q.click('.dangerbtn');
  await q.screenshot({path:'/tmp/t24_'+nm+'_danger.png'});
  await q.locator('#panel button',{hasText:'待ち伏せ'}).click();
  out.push('待ち伏せ:'+await q.evaluate(()=>JINGI.S.log[0]));
  // 口ぐせ
  out.push('口ぐせ:'+await q.evaluate(()=>{JINGI.S.teban=3;return JINGI.talkTo('山守義雄')}));
  // 葬儀(挿し絵9はまだなので代わりの絵)
  await q.evaluate(()=>{const S=JINGI.S;S.y=1955;S.m=8;S.jun=0;JINGI.killNamed('坂井鉄也','テスト');S.evq=[];JINGI.evCheck();JINGI.render()});
  await q.waitForTimeout(300);
  out.push('葬儀:'+await q.evaluate(()=>document.querySelector('#ev .etitle')?.textContent+' 絵:'+document.querySelector('#ev .eimg').src.split('/').pop()));
  await q.screenshot({path:'/tmp/t24_'+nm+'_soshiki.png'});
  console.log(nm,'\n '+out.join('\n '));
 }
 // 自動プレイ 10年 × 始め方
 const q=await (await b.newContext()).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);
 for(const opt of [{type:'A',gang:'hirono'},{type:'D',who:'広能昌三'},{type:'D',who:'坂井鉄也'},{type:'D',who:'新開宇市'},{type:'B',gang:'yamamori'}]){
  for(const seed of [1,2]){
   const r=await q.evaluate(([o,s])=>{const r=JINGI.autoplay(122,s,false,o);const L=JINGI.S.log.filter(x=>/【/.test(x));const N=(JINGI.S.nenpyo||[]).filter(x=>/【/.test(x.t||x));return {date:r.date,kan:r.kan,rank:r.rank+'/'+r.of,money:r.money,over:r.gameover,ended:r.ended,errs:r.errs.slice(0,2),ev:Object.keys(JINGI.S.evDone||{}).length,evlog:N.length,danger:(JINGI.S.log.join('').match(/危ない気配/g)||[]).length}},[opt,seed]);
   console.log(JSON.stringify(opt),seed,JSON.stringify(r));
  }
 }
 console.log('errors',errs.length,errs.slice(0,5));
 await b.close();
})();
