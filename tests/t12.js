// 上の帯(日付・資金・ボタン)が画面の絵に隠れていないか。Safari のツールバーで縦が狭いときも
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 for(const [w,h] of [[1133,744],[1133,620],[1133,560],[744,1133],[844,390]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  await p.goto('file:///home/claude/sumo/jingi/'+(process.env.F||'jingi_v07.html'));
  await p.evaluate(()=>{localStorage.clear();JINGI.newGame({type:'A',gang:'hirono'});JINGI.go({screen:'zentai'})});
  const r=await p.evaluate(()=>{const ids=['bZentai','bGumi','bNext','bMenu','date'];return ids.map(id=>{const e=document.getElementById(id);const q=e.getBoundingClientRect();const t=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);return id+':'+(t===e||e.contains(t)?'ok':'HIDDEN')}).join(' ')+' stage '+Math.round(document.getElementById('stage').getBoundingClientRect().top)});
  console.log(w+'x'+h,r);
  if(w===1133&&h===620)await p.screenshot({path:'./bar_1133x620.png'});
  await p.close();
 }
 await b.close();
})();
