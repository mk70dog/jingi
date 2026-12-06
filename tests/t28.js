// v31:山守組から独立(無理難題・兄弟盃・身内は争わない・始め方1つ)を3サイズで
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi_new/';
const F=process.env.F||'jingi_v31.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];const shot=async(q,n)=>{await q.waitForTimeout(250);await q.screenshot({path:'/tmp/t28_'+n+'.png'})};
 const fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  // 始め方は1つ
  await q.evaluate(()=>{JINGI.go({screen:'start'})});
  const sc=await q.evaluate(()=>({btn:document.querySelectorAll('#panel .row button').length,txt:document.getElementById('panel').textContent.slice(0,120),main:!!document.querySelector('#panel button.main')}));
  console.log(nm,'始め',JSON.stringify(sc));
  await shot(q,nm+'_0start');
  const r=await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const S=JINGI.S;
    return {on:JINGI.nanOn(),mem:JINGI.S.members.length,money:S.money,parent:S.parent,rel:S.parentRel}});
  ck(r.on&&r.mem===3&&r.parent==='yamamori','start '+JSON.stringify(r));
  // 無理難題 4種を強制して答える
  const o=await q.evaluate(()=>{const S=JINGI.S,out=[];
    S.money=20000;
    const put=(o)=>{o.giver='槙原政吉';S.nan.order=o;S.nan.gap=0};
    put({type:'money',amt:5000,text:'5,000円、都合してくれ',until:S.turn+3});let r0=S.parentRel;JINGI.nanAnswer('pay');out.push('金 '+r0+'→'+S.parentRel+' 残'+S.money);
    put({type:'money',amt:5000,text:'x',until:S.turn+3});r0=S.parentRel;JINGI.nanAnswer('no');out.push('断 '+r0+'→'+S.parentRel);
    put({type:'wakashu',text:'y',until:S.turn+3});const m0=S.members.length;JINGI.nanAnswer('yes');out.push('預かり '+m0+'→'+S.members.length);
    put({type:'migawari',text:'z',until:S.turn+3});JINGI.nanAnswer('shatei');out.push('身代わり服役:'+S.members.filter(m=>m.st==='服役').length);
    // 期限切れ
    put({type:'wakashu',text:'w',until:S.turn-1});r0=S.parentRel;JINGI.nanCheck();out.push('期限 '+r0+'→'+S.parentRel);
    return out});
  console.log(nm,o.join(' | '));
  // 呼び出しパネル
  await q.evaluate(()=>{const S=JINGI.S;S.nan.order={type:'money',amt:4000,text:'4,000円、都合してくれ',until:S.turn+3,giver:'槙原政吉'};JINGI.go({screen:'zentai'});openPanel(JINGI.nanCall())});
  await shot(q,nm+'_1call');
  // 身内のシマは攻められない
  const fam=await q.evaluate(()=>{const S=JINGI.S;const id=Object.keys(S.shima).find(k=>S.shima[k].owner==='yamamori');const t0=S.teban;const msg=attack(id,free().map(m=>m.id));return {id,msg,same:t0===S.teban}});
  ck(/身内/.test(fam.msg)&&fam.same,'family attack '+JSON.stringify(fam));
  await q.evaluate(([id])=>{JINGI.go({screen:'shima',id});shimaPanel(SHIMA_DEF.find(d=>d.id===id))},[fam.id]);
  ck(await q.evaluate(()=>/内輪では争わない/.test(document.getElementById('panel').textContent)),'shima panel');
  await shot(q,nm+'_2family');
  // 兄弟盃
  const br=await q.evaluate(()=>{const S=JINGI.S;S.money=20000;S.teban=3;const p=S.people['広能昌三'];if(!p)return 'no 広能';p.najimi=2;const c0=JINGI.broCan(p);const ok=JINGI.broPledge('広能昌三');return {c0,ok,list:JINGI.broList().map(p=>p.name)}});
  console.log(nm,'盃',JSON.stringify(br));
  ck(br&&br.ok,'bro '+JSON.stringify(br));
  await q.evaluate(()=>{closePanel();JINGI.go({screen:'gumi'})});
  ck(await q.evaluate(()=>/兄弟分:広能昌三/.test(document.getElementById('panel').textContent)),'gumi bro');
  await shot(q,nm+'_3gumi');
  await q.evaluate(()=>showOyabun());
  ck(await q.evaluate(()=>document.querySelectorAll('#panel .hcell').length)>=6,'oyabun cells');
  await shot(q,nm+'_4oyabun');
 }
 // 自動プレイ(10年ぶんを数回)
 const q=await (await b.newContext()).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);
 for(const seed of [3,4,5]){
  const r=await q.evaluate(s=>{const r=JINGI.autoplay(122,s,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});const S=JINGI.S;
    return {date:r.date,kan:r.kan,rank:r.rank+'/'+r.of,money:r.money,mem:r.members,shima:r.shima,errs:r.errs.slice(0,2),nan:S.nan&&{done:S.nan.done,fails:S.nan.fails},rel:S.parentRel,bro:Object.keys(S.bro||{}),yamaAtk:S.log.filter(t=>/山守組の身内/.test(t)).length}},seed);
  console.log('auto',seed,JSON.stringify(r));
  ck(r.errs.length===0,'auto errs '+seed);
 }
 // 古い保存(D開始)も動く
 const r2=await q.evaluate(()=>{const r=JINGI.autoplay(60,7,false,{type:'D',who:'広能昌三'});return {errs:r.errs.slice(0,2),nanOn:JINGI.nanOn()}});
 console.log('D',JSON.stringify(r2));ck(!r2.errs.length&&!r2.nanOn,'D');
 console.log('fail',fail.length,fail.slice(0,5));
 console.log('errors',errs.length,errs.slice(0,5));
 await b.close();
})();
