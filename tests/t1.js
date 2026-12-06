// 自動テスト1:10年分の自動プレイを20回
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1133,height:744}});
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v02.html')+'');
 const res=await p.evaluate(()=>{const out=[];for(let s=1;s<=20;s++){out.push(JINGI.autoplay(120,s))}return out});
 let bad=0,go=0,sh=[],mon=[];
 res.forEach(r=>{if(r.errs.length){bad++;console.log(r.errs)}if(r.gameover)go++;sh.push(r.shima);mon.push(r.money)});
 console.log('runs',res.length,'err runs',bad,'gameover',go);
 console.log('player shima after 10y',sh.join(','));
 console.log('money',mon.join(','));
 console.log(JSON.stringify(res[0].gangs));
 console.log('page errors',errs);
 await b.close();
})();
