// 自動テスト2:画面3サイズで、全画面を開いて画像が出るか・はみ出しがないかを確かめる
const {chromium}=require('playwright');
const sizes=[['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]];
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 for(const [nm,w,h] of sizes){
  const p=await b.newPage({viewport:{width:w,height:h}});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  p.on('requestfailed',r=>errs.push('failed '+r.url()));
  await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v02.html')+'');
  await p.evaluate(()=>{localStorage.clear();JINGI.newGame();JINGI.render()});
  const screens=[{screen:'zentai'},{screen:'town',town:'kure'},{screen:'town',town:'hiro'},{screen:'hako'},{screen:'gumi'}];
  await p.evaluate(()=>0);
  const ids=await p.evaluate(()=>({s:JINGI.SHIMA_DEF.map(d=>d.id),b:JINGI.BLD.map(d=>d.id)}));
  ids.s.forEach(id=>screens.push({screen:'shima',id}));ids.b.forEach(id=>screens.push({screen:'bld',id}));
  let badImg=[],overflow=[];
  for(const v of screens){
   await p.evaluate(v=>JINGI.go(v),v);
   await p.waitForFunction(()=>{const i=document.getElementById('bg');return i.complete},null,{timeout:5000});
   const r=await p.evaluate(()=>{const i=document.getElementById('bg');const st=document.getElementById('stage').getBoundingClientRect();
     return {ok:i.naturalWidth>0,src:i.src.split('/').pop(),sw:st.width,sh:st.height,docW:document.documentElement.scrollWidth,docH:document.documentElement.scrollHeight}});
   if(!r.ok)badImg.push(JSON.stringify(v));
   if(r.docW>w+1||r.docH>h+1||r.sw>w+1)overflow.push(JSON.stringify(v)+' '+r.docW+'x'+r.docH);
  }
  // 代表の画面を撮る
  for(const [v,f] of [[{screen:'town',town:'kure'},'kure'],[{screen:'hako'},'hako'],[{screen:'shima',id:'k_yamiichi'},'shima'],[{screen:'gumi'},'gumi'],[{screen:'bld',id:'club'},'club']]){
   await p.evaluate(v=>JINGI.go(v),v);await p.waitForTimeout(300);
   await p.screenshot({path:'./'+nm+'_'+f+'.png'});
  }
  // 操作:月を進める・殴りこみ
  await p.evaluate(()=>{for(let i=0;i<3;i++)document.getElementById('bNext').click()});
  await p.evaluate(()=>JINGI.go({screen:'shima',id:'k_yamiichi'}));
  await p.evaluate(()=>{const y=document.querySelector('.yoji');if(y&&!document.querySelector('.atk'))y.click()});
  await p.evaluate(()=>{document.querySelectorAll('.atk').forEach(e=>e.checked=true);[...document.querySelectorAll('#panel button')].find(b=>b.textContent.startsWith('殴りこむ')).click()});
  const after=await p.evaluate(()=>document.getElementById('panel').textContent.slice(0,80));
  console.log(nm,'screens',screens.length,'badImg',badImg,'overflow',overflow,'attack:',after,'errors',errs);
  await p.close();
 }
 await b.close();
})();
