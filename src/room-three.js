import {qualitySettings} from './quality.js';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {styleAvatar} from './avatar-materials.js';

// The room has a dedicated GPU canvas, while room.js owns input, time and accessibility.
export async function createThreeRoom(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl)throw new Error('WebGL 2 unavailable');
 const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,powerPreference:'high-performance'});
 try{
 renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera(-4,4,3,-3,.1,50), origin=new THREE.Vector3(0,1.7,0);
 const mat=(color,roughness=.75,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 const graphite=mat(0x24262b), wood=mat(0x4a4847,.75), black=mat(0x17181c), steel=mat(0x70747b,.38,.55), cloth=mat(0x222327,.9), skin=mat(0xc99270,.82), key=mat(0x42464e),activeKey=new THREE.MeshStandardMaterial({color:0x9dbcd0,emissive:0x7ea8cf,emissiveIntensity:.9,roughness:.65});
 const boxCache=new Map(), sphere=new THREE.SphereGeometry(1,24,16);
 function block(x,y,z,w,h,d,material,parent=scene,r=.035){const rad=Math.min(r,w/2,h/2,d/2),id=[w,h,d,rad].join('/');if(!boxCache.has(id))boxCache.set(id,new RoundedBoxGeometry(w,h,d,3,rad));const m=new THREE.Mesh(boxCache.get(id),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
 function oval(x,y,z,sx,sy,sz,material,parent=scene){const m=new THREE.Mesh(sphere,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
 const hemi=new THREE.HemisphereLight(0xeaf1ff,0x555258,1.25);scene.add(hemi);
 function lamp(color,intensity,x,y,z){const l=new THREE.DirectionalLight(color,intensity);l.position.set(x,y,z);scene.add(l);return l;}
 const main=lamp(0xfff0e4,2.2,-3,7,5);main.castShadow=true;main.shadow.mapSize.set(1024,1024);Object.assign(main.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:20});main.shadow.bias=-.0003;main.shadow.normalBias=.025;lamp(0xdde8ff,1.15,5,3,3);lamp(0xffffff,1.7,1,4,-5);
 const screenLight=new THREE.PointLight(0xb4d9ff,3.1,3,2);screenLight.position.set(-.18,2.65,-.12);scene.add(screenLight);
 // Platform, office chair and desk.
 const base=block(0,-.09,0,6.35,.18,4.65,mat(0x24262b),scene,.1);
 const grid=new THREE.GridHelper(5.9,18,0x65676e,0x3a3d43);grid.position.y=.008;scene.add(grid);
 block(.65,1.02,-1.02,1.02,.18,.92,black);block(.65,1.68,-1.43,1.02,1.26,.19,black,scene,.09);block(.65,.52,-1.02,.16,.95,.16,steel);block(.65,.12,-1.02,1.15,.12,.15,graphite);block(.65,.12,-1.02,.15,.12,1.12,graphite);
 block(0,1.52,.68,5.1,.18,1.85,wood,scene,.06);for(const x of [-2.3,2.3])for(const z of [-.05,1.4])block(x,.75,z,.14,1.44,.14,steel);
 // Monitor assembly. Its local +Z side faces the seated character.
 const monitor=new THREE.Group();monitor.position.set(-1.24,2.45,.6);monitor.rotation.y=1.20;scene.add(monitor);
 block(0,-.79,0,.68,.08,.46,graphite,monitor);block(0,-.49,0,.14,.64,.14,steel,monitor);block(0,0,0,1.94,1.14,.14,black,monitor,.06);
 const screen=document.createElement('canvas');screen.width=768;screen.height=432;const ctx=screen.getContext('2d');const tex=new THREE.CanvasTexture(screen);tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearFilter;
 const display=new THREE.Mesh(new THREE.PlaneGeometry(1.82,1.02),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));display.position.z=.076;monitor.add(display);
 const lines=['// ESG. / developer room','const system = new Portfolio();','async function boot() {','  await system.init();','  const cpu = new Processor(8);','  cpu.load(program);','  while (cpu.running) {','    cpu.step();','    await nextFrame();','  }','  return system.ready;','}'];let prevRow=-1;
 function code(t){const n=Math.floor(t*3)%lines.length;if(n===prevRow)return;prevRow=n;ctx.fillStyle='#111820';ctx.fillRect(0,0,768,432);ctx.fillStyle='#222b35';ctx.fillRect(0,0,768,39);ctx.fillStyle='#b7c9dc';ctx.font='17px monospace';ctx.fillText('ESG. / main.js',24,25);ctx.fillStyle='#476076';ctx.fillRect(18,55,5,355);for(let i=0;i<lines.length;i++){const y=79+i*27;if(i===n){ctx.fillStyle='#26384a';ctx.fillRect(38,y-19,706,26)}ctx.font='19px monospace';ctx.fillStyle='#647689';ctx.fillText(String(i+1).padStart(2,'0'),49,y);ctx.fillStyle=i===0?'#899caa':i%3===1?'#a8d4ff':'#dbe3e9';ctx.fillText(lines[i],102,y);if(i===n){ctx.fillStyle='#d5edff';ctx.fillRect(107+lines[i].length*11.4,y-17,3,22)}}tex.needsUpdate=true;}
 block(.53,1.635,.43,1.18,.06,.44,black);const keys=[];for(let i=0;i<4;i++)for(let j=0;j<11;j++)keys.push(block(.035+j*.099,1.675,.275+i*.1,.074,.025,.076,key,scene,.008));oval(1.37,1.65,.47,.13,.065,.20,graphite);
 const tower=block(2.22,1.98,.87,.49,.74,.66,black);block(2.22,2.10,1.21,.32,.27,.018,steel);const ledMat=new THREE.MeshStandardMaterial({color:0xb6d6ea,emissive:0x82bde6,emissiveIntensity:.8});block(2.22,1.76,1.21,.065,.065,.018,ledMat);for(let i=0;i<4;i++)block(2.22,1.94+i*.045,1.225,.25,.012,.008,black);
 // Small desk lamp and notebook add depth, without external assets.
 block(-2.08,1.65,-.01,.44,.08,.40,graphite);block(-2.08,2.05,-.01,.055,.78,.055,steel);block(-1.88,2.43,-.01,.50,.065,.13,graphite);block(-1.69,2.39,-.01,.16,.026,.11,ledMat);block(1.55,1.64,1.08,.45,.06,.34,graphite);block(1.55,1.68,1.08,.41,.02,.30,mat(0xc5c5c5));
 const avatar=new THREE.Group();avatar.position.set(.65,2.34,-.87);avatar.scale.setScalar(.66);avatar.rotation.y=-.22;scene.add(avatar);
 const gltf=await new GLTFLoader().loadAsync(new URL('../public/models/eduardo-prototype.glb',import.meta.url).href);avatar.add(gltf.scene);const head=new THREE.Group();head.position.y=.34;avatar.add(head);scene.updateMatrixWorld(true);const meshes=[];gltf.scene.traverse(o=>{if(o.isMesh)meshes.push(o)});const eyes=[],brows=[];
 for(const m of meshes){styleAvatar(m);const n=m.name.toLowerCase().replace(/[\s_]/g,'');if(n.startsWith('shoulder')){m.visible=false;continue;}if(!/^(face|ear|hair|brow|blackeye)/.test(n))continue;head.attach(m);if(/^(blackeye|brow)/.test(n)){m.geometry=m.geometry.clone();m.geometry.computeBoundingBox();const center=m.geometry.boundingBox.getCenter(new THREE.Vector3());m.geometry.translate(-center.x,-center.y,-center.z);m.position.add(center.applyQuaternion(m.quaternion));const item={mesh:m,base:m.position.clone(),sy:m.scale.y};if(n.startsWith('blackeye')){m.material=new THREE.MeshBasicMaterial({color:0x050505});eyes.push(item)}else brows.push(item)}}
 if(eyes.length!==2)throw new Error('Invalid avatar mesh hierarchy');
 const Y=new THREE.Vector3(0,1,0);function limb(radius,material){return oval(0,0,0,radius,1,radius,material)}function place(m,a,b,r){const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),delta=vb.clone().sub(va);m.position.copy(va.add(vb).multiplyScalar(.5));m.quaternion.setFromUnitVectors(Y,delta.clone().normalize());m.scale.set(r,delta.length()/2+r*.48,r);}
 const arms=[];for(const side of [-1,1]){const x=.65+side*.31;place(limb(.20,cloth),[x,1.15,-.9],[x,.88,-.05],.20);place(limb(.16,cloth),[x,.88,-.05],[x,.25,.12],.16);block(x,.14,.30,.34,.23,.56,black);arms.push({side,upper:limb(.19,cloth),lower:limb(.15,cloth),hand:oval(0,0,0,.125,.075,.16,skin),fingers:Array.from({length:4},()=>oval(0,0,0,.029,.029,.075,skin))});}
 let width=0,height=0,d0=0,lost=false,frame=0,previousKey=-1;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
 function draw({w,h,yaw,pitch,zoom,focus=0,lx,ly,clock,animated,theme}){if(lost)throw new Error('Studio WebGL context lost');const q=qualitySettings(),d=Math.min(devicePixelRatio||1,q.dpr);if(renderer.shadowMap.enabled!==q.shadows){renderer.shadowMap.enabled=q.shadows;main.castShadow=q.shadows;scene.traverse(o=>{if(o.isMesh&&o.material)o.material.needsUpdate=true;});}if(w!==width||h!==height||d!==d0){width=w;height=h;d0=d;renderer.setPixelRatio(d);renderer.setSize(w,h,false);}const half=Math.max(2.75,3.8*h/w)/zoom;camera.left=-half*w/h;camera.right=half*w/h;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();origin.set(2.22*focus,1.7+.28*focus,.87*focus);camera.position.set(origin.x+10*Math.sin(yaw)*Math.cos(pitch),origin.y+10*Math.sin(pitch),origin.z+10*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(origin);
 const breath=animated?Math.sin(clock*2)*.018:0;avatar.position.y=2.34+breath;head.rotation.set(ly,-.15+lx,.035*lx,'YXZ');const blink=animated?1-.94*Math.exp(-Math.pow((clock%5.2-4.5)/.08,2)):1;for(const e of eyes){e.mesh.scale.y=e.sy*blink;e.mesh.position.x=e.base.x+lx*.02;e.mesh.position.y=e.base.y-ly*.018;}for(const b of brows)b.mesh.position.y=b.base.y+Math.abs(lx)*.025;
 for(const a of arms){const s=a.side,bob=animated?Math.sin(clock*9+(s===1?Math.PI:0))*.027:0,hand=[.58+s*.27,1.72+bob,.39],elbow=[.65+s*.68,1.59+breath*.5,-.25];place(a.upper,[.65+s*.50,1.97+breath,-.82],elbow,.19);place(a.lower,elbow,hand,.15);a.hand.position.set(...hand);a.fingers.forEach((f,i)=>f.position.set(hand[0]+(i-1.5)*.049,hand[1]-.015+(animated?Math.sin(clock*12+i)*.010:0),hand[2]+.105));}
 const ki=Math.floor(clock*13)%keys.length;if(ki!==previousKey){if(previousKey>=0)keys[previousKey].material=key;keys[ki].material=activeKey;previousKey=ki;}code(clock);screenLight.intensity=animated?3+.2*Math.sin(clock*1.8):3;ledMat.emissiveIntensity=animated?.75+.25*Math.sin(clock*3):.8;grid.visible=theme!=='light';base.material.color.setHex(theme==='light'?0x9b9b9d:0x24262b);renderer.render(scene,camera);canvas.dataset.frames=String(++frame);}
 return {draw,dispose(){renderer.dispose();tex.dispose();}};
 }catch(err){renderer.dispose();throw err;}
}
