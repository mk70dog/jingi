// v08 版の t10(組ごとにページを読み直す・共有メモリを使わない)。25年(昭和21〜45年)の自動プレイ。始め方ごとに20回。人物の登場・組の数・終わり方
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const p=await b.newPage({viewport:{width:1133,height:744}});
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v05.html'));
 const opts=[{type:'A',gang:'hirono'},{type:'A',gang:'ueda'},{type:'A',gang:'shinkai'},
   {type:'B',parent:'yamamori'},{type:'B',parent:'doi'},{type:'B',parent:'muraoka'},{type:'B',parent:'otomo_r'},{type:'C',town:'hiro'},{type:'C',town:'kure'}];
 for(const o of opts){
  await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v08.html'));
  const r=await p.evaluate(o=>{const out=[];for(let s=1;s<=20;s++)out.push(JINGI.autoplay(320,s,false,o));return out},o);
  const bad=r.filter(x=>x.errs.length);
  console.log(JSON.stringify(o),'err',bad.length,'完',r.filter(x=>x.ended).length,'途中で終わり',r.filter(x=>x.gameover&&!x.ended).length,
    'film',Math.min(...r.map(x=>x.film)),'人物',Math.min(...r.map(x=>x.people))+'-'+Math.max(...r.map(x=>x.people)),
    '自分の組の役名',r.map(x=>x.named).join(','),'死',Math.round(r.reduce((a,x)=>a+x.dead,0)/20),'組の数',r.map(x=>x.gangs).join(','),'シマ',r.map(x=>x.shima).join(','));
  if(bad.length)console.log(bad[0].errs.slice(0,3));
 }
 // 人物が正しい年に出るか(何もしない遊び方で各作品の始まりを見る)
 const chk=await p.evaluate(()=>{const out=[];JINGI.newGame({type:'A',gang:'hirono'});
   for(let i=0;i<300&&!JINGI.S.gameover;i++){JINGI.nextMonth(true);const S=JINGI.S;if(S.m===1&&[1952,1960,1963,1966].includes(S.y))out.push(S.y+':film'+S.film+':people'+Object.keys(S.people).length)}
   return out});
 console.log('arrival',chk.join(' '));
 console.log('page errors',errs.slice(0,5));
 await b.close();
})();
