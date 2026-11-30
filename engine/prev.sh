#!/bin/bash
# uso: engine/prev.sh <pasta_do_video> <audio>  -> <pasta>/sheet.jpg com 1 quadro por cena (a 88% de cada frase)
E=$(cd "$(dirname "$0")" && pwd); D=$(cd "$1" && pwd); A=$(cd "$(dirname "$2")" && pwd)/$(basename "$2"); k=$(basename "$D")
times=$(cd "$E" && python3 -c "
import json,sys; sys.path.insert(0,'.'); import render
c=json.load(open('$D/$k.json')); s=render.timing(c['sentences'],'','$A')
print(','.join(str(round(x['s']+0.88*(x['e']-x['s']),2)) for x in s))")
cd "$D" && rm -f prev_*.jpg && python3 "$E/render.py" $k.json "$A" /tmp/_x.mp4 $times | tail -1
python3 -c "
from PIL import Image; import glob
fs=sorted(glob.glob('prev_*.jpg'),key=lambda f: float(f.split('_')[-1][:-4]))
ims=[Image.open(f).resize((360,640)) for f in fs]; S=Image.new('RGB',(360*len(ims),640))
[S.paste(im,(i*360,0)) for i,im in enumerate(ims)]; S.save('sheet.jpg',quality=80)"
echo "$D/sheet.jpg"
