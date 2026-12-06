// 人物帳・組の画面・新しいシマを撮る。v04 の保存(大友組=otomo)からの引き継ぎ
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1133,height:744}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file:///home/claude/sumo/jingi/jingi_v04.html');
 await p.evaluate(()=>{localStorage.clear();JINGI.newGame({type:'A',gang:'otomo'});for(let i=0;i<30;i++)JINGI.nextMonth(true)});
 const a=await p.evaluate(()=>JINGI.S.y+'/'+JINGI.S.m+' '+JINGI.S.money+' '+JINGI.S.player);
 await p.goto('file:///home/claude/sumo/jingi/jingi_v05.html');
 const c=await p.evaluate(()=>JINGI.S.y+'/'+JINGI.S.m+' '+JINGI.S.money+' '+JINGI.S.player+' people '+Object.keys(JINGI.S.people).length+' gangs '+Object.keys(JINGI.S.gangs).join(','));
 console.log('v04→v05',a,'|',c);
 await p.evaluate(()=>{localStorage.clear();JINGI.newGame({type:'A',gang:'hirono'});for(let i=0;i<100;i++)JINGI.nextMonth(true);JINGI.S.gameover=false});
 await p.evaluate(()=>JINGI.showBook('yamamori'));await p.waitForTimeout(300);await p.screenshot({path:'book_yamamori.png'});
 await p.evaluate(()=>JINGI.go({screen:'gumi'}));await p.waitForTimeout(300);await p.screenshot({path:'gumi_v05.png'});
 await p.evaluate(()=>JINGI.go({screen:'shima',id:'h_keirin'}));await p.waitForTimeout(300);await p.screenshot({path:'shima_keirin.png'});
 await p.evaluate(()=>JINGI.go({screen:'town',town:'hiro'}));await p.waitForTimeout(300);await p.screenshot({path:'town_hiro_v05.png'});
 console.log('errors',errs);
 await b.close();
})();
