from PIL import Image
from collections import Counter
from pathlib import Path
import statistics,json
root=Path(__file__).resolve().parents[4]/'cstate-macos/.impeccable/review'
def lum(c):
 rgb=[v/255 for v in c]
 a=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
 return sum(v*w for v,w in zip(a,[.2126,.7152,.0722]))
def sample(im,box,bgpoint):
 bg=im.getpixel(bgpoint)
 pixels=list(im.crop(box).getdata()); candidates=[p for p in pixels if abs(lum(p)-lum(bg))>.15]
 grouped=Counter(tuple(v//8 for v in p) for p in candidates)
 bucket=grouped.most_common(1)[0][0]
 core=[p for p in candidates if tuple(v//8 for v in p)==bucket]
 fg=tuple(round(statistics.median(p[i] for p in core)) for i in range(3))
 a,b=sorted([lum(fg),lum(bg)])
 return {'foreground':fg,'background':bg,'ratio':round((b+.05)/(a+.05),2),'core_pixels':len(core)}
result={}
for file in ['sidebar-light.png','sidebar-dark.png','sidebar-contrast-light.png','sidebar-contrast-dark.png','sidebar-nonkey-light.png','sidebar-largest-light.png']:
 im=Image.open(root/file).convert('RGB');dy=8 if 'nonkey' in file else 0
 result[file]={
  'enabled_text':sample(im,(46,131+dy,110,145+dy),(155,138+dy)),
  'enabled_icon':sample(im,(19,130+dy,38,147+dy),(155,138+dy)),
  'selected_text':sample(im,(46,275+dy,60,288+dy),(155,281+dy))
 }
 print(file, {k:v['ratio'] for k,v in result[file].items()})
Path('/tmp/cstate-sidebar-a11y-20261031/contrast.json').write_text(json.dumps({'method':'Representative solid-stroke pixel clusters in unedited CUA captures; adjacent background sampled per state. This is not a whole-app WCAG certification.','samples':result},indent=2)+'\n')
