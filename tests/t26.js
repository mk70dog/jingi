// v19:地図のシマの印(名札)を3サイズで:自分のシマの人数・よそは?・手薄・赤いふち(命令/危ない気配)・広島のまだ行けない札・はみ出しなし
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v19.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  await q.evaluate(()=>{JINGI.newGame({type:'D',who:'広能昌三'});const S=JINGI.S;S.evDone={yamiichi:1};S.yoru=true;
    const t=JINGI.SHIMA_DEF.find(d=>d.town==='kure'&&S.shima[d.id].owner==='doi');S.d.order={type:'take',target:t.id,text:'x',until:S.turn+6};
    const u=JINGI.SHIMA_DEF.find(d=>d.town==='kure'&&S.shima[d.id].owner==='ueda');if(u){S.weak={};S.weak[u.id]=S.turn+3}
    JINGI.go({screen:'town',town:'kure'})});
  await q.waitForTimeout(200);
  const info=await q.evaluate(()=>{const st=document.getElementById('stage').getBoundingClientRect();const T=[...document.querySelectorAll('.tagmk')];
    return {n:T.length,mine:T.filter(e=>e.classList.contains('mine')).map(e=>e.textContent).join('|'),danger:T.filter(e=>e.classList.contains('danger')).map(e=>e.querySelector('b').textContent).join('|'),
      weak:T.filter(e=>/手薄/.test(e.textContent)).length,q:T.filter(e=>/👤\?/.test(e.textContent)).length,
      out:T.filter(e=>{const r=e.querySelector('.tag').getBoundingClientRect();return r.left<st.left-1||r.right>st.right+1||r.top<st.top-1}).map(e=>e.querySelector('b').textContent).join('|')}});
  out.push('呉:'+JSON.stringify(info));
  await q.screenshot({path:'/tmp/t26_'+nm+'_kure.png'});
  await q.evaluate(()=>JINGI.go({screen:'town',town:'hiro'}));await q.waitForTimeout(200);
  out.push('広島:'+await q.evaluate(()=>{const T=[...document.querySelectorAll('.tagmk')];return T.length+'枚 まだ行けない'+T.filter(e=>e.classList.contains('off')).length}));
  await q.screenshot({path:'/tmp/t26_'+nm+'_hiro.png'});
  // 札を押すとシマへ
  await q.evaluate(()=>JINGI.go({screen:'town',town:'kure'}));await q.locator('.tagmk',{hasText:'山手の住宅'}).click();
  out.push('押すと:'+await q.evaluate(()=>view.screen+' '+view.id));
  console.log(nm,'\n '+out.join('\n '));
 }
 console.log('errors',errs.length,errs.slice(0,5));
 await b.close();
})();
