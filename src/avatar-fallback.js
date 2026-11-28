const inlineAtlas = false;
/* Actual pre-rendered views of the GLB geometry, not a second 3D engine.
   A small atlas keeps the guide expressive even without GPU support. */
export function initAvatarFallback(stage,journey){
 const canvas=document.querySelector('#avatar-animated-fallback'), atlas=document.querySelector('#avatar-views'),ctx=canvas.getContext('2d'),motion=journey.motion;if(!ctx)return;
 let raf=0,last=0,x=0,y=0,z=1,o=0,key='',ready=false;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function start(){if(!raf&&ready&&!document.hidden&&!stage.classList.contains('ready')&&!stage.classList.contains('guide-in-studio'))raf=requestAnimationFrame(frame)}
 function frame(t){raf=0;if(document.hidden||stage.classList.contains('ready')||stage.classList.contains('guide-in-studio'))return;
   const r=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
   if(t-last>=16||!key||canvas.width!==w||canvas.height!==h){const dt=last?Math.min(100,t-last):16;last=t;const p=journey.sample(t),k=motion.matches?1:1-Math.exp(-dt/85);x+=(p.x-x)*k;y+=(p.y-y)*k;z+=(p.zoom-z)*k;o+=(p.offset-o)*k;
     const cols=atlas.naturalWidth/360,rows=atlas.naturalHeight/432/2;const col=clamp(Math.round((x+.42)/.84*(cols-1)),0,cols-1),row=clamp(Math.round((y+.25)/.5*(rows-1)),0,rows-1)+(motion.matches?0:Math.abs(t%5200-4550)<95?rows:0);const breathe=motion.matches?0:Math.sin(t*.002)*h*.003;
     if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
     const hh=h*z,ww=hh*360/432,xx=(w-ww)/2+x*h*.018,yy=(h-hh)/2-o*h*.28*z+breathe;
     const next=[col,row,w,h,Math.round(xx),Math.round(yy),Math.round(hh)].join(':');if(key!==next){ctx.clearRect(0,0,w,h);ctx.drawImage(atlas,col*360,row*432,360,432,xx,yy,ww,hh);key=next;journey.report('atlas',t,x,y);}
     const view=`${col},${row}`;if(stage.dataset.fallbackView!==view)stage.dataset.fallbackView=view;if(stage.dataset.engine!=='atlas')stage.dataset.engine='atlas';if(!stage.classList.contains('fallback-animated'))stage.classList.add('fallback-animated');
   }
   if(!motion.matches)start();
 }
 function loaded(){if(atlas.naturalWidth){ready=true;start()}}
 atlas.addEventListener('error',()=>{stage.dataset.engine='image';stage.dataset.engineReason='Avatar atlas failed to load'});
 atlas.addEventListener('load',loaded);if(!atlas.getAttribute('src'))atlas.src=inlineAtlas?atlas.dataset.src:new URL('../public/avatar-views.webp',import.meta.url).href;if(atlas.complete)loaded();document.addEventListener('visibilitychange',start);motion.addEventListener('change',()=>{key='';start()});new ResizeObserver(()=>{key='';start()}).observe(stage);new MutationObserver(()=>{if(!stage.classList.contains('ready'))start()}).observe(stage,{attributes:true,attributeFilter:['class','data-scene']});
}
