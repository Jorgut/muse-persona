"""Make display-only derivatives from existing repository examples. No changes to sources."""
from PIL import Image
from pathlib import Path
import json,numpy as np
ROOT=Path(__file__).resolve().parents[2]
OUT=Path(__file__).resolve().parent
EX=ROOT/'examples'
characters=[
 ('masha','Masha',170,26,'38–39','masha-four-view-v6.webp'),
 ('katrina','Katrina',173,28,'38–39','katrina-four-view-v6.webp'),
 ('vadim','Vadim',175,34,'40','vadim-four-view-shorts-v7.webp'),
 ('dasha','Dasha',178,27,'39–40','dasha-four-view-v6.webp'),
 ('liam','Liam',178,32,'42','liam-four-view-shorts-v9.webp')]
# Front view only, bounded to the original first-view region, using the height alignment script's original figure detection.
data=[]
for i,(id,name,cm,age,shoe,src) in enumerate(characters):
 im=Image.open(EX/src).convert('RGB')
 a=np.array(im).astype(int);mask=a.sum(axis=2)<720;mask[1150:,:]=False
 rows,cols=np.where(mask[:,78:478]); y0,y1=rows.min(),rows.max();x0,x1=78+cols.min(),78+cols.max()
 # Preserve white background and full figure, no fabricated alpha or regeneration.
 crop=im.crop((x0,y0,x1+1,y1+1));crop.thumbnail((300,650));crop.save(OUT/'assets'/f'{id}-front.webp',quality=90)
 data.append(dict(id=id,name=name,type='character',character=id,category='Character canon',height=cm,age=age,shoe=shoe,asset=f'assets/{id}-front.webp',source=f'examples/{src}',status='Front-view display crop • original retained',x=i*440,y=0))
# Portrait contact order: Masha Katrina Dasha Vadim Liam. Crop each complete panel, retaining white background.
im=Image.open(EX/'core5-latest/C-portrait-labeled-contact.jpg')
for i,id in enumerate(['masha','katrina','dasha','vadim','liam']):
 c=next(c for c in data if c['id']==id)
 # Contact sheet tiles are equally spaced. Keep the full panel (including original label).
 l=round(im.width*i/5);r=round(im.width*(i+1)/5); crop=im.crop((l,0,r,im.height));crop.thumbnail((360,500));crop.save(OUT/'assets'/f'{id}-portrait.webp',quality=91)
 data.append(dict(id=id+'-portrait',name=c['name']+' · portrait C',type='portrait',character=id,category='Core portrait',asset=f'assets/{id}-portrait.webp',source='examples/core5-latest/C-portrait-labeled-contact.jpg',status='Contact-sheet display crop, not standalone master',x=c['x']+145,y=-570))
catalog=[('wufu-jiaoling','Cross-collar','Traditional','masha'),('uniform','Uniform','Uniform','masha'),('suit-professional','Tailored black','Professional','masha'),('sleepwear','Blue loungewear','Casual','masha'),('qipao','Ivory qipao','Traditional','masha'),('festival','Festive set','Festive','masha'),('evening-gown','Evening gown','Formal','masha'),('ethnic-robe','Traditional robe','Traditional','masha'),('dress','Violet dress','Formal','masha'),('daily-casual','Everyday set','Casual','masha'),('chinese-set','Red heritage set','Traditional','masha'),('mecha','Armor concept','Fantasy','masha'),('menswear-1','Dark robe','Traditional','vadim'),('menswear-2','Blue robe','Traditional','vadim'),('dasha-demo','Structured evening look','Formal','dasha'),('katrina-demo','Weekend layers','Casual','katrina'),('liam-demo','Tailored daywear','Professional','liam')]
counts={c[0]:0 for c in characters}
for id,name,category,char in catalog:
 c=next(c for c in data if c['id']==char); j=counts[char];counts[char]+=1
 source=EX/'outfits'/f'{id}.webp';asset=None
 if source.exists():
  crop=Image.open(source);crop.thumbnail((380,380));crop.save(OUT/'assets'/f'{id}.webp',quality=85);asset=f'assets/{id}.webp'
 # Place up to 12 in three rows of four; no random layout.
 data.append(dict(id=id,name=name,type='outfit',character=char,category=category,asset=asset,source=str(source.relative_to(ROOT)) if asset else None,status='Repository sample • informal association' if asset else 'Concept placeholder • not a wardrobe entry',x=c['x']+(j%3-1)*125 if char=='masha' else c['x']+(j-.5)*125 if char=='vadim' else c['x'],y=125+(j//3)*190,poses=['stand','walk']+(['sit','coffee'] if category in ('Casual','Professional') else [])+(['turn'] if category in ('Traditional','Formal') else [])))
poses=[('stand','Stand','Standing'),('walk','Walk','Walking'),('sit','Sit','Seated'),('turn','Turn','Turn'),('wave','Wave','Gesture'),('coffee','Hold a cup','Prop'),('read','Read','Prop'),('rest','Rest','Resting')]
for i,(id,name,cat) in enumerate(poses):
 c=characters[i%5][0];cx=next(n['x'] for n in data if n['id']==c)
 data.append(dict(id='pose-'+id,name=name,type='pose',character=None,cluster=c,category=cat,pose=id,asset=None,source=None,status='Pose concept placeholder • no approved image',x=cx-160+(i//5)*140,y=-570))
assert len(data)==35
(OUT/'data.json').write_text(json.dumps({'schema':1,'sampleOnly':True,'nodes':data},indent=2)+'\n')
