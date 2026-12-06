// v20:二人で遊ぶ(通信はにせもの #mpmock)。2つの画面で、部屋・加わる・旬をそろえて進む・殴りこみ・手打ち・終わりの勝負、3サイズ
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/mk70dog/sumo/jingi/';
const F=process.env.F||'jingi_v20.html';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],out=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const ctx=await b.newContext({viewport:{width:w,height:h}});
  const A=await ctx.newPage(),B=await ctx.newPage();
  A.on('pageerror',e=>errs.push(nm+' A '+e));B.on('pageerror',e=>errs.push(nm+' B '+e));
  await A.goto(base+F+'#mpmock');await A.evaluate(()=>localStorage.clear());await A.reload();
  await B.goto(base+F+'#mpmock');
  // 親:広能組で始める(画面を通る)
  await A.evaluate(()=>{window.mpTop();});
  await A.click('text=部屋を作る(親)');
  await A.click('button[data-g="hirono"]');
  await A.click('text=この始め方で始める');
  await A.waitForTimeout(500);
  const id=await A.evaluate(()=>JINGI.S.mp.id);
  out.push(nm+' 部屋='+(id?'できた':'なし'));
  // 子:合言葉で加わる。広能組は選べない
  await B.evaluate(()=>{window.mpTop();});
  await B.fill('#mpCode',id);await B.click('text=加わる(子)');
  await B.waitForTimeout(400);
  const blocked=await B.evaluate(()=>{const x=document.querySelector('#panel button[data-g="hirono"]');return x&&x.disabled});
  out.push(nm+' 子は広能組を選べない='+blocked);
  await B.click('button[data-g="ueda"]');await B.click('text=この始め方で始める');
  await A.waitForTimeout(900);await B.waitForTimeout(900);
  const oa=await A.evaluate(()=>JINGI.S.mp.other&&JINGI.S.mp.other.name),ob=await B.evaluate(()=>JINGI.S.mp.other&&JINGI.S.mp.other.name);
  out.push(nm+' 相手の名前 A='+oa+' B='+ob);
  // 旬をそろえて進む:Aだけ押してもまだ進まない
  const t0=await A.evaluate(()=>JINGI.S.turn);
  await A.evaluate(()=>{JINGI.S.evq=[];document.getElementById('bNext').click()});await A.waitForTimeout(700);
  const t1=await A.evaluate(()=>JINGI.S.turn),lab=await A.evaluate(()=>document.getElementById('bNext').textContent);
  out.push(nm+' Aだけ押す:旬 '+t0+'→'+t1+' ボタン='+lab);
  await B.evaluate(()=>{JINGI.S.evq=[];document.getElementById('bNext').click()});await A.waitForTimeout(1200);await B.waitForTimeout(600);
  const ta=await A.evaluate(()=>JINGI.S.turn),tb=await B.evaluate(()=>JINGI.S.turn);
  out.push(nm+' Bも押す:A='+ta+' B='+tb);
  // 殴りこみ
  await A.evaluate(()=>{JINGI.S.money=20000;JINGI.S.teban=3;JINGI.MP.attack()});await A.waitForTimeout(1200);await B.waitForTimeout(800);
  const log=await A.evaluate(()=>JINGI.S.mp.hist.join(' / ')),logB=await B.evaluate(()=>JINGI.S.mp.hist.join(' / '));
  out.push(nm+' 殴りこみ A:'+log.slice(0,80)+' B:'+logB.slice(0,80));
  // 手打ち
  await A.evaluate(()=>{JINGI.MP.offerTruce()});await B.waitForTimeout(900);
  const panel=await B.evaluate(()=>document.getElementById('panel').textContent.includes('手打ちの申し出'));
  console.log('DBG',await B.evaluate(()=>JSON.stringify({ti:JINGI.S.mp.truceIn,err:JINGI.S.mp.err,done:JINGI.S.mp.done})),'B panel:',(await B.evaluate(()=>document.getElementById('panel').textContent)).slice(0,60), await B.evaluate(()=>JSON.stringify(JINGI.S.mp.other&&JINGI.S.mp.other.tr)), await A.evaluate(()=>JSON.stringify(JINGI.S.mp.my.tr)));await B.click('text=受ける');await A.waitForTimeout(900);
  const trA=await A.evaluate(()=>JINGI.MP.truceOn()),trB=await B.evaluate(()=>JINGI.MP.truceOn());
  out.push(nm+' 手打ち 申し出が出た='+panel+' A='+trA+' B='+trB);
  // 画面のはみ出し(二人の帯・パネル)
  await A.evaluate(()=>JINGI.MP.showPanel());await A.waitForTimeout(200);
  const ov=await A.evaluate(()=>{const p=document.getElementById('panel').getBoundingClientRect(),st=document.getElementById('stage').getBoundingClientRect();return p.right>st.right+1||p.bottom>st.bottom+1});
  out.push(nm+' 二人の画面のはみ出し='+ov);
  await A.screenshot({path:'/tmp/t27_'+nm+'_A.png'});
  // 終わりまで:自動で旬を進め合う
  for(let i=0;i<500;i++){
   const [ga,gb]=await Promise.all([A,B].map(p=>p.evaluate(()=>{const S=JINGI.S;if(S.gameover)return 1;S.evq=[];S.teban=0;const bn=document.getElementById("bNext");if(!S.mp.my.rd)bn.click();return 0})));
   await A.waitForTimeout(60);
   if(ga&&gb)break;
  }
  await A.waitForTimeout(1200);await B.waitForTimeout(600);
  const fa=await A.evaluate(()=>({g:JINGI.S.gameover,y:JINGI.S.y,m:JINGI.S.m,res:JINGI.S.result&&JINGI.S.result.rank,o:JINGI.S.mp.other&&JINGI.S.mp.other.fin,html:JINGI.MP.endHtml().replace(/<[^>]+>/g,'')}));
  const fb=await B.evaluate(()=>({g:JINGI.S.gameover,o:JINGI.S.mp.other&&JINGI.S.mp.other.fin,html:JINGI.MP.endHtml().replace(/<[^>]+>/g,'')}));
  out.push(nm+' 終わり A:'+JSON.stringify(fa)+' B:'+JSON.stringify(fb));
  await ctx.close();
 }
 console.log(out.join('\n'));console.log('エラー',errs.length,errs.slice(0,5).join('\n'));
 await b.close();
})();
