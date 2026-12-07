// v34:Firebase Realtime Database(REST)で2つの画面がつながる。本物の代わりに、同じ約束ごと(PUT/GET/PATCH/DELETE)の にせサーバーを使う
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path'),http=require('http');
const src=process.env.SRC||'/home/claude/jingi/';const F=process.env.F||'jingi_v34.html';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'jg'));
for(const f of [F,'img','assets','data'])if(fs.existsSync(src+f))fs.symlinkSync(src+f,path.join(dir,f));
// にせ RTDB:/rooms/<id>.json を、木として持つ
const DB={};const log=[];let rules=true;
const fb=http.createServer((q,r)=>{
 r.setHeader('Access-Control-Allow-Origin','*');r.setHeader('Access-Control-Allow-Methods','GET,PUT,PATCH,DELETE,OPTIONS');r.setHeader('Access-Control-Allow-Headers','*');
 if(q.method==='OPTIONS'){r.statusCode=204;return r.end()}
 const m=q.url.split('?')[0].match(/^\/rooms\/([^/]+)\.json$/);if(!m){r.statusCode=404;return r.end('null')}
 log.push(q.method+' '+m[1]);
 if(!rules){r.statusCode=401;return r.end('{"error":"Permission denied"}')}
 let body='';q.on('data',d=>body+=d);q.on('end',()=>{const id=m[1];
  if(q.method==='GET'){r.setHeader('content-type','application/json');return r.end(JSON.stringify(DB[id]===undefined?null:DB[id]))}
  if(q.method==='PUT'){DB[id]=JSON.parse(body)}
  else if(q.method==='PATCH'){DB[id]=Object.assign(DB[id]||{},JSON.parse(body))}
  else if(q.method==='DELETE'){delete DB[id]}
  r.setHeader('content-type','application/json');r.end('null')})}).listen(0);
const web=http.createServer((q,r)=>{const u=q.url.split('?')[0];const p=path.join(dir,decodeURIComponent(u));
 fs.readFile(p,(e,d)=>{if(e){r.statusCode=404;return r.end('no')}r.setHeader('content-type',p.endsWith('.html')?'text/html;charset=utf-8':p.endsWith('.jpg')?'image/jpeg':p.endsWith('.json')?'application/json':'application/octet-stream');r.end(d)})}).listen(0);
(async()=>{
 const fbUrl='http://localhost:'+fb.address().port,base='http://localhost:'+web.address().port+'/';
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage','--disable-web-security']});
 const errs=[],fail=[];const ck=(c,m)=>{if(!c)fail.push(m)};
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  Object.keys(DB).forEach(k=>delete DB[k]);rules=true;
  const ctxA=await b.newContext({viewport:{width:w,height:h}}),ctxB=await b.newContext({viewport:{width:w,height:h}});
  const A=await ctxA.newPage(),B=await ctxB.newPage();
  A.on('pageerror',e=>errs.push(nm+' A '+e));B.on('pageerror',e=>errs.push(nm+' B '+e));
  for(const P of [A,B]){await P.goto(base+F);await P.evaluate(u=>localStorage.setItem('jingiFbUrl',u),fbUrl);await P.reload();
    await P.evaluate(()=>{window.__oldPoll=1})}
  // つなぎ先の表示
  await A.evaluate(()=>{window.mpTop();});
  ck(await A.evaluate(()=>/つなぎ先/.test(document.getElementById('tpop').textContent)),'つなぎ先 表示');
  await A.screenshot({path:'/tmp/t32_'+nm+'_top.png'});
  await A.click('text=部屋を作る(親)');await A.click('text=この始め方で始める');await A.waitForTimeout(800);
  const id=await A.evaluate(()=>JINGI.S.mp.id);console.log(nm,'合言葉',id,'DB',Object.keys(DB));
  ck(/^[a-z0-9]{6}$/.test(id)&&DB[id]&&DB[id].host,'room created');
  // 子:大文字で入れても加われる
  await B.evaluate(()=>{window.mpTop();});await B.fill('#mpCode',id.toUpperCase());await B.click('text=加わる(子)');await B.waitForTimeout(500);
  await B.click('text=この始め方で始める');
  await A.waitForTimeout(5500);await B.waitForTimeout(1500);
  const oa=await A.evaluate(()=>JINGI.S.mp.other&&JINGI.S.mp.other.name),ob=await B.evaluate(()=>JINGI.S.mp.other&&JINGI.S.mp.other.name);
  console.log(nm,'相手',oa,ob,'DB',DB[id]&&Object.keys(DB[id]));
  ck(oa&&ob,'other seen');
  // 旬をそろえる
  await A.evaluate(()=>{JINGI.S.evq=[];document.getElementById('bNext').click()});await A.waitForTimeout(500);
  const t1=await A.evaluate(()=>JINGI.S.turn);ck(t1===0,'A alone no advance');
  await B.evaluate(()=>{JINGI.S.evq=[];document.getElementById('bNext').click()});await A.waitForTimeout(6500);await B.waitForTimeout(500);
  const ta=await A.evaluate(()=>JINGI.S.turn),tb=await B.evaluate(()=>JINGI.S.turn);console.log(nm,'旬 A',ta,'B',tb);ck(ta===1&&tb===1,'barrier '+ta+tb);
  // 殴りこみが届く
  await A.evaluate(()=>{JINGI.S.money=20000;JINGI.S.teban=3;JINGI.MP.attack()});await A.waitForTimeout(6500);await B.waitForTimeout(1000);
  const hb=await B.evaluate(()=>JINGI.S.mp.hist.join('/'));console.log(nm,'B履歴',hb.slice(0,60));ck(/殴り/.test(hb),'attack seen');
  // ルール未公開のときの文
  rules=false;
  await B.evaluate(()=>window.mpTop());await B.waitForTimeout(100);
  const e=await A.evaluate(async u=>{try{await JINGI.MP.T.read('abcdef');return 'ok'}catch(e){return e.message}});console.log(nm,'ルール未公開:',e);ck(/ルール/.test(e),'rules msg');
  rules=true;
  const e2=await A.evaluate(async()=>{try{await JINGI.MP.T.read('zzzzzz');return 'ok'}catch(e){return e.message}});ck(/見つかりません/.test(e2),'no room msg '+e2);
  await ctxA.close();await ctxB.close();
 }
 console.log('リクエスト数',log.length,'fail',fail.length,fail.slice(0,6));console.log('errors',errs.length,errs.slice(0,4));
 await b.close();fb.close();web.close();
})();
