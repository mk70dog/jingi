import random, math, json
import numpy as np
from scipy.spatial import Voronoi
from shapely.geometry import Polygon, box
from PIL import Image, ImageDraw
random.seed(11); np.random.seed(11)
W,H=2576,1438
TX0,TY0,TX1,TY1=0,160,2215,H
img=Image.new('RGB',(W,H),(214,190,150)); d=ImageDraw.Draw(img)
d.rectangle([0,0,W,120],fill=(70,110,150)); d.rectangle([0,120,W,150],fill=(130,130,130))
for x0 in (620,1980): d.rectangle([x0,90,x0+130,150],fill=(190,170,140))
d.rectangle([2260,150,W,H],fill=(70,110,150)); d.rectangle([2225,150,2260,H],fill=(130,130,130))
# 不規則な点(位置をゆがめて、斜めの区画に)
pts=[]
gx,gy=17,10
for i in range(gx+2):
    for j in range(gy+2):
        x=TX0+(i-0.5)*(TX1-TX0)/gx+random.uniform(-38,38)
        y=TY0+(j-0.5)*(TY1-TY0)/gy+random.uniform(-38,38)
        pts.append((x,y))
vor=Voronoi(np.array(pts))
region=box(TX0,TY0,TX1,TY1)
cells=[]
for idx in vor.point_region:
    reg=vor.regions[idx]
    if -1 in reg or len(reg)==0: continue
    p=Polygon([vor.vertices[k] for k in reg]).intersection(region)
    if p.is_empty or p.geom_type!='Polygon': continue
    lane=random.choice([8,10,12,14])   # 路地の幅(片側ぶん)
    q=p.buffer(-lane)
    if q.is_empty or q.geom_type!='Polygon' or q.area<2500: continue
    q=q.simplify(2)
    # 角を少し丸めない(家は角ばる)
    cells.append(q)
pal=[(120,120,132)]*3+[(150,96,66)]*2+[(205,205,200),(112,86,60)]
for q in cells:
    d.polygon(list(q.exterior.coords),fill=random.choice(pal),outline=(60,50,40))
names=[('料亭',(40,140,60)),('小料理屋',(230,120,150)),('どぶろく小屋',(160,90,200)),('クラブ',(240,200,30)),('組事務所',(220,30,30)),('居酒屋',(250,130,20)),('旅館(賭場)',(30,170,170)),('怪しい裏口',(20,20,20)),('喫茶店',(240,240,240)),('床屋',(40,80,230)),('食堂',(150,200,60)),('揚げ饅頭',(200,140,60)),('貸本屋',(120,60,30)),('洋品店',(255,170,190))]
big=sorted(cells,key=lambda q:-q.area)[:60]; random.shuffle(big)
chosen=[];used=[]
for nm,col in names:
    for q in big:
        c=q.centroid
        if q in chosen: continue
        if all(math.hypot(c.x-ux,c.y-uy)>230 for ux,uy in used) and 150<c.x<2100:
            chosen.append((nm,q,col));used.append((c.x,c.y));break
for nm,q,col in chosen: d.polygon(list(q.exterior.coords),fill=col,outline=(0,0,0))
for x in (200,420,980,1300,1620): d.rectangle([x,155,x+60,185],fill=(180,60,60),outline=(0,0,0))
for y in (300,520,740,960): d.ellipse([2300,y,2420,y+50],fill=(120,80,50))
img.save('plan_v2.png')
out=[{'name':nm,'rect':[round(q.bounds[0]/W*100),round(q.bounds[1]/H*100),round(q.bounds[2]/W*100),round(q.bounds[3]/H*100)]} for nm,q,col in chosen]
json.dump(out,open('plan_v2.json','w'),ensure_ascii=False)
print(len(cells),len(chosen))
