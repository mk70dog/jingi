s=open('jingi_v19.html').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a); assert n==cnt,(a[:70],n); s=s.replace(a,b)
rep('<title>呉の八人(仮) v18</title>','<title>呉の八人(仮) v19</title>')
rep('// ===== 呉の八人(仮) v18 =====','// ===== 呉の八人(仮) v19 =====')
rep("const VERSION='v18', SAVE_KEY='jingi_save_v18', OLD_KEYS=['jingi_save_v17',","const VERSION='v19', SAVE_KEY='jingi_save_v19', OLD_KEYS=['jingi_save_v18','jingi_save_v17',")
css='''.mk.tagmk{transform:translate(-50%,-100%);align-items:stretch}
.tagmk .tag{display:flex;align-items:stretch;background:rgba(12,9,6,.88);border:1px solid #8a7350;border-radius:4px;box-shadow:0 2px 8px #000;white-space:nowrap;overflow:hidden}
.tagmk .tag .bar{width:8px;background:var(--c);flex:none}
.tagmk .tag .tx{padding:2px 8px 3px;line-height:1.25}
.tagmk .tag .tx b{display:block;font-size:14px;color:#f3ead8}
.tagmk .tag .tx span{display:block;font-size:11px;color:#b9ab90}
.tagmk .tag .ic{padding:0 6px;display:flex;align-items:center;font-size:12px;color:#e8c27a;border-left:1px solid #3a3025}
.tagmk .pin{width:2px;height:10px;background:#8a7350;margin:0 auto}
.tagmk .pt{width:8px;height:8px;border-radius:50%;background:var(--c);margin:0 auto;box-shadow:0 0 6px #000}
.tagmk.mine .tag{border-color:#e8c27a}.tagmk.mine .tag .tx b{color:#e8c27a}
.tagmk.danger .tag{border:2px solid #e05040;box-shadow:0 0 10px #c0392b}
.tagmk.off .tag{opacity:.7}.tagmk.off .tag .tx b{color:#9a907e}
.tagmk.ura .tag{background:rgba(60,40,22,.92)}
@media (max-width:820px),(max-height:500px){.tagmk .tag .tx span{display:none}.tagmk .tag .tx b{font-size:12px}.tagmk .tag .tx{padding:1px 6px 2px}.tagmk .tag .ic{font-size:11px;padding:0 4px}.tagmk .tag .bar{width:6px}}
'''
rep('\n.fbox{border-radius','\n'+css+'.fbox{border-radius')
blk=r'''
// ===== v19:地図のシマの印を名札にする =====
function tagMk(x,y,cls,col,name,sub,ic,fn){
  const d=document.createElement('div');d.className='mk tagmk '+cls;d.style.left=x+'%';d.style.top=y+'%';d.style.setProperty('--c',col);
  d.style.transform=x<10?'translate(-8%,-100%)':x>88?'translate(-92%,-100%)':'translate(-50%,-100%)';
  d.innerHTML='<div class="tag"><div class="bar"></div><div class="tx"><b>'+esc(name)+'</b>'+(sub?'<span>'+esc(sub)+'</span>':'')+'</div>'+(ic?'<div class="ic">'+esc(ic)+'</div>':'')+'</div><div class="pin"></div><div class="pt"></div>';
  d.onclick=fn;$('layer').appendChild(d);return d;
}
function shimaTagInfo(d,on){
  const s=S.shima[d.id],o=s.owner,me=P(),mine=o===me;
  if(!on)return {cls:'off',col:'#555',sub:'(まだ行けない)',ic:''};
  let sub=o?gname(o)+(mine?'(自分)':''):'だれのシマでもない',ic='';
  if(o===me)ic='👤'+posted(d.id).length;
  else if(o&&o!=='gq')ic=(S.weak&&S.weak[d.id]>=S.turn)?'手薄':'👤?';
  const dg=dangerOn(),od=S.d&&dActive()&&S.d.order;
  const danger=!!(o&&!mine&&((dg&&dg.by===o)||(od&&od.type==='take'&&od.target===d.id)));
  return {cls:(mine?'mine':'')+(danger?' danger':'')+(o?'':' free'),col:o?(mine?'#e8c27a':gcolor(o)):'#777',sub,ic};
}
'''
rep('// ===== 画面 =====',blk+'\n// ===== 画面 =====')
rep("""      if(!on){marker(d.x,d.y,d.name,'#555',()=>openPanel('<h3>広島</h3><div>広島の話は、あとの版で加わる。今は呉で生き抜け。</div><div class="row"><button onclick="go({screen:\\'town\\',town:\\'kure\\'})">呉へもどる</button></div>'),true);return}
      marker(d.x,d.y,d.name,gcolor(o),()=>go({screen:'shima',id:d.id}),o==='gq');""",
"""      const I=shimaTagInfo(d,on);
      if(!on){tagMk(d.x,d.y,I.cls,I.col,d.name,I.sub,'',()=>openPanel('<h3>広島</h3><div>広島の話は、あとの版で加わる。今は呉で生き抜け。</div><div class="row"><button onclick="go({screen:\\'town\\',town:\\'kure\\'})">呉へもどる</button></div>'));return}
      tagMk(d.x,d.y,I.cls,I.col,d.name,I.sub,I.ic,()=>go({screen:'shima',id:d.id})); // v19:名札""")
rep("    if(k)marker(56,28,'裏通り(箱庭)','#222',()=>go({screen:'hako'}));","    if(k)tagMk(56,28,'ura','#8a5a2a','裏通り(箱庭)へ','歩いて見る','',()=>go({screen:'hako'}));")
rep("window.JINGI={faceSrc,","window.JINGI={shimaTagInfo,tagMk,faceSrc,")
open('jingi_v19.html','w').write(s);print('ok')
