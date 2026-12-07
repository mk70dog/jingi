// v49:実在の店の名前(五月荘・福住)、第三劇場の改称と火災、開館月
const {chromium}=require('playwright');
const base=process.env.BASE||'file:///home/claude/jingi/';const F=process.env.F||'jingi_v51.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});const errs=[],fail=[];const ck=(c,m)=>{if(!c){fail.push(m);console.log('FAIL',m)}};
for(const [w,h] of [[1133,744],[1024,768],[812,375]]){
const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage();q.on('pageerror',e=>errs.push(''+e));q.on('requestfailed',r=>errs.push('req '+r.url()));
await q.goto(base+F);await q.evaluate(()=>localStorage.clear());await q.reload();
await q.evaluate(()=>{JINGI.newGame({type:'B',parent:'yamamori',nan:true,name:'新田組',boss:'新田 勝'})});
const r=await q.evaluate(()=>{const nh=JINGI.NEWHAKO;const nm=(y,m)=>{S.y=y;S.m=m;const l=JINGI.SHOPS.k_nakadori.filter(x=>!x.from||x.from<=y*12+m);return l.map(x=>x.id)};
 const out={n1:nh[0].name,n8:nh[7].name,n1note:/明治34/.test(nh[0].note),n8note:/推定/.test(nh[7].note)};
 out.a=nm(1946,2);out.b=nm(1946,3);out.c=nm(1950,6);out.d=nm(1950,7);
 const g=(y,m)=>{S.y=y;S.m=m;const l=JINGI.SHOPS.k_nakadori;return l.find(x=>x.id==='gekijo3')};
 const nn=(y,m)=>{S.y=y;S.m=m;go({screen:'town',town:'kure'});const x=(JINGI.SHOPS.k_nakadori.length,0);return 0};
 return out});
console.log(w,JSON.stringify(r));
ck(r.n1==='料亭 五月荘'&&r.n1note,'五月荘');ck(/福住/.test(r.n8)&&r.n8note,'福住');
ck(!r.a.includes('gekijo2')&&r.b.includes('gekijo2'),'第二劇場は昭和21年3月');
ck(!r.c.includes('engei')&&r.d.includes('engei'),'演芸館は昭和25年7月');
// 第三劇場の名前(shopsOfを通す)
const nm=await q.evaluate(()=>{const o=[];for(const [y,m] of [[1946,9],[1955,3],[1955,4],[1955,9]]){S.y=y;S.m=m;const t=(shopsOf('k_nakadori').find(x=>x.id==='gekijo3')||{}).name;o.push(t)}return o});
console.log(JSON.stringify(nm));
ck(nm[0]==='第三劇場'&&nm[1]==='グランド劇場'&&/全焼/.test(nm[2])&&nm[3]==='サン映画劇場','第三劇場の名前の変化');
ck(await q.evaluate(()=>{const f=(sid,id)=>JINGI.SHOPS[sid].find(x=>x.id===id);S.y=1950;S.m=1;return /みっちゃん/.test(f('h_yakeato','yatai').name)&&/中村屋/.test(f('h_nagarekawa','kissa').name)&&/飛鳥/.test(f('k_nakadori','kissa').name)&&shopsOf('k_nakadori').some(x=>x.id==='ritz')&&/アカプルコ/.test(JINGI.SHIMA_DEF.find(d=>d.id==='k_nakadori').note)&&/モーニング/.test(JINGI.SHIMA_DEF.find(d=>d.id==='h_hondori').note)}),'全部入った');
await q.screenshot({path:'/tmp/t44_'+w+'.png'});
if(w===1133){// 数年分の自動プレイ(昭和30年をまたぐ)
 const lg=await q.evaluate(()=>{try{JINGI.autoplay(120,7,false,{});}catch(e){return 'ERR '+e}return (S.log||[]).map(x=>typeof x==='string'?x:(x.t||x.txt||JSON.stringify(x))).filter(x=>/グランド劇場|サン映画/.test(x)).slice(0,4)});
 console.log('log',JSON.stringify(lg));}
}
console.log('errors',errs.length,errs.slice(0,3),'fail',fail.length);await b.close();process.exit(fail.length||errs.length?1:0)})();
