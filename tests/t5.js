// 自動テスト5:何もしない遊び方(月を進めるだけ)で、どれくらいもつか
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage();
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v02.html')+'');
 const r=await p.evaluate(()=>{const o=[];for(let s=1;s<=20;s++){const x=JINGI.autoplay(36,s,true);o.push(x.gameover?'X'+x.months:x.shima)}return o.join(',')});
 console.log('passive 3y:',r);
 await b.close();
})();
