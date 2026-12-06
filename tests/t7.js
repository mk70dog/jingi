// 前の版(v01)の保存データを、新しい版で読み込めるか
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file:///home/claude/sumo/jingi/jingi_v01.html');
 await p.evaluate(()=>{localStorage.clear();JINGI.newGame();for(let i=0;i<7;i++)document.getElementById('bNext').click()});
 const a=await p.evaluate(()=>document.getElementById('date').textContent+' '+document.getElementById('money').textContent);
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v02.html'));
 const c=await p.evaluate(()=>document.getElementById('date').textContent+' '+document.getElementById('money').textContent);
 console.log('v01:',a,' new:',c,a===c?'OK':'NG',errs);
 await b.close();
})();
