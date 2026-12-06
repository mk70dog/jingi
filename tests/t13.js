// v08:お金の増え方。始め方ごとに10年×20回。資金・シマ・事務所・車・途中でつぶれた数
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 const url='file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v08.html');
 const M=+(process.env.M||120);
 const opts=[{type:'A',gang:'hirono'},{type:'A',gang:'ueda'},{type:'A',gang:'shinkai'},{type:'B',parent:'doi'},{type:'B',parent:'yamamori'},{type:'B',parent:'muraoka'},{type:'C',town:'hiro'},{type:'C',town:'kure'}];
 for(const opt of opts){
  await p.goto(url);
  const line=await p.evaluate(([opt,M])=>{
   const ms=[],sh=[];let go=0,er=0;const off=[0,0,0],car=[0,0,0];
   for(let s=1;s<=20;s++){const x=JINGI.autoplay(M,s,false,opt);er+=x.errs.length;
    if(x.gameover&&!x.ended)go++;else{ms.push(x.money);sh.push(x.shima)}
    off[x.office]++;car[x.car]++}
   ms.sort((a,b)=>a-b);const k=v=>Math.round(v/1000)+'千';
   return JSON.stringify(opt)+' 資金 最小'+k(ms[0]||0)+' 中央'+k(ms[ms.length>>1]||0)+' 最大'+k(ms[ms.length-1]||0)+
     ' シマ'+Math.min(...sh)+'〜'+Math.max(...sh)+' つぶれ'+go+' エラー'+er+' 事務所[畳,応接,屋敷]'+off+' 車[なし,三輪,黒]'+car;
  },[opt,M]);
  console.log(line);
 }
 console.log('pageerror',errs.length,errs.slice(0,3));
 await b.close();
})();
