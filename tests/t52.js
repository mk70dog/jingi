const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h] of [[1024,768],[768,1024],[1366,1024]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/jingi/jingi_v58.html');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{startScreen('B');pick0.oya='広能昌三';newGame({type:'B',parent:'yamamori',oya:'広能昌三'});const l=JSON.stringify(S.log||[]);JINGI.autoplay(60,3,false,{type:'B',parent:'yamamori',oya:'矢野修司'});return l.includes('若衆として')&&l.includes('小さな看板')});
console.log(w,h,r,errs.length?errs:'ok');await p.close()}
await b.close()})()
