const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1133,height:744}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///home/claude/jingi/jingi_v72.html#room=abcdefghjkmnpqrstuvwxyz2');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{MP.top_();const t=document.getElementById('tpop').innerText;const v=document.getElementById('mpCode').value;return {t:/貼り付けて加わる/.test(t)&&/かんたん合言葉/.test(t)&&/つなぎ先をコピー/.test(t),v,h:MP.hashRoom()}});
console.log(JSON.stringify(r),errs.length?errs:'ok');await b.close()})()
