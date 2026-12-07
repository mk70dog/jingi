// v38:中通りは、夜になると夜の絵に切りかわる(3サイズ)。ほかのシマは今までどおり暗くする表示
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi_new/';const F=process.env.F||'jingi_v38.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});S.y=1948;S.m=5;S.yoru=false;go({screen:'shima',id:'k_nakadori'})});await q.waitForTimeout(500);
  const day=await q.evaluate(()=>({src:document.getElementById('bg').src,cls:document.getElementById('bg').className}));
  await q.screenshot({path:'/tmp/t34_'+nm+'_day.png'});
  await q.evaluate(()=>{S.yoru=true;render()});await q.waitForTimeout(500);
  const ni=await q.evaluate(()=>({src:document.getElementById('bg').src,cls:document.getElementById('bg').className,lit:document.querySelectorAll('#layer .lit').length}));
  await q.screenshot({path:'/tmp/t34_'+nm+'_night.png'});
  console.log(nm,'昼',day.src.split('/').pop(),day.cls,'夜',ni.src.split('/').pop(),ni.cls);
  ck(/nakadori3\.jpg/.test(day.src)&&!/yoru/.test(day.cls),'昼');
  ck(/nakadori3n\.jpg/.test(ni.src)&&!/yoru/.test(ni.cls),'夜は夜の絵で暗くしない');
  // 夜の絵のないシマ(堺川)は今までどおり
  await q.evaluate(()=>{S.yoru=true;go({screen:'shima',id:'k_sakaigawa'})});await q.waitForTimeout(400);
  const sk=await q.evaluate(()=>document.getElementById('bg').className);ck(/yoru/.test(sk),'堺川は暗くする表示');
  // 夜の店も押せる
  await q.evaluate(()=>{S.yoru=true;go({screen:'shop',gid:'k_nakadori:gekijo1'})});await q.waitForTimeout(300);
 }
 const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();q.on('pageerror',e=>errs.push('auto '+e));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 for(const seed of [1,2]){const r=await q.evaluate(seed=>{const a=JINGI.autoplay(60,seed,false,{type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});return {errs:a.errs.slice(0,2),date:JINGI.S.y+'/'+JINGI.S.m}},seed);console.log('auto',seed,JSON.stringify(r));ck(r.errs.length===0,'auto')}
 console.log('fail',fail.length,fail);console.log('errors',errs.length,errs.slice(0,4));await b.close();
})();
