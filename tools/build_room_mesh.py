"""Generate a lightweight version of the original GLB geometry for Canvas 3D."""
from pathlib import Path
import numpy as np, trimesh, json
root=Path(__file__).resolve().parents[1]
scene=trimesh.load(root/'public/models/eduardo-prototype.glb')
result=[]
for name,m in scene.geometry.items():
    if name.startswith(('shoulder','drawstring')): continue
    v=np.asarray(m.vertices); f=np.asarray(m.faces)
    step=.018 if name.startswith('logo') else .060 if name=='hair cap' else .095 if name=='face' else .095 if name.startswith('hair wave') else .18 if name.startswith(('torso','hood','neck')) else .075
    key=np.floor(v/step+.5).astype(int); _,inv=np.unique(key,axis=0,return_inverse=True)
    inv=inv.reshape(-1); counts=np.bincount(inv); vv=np.stack([np.bincount(inv,weights=v[:,i])/counts for i in range(3)],axis=1)
    ff=inv[f]; ff=ff[(ff[:,0]!=ff[:,1])&(ff[:,0]!=ff[:,2])&(ff[:,1]!=ff[:,2])]; _,idx=np.unique(np.sort(ff,axis=1),axis=0,return_index=True);ff=ff[np.sort(idx)]
    c=m.visual.material.baseColorFactor[:3] if hasattr(m.visual,'material') else [160,160,160]
    result.append([name,np.round(vv,4).tolist(),ff.tolist(),[int(x) for x in c]])
(root/'src/room-mesh.js').write_text('export const roomMeshes='+json.dumps(result,separators=(',',':'))+';\n')
print(sum(len(x[2]) for x in result),'triangles')
