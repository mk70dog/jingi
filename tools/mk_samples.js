const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const q=await (await b.newContext({viewport:{width:1133,height:744}})).newPage();
await q.goto('file:///home/claude/sumo/jingi/jingi_v18.html');
const css=`
.s1 .mon{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 20px/1 serif;color:#fff;border:3px double #f3ead8;box-shadow:0 0 10px #000,inset 0 0 6px rgba(0,0,0,.6)}
.s1 .fuda{margin-top:4px;background:linear-gradient(#e9d9b4,#cdb88a);color:#2a1d10;padding:1px 8px;border-radius:2px;font:bold 13px serif;border:1px solid #5a4024;box-shadow:0 2px 4px #000;white-space:nowrap}
.s1 .mine .mon{box-shadow:0 0 0 3px #e8c27a,0 0 14px #e8c27a}
.s2 .chochin{width:30px;height:42px;border-radius:45%/40%;position:relative;box-shadow:0 0 16px var(--c),0 0 4px #000;display:flex;align-items:center;justify-content:center;font:900 16px serif;color:#1a120a;background:radial-gradient(circle at 50% 40%,#fff6d8,var(--c) 70%)}
.s2 .chochin:before,.s2 .chochin:after{content:"";position:absolute;left:5px;right:5px;height:5px;background:#1a120a;border-radius:2px}
.s2 .chochin:before{top:-3px}.s2 .chochin:after{bottom:-3px}
.s2 .nm2{margin-top:5px;background:rgba(0,0,0,.75);color:#f3ead8;padding:1px 7px;border-radius:4px;font-size:13px;white-space:nowrap}
.s2 .free .chochin{background:radial-gradient(circle at 50% 40%,#ddd,#777 70%);box-shadow:0 0 4px #000}
.s3 .tag{display:flex;align-items:stretch;background:rgba(12,9,6,.88);border:1px solid #8a7350;border-radius:4px;box-shadow:0 2px 8px #000;white-space:nowrap;overflow:hidden}
.s3 .tag .bar{width:8px;background:var(--c)}
.s3 .tag .tx{padding:2px 8px 3px;line-height:1.25}
.s3 .tag .tx b{display:block;font-size:14px;color:#f3ead8}
.s3 .tag .tx span{font-size:11px;color:#b9ab90}
.s3 .tag .ic{padding:0 6px;display:flex;align-items:center;font-size:12px;color:#e8c27a;border-left:1px solid #3a3025}
.s3 .pin{width:2px;height:12px;background:#8a7350;margin:0 auto}
.s3 .pt{width:8px;height:8px;border-radius:50%;background:var(--c);margin:0 auto;box-shadow:0 0 6px #000}
`;
await q.addStyleTag({content:css});
const labels=['サンプル1 代紋と木札','サンプル2 提灯(組の色で灯る)','サンプル3 名札(組の色の帯・持ち主・人数)'];
for(const n of [1,2,3]){
 await q.evaluate(([n,lab])=>{localStorage.clear();JINGI.newGame({type:'D',who:'広能昌三'});const S=JINGI.S;S.evDone={yamiichi:1};S.yoru=true;JINGI.go({screen:'town',town:'kure'});
  const L=document.getElementById('layer');L.className='s'+n;
  
  [...L.querySelectorAll('.mk')].forEach(el=>{const nm=el.querySelector('.nm').textContent;const col=el.querySelector('.dot').style.background;
    const d=SHIMA_DEF.find(x=>x.name===nm);const o=d?S.shima[d.id].owner:null;const g=o?gname(o):'';const mine=o===S.player;
    const ch=g?g[0]:'';el.style.setProperty('--c',col);
    if(n===1)el.innerHTML='<div class="'+(mine?'mine':'')+'"><div class="mon" style="background:'+(o?col:'#555')+'">'+(ch||'空')+'</div></div><div class="fuda">'+nm+'</div>';
    if(n===2)el.innerHTML='<div class="'+(o?'':'free')+'" style="display:flex;flex-direction:column;align-items:center"><div class="chochin">'+(ch||'')+'</div><div class="nm2">'+nm+'</div></div>';
    if(n===3){const ppl=o?Math.max(2,(S.shima[d.id].mk||1)*3+((d.inc||0)%5)):0;el.innerHTML='<div class="tag"><div class="bar"></div><div class="tx"><b>'+nm+'</b><span>'+(g||'だれのシマでもない')+(mine?'(自分)':'')+'</span></div>'+(o?'<div class="ic">👤'+ppl+'</div>':'')+'</div><div class="pin"></div><div class="pt"></div>';const lx=parseFloat(el.style.left);el.style.transform=lx<10?'translate(-8%,-100%)':lx>88?'translate(-92%,-100%)':'translate(-50%,-100%)'}
  });
  document.getElementById('title').textContent=lab;document.getElementById('log').style.display='none';
 },[n,labels[n-1]]);
 await q.waitForTimeout(400);await q.screenshot({path:'mock/mark_sample'+n+'.png'});
}
await b.close()})();
