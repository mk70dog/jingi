// v32:無理難題21種・頼みの箱3つ・今月の方針を3サイズで
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi_new/';
const F=process.env.F||'jingi_v32.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 const shot=async(q,n)=>{await q.waitForTimeout(250);await q.screenshot({path:'/tmp/t29_'+n+'.png'})};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const r=await q.evaluate(()=>{
    JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const out={};
    // 全種類を作って、いろいろ答える
    const types=Object.keys(NAN_T);out.types=types.length;const miss=[];
    S.money=90000;S.teban=3;
    // 手下を増やしておく
    for(let i=0;i<4;i++)S.members.push(newMember('若い衆'));S.office=2;
    types.forEach((t,i)=>{
      const o=nanMake(t,['山守義雄','槙原政吉','坂井鉄也'][i%3]);if(!o){miss.push(t);return}
      S.nan.orders=[o];
      const ans=['yes','delay','no'][i%3];
      if(t==='migawari'&&ans==='yes')nanAnswer(o.id,'shatei');else nanAnswer(o.id,ans);
      if(t==='money'&&i%2===0){S.nan.orders=[nanMake(t,'山守義雄')];nanAnswer(S.nan.orders[0].id,'bar')}
      S.teban=3;
    });
    out.miss=miss;
    // 3つまでしかたまらない・種類のばらつき
    S.nan.orders=[];const seen=new Set();let mx=0;S.parentRel=100;
    for(let i=0;i<600;i++){S.turn+=2;S.nan.gap=0;nanNew();mx=Math.max(mx,S.nan.orders.length);S.nan.orders.forEach(o=>seen.add(o.type));if(S.nan.orders.length>=3)S.nan.orders=S.nan.orders.slice(1)}
    out.max=mx;out.seen=seen.size;
    return out});
  console.log(nm,JSON.stringify(r));
  ck(r.types>=21&&r.max<=3&&r.seen>=14,'types '+JSON.stringify(r));
  // do 系のフック
  const hk=await q.evaluate(()=>{
    S.parentRel=80;S.nan.orders=[];const res={};
    let o=nanMake('mihari','槙原政吉');S.nan.orders=[o];nanOnTalk(o.target);res.mihari=!S.nan.orders.includes(o);
    o=nanMake('uwasa','槙原政吉');S.nan.orders=[o];const ps=Object.values(S.people).filter(p=>!p.npc&&p.gang!==P()).slice(0,2);ps.forEach(p=>nanOnTalk(p.name));res.uwasa=!S.nan.orders.includes(o);
    o=nanMake('mamore','坂井鉄也');S.nan.orders=[o];nanOnGuard();nanOnGuard();res.mamore=!S.nan.orders.includes(o);
    o=nanMake('kuraseru','坂井鉄也');S.nan.orders=[o];nanOnAttack(o.gang,true);res.kura=!S.nan.orders.includes(o);
    o=nanMake('arasu','坂井鉄也');S.nan.orders=[o];nanOnAttack(o.gang,false);res.arasu=!S.nan.orders.includes(o);
    return res});
  console.log(nm,'フック',JSON.stringify(hk));
  ck(Object.values(hk).every(Boolean),'hooks '+JSON.stringify(hk));
  // 方針は3つまで
  const pl=await q.evaluate(()=>{S.plan=null;['walk','tsukiai','attack','shinogi'].forEach(planToggle);const a=S.plan.p.length;planToggle('walk');return {a,b:S.plan.p.length,has:planHas('attack')}});
  ck(pl.a===3&&pl.b===2&&pl.has,'plan '+JSON.stringify(pl));
  // 画面:3つ入れて呼び出し
  await q.evaluate(()=>{S.nan.orders=[nanMake('take','坂井鉄也'),nanMake('shugi','槙原政吉'),nanMake('migawari','山守義雄')].filter(Boolean);go({screen:'zentai'});view.nanPop=true;openPanel(nanCall())});
  await shot(q,nm+'_1box');
  const rows=await q.evaluate(()=>document.querySelectorAll('#panel img.fbox,#panel svg').length);
  console.log(nm,'画面の顔',rows,'ボタン',await q.evaluate(()=>document.querySelectorAll('#panel button').length));
  // 答えると、頼みの画面が開いたまま
  await q.evaluate(()=>{const o=S.nan.orders[1];S.money=50000;nanAnswer(o.id,o.type==='shugi'?'yes':'delay')});
  ck(await q.evaluate(()=>document.getElementById('panel').classList.contains('show')&&/頼みの箱/.test(document.getElementById('panel').textContent)),'panel reopen');
  await shot(q,nm+'_2after');
  // 組の画面
  await q.evaluate(()=>{closePanel();go({screen:'gumi'})});
  ck(await q.evaluate(()=>/頼みの箱/.test(document.getElementById('panel').textContent)),'gumi box');
  await shot(q,nm+'_3gumi');
 }
 const q=await (await b.newContext()).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);
 for(const seed of [3,4,5,6]){
  const r=await q.evaluate(s=>{const r=JINGI.autoplay(122,s,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const S=JINGI.S;
    const kinds={};S.log.forEach(t=>{const m=t.match(/(.+?)から無理難題/);});
    return {date:r.date,kan:r.kan,rank:r.rank+'/'+r.of,money:r.money,mem:r.members,shima:r.shima,errs:r.errs.slice(0,2),nan:{done:S.nan.done,fails:S.nan.fails},rel:S.parentRel,bro:Object.keys(S.bro||{}).length,box:S.nan.orders.length}},seed);
  console.log('auto',seed,JSON.stringify(r));
  ck(r.errs.length===0,'auto errs '+seed);
 }
 const r2=await q.evaluate(()=>{const r=JINGI.autoplay(60,7,false,{type:'D',who:'広能昌三'});return {errs:r.errs.slice(0,2),nanOn:JINGI.nanOn()}});
 ck(!r2.errs.length&&!r2.nanOn,'D');
 console.log('fail',fail.length,fail.slice(0,6));
 console.log('errors',errs.length,errs.slice(0,5));
 await b.close();
})();
