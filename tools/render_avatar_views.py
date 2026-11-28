"""CPU preview of the exported geometry (requires numpy, numba, Pillow)."""
import numpy as np, json, base64
from pathlib import Path
from numba import njit
from PIL import Image
root=Path(__file__).resolve().parents[1]
meshes=json.loads((root/'src/avatar-mesh.js').read_text().split('=',1)[1].rstrip(';\n'))
@njit
def raster(v,n,faces,color,img,zbuf):
    h,w=zbuf.shape
    for f in faces:
        a,b,c=v[f[0]],v[f[1]],v[f[2]];x0=max(0,int(np.floor(min(a[0],b[0],c[0]))));x1=min(w-1,int(np.ceil(max(a[0],b[0],c[0]))));y0=max(0,int(np.floor(min(a[1],b[1],c[1]))));y1=min(h-1,int(np.ceil(max(a[1],b[1],c[1]))));den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
        if abs(den)<1e-10:continue
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                s=((b[1]-c[1])*(x+.5-c[0])+(c[0]-b[0])*(y+.5-c[1]))/den;t=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/den;u=1-s-t
                if min(s,t,u)<0:continue
                z=s*a[2]+t*b[2]+u*c[2]
                if z<=zbuf[y,x]:continue
                zbuf[y,x]=z;N=s*n[f[0]]+t*n[f[1]]+u*n[f[2]];N/=max(1e-10,np.sqrt(np.sum(N*N)))
                key=max(0.,(-.65*N[0]+.85*N[1]+1.25*N[2])/1.6454);fill=max(0.,(.8*N[0]+.25*N[1]+.8*N[2])/1.1587);rim=max(0.,(.3*N[0]+.6*N[1]-N[2])/1.2042);spec=max(0.,(-.25*N[0]+.55*N[1]+N[2])/1.1683)**45
                for j in range(3):img[y,x,j]=int(255*min(1,max(0,color[j]*(.48+.63*key+.19*fill)+.045*rim+.045*spec)))
                img[y,x,3]=255
# Pre-render low-resolution views from the same geometry for WebGL-less browsers.
# Columns: yaw; rows: pitch, then closed-eye views. Transparent WebP atlas.
W,H=360,432
atlas=Image.new('RGBA',(W*7,H*10))
for row in range(10):
    pitch=np.linspace(-.25,.25,5)[row%5];blink=.06 if row>=5 else 1.
    for col,yaw in enumerate(np.linspace(-.42,.42,7)):
        img=np.zeros((H,W,4),np.uint8);z=np.full((H,W),-1e9)
        cy,sy=np.cos(yaw),np.sin(yaw);cx,sx=np.cos(pitch),np.sin(pitch)
        rot=np.array([[cy,0,sy],[sx*sy,cx,-sx*cy],[-cx*sy,sx,cx*cy]])
        for name,g,color,vs,ns,fs in meshes:
            v=np.frombuffer(base64.b64decode(vs),'<f4').reshape(-1,3).astype(float);n=np.frombuffer(base64.b64decode(ns),'<f4').reshape(-1,3).astype(float);f=np.frombuffer(base64.b64decode(fs),'<u2').reshape(-1,3)
            if g in ('eye','pupil'):
                v[:,0]+=yaw*.034;v[:,1]+=-pitch*.028;v[:,1]=.565+(v[:,1]-.565)*blink;n[:,1]/=max(.10,blink)
            if g!='body':
                pivot=np.array([0,.34,0]);v=(v-pivot)@rot.T+pivot;n=n@rot.T
            factor=1+v[:,2]*.045;v[:,0]=W/2+v[:,0]*H*.28*factor;v[:,1]=H/2-(v[:,1]+.13)*H*.28*factor
            raster(v,n,f,np.asarray(color),img,z)
        atlas.paste(Image.fromarray(img),(col*W,row*H))
atlas.save(root/'public/avatar-views.webp',quality=90,method=4)
