// ===== v98:ログと画像を Claude に送る(GitHub mk70dog/jingi の reports の枝へ)=====
// トークンはこの iPad の中(localStorage)にだけ置く。ゲームのファイルや保存には入れない。
const GH={owner:'mk70dog',repo:'jingi',branch:'reports',api:'https://api.github.com'};
const GH_TOKEN_KEY='jingi_gh_token', ERRLOG_KEY='jingi_errlog';
function ghToken(){try{return localStorage.getItem(GH_TOKEN_KEY)||''}catch(e){return ''}}
function ghSetToken(t){try{if(t)localStorage.setItem(GH_TOKEN_KEY,t.trim());else localStorage.removeItem(GH_TOKEN_KEY)}catch(e){}}
// 画面で出たエラーを直近50件まで残す
function errPush(o){try{const L=JSON.parse(localStorage.getItem(ERRLOG_KEY)||'[]');L.push(Object.assign({at:new Date().toISOString(),ver:VERSION},o));localStorage.setItem(ERRLOG_KEY,JSON.stringify(L.slice(-50)))}catch(e){}}
window.addEventListener('error',e=>errPush({msg:String(e.message||e),src:(e.filename||'').split('/').pop()+':'+(e.lineno||'')+':'+(e.colno||''),stack:e.error&&e.error.stack?String(e.error.stack).slice(0,1500):''}));
window.addEventListener('unhandledrejection',e=>errPush({msg:'(promise) '+String(e.reason&&e.reason.message||e.reason),stack:e.reason&&e.reason.stack?String(e.reason.stack).slice(0,1500):''}));
function errList(){try{return JSON.parse(localStorage.getItem(ERRLOG_KEY)||'[]')}catch(e){return []}}
async function ghFetch(path,opt){
  opt=opt||{};const r=await fetch(GH.api+path,Object.assign({},opt,{headers:Object.assign({'Accept':'application/vnd.github+json','Authorization':'Bearer '+ghToken(),'X-GitHub-Api-Version':'2022-11-28'},opt.body?{'Content-Type':'application/json'}:{})}));
  let j=null;try{j=await r.json()}catch(e){}
  return {ok:r.ok,status:r.status,j};
}
// つながるか確かめる(書きこめるトークンか)
async function ghCheck(){
  if(!ghToken())return {ok:false,msg:'トークンがまだ入っていません。'};
  try{const r=await ghFetch('/repos/'+GH.owner+'/'+GH.repo);
    if(r.status===401)return {ok:false,msg:'トークンが使えません(まちがい・期限切れ)。'};
    if(!r.ok)return {ok:false,msg:'jingi が見つかりません。トークンに mk70dog/jingi が入っているか確かめてください。('+r.status+')'};
    if(r.j&&r.j.permissions&&r.j.permissions.push===false)return {ok:false,msg:'jingi に書きこめないトークンです(Contents を読み書きにしてください)。'};
    return {ok:true,msg:'Claude に送れます'};
  }catch(e){return {ok:false,msg:'つながりません。電波のある所で、もう一度ためしてください。'}}
}
function pad2(n){return String(n).padStart(2,'0')}
function stampNow(){const d=new Date();return d.getFullYear()+pad2(d.getMonth()+1)+pad2(d.getDate())+'_'+pad2(d.getHours())+pad2(d.getMinutes())+pad2(d.getSeconds())}
// 送る中身を作る(テストでも使う)
function reportFiles(comment,shot){
  const st=stampNow(),dir='reports/'+st+'_'+VERSION+'/';
  const g=S?{date:nengo(),gang:gname(P()),money:S.money,teban:S.teban,turn:S.turn,screen:view&&view.screen,gameover:!!S.gameover}:{};
  const E=errList();
  let md='# システムログ '+st+'\n\n';
  md+='- コメント:'+(comment?comment.replace(/\n/g,' / '):'(なし)')+'\n';
  md+='- 版:'+VERSION+'\n- 送った時刻:'+new Date().toLocaleString('ja-JP')+'\n';
  md+='- 画面:'+innerWidth+'×'+innerHeight+'(端末 '+screen.width+'×'+screen.height+'・'+(innerWidth>innerHeight?'横':'縦')+')\n';
  md+='- 端末:'+navigator.userAgent+'\n';
  if(S)md+='- ゲーム:'+g.date+' '+g.gang+' 所持金'+g.money+' 手番'+g.teban+' 旬'+g.turn+' 画面「'+g.screen+'」'+(g.gameover?' (終わり)':'')+'\n';
  md+='- 画面のエラー:'+E.length+'件\n- スクリーンショット:'+(shot?'あり(shot.jpg)':'なし')+'\n';
  if(E.length)md+='\n## 画面のエラー(新しい順に5件)\n\n'+E.slice(-5).reverse().map(e=>'- '+e.at+' '+e.ver+' '+e.msg+' '+(e.src||'')).join('\n')+'\n';
  const files=[{path:dir+'report.md',text:md}];
  files.push({path:dir+'log.txt',text:S?('== 記録(新しい順) ==\n'+(S.log||[]).join('\n')+'\n\n== 年表 ==\n'+(S.nenpyo||[]).join('\n')+'\n'):'(ゲームが始まっていない)\n'});
  files.push({path:dir+'errors.json',text:JSON.stringify(E,null,1)});
  if(S)files.push({path:dir+'save.json',text:JSON.stringify(S)});
  if(shot)files.push({path:dir+'shot.jpg',b64:shot});
  return {dir,files,md};
}
function b64utf8(t){return btoa(unescape(encodeURIComponent(t)))}
// 1回の送信を1つのまとまり(コミット)にする
async function ghSendFiles(files,msg){
  const base='/repos/'+GH.owner+'/'+GH.repo;
  let ref=await ghFetch(base+'/git/ref/heads/'+GH.branch);
  if(ref.status===404){const m=await ghFetch(base+'/git/ref/heads/main');if(!m.ok)throw new Error('main が読めません('+m.status+')');
    const c=await ghFetch(base+'/git/refs',{method:'POST',body:JSON.stringify({ref:'refs/heads/'+GH.branch,sha:m.j.object.sha})});if(!c.ok)throw new Error('reports の枝を作れません('+c.status+')');ref=c}
  else if(!ref.ok)throw new Error('reports の枝が読めません('+ref.status+')');
  const head=ref.j.object.sha;
  const hc=await ghFetch(base+'/git/commits/'+head);if(!hc.ok)throw new Error('記録が読めません('+hc.status+')');
  const tree=[];
  for(const f of files){const b=await ghFetch(base+'/git/blobs',{method:'POST',body:JSON.stringify(f.b64?{content:f.b64,encoding:'base64'}:{content:b64utf8(f.text),encoding:'base64'})});if(!b.ok)throw new Error('ファイルを送れません('+b.status+')');tree.push({path:f.path,mode:'100644',type:'blob',sha:b.j.sha})}
  const t=await ghFetch(base+'/git/trees',{method:'POST',body:JSON.stringify({base_tree:hc.j.tree.sha,tree})});if(!t.ok)throw new Error('まとめられません('+t.status+')');
  const c=await ghFetch(base+'/git/commits',{method:'POST',body:JSON.stringify({message:msg,tree:t.j.sha,parents:[head]})});if(!c.ok)throw new Error('記録を作れません('+c.status+')');
  const u=await ghFetch(base+'/git/refs/heads/'+GH.branch,{method:'PATCH',body:JSON.stringify({sha:c.j.sha})});if(!u.ok)throw new Error('枝を進められません('+u.status+')');
  return c.j.sha;
}
// スクリーンショット:写真から選んで、長い辺1600まで縮めて JPEG に
let SHOT=null;
function shotPick(inp){const f=inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);SHOT=c.toDataURL('image/jpeg',0.82).split(',')[1];sysLogPanel(true)};im.src=rd.result};rd.readAsDataURL(f)}
function sysLogPanel(keep){
  if(!keep){SHOT=null}
  const cm=$('slCm')?$('slCm').value:(window._slCm||'');
  topPop('<h3>🤖 システムログ → Claude</h3>'+
   '<div class="row" style="align-items:center">📷 スクリーンショット(写真から選ぶ。なくてよい) <label class="btnlike"><input id="slShot" type="file" accept="image/*" style="display:none" onchange="shotPick(this)">'+(SHOT?'選び直す':'選択')+'</label>'+(SHOT?' <span style="color:#7c7">選んだ('+Math.round(SHOT.length*0.75/1024)+'KB)</span> <button onclick="SHOT=null;sysLogPanel(true)">なし</button>':' <span style="color:#b9ab90">なし</span>')+'</div>'+
   '<div>💬 コメント(どこで・何が起きたか。なくてよい)</div><textarea id="slCm" rows="3" style="width:100%;box-sizing:border-box;font:inherit;font-size:16px;background:#1a1410;color:#f3ead8;border:1px solid #8a7350;border-radius:6px;padding:6px" placeholder="例:昭和24年10月、殴りこみのあと手番が戻らない" oninput="window._slCm=this.value">'+esc(cm)+'</textarea>'+
   '<div class="row" style="align-items:center">この iPad に残す <button onclick="sysLogCopy()">📋 コピー</button><button onclick="sysLogFile()">💾 ファイル出力</button></div>'+
   '<div class="row"><button class="main" onclick="sysLogSend()">送信'+(SHOT?'(ログと画像)':'(ログだけ)')+'</button><button onclick="ghSettings()">送る設定</button></div><div id="slMsg" style="color:#e8c27a"></div>'+
   '<div style="font-size:12px;color:#b9ab90">jingi は公開の置き場です。送ったログ・画像・コメントは、だれでも見られます。ゲームの画面だけを送ってください。</div>');
}
function sysLogText(){const R=reportFiles($('slCm')?$('slCm').value:'',null);return R.files.filter(f=>f.text&&!/save\.json$/.test(f.path)).map(f=>'#### '+f.path+'\n'+f.text).join('\n\n')}
function sysLogCopy(){const t=sysLogText();const done=()=>{$('slMsg').textContent='コピーしました。'};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>{$('slMsg').textContent='コピーできませんでした。ファイル出力を使ってください。'});else $('slMsg').textContent='コピーできませんでした。ファイル出力を使ってください。'}
function dlText(name,t,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:type||'text/plain'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function sysLogFile(){dlText('jingi_log_'+stampNow()+'.txt',sysLogText());$('slMsg').textContent='ファイルに書き出しました。'}
async function sysLogSend(){
  const msg=$('slMsg');if(!ghToken()){ghSettings('先に「送る設定」でトークンを入れてください。');return}
  const cm=$('slCm').value.trim();msg.textContent='送っています…(そのままお待ちください)';
  try{const R=reportFiles(cm,SHOT);const sha=await ghSendFiles(R.files,'システムログ '+R.dir.replace('reports/','').replace(/\/$/,'')+(cm?' '+cm.slice(0,40):''));
    window._slCm='';SHOT=null;topPop('<h3>🤖 送りました</h3><div>Claude に送りました。チャットで「ログ送った」と書いてください。</div><div style="font-size:13px;color:#b9ab90">置き場:'+esc(R.dir)+'(reports の枝・記録 '+esc(sha.slice(0,7))+')</div>')}
  catch(e){msg.textContent='送れませんでした:'+(e&&e.message||e)+'。「この iPad に残す」で残しておけます。'}
}
async function ghSettings(note){
  const t=ghToken();const mask=t?t.slice(0,11)+'····'+t.slice(-4):'';
  topPop('<h3>🤖 Claude に送る設定</h3><div id="ghSt" style="padding:6px 10px;border-radius:6px;background:#2a2118">'+(note?esc(note):(t?'たしかめています…':'トークンがまだ入っていません。'))+'</div>'+
   '<div style="margin-top:6px">トークン <span style="font-size:12px;color:#b9ab90">GitHub の Fine-grained token(mk70dog/jingi・Contents 読み書き)</span></div>'+
   '<div class="row" style="align-items:center"><input id="ghTok" type="password" value="'+esc(t)+'" autocomplete="off" style="flex:1;min-width:12em;font:inherit;font-size:16px;background:#1a1410;color:#f3ead8;border:1px solid #8a7350;border-radius:6px;padding:4px 6px"><button onclick="const i=$(\'ghTok\');i.type=i.type===\'password\'?\'text\':\'password\'">表示</button><button class="main" onclick="ghSetToken($(\'ghTok\').value);ghSettings()">保存</button></div>'+
   '<div class="row" style="align-items:center">設定の書き出し・読み込み <span style="font-size:12px;color:#b9ab90">もう1台の iPad にトークンを写すとき(ファイル)</span><button onclick="ghExport()">書き出す</button><label class="btnlike"><input type="file" accept=".json,application/json" style="display:none" onchange="ghImport(this)">読み込む</label></div>'+
   '<div class="row"><button onclick="sysLogPanel()">システムログ送信を開く</button>'+(t?'<button onclick="if(confirm(\'この iPad からトークンを消しますか?\')){ghSetToken(\'\');ghSettings()}">トークンを消す</button>':'')+'</div>'+
   '<div style="font-size:12px;color:#b9ab90">トークンはこの iPad の中にだけ保存します。書き出したファイルは、人に渡さないでください。</div>');
  if(t&&!note){const r=await ghCheck();const el=$('ghSt');if(el){el.style.background=r.ok?'#163a22':'#4a1a14';el.innerHTML=(r.ok?'✓ ':'✗ ')+esc(r.msg)+(mask?' <span style="float:right;font-size:12px;color:#b9ab90">'+esc(mask)+'</span>':'')}}
}
function ghExport(){const t=ghToken();if(!t){ghSettings('書き出すトークンがありません。');return}dlText('jingi_claude_settings.json',JSON.stringify({jingi_gh_token:t}),'application/json')}
function ghImport(inp){const f=inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const o=JSON.parse(rd.result);if(o.jingi_gh_token){ghSetToken(o.jingi_gh_token);ghSettings()}else ghSettings('ファイルにトークンがありません。')}catch(e){ghSettings('読めないファイルです。')}};rd.readAsText(f)}
