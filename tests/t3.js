// 自動テスト3:保存して読み込み直すと続きから遊べるか
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1133,height:744}});
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v02.html')+'');
 await p.evaluate(()=>{localStorage.clear();JINGI.newGame();for(let i=0;i<14;i++)document.getElementById('bNext').click()});
 const before=await p.evaluate(()=>document.getElementById('date').textContent+' '+document.getElementById('money').textContent);
 await p.reload();
 const after=await p.evaluate(()=>document.getElementById('date').textContent+' '+document.getElementById('money').textContent);
 console.log('before',before,'after',after,before===after?'OK':'NG','errors',errs);
 await b.close();
})();
