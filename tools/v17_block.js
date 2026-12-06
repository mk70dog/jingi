// ===== v17:広島弁の台詞・出来事・危ない気配 =====
// 台詞はすべてこのゲームのために書いた広島弁(映画の台詞はそのまま使わない)。
// 出来事の年月は引き継ぎ資料の年表(出典つき)による。昭和30年の仮出所の月は推定。
const CHARA_IMG={'山守義雄':'c_yamamori_yoshio.jpg','槙原政吉':'c_makihara_masakichi.jpg','土居清':'c_doi_kiyoshi.jpg','新開宇市':'c_shinkai_uichi.jpg','大久保憲一':'c_okubo_kenichi.jpg','矢野修司':'c_yano_shuji.jpg'};
const KUCHI={
 '山守義雄':['わしゃあ、あんたらのためを思うて言うとるんで。','金の話は、あとでゆっくりしようや。のう。','わしが頭を下げとるんじゃけえ、聞いてくれんかいのう。','若いもんが勝手をしよって、わしゃ知らんかったんよ。'],
 '坂井鉄也':['組のことは、わしが仕切る。文句があるなら言うてみい。','親分の顔を立てるのも、もう限りがあるで。','腕のない者に、ついてくる若い衆はおらん。'],
 '広能昌三':['わしは、筋の通らん話には乗れん。','義理だけは、欠いたらいけんのじゃ。','つとめに行け言うなら、行くわい。'],
 '矢野修司':['なめられたら、しまいじゃけえのう。','わしゃ、逃げも隠れもせんで。'],
 '神原精一':['風向きが変わったら、乗りかえるのが利口いうもんよ。','わしは、勝つ方につくだけじゃ。'],
 '槙原政吉':['ま、まあ、落ち着きんさいや。','わしゃ、親分に言われたとおりにしよるだけで。','あぶない橋は、わたらんのが一番よ。'],
 '山方新一':['兄貴には、ようしてもろうとる。','静かに暮らせりゃ、それでええんじゃがのう。'],
 '新開宇市':['坂井のやり方にゃ、ついていけん。','わしの舎弟に手を出したら、ただじゃおかんで。'],
 '土居清':['呉の町は、昔からわしらが守ってきたんじゃ。','新しい組が、でかい顔をしよるのう。'],
 '若杉寛':['盃を交わした以上、兄弟の敵はわしの敵じゃ。','わしゃ、口より先に手が出るけえのう。'],
 '大久保憲一':['もめごとは、酒の席で収めるもんよ。','わしの顔に免じて、ここは引いてくれんか。'],
 '上田透':['いかさまをやられて、黙っとれるかい。'],
 '有田俊雄':['兄貴の言うことしか、聞かんけえの。'],
 '村岡常夫':['広島の町は、話し合いで分けりゃええ。','わしの組を、ようも甘う見てくれたのう。'],
 '松永弘':['若いのを抑えるのも、わしの仕事よ。'],
 '山中正治':['わしは、親分のためなら何でもやる。','つまらん男で終わりとうないんじゃ。'],
 '大友勝利':['金も女も、取ったもんの勝ちじゃろうが。','わしらテキ屋をなめたら、えらい目にあうで。'],
};
function kuchi(name,k){const L=KUCHI[name];if(!L)return null;return L[(k!=null?k:hash(name+'|'+(S?S.turn:0)))%L.length]}
const SIL='<svg class="esil" viewBox="0 0 56 56"><rect width="56" height="56" rx="6" fill="#3a2e22"/><circle cx="28" cy="21" r="10" fill="#0d0a07"/><path d="M7 56c2-14 10-20 21-20s19 6 21 20z" fill="#0d0a07"/></svg>';
function face(name){return CHARA_IMG[name]?'<img class="eface" src="'+IMG(CHARA_IMG[name])+'" alt="">':SIL}
function evLine(who,text){
  if(!who)return '<div class="eline enar">'+esc(text)+'</div>';
  return '<div class="eline"><div class="ewho">'+face(who)+'<span>'+esc(who.length>4?who.slice(0,4):who)+'</span></div><div class="etext"><b>'+esc(who)+'</b>「'+esc(text)+'」</div></div>';
}
// 小さな道具
function alivePerson(n){const p=S.people[n];return p&&p.st!=='死亡'&&p.st!=='堅気'?p:null}
function underYama(){return P()!=='yamamori'&&((S.parent==='yamamori'&&parentOK())||dActive())}
function isYamaSelf(){return P()==='yamamori'}
function oneMember(){const c=free().filter(m=>!m.boss&&!m.self);return c.length?c.sort((a,b)=>b.ude-a.ude)[0]:null}
function setTruce(g,n){if(!g||!S.gangs[g])return;if(!S.truce)S.truce={};S.truce[g]=S.turn+n;if(S.danger&&S.danger.by===g)S.danger=null}
function inTruce(g){return S.truce&&S.truce[g]>=S.turn}
function killNamed(n,msg){
  const p=S.people[n];if(!p||p.st==='死亡')return false;
  if(p.self){const b=S.members.find(m=>m.boss);if(b)b.st='死亡';p.st='死亡';addLog(msg);S.gameover=true;addLog(gname(P())+'は親分を失った。');return true}
  p.st='死亡';p.post=null;if(S.d&&S.d.tegara)delete S.d.tegara[n];addLog(msg);return true;
}
// ===== 危ない気配・身を隠す・待ち伏せ =====
function dangerOn(){return S&&S.danger&&S.danger.until>=S.turn?S.danger:null}
function setDanger(by,n,why){
  if(!S||!by||by===P())return;if(by!=='fate'&&(!S.gangs[by]||inTruce(by)))return;
  const old=dangerOn();if(old&&old.by==='fate'&&by!=='fate')return;
  S.danger={by,until:S.turn+(n||4),why:why||'だれかに付けねらわれとる'};
  addLog('危ない気配:'+S.danger.why+'。');
}
function hidden(){return S.hide&&S.hide>=S.turn}
function dangerWho(dg){return dg.by==='fate'?'だれか分からん者':gname(dg.by)}
function doHide(){if(!dangerOn()||hidden()||!useTeban())return null;S.hide=S.turn+2;const m='親分は身を隠した。次の2旬は、ねらわれにくい。';addLog(m);save();if(!AUTO)render();return m}
function doMachibuse(){
  const dg=dangerOn();if(!dg)return null;
  const team=free().filter(m=>!m.boss&&!m.self).sort((a,b)=>b.ude-a.ude).slice(0,3);
  if(!team.length||!useTeban())return null;
  const atk=team.reduce((a,m)=>a+m.ude+(m.dokyo||50)*0.3,0)*(0.6+rnd()*0.8);
  const g=dg.by,dv=(g==='fate'?70:(S.gangs[g]?gangPow(g)*0.35:30))*(0.6+rnd()*0.8);
  let msg;
  if(atk>dv){
    S.danger=null;if(g==='fate')S.fateCool=S.turn+9;
    if(S.gangs[g]){S.gangs[g].pow=Math.max(0,S.gangs[g].pow-ri(10,20));hurtNamed(g,0.5)}
    team.forEach(m=>{m.teg=(m.teg||0)+1;m.dokyo=Math.min(99,(m.dokyo||50)+1)});
    addKan(P(),3,'待ち伏せで返り討ちにした');
    msg='待ち伏せが当たった。'+team.map(m=>m.name).join('、')+'が、ねらいに来た'+dangerWho(dg)+'の者を返り討ちにした。';
    if(rnd()<0.2){const m=pick(team);m.st='服役';m.heal=ri(3,8);m.post=null;msg+=' '+m.name+'が警察に挙げられた。'}
  }else{
    const m=pick(team);m.st='けが';m.heal=ri(1,3);dg.until+=2;
    msg='待ち伏せは空振りじゃった。'+m.name+'がけがをした。気配は消えん。';
  }
  addLog(msg);save();if(!AUTO)render();return msg;
}
function dangerJun(){
  const dg=dangerOn();if(!dg||dg.by==='fate'||hidden())return;
  if(rnd()>0.2)return;
  const boss=S.members.find(m=>m.boss);
  const ps=alive().filter(m=>m.st==='元気'&&!m.boss);
  const t=(boss&&boss.st==='元気'&&(rnd()<0.4||!ps.length))?boss:pick(ps);
  if(!t)return;
  if(S.home&&S.shima[S.home]&&S.shima[S.home].guard===S.turn-1){addLog(dangerWho(dg)+'の者がねらいに来たが、守りが固うて手を出せなんだ。');S.danger=null;return}
  if(t.boss){t.st='けが';t.heal=ri(1,3);addLog('親分の'+t.name+'が、'+dangerWho(dg)+'の者に襲われてけがをした。')}
  else if(rnd()<0.2){t.st='死亡';t.post=null;addKan(P(),KAN.dead,t.name+'が死んだ');addLog(t.name+'が、'+dangerWho(dg)+'の者に襲われて命を落とした。')}
  else{t.st='けが';t.heal=ri(1,3);t.post=null;addLog(t.name+'が、'+dangerWho(dg)+'の者に襲われてけがをした。')}
  S.danger=null;
}
function dangerPanel(){
  const dg=dangerOn();if(!dg){closePanel();render();return}
  const team=free().filter(m=>!m.boss&&!m.self).sort((a,b)=>b.ude-a.ude).slice(0,3);
  let h='<h3 style="color:#e07060">危ない気配</h3><div>'+esc(dg.why)+'。('+esc(dangerWho(dg))+'・あと'+(dg.until-S.turn+1)+'旬)</div>';
  if(hidden())h+='<div style="color:#e8c27a">親分は身を隠しとる(あと'+(S.hide-S.turn+1)+'旬)。</div>';
  if(view.dMsg)h+='<div style="color:#e8c27a">'+esc(view.dMsg)+'</div>';
  h+='<div class="row"><button '+(S.teban<=0||hidden()?'disabled ':'')+'onclick="view.dMsg=doHide();dangerPanel()">身を隠す(手番1・2旬)</button>'+
    '<button '+(S.teban<=0||!team.length?'disabled ':'')+'onclick="view.dMsg=doMachibuse();dangerPanel()">待ち伏せする(手番1・'+(team.length?esc(team.map(m=>m.name).join('、')):'出せる者がおらん')+')</button></div>';
  h+='<div style="font-size:13px;color:#b9ab90">気配があるあいだは、親分や組員が襲われることがある。シマの守りを固めた旬も、ねらわれにくい。</div>';
  openPanel(h);
}
// ===== 出来事 =====
// lines():[[話す人,台詞]](話す人が空ならナレーション)/ch():[{t,f}] f は結果の文を返す
const EVENTS=[
 {id:'yamiichi',y:1946,m:3,j:0,img:'ev01.jpg',title:'闇市のいざこざ',
  lines:()=>[['','昭和21年の春。呉の駅前の闇市で、復員してきた男たちと、闇市を仕切る者たちがにらみ合うとる。'],['町の者','あんたら、なんとかしてくれんかいのう。このままじゃ、店が出せんけえ。']],
  ch:()=>[
   {t:'割って入って収める',f:()=>{addKan(P(),3,'闇市のいざこざを収めた');S.heatAdd=(S.heatAdd||0)+2;const m=oneMember();let r='あんたらが間に入って、その場は収まった。町の者の見る目が変わった。';if(m&&rnd()<0.3){m.st='けが';m.heal=1;r+=' '+m.name+'がかすり傷を負うた。'}return r}},
   {t:'金を握らせて収める(1,000円)',ok:()=>S.money>=1000,f:()=>{S.money-=1000;addKan(P(),1,'闇市のもめごとを金で収めた');return '金で話をつけた。もめごとは静かに収まった。'}},
   {t:'見て見ぬふりをする',f:()=>{const o=S.shima.k_yamiichi&&S.shima.k_yamiichi.owner;if(o&&S.gangs[o])S.gangs[o].pow+=5;return 'もめごとは大きゅうなり、闇市を仕切る者たちが幅を利かせはじめた。'}}]},
 {id:'kyodai',y:1948,m:8,j:0,img:'ev05.jpg',title:'兄弟盃',
  cond:()=>alivePerson('若杉寛')&&S.people['若杉寛'].gang==='doi'&&S.gangs.doi&&P()!=='doi'&&!S.gurentai,
  lines:()=>[['','土居組の若頭・若杉が、ひそかに会いたいと言うてきた。'],['若杉寛','土居の親分のやり方にゃ、もうついていけん。あんたとなら、兄弟になってもええ思うとる。']],
  ch:()=>[
   {t:'盃を交わす(若杉が一家に加わる)',f:()=>{const p=S.people['若杉寛'];p.gang=P();p.rank='幹部';p.chu=80;p.post=null;if(S.gangs.doi)S.gangs.doi.pow=Math.max(0,S.gangs.doi.pow-10);addKan(P(),3,'若杉と兄弟盃');addShin(5,'土居組を割った');setDanger('doi',4,'土居組の者が、若杉の行き先をかぎ回っとる');return '神棚の前で盃を交わした。若杉が一家に加わった。土居組は面子をつぶされた。'}},
   {t:'断る',f:()=>'若杉は黙ってうなずき、帰っていった。'}]},
 {id:'tobaku',y:1949,m:4,j:0,img:'ev02.jpg',title:'賭場のもめごと',
  lines:()=>[['','昭和24年。呉の賭場で、上田が「いかさまじゃ」と騒ぎだした。上田は、呉の長老・大久保の遠縁にあたる。'],['上田透','いかさまをやられて、黙っとれるかい。'],['','賭場には、あんたの若い衆もおる。']],
  ch:()=>[
   {t:'叩き出す',f:()=>{S.evFlag.tobaku='kick';addKan(P(),2,'賭場で難癖を叩き出した');setDanger('ueda',4,'上田組の者が、仕返しをねろうとる');return '上田を賭場から叩き出した。上田は、大久保に泣きついたらしい。'}},
   {t:'頭を下げて帰ってもらう(500円)',ok:()=>S.money>=500,f:()=>{S.money-=500;S.evFlag.tobaku='bow';return '上田はぶつくさ言いながら、包みを受け取って帰った。'}},
   {t:'大久保に話を持っていく',f:()=>{S.evFlag.tobaku='okubo';return '大久保のところへ若い衆を走らせた。'}}]},
 {id:'chusai',y:1949,m:5,j:0,img:'ev03.jpg',title:'料亭での仲裁',
  cond:()=>S.evFlag.tobaku==='kick'||S.evFlag.tobaku==='okubo',
  lines:()=>[['','大久保が、料亭の奥座敷に両方を呼んだ。'],['大久保憲一','わしの顔に免じて、ここは手打ちにしてくれんか。'],['大久保憲一','もめごとは、酒の席で収めるもんよ。']],
  ch:()=>[
   {t:'手打ちにする(祝儀1,000円)',ok:()=>S.money>=1000,f:()=>{S.money-=1000;addKan(P(),2+(S.evFlag.tobaku==='okubo'?2:0),'大久保の仲裁で手打ち');setTruce('ueda',9);setTruce('doi',6);return '盃を交わして手打ちにした。しばらく上田組と土居組は手を出してこん。'}},
   {t:'席を立つ',f:()=>{addKan(P(),3,'仲裁の席を蹴った');setDanger('doi',6,'土居組が、面子をつぶされたと息まいとる');return '席を立った。大久保は顔をくもらせた。土居組の目が、こっちに向いた。'}}]},
 {id:'doi',y:1949,m:10,j:1,img:'ev04.jpg',title:'土居組長がねらわれる夜',
  cond:()=>alivePerson('土居清')&&S.gangs.doi&&P()!=='doi'&&!S.people['土居清'].self,
  lines:()=>underYama()?[['','昭和24年10月。山守に呼ばれた。'],['山守義雄','わしの口からは言えんがのう……土居がおったら、呉はいつまでも落ち着かんのよ。あんたなら、分かってくれるじゃろ。']]
   :isYamaSelf()?[['','昭和24年10月。'],['若い衆','親分、土居をやるなら今ですで。']]
   :[['','昭和24年10月。呉の町に、土居組長がねらわれとるいう噂が流れた。'],['町の者','山守組の若いのが、土居の屋敷のまわりをうろうろしよるで。']],
  ch:()=>(underYama()||isYamaSelf()?[
   {t:'引き受ける(若い衆をひとり出す)',ok:()=>!!oneMember(),f:()=>{const m=oneMember();m.st='服役';m.heal=18;m.post=null;m.teg=(m.teg||0)+5;m.chu=Math.min(100,m.chu+10);killNamed('土居清','土居組の土居清が、屋敷の門の前で倒れた。');if(S.gangs.doi)S.gangs.doi.pow=Math.max(0,S.gangs.doi.pow-40);addKan(P(),8,'土居組長を倒した');addShin(20,'土居を倒した');setDanger('doi',6,'土居組の残りの者が、仕返しをねろうとる');return '夜の門の前で、ことは終わった。'+m.name+'は自首して、長いつとめに出た。'}},
   {t:'断る',f:()=>{addShin(-15,'土居の件を断った');if(rnd()<0.6){killNamed('土居清','土居組の土居清が、屋敷の門の前で倒れた。');if(S.gangs.doi)S.gangs.doi.pow=Math.max(0,S.gangs.doi.pow-30);return '断った。じゃが数日後、土居は別の者に倒された。山守の機嫌は悪い。'}return '断った。山守は黙って、それきり何も言わなんだ。'}}]
   :[
   {t:'土居に知らせる',f:()=>{setTruce('doi',9);addKan(P(),2,'土居に危険を知らせた');if(rnd()<0.5){S.people['土居清'].st='けが';S.people['土居清'].heal=3;return '知らせが間に合うた。土居は命びろいし、恩に着ると言うてきた。'}killNamed('土居清','土居組の土居清が、屋敷の門の前で倒れた。');if(S.gangs.doi)S.gangs.doi.pow=Math.max(0,S.gangs.doi.pow-30);return '知らせは間に合わなんだ。じゃが土居組は、あんたの義理を忘れんじゃろう。'}},
   {t:'黙って見とく',f:()=>{if(rnd()<0.7){killNamed('土居清','土居組の土居清が、屋敷の門の前で倒れた。');if(S.gangs.doi)S.gangs.doi.pow=Math.max(0,S.gangs.doi.pow-30);return '土居は倒れた。呉の勢力図が変わりはじめる。'}return '噂だけで終わった。土居は用心して、屋敷にこもった。'}}])},
 {id:'hiro',y:1950,m:2,j:0,img:'b_teki_hiro.jpg',plain:true,title:'広島の争い',
  cond:()=>townOn('hiro')&&S.gangs.muraoka&&S.gangs.otomo&&P()!=='muraoka'&&P()!=='otomo',
  lines:()=>[['','昭和25年。広島では、村岡組と大友組が駅前の縄張りをめぐって、にらみ合うとる。'],['大友勝利','わしらテキ屋をなめたら、えらい目にあうで。'],['村岡常夫','広島の町は、話し合いで分けりゃええ。']],
  ch:()=>[
   {t:'村岡組と手を組む',f:()=>{setTruce('muraoka',12);setDanger('otomo',4,'大友組の若いのが、うろつきはじめた');return '村岡組と話がついた。大友組はおもしろうない顔をしとる。'}},
   {t:'大友組と手を組む',f:()=>{setTruce('otomo',12);setDanger('muraoka',4,'村岡組の者が、こっちの動きを見張っとる');return '大友組と手を組んだ。村岡組の目が、こっちに向いた。'}},
   {t:'どっちにもつかん',f:()=>'どっちにもつかず、ようすを見ることにした。'}]},
 {id:'uchiwa',y:1951,m:6,j:0,img:'ev06.jpg',title:'山守組の内輪もめ',
  cond:()=>!!(alivePerson('坂井鉄也')&&alivePerson('新開宇市')&&(S.gangs.yamamori||isYamaSelf())),
  lines:()=>[['','昭和26年。呉一の組になった山守組の中で、坂井の一派と新開の一派がぶつかりはじめた。'],['坂井鉄也','組のことは、わしが仕切る。文句があるなら言うてみい。'],['新開宇市','坂井のやり方にゃ、ついていけん。'],['山守義雄','まあまあ、仲ようせえや。のう。']],
  ch:()=>{const me=dSelf();const L=[];
   if(me!=='坂井鉄也')L.push({t:'坂井につく',f:()=>{S.evFlag.side='sakai';if(dActive())S.d.me+=3;addKan(P(),2,'内輪もめで坂井についた');if(S.people['坂井鉄也'])S.people['坂井鉄也'].najimi=(S.people['坂井鉄也'].najimi||0)+1;if(S.gangs.shinkai)setDanger('shinkai',4,'新開の舎弟たちが、こっちをにらんどる');return '坂井についた。坂井の一派の勢いが増した。'}});
   if(me!=='新開宇市')L.push({t:'新開につく',f:()=>{S.evFlag.side='shinkai';['新開宇市','有田俊雄'].forEach(n=>{const p=S.people[n];if(p)p.najimi=(p.najimi||0)+2});addKan(P(),2,'内輪もめで新開についた');return '新開についた。坂井の目つきが変わった。'}});
   L.push({t:'どっちにもつかん',f:()=>{S.evFlag.side='none';addShin(3,'内輪もめに口を出さなんだ');return '黙って座っとった。山守は満足そうに、うなずいた。'}});return L}},
 {id:'keirin',y:1952,m:12,j:1,img:'ev07.jpg',title:'広島競輪場の人ごみ',
  cond:()=>townOn('hiro'),
  lines:()=>[['','昭和27年12月。宇品にできたばかりの競輪場は、開場の日から人でいっぱいじゃ。村岡組が、競輪場の仕切りを独り占めにしたらしい。'],['大友勝利','競輪場を村岡だけのもんにさせてたまるかい。'],['','人ごみの中で、村岡組と大友組の若い衆がにらみ合うとる。']],
  ch:()=>[
   {t:'村岡組につく(競輪の上がりを分けてもらう)',ok:()=>!!S.gangs.muraoka&&P()!=='muraoka',f:()=>{S.evFlag.keirin='muraoka';setTruce('muraoka',9);setDanger('otomo',4,'大友組が、競輪場の件で根に持っとる');return '村岡組と話がついた。月々、競輪の上がりの一部が入る(村岡組があるあいだ)。'}},
   {t:'大友組につく',ok:()=>!!S.gangs.otomo&&P()!=='otomo',f:()=>{S.evFlag.keirin='otomo';addKan(P(),3,'競輪場で大友組についた');setTruce('otomo',9);setDanger('muraoka',4,'村岡組が、競輪場のまわりで目を光らせとる');return '大友組と並んで立った。村岡組はあからさまに、こっちをにらんだ。'}},
   {t:'間に入る',f:()=>{if(rnd()<0.5){addKan(P(),5,'競輪場のにらみ合いを収めた');setTruce('muraoka',6);setTruce('otomo',6);return '間に入って、その場は収まった。広島でも名が知られた。'}const m=oneMember();if(m){m.st='けが';m.heal=ri(1,2)}setDanger(S.gangs.otomo?'otomo':'muraoka',4,'競輪場の件で、恨みを買うた');return '間に入ったが、もみ合いになった。'+(m?m.name+'がけがをした。':'')}}]},
 {id:'arita',y:1954,m:12,j:0,img:'b_jimusho1.jpg',plain:true,title:'有田がつかまる',
  cond:()=>alivePerson('新開宇市')&&S.people['新開宇市'].st!=='服役',
  lines:()=>[['','昭和29年12月。新開の舎弟・有田が、呉を逃げだそうとして警察につかまった。'],['','新開の身のまわりが、急にきな臭うなった。']].concat(dSelf()==='新開宇市'?[['有田俊雄','兄貴、すまん……気をつけてつかあさい。']]:[['新開宇市','わしの舎弟に手を出したら、ただじゃおかんで。']]),
  ch:()=>dSelf()==='新開宇市'?[
   {t:'身を隠す(しばらくねらわれにくい)',f:()=>{S.hide=S.turn+6;S.fateCool=S.turn+6;return '親分は、しばらく表に出んことにした。'}},
   {t:'気にせん',f:()=>{setDanger('fate',4,'駅のあたりで、見なれん男たちを見かけた');return '気にせず、いつもどおりにすごすことにした。'}}]
   :[
   {t:'新開に知らせる',f:()=>{S.fateGuard=S.fateGuard||{};S.fateGuard['新開宇市']=S.turn+18;addKan(P(),1,'新開に危険を知らせた');if(S.evFlag.side==='sakai'&&dActive())S.d.me=Math.max(0,S.d.me-2);const p=S.people['新開宇市'];if(p)p.najimi=(p.najimi||0)+1;return '新開に知らせた。新開は、しばらく駅に近づかんことにしたらしい。'}},
   {t:'黙っとく',f:()=>{if(rnd()<0.7&&dSelf()!=='新開宇市'){killNamed('新開宇市','新開宇市が、駅で駅員に化けた男たちに刺された。');return '数日後、新開は駅で刺された。'}return '何も言わなんだ。新開は、運よく何ごともなかった。'}}]},
 {id:'eki',y:1955,m:6,j:0,img:'ev08.jpg',title:'夜の駅',
  cond:()=>!!(alivePerson('坂井鉄也')&&alivePerson('山守義雄')),
  lines:()=>dSelf()==='坂井鉄也'?[['','昭和30年。夜の呉の駅に、つとめを終えた男が降りた。'],['','山守が、あんたを消そうとしとるいう噂が流れてきた。']]
   :[['','昭和30年。恩赦の減刑もあって、つとめに行っとった男が仮出所した。夜の呉の駅に降りると、山守の使いが待っとった。'],['山守義雄','坂井がのう、わしの言うことを聞かんようになってしもうた。……あんたなら、分かるじゃろ。']],
  ch:()=>dSelf()==='坂井鉄也'?[
   {t:'身を隠す(6旬)',f:()=>{S.hide=S.turn+6;S.fateCool=S.turn+9;return 'しばらく、子分の家を転々とすることにした。'}},
   {t:'気にせん',f:()=>{setDanger('fate',6,'山守の使いが、あんたの行き先を聞きまわっとる');return '噂は噂じゃ、と笑いとばした。'}}]
   :isYamaSelf()?[
   {t:'坂井を何とかさせる(若い衆をひとり出す)',ok:()=>!!oneMember(),f:()=>{const m=oneMember();if(rnd()<0.5){m.st='服役';m.heal=24;m.post=null;killNamed('坂井鉄也','坂井鉄也が、子どもへの土産を買うとるところを射たれた。');addKan(P(),5,'坂井を消した');return '坂井は倒れた。'+m.name+'は長いつとめに出た。'}m.st='けが';m.heal=2;return '仕損じた。坂井は、ますます用心するようになった。'}},
   {t:'放っておく',f:()=>'坂井のことは、しばらく放っておくことにした。'}]
   :[
   {t:'引き受ける',ok:()=>!!oneMember(),f:()=>{const m=oneMember();if(rnd()<0.5){m.st='服役';m.heal=24;m.post=null;killNamed('坂井鉄也','坂井鉄也が、子どもへの土産を買うとるところを射たれた。');addKan(P(),6,'坂井を倒した');addShin(15,'坂井の件を引き受けた');return '坂井は倒れた。'+m.name+'は長いつとめに出た。山守は、ほっとした顔をしとる。'}m.st='けが';m.heal=ri(1,3);setDanger('fate',6,'坂井の子分たちが、こっちを探しとる');return '仕損じた。'+m.name+'がけがをした。坂井の子分たちが動きだした。'}},
   {t:'断る',f:()=>{addShin(-10,'坂井の件を断った');return '断った。山守は「そうか」とだけ言うた。'}},
   {t:'坂井に知らせる',f:()=>{const p=S.people['坂井鉄也'];p.najimi=(p.najimi||0)+3;addKan(P(),2,'坂井に知らせた');if(dActive()&&rnd()<0.3){addShin(-20,'山守にもれた');return '坂井に知らせた。じゃが、話は山守にもれた。'}return '坂井に知らせた。坂井は黙って、あんたの肩をたたいた。'}}]},
 {id:'soshiki',img:'ev09.jpg',fallback:'b_jimusho2.jpg',title:'葬儀の祭壇',
  cond:()=>S.evFlag.sakaiDead&&S.y>=1950&&dSelf()!=='坂井鉄也',
  lines:()=>[['','坂井の葬儀が、山守組の座敷でしめやかに行われた。祭壇の前には、山守が神妙な顔で座っとる。'],['山守義雄','ええ男じゃったのに……惜しいことをしたのう。'],['','線香の煙の向こうで、だれも口をきかん。']],
  ch:()=>[
   {t:'静かに手を合わせる',f:()=>{addKan(P(),1,'坂井の葬儀に出た');addShin(3,'葬儀で山守を立てた');return '静かに手を合わせて、座敷を出た。'}},
   {t:'山守に背を向けて出ていく',f:()=>{
     if(dActive()){S.d.goal='独立';S.parentRel=100;S.gname.player=S.d.who.slice(0,2)+'組';addKan(P(),10,'葬儀で山守に背を向けた');return '祭壇に一礼し、山守には目もくれず座敷を出た。今日から、自分の組でやっていく。'}
     if(S.parent==='yamamori'&&parentOK()){S.parentRel=0;addKan(P(),8,'葬儀で山守に背を向けた');return '山守には目もくれず座敷を出た。山守組とは、これきりじゃ。'}
     addKan(P(),3,'葬儀で山守に背を向けた');return '山守には目もくれず座敷を出た。呉の者たちは、その背中を見とった。'}}]},
];
function evById(id){return EVENTS.find(e=>e.id===id)}
function evInit(){if(!S.evDone)S.evDone={};if(!S.evFlag)S.evFlag={};if(!S.evq)S.evq=[]}
function evCheck(){
  evInit();
  // 坂井の最期(昭和31年1月上旬。映画の終わりが昭和31年2月とされるので推定)
  const sk=S.people['坂井鉄也'];
  if(sk&&sk.st!=='死亡'&&sk.st!=='堅気'&&!sk.self&&S.y===1956&&S.m===1&&S.jun===0)killNamed('坂井鉄也','坂井鉄也が、子どもへの土産を買うとるところを射たれた。');
  if(sk&&sk.st==='死亡'&&!S.evFlag.sakaiDead){S.evFlag.sakaiDead=S.turn+1;if(S.y<1950)S.evDone.soshiki=1}
  EVENTS.forEach(e=>{if(S.evDone[e.id])return;
    if(e.y!=null&&(S.y!==e.y||S.m!==e.m||S.jun!==(e.j||0)))return;
    let ok=true;try{ok=!e.cond||!!e.cond()}catch(er){ok=false}
    if(!ok){if(e.y!=null)S.evDone[e.id]=1;return}
    S.evDone[e.id]=1;
    if(AUTO){const L=e.ch().filter(c=>!c.ok||c.ok());if(L.length){const c=pick(L);const r=c.f();addLog('【'+e.title+'】'+c.t+'。'+r)}}
    else S.evq.push(e.id);
  });
}
function evChoose(i){
  const id=S.evq[0],e=evById(id);if(!e)return;
  const L=e.ch();const c=L[i];if(!c||(c.ok&&!c.ok()))return;
  const r=c.f();S.evRes={id,t:c.t,r};addLog('【'+e.title+'】'+c.t+'。'+r);checkEnd();save();showEv();
}
function evNext(){S.evq.shift();S.evRes=null;save();$('ev').classList.remove('show');render()}
function showEv(){
  const box=$('ev');if(!S||!S.evq||!S.evq.length||view.screen==='title'||view.screen==='start'){box.classList.remove('show');return}
  const e=evById(S.evq[0]);if(!e){S.evq.shift();return showEv()}
  const src=IMG(e.img),fb=IMG(e.fallback||'b_jimusho1.jpg');
  let h='<img class="eimg'+(e.plain?' plain':'')+'" src="'+src+'" onerror="this.onerror=null;this.src=\''+fb+'\'" alt=""><div class="etitle">回想 '+esc(nengo())+' 「'+esc(e.title)+'」</div><div class="ebox">';
  e.lines().forEach(([w,t])=>{h+=evLine(w,t)});
  if(S.evRes&&S.evRes.id===e.id){h+='<div class="eres">▶ '+esc(S.evRes.t)+':'+esc(S.evRes.r)+'</div><div class="row"><button class="main" onclick="evNext()">つづける</button></div>'}
  else{h+='<div class="row">'+e.ch().map((c,i)=>'<button '+(c.ok&&!c.ok()?'disabled ':'')+'onclick="evChoose('+i+')">'+esc(c.t)+'</button>').join('')+'</div>'}
  box.innerHTML=h+'</div>';box.classList.add('show');
}
