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
w,h=1000,1200;img=np.zeros((h,w,4),np.uint8);z=np.full((h,w),-1e9)
for _,_,color,vs,ns,fs in meshes:
    v=np.frombuffer(base64.b64decode(vs),'<f4').reshape(-1,3).astype(float);n=np.frombuffer(base64.b64decode(ns),'<f4').reshape(-1,3).astype(float);f=np.frombuffer(base64.b64decode(fs),'<u2').reshape(-1,3);factor=1+v[:,2]*.045;v[:,0]=w/2+v[:,0]*h*.28*factor;v[:,1]=h/2-(v[:,1]+.13)*h*.28*factor;raster(v,n,f,np.asarray(color),img,z)
Image.fromarray(img).resize((750,900),Image.Resampling.LANCZOS).save(root/'public/avatar.png')
