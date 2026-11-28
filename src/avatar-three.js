import {qualitySettings} from './quality.js';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {styleAvatar} from './avatar-materials.js';
// Uses the existing original GLB. Separate movable meshes are not a skeletal rig.
export async function initThreeAvatar(canvas,stage,journey){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl)throw Error('WebGL 2 unavailable');
 const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 try{
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03;
  const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,30);camera.position.set(0,-.13,6);camera.lookAt(0,-.13,0);
  scene.add(new THREE.HemisphereLight(0xffffff,0x59545a,1.45));
  function light(color,intensity,x,y,z){const l=new THREE.DirectionalLight(color,intensity);l.position.set(x,y,z);scene.add(l);}
  light(0xfff3e8,2.25,-3,4,5);light(0xe1e8ff,.85,3,1,4);light(0xffffff,2.6,1,3,-4);
  const gltf=await new GLTFLoader().loadAsync(new URL('../public/models/eduardo-prototype.glb',import.meta.url).href);
  const body=new THREE.Group(),head=new THREE.Group();scene.add(body);body.add(head);head.position.set(0,.34,0);body.add(gltf.scene);scene.updateMatrixWorld(true);
  const meshes=[];gltf.scene.traverse(o=>{if(o.isMesh)meshes.push(o);});
  const eyes=[],brows=[];let moved=0;
  for(const mesh of meshes){styleAvatar(mesh);const name=mesh.name.toLowerCase().replace(/[\s_]/g,'');if(!/^(face|ear|hair|brow|blackeye)/.test(name))continue;head.attach(mesh);moved++;
   if(/blackeye|brow/.test(name)){
    // Centre each local mesh so scaling the eye does not move its centre.
    mesh.geometry=mesh.geometry.clone();mesh.geometry.computeBoundingBox();const center=mesh.geometry.boundingBox.getCenter(new THREE.Vector3());mesh.geometry.translate(-center.x,-center.y,-center.z);mesh.position.add(center.applyQuaternion(mesh.quaternion));
    const item={mesh,base:mesh.position.clone(),scale:mesh.scale.clone()};if(name.startsWith('blackeye')){mesh.material=new THREE.MeshBasicMaterial({color:0x080808});eyes.push(item);}else brows.push(item);
   }
  }
  if(!moved||eyes.length!==2)throw Error('GLB head/eye mesh names not recognised');
  const motion=journey.motion;let last=0,raf=0,visible=true,lost=false,pose={x:0,y:0,zoom:1,offset:0,brow:0},w0=0,h0=0,d0=0;
  function draw(t){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);const d=Math.min(devicePixelRatio||1,qualitySettings().dpr);if(w!==w0||h!==h0||d!==d0){w0=w;h0=h;d0=d;renderer.setPixelRatio(d);renderer.setSize(w,h,false);}
   const target=journey.sample(t),dt=last?Math.min(50,t-last):16;last=t;const k=motion.matches?1:1-Math.exp(-dt/85);for(const key of Object.keys(pose))pose[key]+=(target[key]-pose[key])*k;
   const half=1/.56/pose.zoom;camera.left=-half*w/h;camera.right=half*w/h;camera.top=half;camera.bottom=-half;camera.position.y=-.13-pose.offset;camera.updateProjectionMatrix();
   head.rotation.set(pose.y,pose.x,pose.x*.10,'YXZ');body.position.y=motion.matches?0:Math.sin(t*.002)*.013;
   const blink=motion.matches?1:1-.94*Math.exp(-Math.pow((t%5200-4550)/80,2));for(const e of eyes){e.mesh.scale.y=e.scale.y*blink;e.mesh.position.set(e.base.x+pose.x*.034,e.base.y-pose.y*.028,e.base.z);}for(const e of brows)e.mesh.position.y=e.base.y+pose.brow;
   renderer.render(scene,camera);journey.report('three',t,head.rotation.y,head.rotation.x);
  }
  function start(){if(!raf&&!lost&&!document.hidden&&!stage.classList.contains('guide-in-studio'))raf=requestAnimationFrame(tick);}
  function tick(t){raf=0;if(lost||document.hidden||stage.classList.contains('guide-in-studio'))return;try{draw(t);}catch(error){lost=true;stage.classList.remove('ready');stage.dataset.engine='atlas';stage.dataset.engineReason=`Three.js render: ${error.message}`;return;}if(!motion.matches)start();}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;stage.classList.remove('ready');stage.dataset.engine='atlas';stage.dataset.engineReason='Three.js WebGL context lost';});
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;stage.dataset.engine='three';stage.classList.add('ready');start();});
  new ResizeObserver(start).observe(stage);new MutationObserver(start).observe(stage,{attributes:true,attributeFilter:['class']});window.addEventListener('resize',start);document.addEventListener('esgqualitychange',start);document.addEventListener('visibilitychange',start);motion.addEventListener('change',start);
  draw(performance.now());stage.dataset.engine='three';stage.dataset.engineReason='GLB loaded / WebGL 2';stage.classList.add('ready');start();
 }catch(error){renderer.dispose();throw error;}
}
