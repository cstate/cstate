from PIL import Image
from collections import Counter
from pathlib import Path
import statistics,json
root=Path(__file__).resolve().parents[4]/'cstate-macos/.impeccable/review'
def lum(c):
 values=[v/255 for v in c];linear=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
 return sum(v*w for v,w in zip(linear,[.2126,.7152,.0722]))
def measure(file,box,bgpoint):
 im=Image.open(root/file).convert('RGB');bg=im.getpixel(bgpoint)
 pixels=list(im.crop(box).get_flattened_data());candidates=[p for p in pixels if abs(lum(p)-lum(bg))>.15]
 bucket=Counter(tuple(v//8 for v in p) for p in candidates).most_common(1)[0][0]
 core=[p for p in candidates if tuple(v//8 for v in p)==bucket]
 fg=tuple(round(statistics.median(p[i] for p in core)) for i in range(3))
 a,b=sorted([lum(fg),lum(bg)])
 return {'foreground':fg,'background':bg,'ratio':round((b+.05)/(a+.05),2),'core_pixels':len(core)}
results={}
for mode in ['light','dark']:
 results['back-'+mode]=measure('glass-monitor-'+mode+'.png',(293,20,324,34),(267,27))
 results['secondary-'+mode]=measure('glass-monitor-'+mode+'.png',(220,129,313,143),(315,135))
 results['primary-'+mode]=measure('glass-incident-'+mode+'.png',(220,385,315,399),(215,391))
print(json.dumps(results,indent=2))
Path('/tmp/cstate-glass-controls-20261031/contrast.json').write_text(json.dumps({'method':'Representative glyph-core clusters and adjacent button backgrounds sampled in unedited CUA images. Not a full-app WCAG certification.','samples':results},indent=2)+'\n')
