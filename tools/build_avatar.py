"""Procedural original avatar. Run with numpy and trimesh installed."""
import numpy as np, trimesh, json, base64
from pathlib import Path
from scipy.interpolate import CubicSpline
ROOT=Path(__file__).resolve().parents[1]
parts=[]
# y up, +z front; vertex color in linear light is approximated by shader.
def add(name,mesh,color,group='body'):
    mesh.fix_normals()
    parts.append((name,mesh,np.array(color),group))
def ell(name,p,s,c,g='body',angle=0):
    m=trimesh.creation.uv_sphere(count=[24,32]);m.apply_scale(s)
    if angle:m.apply_transform(trimesh.transformations.rotation_matrix(angle,[0,0,1]))
    m.apply_translation(p);add(name,m,c,g)
def tube(name,points,radii,color,group='head',flat=1.,rings=24,sides=12):
    points=np.array(points,float);t=np.linspace(0,1,len(points));u=np.linspace(0,1,rings)
    path=CubicSpline(t,points,axis=0)(u);r=np.maximum(.004,CubicSpline(t,radii)(u));v=[]
    for i,p in enumerate(path):
        tang=path[min(i+1,rings-1)]-path[max(i-1,0)];tang/=np.linalg.norm(tang)
        ref=np.array([0.,0.,1.]);a=np.cross(tang,ref)
        if np.linalg.norm(a)<1e-5:a=np.cross(tang,[0.,1.,0.])
        a/=np.linalg.norm(a);b=np.cross(tang,a)
        for theta in np.linspace(0,2*np.pi,sides,endpoint=False):v.append(p+r[i]*(a*np.cos(theta)+b*np.sin(theta)*flat))
    f=[]
    for i in range(rings-1):
        for j in range(sides):
            a=i*sides+j;b=i*sides+(j+1)%sides;c=a+sides;d=b+sides;f.extend([(a,b,c),(b,d,c)])
    v.extend([path[0],path[-1]]);n=len(v)
    for j in range(sides):f.extend([(n-2,(j+1)%sides,j),(n-1,(rings-1)*sides+j,(rings-1)*sides+(j+1)%sides)])
    add(name,trimesh.Trimesh(vertices=v,faces=f,process=False),color,group)
skin=(.73,.48,.34); hair=(.047,.043,.045); hoodie=(.075,.077,.083)
# broad chest and raised hood, fitted neck
ell('torso',(0,-1.12,-.08),(1.02,.85,.50),hoodie)
ell('shoulder.L',(-.79,-1.10,-.03),(.40,.63,.43),hoodie,angle=-.35)
ell('shoulder.R',(.79,-1.10,-.03),(.40,.63,.43),hoodie,angle=.35)
ell('hood back',(0,-.43,-.22),(.65,.33,.40),(.09,.09,.10))
ell('neck',(0,-.32,0),(.275,.44,.27),skin)
tube('hood rim L',[(-.60,-.50,.10),(-.50,-.37,.36),(-.32,-.48,.49),(0,-.70,.48)],[.14,.16,.14,.10],(.12,.12,.13),'body')
tube('hood rim R',[(.60,-.50,.10),(.50,-.37,.36),(.32,-.48,.49),(0,-.70,.48)],[.14,.16,.14,.10],(.12,.12,.13),'body')
for s in [-1,1]:
    tube('drawstring'+str(s),[(s*.30,-.53,.54),(s*.31,-.83,.50),(s*.26,-1.15,.49),(s*.28,-1.48,.43)],[.027,.026,.025,.022],(.44,.44,.46),'body')
# custom rounded head with narrower lower jaw, broad upper cheeks
m=trimesh.creation.uv_sphere(count=[48,64]);v=m.vertices.copy();y=v[:,1];jaw=1-.20*np.clip((-y-.12)/.88,0,1);v[:,0]*=.65*jaw;v[:,1]=y*.78+.48;v[:,2]*=.52;v[:,2]+=.055*np.clip(-y,0,1);m.vertices=v;add('face',m,skin,'head')
for s in [-1,1]:
    ell('ear'+str(s),(s*.616,.45,.005),(.13,.175,.12),skin,'head',s*.12)
# Continuous sculpted swept hair: a single closed surface with shallow curved
# grooves and an asymmetric textured fringe. No detached pill-shaped locks.
verts=[[0,1.46,-.012]]; faces=[]; R=46; C=128
for i in range(1,R+1):
    t=i/R
    for j in range(C):
        phi=2*np.pi*j/C; front=np.sin(phi); side=np.cos(phi)
        f=max(front,0); back=max(-front,0)
        # Fringe follows the forehead, longer towards the wearer's right.
        fringe=(.070*np.sin(7*phi+.8)+.032*np.sin(13*phi))*f**2
        end=1.43-.47*f**1.25+.31*back**1.5+.065*side*f+fringe
        theta=t*end
        # Taper at hairline; directional ridges sculpted into the cap itself.
        taper=np.sin(np.pi*t)**.85
        phase=phi+1.18*t+.15*np.sin(2*phi)
        grooves=(.019*np.cos(9*phase)+.010*np.cos(18*phase+.8)+.012*np.sin(5*phi-4*t))*taper
        crown=.060*np.exp(-((t-.43)/.35)**2)*(.5+.5*np.cos(phi-2.15))
        x=(.690+.025*np.sin(np.pi*t)+grooves+crown*.35)*np.sin(theta)*side-.014*np.sin(np.pi*t)
        y=.48+(.86+.06*(1-t)+crown+grooves-.025*t*t)*np.cos(theta)
        z=(.572+.023*np.sin(np.pi*t)+grooves+crown*.35)*np.sin(theta)*front-.012*(1-t)
        verts.append([x,y,z])
