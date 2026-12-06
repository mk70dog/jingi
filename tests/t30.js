// v33:アプリ更新ボタン(トップ・設定)・題名「呉-21」・index.html の転送を、http で3サイズ
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path'),http=require('http');
const src='/home/claude/jingi_new/';const F=process.env.F||'jingi_v33.html';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'jg'));
for(const f of [F,'index.html','img','assets','data'])if(fs.existsSync(src+f))fs.symlinkSync(src+f,path.join(dir,f));
fs.copyFileSync(src+F,path.join(dir,'jingi_v34.html'));
let latest='{"version":"v33","file":"jingi_v33.html"}';
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];
  if(u==='/latest.json'){if(latest===null){r.statusCode=404;return r.end('x')}r.setHeader('content-type','application/json');return r.end(latest)}
  const p=path.join(dir,decodeURIComponent(u==='/'?'/index.html':u));fs.readFile(p,(e,d)=>{if(e){r.statusCode=404;return r.end('no')}
    r.setHeader('content-type',p.endsWith('.html')?'text/html;charset=utf-8':p.endsWith('.json')?'application/json':p.endsWith('.jpg')?'image/jpeg':'application/octet-stream');r.end(d)})}).listen(0);
(async()=>{
 const port=srv.address().port,base='http://localhost:'+port+'/';
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  latest='{"version":"v33","file":"jingi_v33.html"}';
  await q.goto(base+F);await q.waitForTimeout(400);
  ck(await q.title()==='呉-21','title '+await q.title());
  ck(await q.evaluate(()=>document.querySelector('.tlogo').textContent)==='呉-21','logo');
  const btns=await q.evaluate(()=>[...document.querySelectorAll('.tfoot button')].map(b=>b.textContent));
  console.log(nm,'フッター',btns.join('|'));ck(btns.includes('⟳ アプリ更新'),'btn');
  await q.screenshot({path:'/tmp/t30_'+nm+'_top.png'});
  // 最新版のとき
  await q.click('text=⟳ アプリ更新');await q.waitForTimeout(300);
  ck(await q.evaluate(()=>/いちばん新しい/.test(document.getElementById('tpop').textContent)),'same msg');
  await q.waitForTimeout(1500);ck(q.url().includes('u='),'reload '+q.url());
  // 新しい版があるとき
  latest='{"version":"v34","file":"jingi_v34.html"}';
  await q.goto(base+F);await q.click('text=⚙ 設定');
  ck(await q.evaluate(()=>/アプリ更新/.test(document.getElementById('tpop').textContent)),'settings btn');
  await q.screenshot({path:'/tmp/t30_'+nm+'_settings.png'});
  await q.click('#tpop >> text=⟳ アプリ更新');await q.waitForTimeout(1800);
  ck(q.url().includes('jingi_v34.html'),'moved '+q.url());
  // つながらないとき
  latest=null;await q.goto(base+F);await q.click('text=⟳ アプリ更新');await q.waitForTimeout(500);
  ck(await q.evaluate(()=>/つながりません/.test(document.getElementById('tpop').textContent)),'offline msg');
  // index.html の転送
  latest='{"version":"v33","file":"jingi_v33.html"}';
  await q.goto(base);await q.waitForTimeout(1200);ck(q.url().includes('jingi_v33.html'),'index '+q.url());
 }
 console.log('fail',fail.length,fail.slice(0,6));console.log('errors',errs.length,errs.slice(0,3));
 await b.close();srv.close();
})();
