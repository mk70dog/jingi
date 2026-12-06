// v09:タイトル画面/始め方(呉だけ)/旬と手番/昭和31年2月で終わる/v08 の保存の引き継ぎ を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v09.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 // 1) v08 の保存を v09 で読む
 {const ctx=await b.newContext({viewport:{width:1133,height:744}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push('save '+e));
  await p.goto(base+'jingi_v08.html');
  const a=await p.evaluate(()=>{localStorage.clear();JINGI.autoplay(20,1,false,{type:'A',gang:'hirono'});const S=JINGI.S;localStorage.setItem('jingi_save_v08',JSON.stringify(S));return {y:S.y,m:S.m,money:S.money,over:S.gameover}});
  await p.goto(base+F);
  const t=await p.evaluate(()=>({btn:[...document.querySelectorAll('.ttlb button,.tmi .tml')].map(x=>x.textContent)}));
  if(await p.locator('.tmi').count())await p.locator('.tmi',{hasText:'続きから'}).click();else await p.locator('.ttlb button',{hasText:'つづきから'}).click();
  const c=await p.evaluate(()=>{const S=JINGI.S;return {y:S.y,m:S.m,jun:S.jun,money:S.money,teban:S.teban,towns:S.towns,date:document.getElementById('date').textContent}});
  console.log('v08→v09',JSON.stringify(a),'→',JSON.stringify(c),t.btn.join('/'),(a.y===c.y&&a.m===c.m&&a.money===c.money&&c.jun===0)?'ok':'NG');
 }
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);
  await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  // タイトル
  const tt=await q.evaluate(()=>({t:(document.querySelector('.ttl')||document.querySelector('.tlogo')).textContent,btn:[...document.querySelectorAll('.ttlb button,.tmi .tml')].map(x=>x.textContent).join('/'),bar:getComputedStyle(document.getElementById('bar')).visibility}));
  out.push('タイトル:'+tt.t+'['+tt.btn+'] 帯'+tt.bar);
  await q.screenshot({path:'/tmp/t16_'+nm+'_title.png'});
  if(await q.locator('.tmi').count()){await q.locator('.tmi',{hasText:'一人で'}).click();await q.locator('.tmi',{hasText:'小さな組の組長'}).click()}else await q.locator('.ttlb button',{hasText:'はじめから'}).click();
  // 始め方:呉だけ
  await q.locator('#panel button',{hasText:'B. 大きな組から独立する'}).click();
  const big=await q.evaluate(()=>[...document.querySelectorAll('#panel button')].map(x=>x.textContent).filter(t=>/組(\(|（)/.test(t)).join('/'));
  out.push('Bの親:'+big);
  await q.locator('#panel button',{hasText:'C. 愚連隊から始める'}).click();
  const ct=await q.evaluate(()=>[...document.querySelectorAll('#panel button')].map(x=>x.textContent).filter(t=>t==='呉'||t==='広島').join('/'));
  out.push('Cの町:'+ct);
  await q.locator('#panel button',{hasText:'A. 小さな組を選ぶ'}).click();
  await q.locator('#panel button',{hasText:'広能組'}).click();
  await q.locator('#panel button',{hasText:'この始め方で始める'}).click();
  const s0=await q.evaluate(()=>({date:document.getElementById('date').textContent,teban:JINGI.S.teban,max:JINGI.tebanMax(),next:document.getElementById('bNext').textContent,parent:JINGI.S.parent,
    hiroLocked:[...document.querySelectorAll('.spot .lab')].map(x=>x.textContent).join('/')}));
  out.push(JSON.stringify(s0));
  // 手番を使いきる:敵のシマに殴りこみ
  const tgt=await q.evaluate(()=>JINGI.SHIMA_DEF.find(d=>d.town==='kure'&&JINGI.S.shima[d.id].owner&&JINGI.S.shima[d.id].owner!==JINGI.S.player&&JINGI.S.shima[d.id].owner!=='gq').id);
  for(let k=0;k<4;k++){
    await q.evaluate(id=>JINGI.go({screen:'shima',id}),tgt);
    await q.evaluate(()=>{const y=document.querySelector('.yoji');if(y&&!document.querySelector('#panel .atk'))y.click()});
    const btn=q.locator('#panel button',{hasText:'殴りこむ'});
    const dis=await btn.isDisabled();
    if(dis){out.push('手番0で殴りこみ不可 ok(k='+k+')');break}
    await q.locator('#panel input.atk').first().check().catch(()=>{});
    await btn.click();
  }
  const s1=await q.evaluate(()=>({teban:JINGI.S.teban,tebanTxt:document.getElementById('teban').textContent}));
  out.push('使いきった後 '+JSON.stringify(s1));
  // 旬を進める:上旬→中旬→下旬→翌月上旬、お金は下旬の終わりだけ
  const seq=[];
  for(let k=0;k<3;k++){const m0=await q.evaluate(()=>JINGI.S.money);await q.click('#bNext');const r=await q.evaluate(()=>({d:document.getElementById('date').textContent,money:JINGI.S.money,teban:JINGI.S.teban}));seq.push(r.d+(r.money!==m0?'(お金の計算)':'')+' 手番'+r.teban)}
  out.push(seq.join(' → '));
  // 組の画面
  await q.evaluate(()=>JINGI.go({screen:'gumi'}));
  const gp=await q.evaluate(()=>({over:document.getElementById('panel').scrollWidth>document.getElementById('panel').clientWidth+2,recruit:[...document.querySelectorAll('#panel button')].find(x=>x.textContent.includes('若い衆を入れる')).textContent}));
  out.push('組の画面 '+JSON.stringify(gp));
  await q.screenshot({path:'/tmp/t16_'+nm+'_gumi.png'});
  await q.evaluate(()=>JINGI.go({screen:'zentai'}));
  await q.screenshot({path:'/tmp/t16_'+nm+'_zentai.png'});
  // 終わり:昭和31年2月下旬を進める
  const fin=await q.evaluate(()=>{const S=JINGI.S;S.y=1956;S.m=2;S.jun=2;JINGI.nextJun(false);return {over:S.gameover,ended:S.ended,log:S.log[0],date:S.y+'/'+S.m}});
  out.push('終わり '+JSON.stringify(fin));
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
