// 始め方の画面を3サイズで撮る・画面から実際に選んで始められるか
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v04.html'));
  await p.evaluate(()=>{localStorage.clear()});await p.reload();
  await p.click('text=C. 愚連隊から始める');await p.click('text=呉');
  await p.screenshot({path:'./start_'+nm+'.png'});
  await p.fill('#inBoss','山中 正');await p.click('text=この始め方で始める');
  const r=await p.evaluate(()=>({p:JINGI.S.player,g:JINGI.S.gurentai,town:JINGI.S.town,boss:JINGI.S.members[0].name,bar:document.getElementById('bar').style.visibility}));
  await p.evaluate(()=>JINGI.go({screen:'gumi'}));await p.screenshot({path:'./gumiC_'+nm+'.png'});
  // B を画面から
  await p.evaluate(()=>JINGI.startScreen());await p.click('text=B. 大きな組から独立する');await p.click('text=村岡組');
  await p.fill('#inName','新井組');
  p.on('dialog',d=>d.accept());
  await p.click('text=この始め方で始める');
  const r2=await p.evaluate(()=>({p:JINGI.S.player,parent:JINGI.S.parent,name:JINGI.S.gname.player,home:JINGI.S.home}));
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth+'x'+document.documentElement.scrollHeight);
  console.log(nm,JSON.stringify(r),JSON.stringify(r2),'doc',ov,'errors',errs);
  await p.close();
 }
 await b.close();
})();
