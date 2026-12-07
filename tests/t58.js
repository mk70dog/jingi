const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let fail=0;
for(const [w,h,hover] of [[1024,768,true],[1024,768,false]]){
const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:!hover,isMobile:!hover});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/jingi/jingi_v63.html');await p.waitForTimeout(500);
await p.evaluate(()=>{newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'山口組',boss:'山口 一'});go({screen:'town',town:'kure'})});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const t=[...document.querySelectorAll('.tagmk .tag')];return {n:t.length,op:t.map(x=>getComputedStyle(x).opacity)}});
let after=null;if(hover){const box=await p.$eval('.tagmk',e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await p.mouse.move(box[0],box[1]);await p.waitForTimeout(300);after=await p.evaluate(()=>[...document.querySelectorAll('.tagmk')].filter(e=>e.matches(':hover')).map(e=>getComputedStyle(e.querySelector('.tag')).opacity))}
const ok=hover?(r.op.every(o=>o==='0')&&after.length>0&&after.every(o=>o==='1')):r.op.every(o=>o==='1'||+o>=.5);
if(!ok||errs.length)fail++;console.log(hover?'hover':'touch',JSON.stringify(r.op.slice(0,3)),after,ok,errs.length?errs:'ok');await ctx.close()}
const p2=await b.newPage({viewport:{width:1024,height:768}});await p2.goto('file:///home/claude/jingi/jingi_v63.html');await p2.waitForTimeout(400);
await p2.evaluate(()=>{newGame({type:'B',parent:'yamamori',oya:'広能昌三',nan:true,name:'山口組',boss:'山口 一'});JINGI.autoplay(60,3,false,{type:'B',parent:'yamamori',oya:'矢野修司'})});
console.log('fail',fail);await b.close()})()
