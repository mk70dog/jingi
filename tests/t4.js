const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1133,height:744}});
 p.on('pageerror',e=>console.log('ERR',String(e)));
 await p.goto('file:///home/claude/sumo/jingi/jingi_v01.html');
 const r=await p.evaluate(()=>{localStorage.clear();JINGI.newGame();const out=[];for(let i=0;i<14;i++){document.getElementById('bNext').click();out.push(JINGI.S.turn+':'+JINGI.S.m+':'+JINGI.S.gameover)}return out.join(' ')});
 console.log(r);
 await b.close();
})();
