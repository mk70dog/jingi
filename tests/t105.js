// v98:ログと画像を Claude に送る。本物の GitHub には送らず、fetch をにせものにして、送る中身と手順を確かめる(3サイズ)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window._calls=[];const real=window.fetch;window.fetch=async(u,o)=>{u=String(u);if(!u.startsWith('https://api.github.com'))return real(u,o);
   const m=(o&&o.method)||'GET';const body=o&&o.body?JSON.parse(o.body):null;window._calls.push({m,u:u.replace('https://api.github.com',''),body,auth:o&&o.headers&&o.headers.Authorization});
   const J=(st,j)=>new Response(JSON.stringify(j),{status:st,headers:{'Content-Type':'application/json'}});
   if(/\/repos\/mk70dog\/jingi$/.test(u))return J(200,{permissions:{push:true}});
   if(/git\/ref\/heads\/reports/.test(u))return window._noBranch?(window._noBranch=false,J(404,{})):J(200,{object:{sha:'HEADSHA'}});
   if(/git\/ref\/heads\/main/.test(u))return J(200,{object:{sha:'MAINSHA'}});
   if(/git\/refs$/.test(u))return J(201,{object:{sha:'MAINSHA'}});
   if(/git\/commits\/\w+$/.test(u)&&m==='GET')return J(200,{tree:{sha:'TREE0'}});
   if(/git\/blobs/.test(u))return J(201,{sha:'B'+window._calls.length});
   if(/git\/trees/.test(u))return J(201,{sha:'TREE1'});
   if(/git\/commits$/.test(u))return J(201,{sha:'NEWCOMMIT123'});
   if(/git\/refs\/heads\/reports/.test(u))return J(200,{});
   return J(500,{})}});
 await p.goto('file:///home/claude/jingi/jingi_v98.html');await p.waitForTimeout(300);
 await p.evaluate(()=>{localStorage.clear();localStorage.setItem('jingi_phase_seen','1');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'加藤組',boss:'加藤'});go({screen:'zentai'});closePanel();render()});
 await p.waitForTimeout(300);
 const r={};
 // エラーを1つ起こして残るか
 await p.evaluate(()=>setTimeout(()=>{throw new Error('テスト用のエラー')},0));await p.waitForTimeout(100);errs.length=0;
 r.err=await p.evaluate(()=>errList().length);
 // メニュー → Claudeに送る
 await p.click('#bMenu');await p.locator('#panel button',{hasText:'Claudeに送る'}).click();await p.waitForTimeout(150);
 r.panel=await p.evaluate(()=>/システムログ/.test(document.body.innerText));
 // トークンなしで送ると設定へ
 await p.locator('button',{hasText:/^送信/}).click();await p.waitForTimeout(150);r.noTok=await p.evaluate(()=>/先に「送る設定」/.test(document.body.innerText));
 await p.fill('#ghTok','github_pat_TEST1234567890abcd');await p.locator('button',{hasText:'保存'}).click();await p.waitForTimeout(300);
 r.check=await p.evaluate(()=>document.getElementById('ghSt').textContent);
 await p.screenshot({path:'/tmp/v98_set_'+w+'.png'});
 // 写真を選ぶ
 await p.locator('button',{hasText:'システムログ送信を開く'}).click();await p.waitForTimeout(100);
 await p.setInputFiles('#slShot','/home/claude/jingi/img/'+require('fs').readdirSync('/home/claude/jingi/img').find(f=>/kure_C_yoru_m\.jpg/.test(f)));await p.waitForTimeout(800);
 r.shot=await p.evaluate(()=>SHOT?Math.round(SHOT.length*0.75/1024)+'KB':null);
 await p.fill('#slCm','昭和21年1月、テストの送信');
 await p.screenshot({path:'/tmp/v98_log_'+w+'.png'});
 await p.evaluate(()=>{window._calls=[];window._noBranch=true});
 await p.locator('button',{hasText:/^送信/}).click();await p.waitForTimeout(800);
 const C=await p.evaluate(()=>window._calls.map(c=>({m:c.m,u:c.u,n:undefined,paths:c.body&&Array.isArray(c.body.tree)?c.body.tree.map(t=>t.path.split('/').pop()):undefined,msg:c.body&&c.body.message,auth:!!c.auth})));
 r.steps=C.map(c=>c.m+' '+c.u.replace('/repos/mk70dog/jingi','')).join(' > ');
 r.files=(C.find(c=>c.paths)||{}).paths;r.msg=(C.find(c=>c.msg)||{}).msg;
 r.done=await p.evaluate(()=>/送りました/.test(document.body.innerText));
 // 中身(blob の1つ目=report.md)
 r.report=await p.evaluate(()=>{const c=window._calls.find(c=>/blobs/.test(c.u));return decodeURIComponent(escape(atob(c.body.content))).split('\n').slice(0,6).join(' | ')});
 r.tokenInSave=await p.evaluate(()=>{save();return Object.keys(localStorage).filter(k=>k!=='jingi_gh_token'&&(localStorage.getItem(k)||'').includes('github_pat')).length});
 const ok=r.err>=1&&r.panel&&r.noTok&&/送れます/.test(r.check)&&r.shot&&r.done&&r.files&&r.files.join()==='report.md,log.txt,errors.json,save.json,shot.jpg'&&/POST \/git\/refs/.test(r.steps)&&r.tokenInSave===0&&!errs.length;
 if(!ok)fail++;console.log(w,h,JSON.stringify(r,null,0),errs.length?errs:'ok');await ctx.close()}
console.log('fail',fail);await b.close()})()
