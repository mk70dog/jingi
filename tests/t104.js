const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h] of [[1133,744],[744,1133],[844,390]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:2});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file:///home/claude/jingi_new/jingi_v97.html');await p.waitForTimeout(300);
 await p.evaluate(()=>{localStorage.setItem('jingi_phase_seen','1');newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'加藤組',boss:'加藤'});go({screen:'zentai'});closePanel();render()});
 await p.waitForTimeout(500);
 const r={};
 const ph=await p.$('#phase');const bb=await ph.boundingBox();r.phaseH=Math.round(bb.height);r.phaseTop=Math.round(bb.y);
 const back=await p.evaluate(()=>getComputedStyle(document.getElementById('title')).top);r.titleTop=back;
 const tag=(await p.$$('.tagmk'))[3];
 // マウスを合わせると詳細
 await tag.hover();r.hoverOpen=await tag.evaluate(e=>e.classList.contains('open'));
 await p.screenshot({path:'/tmp/v97_hover_'+w+'.png'});
 await p.mouse.move(2,h-2);r.leaveClosed=await tag.evaluate(e=>!e.classList.contains('open'));
 // 指:1回目は詳細、2回目で入る
 const tg2=(await p.$$('.tagmk'))[5];const b2=await tg2.boundingBox();
 await p.touchscreen.tap(b2.x+b2.width/2,b2.y+b2.height/3);await p.waitForTimeout(150);
 r.tap1=await p.evaluate(()=>[view.screen,document.querySelectorAll('.tagmk.open').length]);console.log('t1',JSON.stringify(r.tap1));
 const b3=await (await p.$('.tagmk.open')).boundingBox();
 await p.touchscreen.tap(b3.x+b3.width/2,b3.y+b3.height/3);await p.waitForTimeout(250);
 r.tap2=await p.evaluate(()=>view.screen);
 const ok=r.phaseH<=40&&r.hoverOpen&&r.leaveClosed&&r.tap1[0]==='town'&&r.tap1[1]===1&&r.tap2!=='town'&&!errs.length;
 if(!ok)fail++;console.log(w,h,JSON.stringify(r),errs.length?errs:'ok');await ctx.close()}
console.log('fail',fail);await b.close()})()
