// v08:v07 の保存の引き継ぎ/組の画面の新しいボタン(建て替え・車・つけ届け・仕事・差し入れ・見舞い・祝い金)を3サイズで
const {chromium}=require('playwright');
const base='file:///home/claude/sumo/jingi/';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 // 1) v07 で30か月進めた保存を v08 で読む
 const ctx=await b.newContext({viewport:{width:1133,height:744}});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto(base+'jingi_v07.html');
 const a=await p.evaluate(()=>{localStorage.clear();JINGI.newGame({type:'A',gang:'hirono'});for(let i=0;i<30;i++)JINGI.nextMonth(true);const S=JINGI.S;return {y:S.y,m:S.m,money:S.money,shima:Object.values(S.shima).filter(s=>s.owner==='hirono').length}});
 await p.goto(base+'jingi_v08.html');
 const c=await p.evaluate(()=>{const S=JINGI.S;return {y:S.y,m:S.m,money:S.money,ver:S.ver,office:S.office,car:S.car,tsuke:S.tsuke}});
 console.log('v07→v08',JSON.stringify(a),'→',JSON.stringify(c),(a.y===c.y&&a.m===c.m&&a.money===c.money)?'同じ月・同じ資金 ok':'NG');
 // 2) 組の画面のボタン
 for(const [nm,w,h] of [['ipadmini_yoko',1133,744],['ipadmini_tate',744,1133],['phone_yoko',844,390]]){
  const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(nm+' '+e));
  await q.goto(base+'jingi_v08.html');
  await q.evaluate(()=>{localStorage.clear();JINGI.newGame({type:'B',parent:'doi'});const S=JINGI.S;S.money=200000;
    const ms=S.members.filter(m=>!m.boss);ms[0].st='服役';ms[0].heal=5;ms[1].st='けが';ms[1].heal=3;JINGI.go({screen:'gumi'})});
  const out=[];
  const click=async(txt)=>{const el=q.locator('#panel button',{hasText:txt}).first();if(!(await el.count())){out.push(txt+':なし');return}
    await el.click();out.push(txt+':ok')};
  await click('応接セットの事務所に建て替える');await click('山手の屋敷に建て替える');
  await click('オート三輪を買う');await click('黒い車を買う');
  await click(/^3,000円$/);await click('祝い金');await click('見舞い');
  await q.locator('#panel input[type=checkbox]').first().check();
  await q.locator('#panel select').nth(1).selectOption('shinogi');
  const st=await q.evaluate(()=>{const S=JINGI.S;const ms=S.members.filter(m=>!m.boss);return {office:S.office,car:S.car,tsuke:S.tsuke,rel:S.parentRel,sashi:ms[0].sashi,mimai:ms[1].mimai,jobs:S.members.map(m=>m.job||'-').join(','),money:S.money,
    over:document.getElementById('panel').scrollWidth>document.getElementById('panel').clientWidth+2,bg:document.getElementById('bg').src.split('/').pop(),
    cost:JSON.stringify(JINGI.monthlyCosts())}});
  await q.screenshot({path:'/tmp/t15_'+nm+'.png'});
  await q.evaluate(()=>JINGI.nextMonth(false));
  console.log(nm,out.join(' '),JSON.stringify(st));
 }
 console.log('errors',errs);
 await b.close();
})();
