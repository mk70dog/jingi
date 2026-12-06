// 自動テスト8:3つの始め方(A は4つの組、B は3つの親、C は2つの町)で10年×20回
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1133,height:744}});
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v04.html'));
 const opts=[{type:'A',gang:'hirono'},{type:'A',gang:'doi'},{type:'A',gang:'otomo'},{type:'A',gang:'muraoka'},
   {type:'B',parent:'doi'},{type:'B',parent:'otomo'},{type:'B',parent:'muraoka'},{type:'C',town:'hiro'},{type:'C',town:'kure'}];
 for(const o of opts){
  const r=await p.evaluate(o=>{const out=[];for(let s=1;s<=20;s++)out.push(JINGI.autoplay(120,s,false,o));return out},o);
  const bad=r.filter(x=>x.errs.length);const go=r.filter(x=>x.gameover).length;
  const nan=r.filter(x=>!x.gurentai).length;
  const rel=r.filter(x=>x.parentRel>0).length;
  console.log(JSON.stringify(o),'err',bad.length,'gameover',go,'shima',r.map(x=>x.shima).join(','),
    o.type==='C'?'組を名乗った '+nan+'/20 名前例 '+r[0].name:'', o.type==='B'?'親と続いている '+rel+'/20':'');
  if(bad.length)console.log(bad[0].errs);
 }
 // 何もしない遊び方
 for(const o of [{type:'A',gang:'hirono'},{type:'B',parent:'doi'},{type:'C',town:'hiro'}]){
  const r=await p.evaluate(o=>{const out=[];for(let s=1;s<=20;s++)out.push(JINGI.autoplay(36,s,true,o));return out},o);
  console.log('passive 3y',JSON.stringify(o),r.map(x=>x.gameover?'X'+x.months:x.shima).join(','));
 }
 console.log('page errors',errs);
 await b.close();
})();
