// v46:呉の山側の絵(昼・夜)
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v47.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
 const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(''+e));q.on('requestfailed',r=>errs.push('req '+r.url()));
 await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
 await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'});go({screen:'town',town:'kure'})});await q.waitForTimeout(500);
 const g=()=>q.evaluate(()=>{const st=document.getElementById('stage').getBoundingClientRect();const bg=document.getElementById('bg');const t=[...document.querySelectorAll('.tagmk')].map(e=>{const r=e.getBoundingClientRect();return {n:e.innerText.split('\n')[0],in:r.left>=st.left-2&&r.right<=st.right+2&&r.top>=st.top-2&&r.bottom<=st.bottom+2}});return {src:bg.getAttribute('src'),yoru:bg.classList.contains('yoru'),tf:bg.style.transform,n:t.length,out:t.filter(x=>!x.in).map(x=>x.n),ok:bg.complete&&bg.naturalWidth>0}});
 let r=await g();console.log(nm,'昼',JSON.stringify(r));ck(/kure_yama_hiru/.test(r.src)&&r.ok&&!r.yoru&&r.tf==='','昼の絵 '+nm);ck(r.n>=11&&r.out.length===0,'名札 '+nm+r.out);
 await q.screenshot({path:'/tmp/t41_'+nm+'_hiru.png'});
 await q.click('.yorubtn button:nth-child(2)');await q.waitForTimeout(500);
 r=await g();console.log(nm,'夜',JSON.stringify(r));ck(/kure_yama_yoru2/.test(r.src)&&r.ok&&!r.yoru,'夜の絵 '+nm);ck(r.out.length===0,'夜の名札 '+nm);
 await q.screenshot({path:'/tmp/t41_'+nm+'_yoru.png'});
 // 絵のないシマ(吉浦)を開く
 await q.evaluate(()=>go({screen:'shima',id:'k_yoshiura'}));await q.waitForTimeout(400);
 r=await g();ck(/kure_yama_yoru2/.test(r.src)&&r.ok&&!r.yoru,'吉浦も夜の絵 '+nm);
 await q.evaluate(()=>go({screen:'town',town:'hiro'}));await q.waitForTimeout(300);
}
console.log('errors',errs.length,errs.slice(0,3),'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
