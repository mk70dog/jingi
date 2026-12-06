// v15:新人の候補(店で話す・声をかける)、能力5つの表、内通(問いつめる)、盃をかわす、盃事、年をとる を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v15.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  await q.evaluate(()=>{JINGI.newGame({type:'A',gang:'hirono'});const S=JINGI.S;S.money=30000;S.teban=4;S.yoru=true;
    S.cands={'k_sakaigawa:izaka':{name:'試験 太郎',type:'復員兵',age:24,ude:70,dokyo:75,saikaku:30,chu:60,seen:0,until:S.turn+3}};JINGI.go({screen:'shop',gid:'k_sakaigawa:izaka'})});
  out.push('候補(はじめ):'+await q.evaluate(()=>document.getElementById('panel').textContent.match(/新人の候補:[^話]*/)?.[0]));
  await q.locator('#panel button',{hasText:'話す(手番1・2回'}).click();
  await q.locator('#panel button',{hasText:/^話す\(手番1/}).first().click();
  out.push('候補(2回話した):'+await q.evaluate(()=>document.getElementById('panel').textContent.match(/新人の候補:[^話]*/)?.[0])+' 手番'+await q.evaluate(()=>JINGI.S.teban));
  const n0=await q.evaluate(()=>JINGI.S.members.length);
  await q.locator('#panel button',{hasText:'声をかける'}).click();
  out.push('声をかける:'+await q.evaluate(()=>JINGI.S.log[0])+' 組員'+n0+'→'+await q.evaluate(()=>JINGI.S.members.length));
  // 組の画面:能力5つ、内通、盃をかわす
  await q.evaluate(()=>{const S=JINGI.S;S.teban=3;const m=S.members.find(m=>!m.boss);m.naitsu='doi';m.naitsuKnown=true;m.chu=30;JINGI.go({screen:'gumi'})});
  const g=await q.evaluate(()=>({head:[...document.querySelectorAll('#panel table.gumi th')].map(e=>e.textContent).join(','),naitsu:document.getElementById('panel').textContent.match(/[^。]*通じとる/)?.[0],over:document.getElementById('panel').scrollWidth>document.getElementById('panel').clientWidth+2}));
  out.push('組の画面:'+JSON.stringify(g));
  await q.screenshot({path:'/tmp/t21_'+nm+'_gumi.png'});
  await q.locator('#panel button',{hasText:'許す'}).click();
  out.push('許す:'+await q.evaluate(()=>{const m=JINGI.S.members.find(m=>!m.boss);return m.chu+' '+m.naitsu}));
  const c0=await q.evaluate(()=>{const id=document.getElementById('sakaSel').value;return JINGI.S.members.concat(Object.values(JINGI.S.people)).find(m=>m.id===id).chu});
  await q.locator('#panel button',{hasText:'盃をかわす('}).click();
  out.push('盃をかわす:'+c0+'→'+await q.evaluate(()=>JINGI.S.log[0]));
  // 盃事と年
  const sk=await q.evaluate(()=>{const S=JINGI.S;S.members.forEach((m,i)=>{if(!m.boss)m.teg=i*3});JINGI.mySakazuki();const a=S.members.map(m=>m.age);JINGI.yearPass();return {log:S.log[0],ranks:S.members.map(m=>m.rank).join(','),age:a[1]+'→'+S.members[1].age}});
  out.push('盃事と年:'+JSON.stringify(sk));
  // 旬を進めて候補が出る
  for(let i=0;i<6;i++)await q.click('#bNext');
  out.push('6旬後の候補:'+await q.evaluate(()=>Object.values(JINGI.S.cands||{}).map(c=>c.type).join('・')));
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
