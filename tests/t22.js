// v15b:年表(大事な出来事はすべて残る)、細かい記録は300件まで、古い保存からの年表 を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v15b.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 // 10年の自動プレイで年表が昭和21年から残る
 {const p=await b.newPage();p.on('pageerror',e=>errs.push('auto '+e));await p.goto(base+F);
  const r=await p.evaluate(()=>{const x=JINGI.autoplay(130,1,false,{type:'A',gang:'hirono'});const S=JINGI.S;return {log:S.log.length,nen:S.nenpyo.length,first:S.nenpyo[0],last:S.nenpyo[S.nenpyo.length-1],kinds:['盃事','を取った','命令','時代'].map(k=>k+S.nenpyo.filter(e=>e.includes(k)).length).join(' ')}});
  console.log('自動プレイ',JSON.stringify(r));
  // 古い保存(v15)から年表を作る
  await p.goto(base+'jingi_v15.html');
  await p.evaluate(()=>{localStorage.clear();JINGI.autoplay(24,2,false,{type:'A',gang:'hirono'});localStorage.setItem('jingi_save_v15',JSON.stringify(JINGI.S))});
  await p.goto(base+F);
  console.log('v15の保存から',await p.evaluate(()=>JSON.stringify({ver:JINGI.S.ver,nen:JINGI.S.nenpyo.length,log:JINGI.S.log.length})));
  await p.close()}
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  await q.evaluate(()=>{JINGI.newGame({type:'A',gang:'hirono'});for(let i=0;i<60;i++)JINGI.nextJun(true);JINGI.S.evq=[];JINGI.go({screen:'zentai'})});
  await q.click('#bMenu');await q.locator('#panel button',{hasText:'年表'}).click();
  const t=await q.evaluate(()=>({h3:document.querySelector('#panel h3').textContent,years:[...document.querySelectorAll('#panel div')].filter(d=>/^昭和\d+年$/.test(d.textContent)).map(d=>d.textContent).join(','),lines:document.querySelectorAll('#panel div').length}));
  await q.screenshot({path:'/tmp/t22_'+nm+'.png'});
  // 終わりの画面から
  await q.evaluate(()=>{const S=JINGI.S;S.y=1956;S.m=2;S.jun=2;JINGI.nextJun(false)});
  const e=await q.evaluate(()=>!![...document.querySelectorAll('#panel button')].find(b=>b.textContent.includes('組の歴史')));
  console.log(nm,JSON.stringify(t),'終わりの画面に年表ボタン',e);
 }
 console.log('errors',errs);
 await b.close();
})();
