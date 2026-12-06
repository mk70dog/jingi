// v18:顔の絵(店のカード・山守と七人・山守の呼び出しと顔色・人物帳・危ない気配・出来事の表情)を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v18.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];const shot=async(q,n)=>{await q.waitForTimeout(250);await q.screenshot({path:'/tmp/t25_'+n+'.png'})};
 const imgs=q=>q.evaluate(()=>[...document.querySelectorAll('#panel img.fbox,#ev img.eface')].map(i=>i.src.split('/').pop()+(i.naturalWidth?'':'(読めない)')).join(','));
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  await q.evaluate(()=>{JINGI.newGame({type:'D',who:'広能昌三'});const S=JINGI.S;S.evDone={yamiichi:1};S.yoru=true;S.teban=2;
    const x=JINGI.allShops().find(x=>x.town==='kure'&&['izakaya','koryoriya','club'].includes(x.sh.kind));S.where={};S.whereTurn=S.turn;S.where[x.gid+'|yoru']=['山守義雄','槙原政吉','坂井鉄也'];JINGI.go({screen:'shop',gid:x.gid})});
  out.push('店のカード:'+await q.evaluate(()=>document.querySelectorAll('#panel .pcard').length)+' 絵:'+await imgs(q));
  await shot(q,nm+'_1shop');
  await q.evaluate(()=>JINGI.showHachinin());
  out.push('七人:'+await q.evaluate(()=>document.querySelectorAll('#panel .hcell').length+' 顔'+document.querySelectorAll('#panel .hcell img.fbox').length+' 影'+document.querySelectorAll('#panel .hcell svg').length));
  await shot(q,nm+'_2hachinin');
  // 呼び出し(泣き落とし)
  await q.evaluate(()=>{const S=JINGI.S;S.d.forceOrder=true;S.d.order=null;S.y=1947;JINGI.go({screen:'town',town:'kure'})});
  await q.evaluate(()=>{JINGI.S.d.forceOrder=true});await q.click('#bNext');
  out.push('呼び出し:'+await imgs(q)+' / '+await q.evaluate(()=>document.querySelector('#panel .ysay')?.textContent.slice(0,50)));
  await shot(q,nm+'_3call');
  // 顔色(しくじり=怒り)
  await q.evaluate(()=>{const S=JINGI.S;S.d.order={type:'money',amt:5000,text:'5,000円を出せ',until:S.turn+3};JINGI.dAnswer('no')});
  out.push('しくじり:'+await imgs(q));
  await shot(q,nm+'_3b_ikari');
  await q.evaluate(()=>{const S=JINGI.S;S.d.order={type:'money',amt:100,text:'100円を出せ',until:S.turn+3};S.money=9999;JINGI.dAnswer('pay')});
  out.push('こなした:'+await imgs(q));
  // 人物帳
  await q.evaluate(()=>JINGI.go({screen:'book',g:'doi'}));
  out.push('人物帳:'+await q.evaluate(()=>document.querySelectorAll('#panel .bcard').length)+' 顔'+await q.evaluate(()=>document.querySelectorAll('#panel .bcard img').length));
  await shot(q,nm+'_4book');
  // 危ない気配
  await q.evaluate(()=>{JINGI.go({screen:'town',town:'kure'});JINGI.setDanger('doi',4,'土居組の者が、仕返しをねろうとる');JINGI.render();JINGI.dangerPanel()});
  out.push('気配:'+await imgs(q));
  await shot(q,nm+'_5danger');
  // 葬儀=神妙
  await q.evaluate(()=>{const S=JINGI.S;S.y=1955;S.m=8;S.jun=0;JINGI.killNamed('坂井鉄也','t');S.evq=[];JINGI.evCheck();JINGI.render()});
  out.push('葬儀:'+await imgs(q));
  console.log(nm,'\n '+out.join('\n '));
 }
 const q=await (await b.newContext()).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);
 for(const opt of [{type:'A',gang:'hirono'},{type:'D',who:'広能昌三'},{type:'D',who:'槙原政吉'}])for(const seed of [3,4]){
  const r=await q.evaluate(([o,s])=>{const r=JINGI.autoplay(122,s,false,o);return {date:r.date,kan:r.kan,rank:r.rank+'/'+r.of,money:r.money,errs:r.errs.slice(0,2)}},[opt,seed]);
  console.log(JSON.stringify(opt),seed,JSON.stringify(r));
 }
 console.log('errors',errs.length,errs.slice(0,5));
 await b.close();
})();
