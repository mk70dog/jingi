// v12:シマの箱庭(店)、昼と夜、店に入る(断面図)、ネタ、話す・引き抜く、裏通り を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
const F=process.env.F||'jingi_v12.html';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 const errs=[];
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
  await q.evaluate(()=>{JINGI.newGame({type:'A',gang:'hirono'});JINGI.go({screen:'shima',id:'k_sakaigawa'})});
  const out=[];
  const spots=await q.evaluate(()=>[...document.querySelectorAll('.spot')].map(e=>e.textContent+(e.classList.contains('closed')?'[閉]':'')).join('/'));
  out.push('昼の堺川:'+spots);
  await q.screenshot({path:'/tmp/t18_'+nm+'_hiru.png'});
  await q.click('.yorubtn');
  const night=await q.evaluate(()=>({spots:[...document.querySelectorAll('.spot')].map(e=>e.textContent+(e.classList.contains('closed')?'[閉]':'')).join('/'),filter:document.getElementById('bg').classList.contains('yoru'),btn:document.querySelector('.yorubtn').textContent}));
  out.push('夜の堺川:'+JSON.stringify(night));
  // ネタと人を置いてから居酒屋に入る
  await q.evaluate(()=>{const S=JINGI.S;S.neta={'k_sakaigawa:izaka':{type:'money',amt:2000,until:S.turn+3}};JINGI.computeWhere();
    const p=Object.values(S.people).find(p=>!p.npc&&p.gang&&p.gang!==S.player&&p.st==='元気'&&!/組長|会長/.test(p.rank));p.chu=10;S.where['k_sakaigawa:izaka|yoru']=[p.name];S.whereTurn=S.turn});
  await q.screenshot({path:'/tmp/t18_'+nm+'_yoru.png'});
  const m0=await q.evaluate(()=>JINGI.S.money);
  await q.locator('.spot',{hasText:'居酒屋'}).click();
  const shop=await q.evaluate(()=>({title:document.getElementById('title').textContent,bg:document.getElementById('bg').src.split('/').pop(),txt:document.getElementById('panel').textContent.slice(0,160),money:JINGI.S.money}));
  out.push('居酒屋:'+JSON.stringify(shop)+' 資金'+m0+'→'+shop.money);
  await q.screenshot({path:'/tmp/t18_'+nm+'_shop.png'});
  const t0=await q.evaluate(()=>JINGI.S.teban);
  await q.locator('#panel button',{hasText:'話す'}).first().click();
  const t1=await q.evaluate(()=>({teban:JINGI.S.teban,msg:document.getElementById('panel').textContent.match(/と話した[^。]*。/)?.[0]}));
  out.push('話す:手番'+t0+'→'+t1.teban+' '+t1.msg);
  await q.evaluate(()=>{JINGI.S.money=50000;JINGI.render()});
  await q.locator('#panel button',{hasText:'引き抜く'}).first().click();
  const t2=await q.evaluate(()=>({teban:JINGI.S.teban,log:JINGI.S.log[0]}));
  out.push('引き抜く:'+JSON.stringify(t2));
  // 夜は床屋が閉まっている
  await q.evaluate(()=>JINGI.go({screen:'shop',gid:'k_sakaigawa:toko'}));
  out.push('夜の床屋:'+await q.evaluate(()=>document.getElementById('panel').textContent.includes('閉まっとる')));
  // 店を出る→シマ→もどる→町
  await q.evaluate(()=>JINGI.go({screen:'shop',gid:'k_sakaigawa:izaka'}));
  await q.locator('#panel button',{hasText:'店を出る'}).click();
  const back1=await q.evaluate(()=>document.getElementById('title').textContent);
  await q.click('.yoji');const yoji=await q.evaluate(()=>!!document.querySelector('#panel .atk')||document.getElementById('panel').textContent.includes('みかじめ'));
  await q.click('#back');const back2=await q.evaluate(()=>document.getElementById('title').textContent);
  out.push('もどる:'+back1+' 用事'+yoji+' → '+back2);
  // 裏通り(夜は小料理屋・クラブ・居酒屋・旅館が開く)
  await q.evaluate(()=>JINGI.go({screen:'hako'}));
  out.push('裏通り:'+await q.evaluate(()=>[...document.querySelectorAll('.spot')].map(e=>e.textContent).join('/')));
  // 旬を進めると人とネタが変わる、エラーなし
  for(let i=0;i<6;i++)await q.click('#bNext');
  out.push('6旬後 ネタ'+await q.evaluate(()=>Object.keys(JINGI.S.neta||{}).length)+' 人の出入り'+await q.evaluate(()=>Object.values(JINGI.S.where||{}).flat().length));
  console.log(nm+'\n  '+out.join('\n  '));
 }
 console.log('errors',errs);
 await b.close();
})();
