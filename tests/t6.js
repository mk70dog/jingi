// 箱庭の9つの建物を、指で押すのと同じように押して、開くか確かめる
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1133,height:744},hasTouch:true,isMobile:true});
 await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v02.html')+'');
 await p.evaluate(()=>{localStorage.clear();JINGI.newGame()});
 const B=await p.evaluate(()=>JINGI.BLD.map(b=>({id:b.id,name:b.name,r:b.r})));
 for(const bd of B){
  await p.evaluate(()=>JINGI.go({screen:'hako'}));
  const st=await p.evaluate(()=>{const r=document.getElementById('stage').getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});
  const pts=[[0.5,0.5],[0.3,0.3],[0.7,0.7],[0.2,0.8],[0.8,0.2]];
  const res=[];
  for(const [fx,fy] of pts){
   await p.evaluate(()=>JINGI.go({screen:'hako'}));
   const x=st.x+st.w*(bd.r[0]+(bd.r[2]-bd.r[0])*fx)/100, y=st.y+st.h*(bd.r[1]+(bd.r[3]-bd.r[1])*fy)/100;
   const hit=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.className||e.id||e.tagName)+':'+(e.textContent||'').slice(0,8):'none'},[x,y]);
   await p.touchscreen.tap(x,y);await p.waitForTimeout(100);
   const t=await p.evaluate(()=>document.getElementById('title').textContent);
   res.push(t+' ['+hit+']');
  }
  console.log(bd.name,'=>',res.join(' | '));
 }
 await b.close();
})();