for j in range(C): faces.append((0,1+(j+1)%C,1+j))
for i in range(R-1):
    for j in range(C):
        a=1+i*C+j;b=1+i*C+(j+1)%C;c=a+C;d=b+C;faces.extend([(a,b,c),(b,d,c)])
last=1+(R-1)*C
for j in range(C):
    x,y,z=verts[last+j];verts.append([x*.88,.48+(y-.48)*.88,z*.88])
for j in range(C):
    a=last+j;b=last+(j+1)%C;c=a+C;d=b+C;faces.extend([(a,b,c),(b,d,c)])
center=len(verts);verts.append([0,.48,0])
for j in range(C):faces.append((last+C+j,last+C+(j+1)%C,center))
cap=trimesh.Trimesh(vertices=verts,faces=faces,process=False)
assert cap.is_watertight
add('hair cap',cap,(.064,.061,.063),'head')
# Overlapping swept locks over the continuous scalp, with tapered ends.
locks=[
([(-.54,1.04,.29),(-.48,1.22,.40),(-.28,1.27,.50),(-.06,1.12,.57),(.02,.94,.49)],[.035,.12,.145,.12,.014]),
([(-.43,1.23,.23),(-.27,1.39,.33),(-.01,1.40,.44),(.20,1.25,.52),(.26,.99,.48)],[.022,.135,.15,.12,.012]),
([(-.20,1.36,.12),(.01,1.51,.16),(.27,1.43,.34),(.43,1.27,.43),(.47,1.08,.38)],[.022,.135,.14,.11,.012]),
([(.09,1.39,-.04),(.31,1.46,.06),(.51,1.33,.21),(.62,1.16,.27),(.62,.99,.21)],[.025,.115,.13,.09,.012]),
([(-.52,1.08,-.10),(-.56,1.24,.03),(-.48,1.35,.19),(-.40,1.30,.30),(-.37,1.12,.40)],[.02,.10,.115,.10,.012]),
([(-.29,1.34,-.31),(-.05,1.45,-.23),(.22,1.45,-.17),(.46,1.30,-.11),(.57,1.12,-.08)],[.02,.11,.12,.10,.01])]
for i,(pts,r) in enumerate(locks):tube('hair wave %02d'%i,pts,r,tuple(np.array(hair)*(1.06+.035*i)),flat=.86,rings=32,sides=18)
# Minimal face: solid black oval eyes and sculpted eyebrows only.
for side in [-1,1]:
    x=side*.255
    tube('brow'+str(side),[(x-.122,.745,.445),(x-.045,.793,.499),(x+.045,.791,.49),(x+.122,.744,.445)],[.009,.030,.030,.009],(.050,.042,.039),flat=.68)
    ell('black eye'+str(side),(x,.565,.469),(.100,.147,.077),(.012,.012,.014),'pupil',side*.025)
# small original ESG. wordmark on chest
for label,pts in [('E',[(-.15,-1.03,.425),(-.15,-.88,.43),(-.075,-.88,.43)]),('E mid',[(-.15,-.955,.433),(-.09,-.955,.433)]),('E foot',[(-.15,-1.03,.425),(-.075,-1.03,.425)]),('S',[(.025,-.89,.433),(-.045,-.89,.433),(-.05,-.945,.433),(.015,-.965,.433),(.025,-1.017,.43),(-.045,-1.03,.43)]),('G',[(.13,-.90,.43),(.07,-.885,.43),(.045,-.945,.433),(.055,-1.02,.43),(.13,-1.025,.43),(.14,-.965,.43),(.10,-.965,.43)])]:
    tube('logo '+label,pts,[.012]*len(pts),(.88,.88,.88),'body',flat=.7,rings=20,sides=8)
ell('logo dot',(.18,-1.025,.425),(.015,.015,.012),(.88,.88,.88),'body')
# export a standalone real GLB with materials, plus packed per-part geometry for the no-dependency renderer
scene=trimesh.Scene();out=[]
for name,m,c,g in parts:
    mat=trimesh.visual.material.PBRMaterial(name=name,baseColorFactor=[*c,1.],roughnessFactor=.83,metallicFactor=0.)
    m.visual=trimesh.visual.TextureVisuals(material=mat);scene.add_geometry(m,node_name=name,geom_name=name)
    b64=lambda a:base64.b64encode(a.tobytes()).decode('ascii')
    out.append([name,g,[round(float(x),4) for x in c],b64(np.asarray(m.vertices,dtype='<f4')),b64(np.asarray(m.vertex_normals,dtype='<f4')),b64(np.asarray(m.faces,dtype='<u2'))])
(ROOT/'public/models/eduardo-prototype.glb').write_bytes(scene.export(file_type='glb'))
(ROOT/'src/avatar-mesh.js').write_text('export const meshes='+json.dumps(out,separators=(',',':'))+';\n')
print(len(parts),'parts',sum(len(m.faces) for _,m,_,_ in parts),'triangles')
