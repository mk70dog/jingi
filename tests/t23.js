// v16:しのぎ(店のみかじめ・買い取り・いやがらせ・金融・闇物資・くず鉄・ヒロポン・帳面)を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v16.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  // 自分のシマ(駅前闇市)を持たせて、昼の質屋へ
  await q.evaluate(()=>{JINGI.newGame({type:'A',gang:'hirono'});const S=JINGI.S;S.shima.k_yamiichi.owner=S.player;S.money=60000;S.teban=5;S.yoru=false;JINGI.go({screen:'shop',gid:'k_yamiichi:shichi'})});
  out.push('質屋:'+await q.evaluate(()=>document.getElementById('panel').textContent.match(/みかじめ:.{0,12}|しのぎ.{0,40}/g)?.join(' / ')));
  const inc0=await q.evaluate(()=>JINGI.S&&0);
  await q.locator('#panel button',{hasText:'しぼり取る'}).click();
  out.push('みかじめ:'+await q.evaluate(()=>JINGI.S.log[0]));
  await q.locator('#panel button',{hasText:'10,000円(手番1)'}).click();
  out.push('金融:'+await q.evaluate(()=>JINGI.S.log[0]+' 貸しつけ'+JINGI.S.loans.length));
  out.push('同じ旬にもう一度:'+await q.evaluate(()=>[...document.querySelectorAll('#panel button')].filter(b=>/円\(手番1\)/.test(b.textContent)).every(b=>b.disabled)));
  await q.evaluate(()=>{JINGI.S.teban=5;JINGI.go({screen:'shop',gid:'k_yamiichi:kissa'})});
  await q.locator('#panel button',{hasText:'店を買い取る'}).click();
  out.push('買い取り:'+await q.evaluate(()=>JINGI.S.log[0]));
  // 夜の屋台:闇物資とヒロポン
  await q.evaluate(()=>{JINGI.S.yoru=true;JINGI.S.teban=5;JINGI.go({screen:'shop',gid:'k_yamiichi:yatai'})});
  out.push('屋台のしのぎ:'+await q.evaluate(()=>[...document.querySelectorAll('#panel .row span')].map(e=>e.textContent.split(' ')[0]).join('・')));
  await q.locator('#panel button',{hasText:'3,000円(手番1)'}).click();
  out.push('闇物資:'+await q.evaluate(()=>JINGI.S.log[0]));
  // 敵の店にいやがらせ(堺川)
  await q.evaluate(()=>{JINGI.S.teban=5;JINGI.go({screen:'shop',gid:'k_sakaigawa:izaka'})});
  q.once('dialog',d=>d.accept());
  await q.locator('#panel button',{hasText:'いやがらせ'}).click();
  out.push('いやがらせ:'+await q.evaluate(()=>JINGI.S.log[0]));
  await q.screenshot({path:'/tmp/t23_'+nm+'_shop.png'});
  // 月を進めて帳面
  for(let i=0;i<3;i++)await q.click('#bNext');
  await q.evaluate(()=>JINGI.go({screen:'gumi'}));
  out.push('帳面:'+await q.evaluate(()=>document.getElementById('panel').textContent.match(/先月のしのぎの帳面.{0,90}/)?.[0]));
  await q.screenshot({path:'/tmp/t23_'+nm+'_gumi.png'});
  // ヒロポンの時代(昭和26年8月以降)の注意
  await q.evaluate(()=>{const S=JINGI.S;S.y=1952;S.m=1;S.yoru=true;S.teban=3;JINGI.go({screen:'shop',gid:'k_yamiichi:yatai'})});
  out.push('昭和27年の屋台:'+await q.evaluate(()=>document.getElementById('panel').textContent.match(/闇物資の仕入れ[^担]{0,14}|昭和26年の取締法[^。]*。/g)?.join(' / ')));
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
