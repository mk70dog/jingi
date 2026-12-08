const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const root='/home/claude/jingi/';let latest='{"version":"v99","file":"jingi_v99.html"}';
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/latest.json'){r.setHeader('content-type','application/json');return r.end(latest)}
 const f=u==='/jingi_v99.html'?'jingi_v75.html':u.slice(1);fs.readFile(path.join(root,f),(e,d)=>{if(e){r.statusCode=404;return r.end('no')}r.setHeader('content-type',f.endsWith('.html')?'text/html;charset=utf-8':f.endsWith('.jpg')?'image/jpeg':f.endsWith('.js')?'text/javascript':'application/octet-stream');r.end(d)})}).listen(0);
(async()=>{const base='http://localhost:'+srv.address().port+'/';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
latest='{"version":"v99","file":"jingi_v99.html"}';await p.goto(base+'jingi_v75.html');await p.waitForTimeout(400);
await p.click('text=⟳ アプリ更新');await p.waitForTimeout(2500);
const stay=!p.url().includes('u=');const txt=await p.evaluate(()=>document.getElementById('tpop').textContent);const hasBtn=/に更新する/.test(txt);
await p.click('text=に更新する');const msg=await p.evaluate(()=>document.getElementById('tpop').textContent);await p.waitForTimeout(1500);const moved=msg.includes('更新しています')&&p.url().includes('jingi_v99.html');
latest='{"version":"v1","file":"jingi_v1.html"}';await p.goto(base+'jingi_v75.html');await p.waitForTimeout(300);await p.click('text=⟳ アプリ更新');await p.waitForTimeout(1500);const same=/読みこみなおす/.test(await p.evaluate(()=>document.getElementById('tpop').textContent))&&!p.url().includes('u=');
const ok=stay&&hasBtn&&moved&&same&&!errs.length;if(!ok)fail++;console.log(w,h,stay,hasBtn,moved,same,errs.length?errs:'ok');await p.close()}
console.log('fail',fail);await b.close();srv.close()})()
