"""Render front, three-quarter and profile views of the actual avatar mesh."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import base64, json
root=Path(__file__).resolve().parents[1]
exec((root/'tools/render_avatar.py').read_text().split('w,h=1000,1200;')[0])
W,H=500,600
panel=Image.new('RGB',(W*3,H+42),'#202124');draw=ImageDraw.Draw(panel)
for i,(yaw,label) in enumerate([(0,'FRENTE'),(.65,'3/4'),(1.57,'PERFIL')]):
    img=np.zeros((H,W,4),np.uint8);zbuf=np.full((H,W),-1e9)
    cy,sy=np.cos(yaw),np.sin(yaw);rot=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])
    for name,g,color,vs,ns,fs in meshes:
        v=np.frombuffer(base64.b64decode(vs),'<f4').reshape(-1,3).astype(float)@rot.T;n=np.frombuffer(base64.b64decode(ns),'<f4').reshape(-1,3).astype(float)@rot.T;f=np.frombuffer(base64.b64decode(fs),'<u2').reshape(-1,3)
        v[:,0]=W/2+v[:,0]*H*.28;v[:,1]=H/2-(v[:,1]+.13)*H*.28;raster(v,n,f,np.asarray(color),img,zbuf)
    a=Image.fromarray(img);panel.paste(a,(i*W,0),a);draw.text((i*W+20,H+10),label,fill='#eeeeee')
panel.save(root.parent/'ESG-v0.17-avatar-angles.png')
