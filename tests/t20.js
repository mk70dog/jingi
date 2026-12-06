// v14:始め方 D(山守組の幹部)— 始め方の画面、手番2、上納、命令(金・身代わり)、上に顔を出す、山守と七人、のれん分け を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v14.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  const out=[];
  await q.locator('.tmi',{hasText:'一人で'}).click();
  await q.locator('.tmi',{hasText:'山守組の幹部'}).click();
  out.push('7人:'+await q.evaluate(()=>[...document.querySelectorAll('#panel button b')].map(e=>e.textContent).filter(t=>t.length===4).join('・')));
  await q.locator('#panel button',{hasText:'坂井鉄也'}).click();
  await q.screenshot({path:'/tmp/t20_'+nm+'_start.png'});
  await q.locator('#panel button',{hasText:'この始め方で始める'}).click();
  const s0=await q.evaluate(()=>{const S=JINGI.S;return {name:document.getElementById('nshima')&&S.gname.player,teban:S.teban,shin:S.d.shin,home:S.home,parent:S.parent,self:S.people['坂井鉄也'].gang===S.player,yamamoriHas:Object.values(S.people).filter(p=>p.gang==='yamamori').length}});
  out.push('始まり:'+JSON.stringify(s0));
  await q.click('#bGumi');
  out.push('組の画面:'+await q.evaluate(()=>document.getElementById('panel').textContent.match(/坂井鉄也\(.{0,60}/)?.[0]));
  // 金の命令
  await q.evaluate(()=>{const S=JINGI.S;S.money=30000;S.d.order={type:'money',amt:8000,text:'8,000円を出せ',until:S.turn+3};JINGI.go({screen:'gumi'})});
  await q.locator('#panel button',{hasText:'出す'}).click();
  out.push('金を出す:'+JSON.stringify(await q.evaluate(()=>({money:JINGI.S.money,shin:JINGI.S.d.shin,order:JINGI.S.d.order,done:JINGI.S.d.done}))));
  // 身代わり(自分が行く)
  await q.evaluate(()=>{const S=JINGI.S;S.d.order={type:'migawari',text:'身代わり',until:S.turn+3};JINGI.go({screen:'gumi'})});
  await q.locator('#panel button',{hasText:'自分が行く'}).click();
  out.push('身代わり:'+JSON.stringify(await q.evaluate(()=>({shin:JINGI.S.d.shin,boss:JINGI.S.members.find(m=>m.boss).st}))));
  // 命令の呼び出し(旬を進めると知らせ)
  await q.evaluate(()=>{const S=JINGI.S;S.d.order=null;S.d.forceOrder=true;});
  let got=false;for(let i=0;i<40&&!got;i++){await q.click('#bNext');got=await q.evaluate(()=>!!JINGI.S.d.order)}
  out.push('呼び出し:'+await q.evaluate(()=>(document.querySelector('#panel h3')||{}).textContent+' '+(JINGI.S.d.order?JINGI.S.d.order.type:'')));
  // 山守が店にいれば顔を出す
  await q.evaluate(()=>{const S=JINGI.S;S.teban=2;S.yoru=true;JINGI.computeWhere();S.where['k_sakaigawa:koryo|yoru']=['山守義雄'];S.whereTurn=S.turn;JINGI.go({screen:'shop',gid:'k_sakaigawa:koryo'})});
  const sh0=await q.evaluate(()=>JINGI.S.d.shin);
  await q.locator('#panel button',{hasText:'上に顔を出す'}).click();
  out.push('顔を出す:'+sh0+'→'+await q.evaluate(()=>JINGI.S.d.shin));
  // 山守と七人
  await q.click('#bMenu');await q.locator('#panel button',{hasText:'山守と七人'}).click();
  out.push('山守と七人:'+await q.evaluate(()=>(document.querySelector('#panel .hcell')?[...document.querySelectorAll('#panel .hcell')].map(c=>c.dataset.name+':'+c.querySelector('div').textContent.split('・')[0]):[...document.querySelectorAll('#panel tr')].slice(1).map(r=>r.children[0].textContent+':'+r.children[1].textContent)).join(' ')));
  await q.screenshot({path:'/tmp/t20_'+nm+'_hachi.png'});
  // のれん分け
  await q.evaluate(()=>{const S=JINGI.S;S.d.shin=85;S.d.me=99;S.teban=2;JINGI.go({screen:'gumi'})});
  await q.screenshot({path:'/tmp/t20_'+nm+'_gumi.png'});
  await q.locator('#panel button',{hasText:'のれん分けを願い出る'}).click();
  out.push('独立:'+JSON.stringify(await q.evaluate(()=>({goal:JINGI.S.d.goal,name:JINGI.S.gname.player,max:JINGI.tebanMax(),parent:JINGI.S.parent}))));
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
