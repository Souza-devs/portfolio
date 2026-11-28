/* One persistent avatar, positioned over layout anchors (no cloned canvases).
   Scroll/resize updates are batched; only transitions schedule extra frames. */
export function initAvatarJourney(){
 const stage=document.querySelector('#avatar-stage'), fallback=document.querySelector('#avatar-fallback'), systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
 let mode='on';try{mode=localStorage.getItem('esg-avatar-motion')||'on'}catch{};if(!['auto','on','off'].includes(mode))mode='on';
 const listeners=new Set();const motion={get matches(){return mode==='off'||(mode==='auto'&&systemMotion.matches)},addEventListener(type,fn){if(type==='change')listeners.add(fn)}};
 function notify(){document.documentElement.dataset.motion=motion.matches?'reduced':'full';for(const fn of listeners)fn();}
 notify();
 systemMotion.addEventListener('change',notify);
 let frames=0,rendered=null,lastReport=0;
 function report(engine,t,x,y){frames++;rendered={engine,t,x,y,frames};if(t-lastReport>200){lastReport=t;stage.dataset.renderedFrames=String(frames);}}

 const ids=['home','about','work','studio','hardware','stack','journey','interests','contact'];
 const poses={home:[0,0,1,0,1],about:[-.09,-.03,1.09,-.06,.85],work:[-.16,.03,1.03,0,.8],studio:[-.14,.01,1.03,0,.8],hardware:[-.24,.08,1.06,-.02,.72],stack:[-.19,.01,1.03,0,.9],journey:[-.10,-.04,1.08,-.06,.8],interests:[.09,-.04,1.05,-.04,1],contact:[-.06,-.04,1.11,-.07,.85]};
 const captions={home:['FIG. 01 / ESG.','FIG. 01 / ESG.'],about:['01 / OLÁ!','01 / HELLO!'],work:['02 / PROJETOS','02 / PROJECTS'],studio:['02.3 / ESTÚDIO','02.3 / STUDIO'],hardware:['02.5 / HARDWARE','02.5 / HARDWARE'],stack:['03 / STACK','03 / STACK'],journey:['04 / TRAJETÓRIA','04 / JOURNEY'],interests:['05 / INTERESSES','05 / INTERESTS'],contact:['06 / ATÉ LOGO','06 / SEE YOU']};
 const sections=ids.map(id=>document.getElementById(id)), slots={home:document.querySelector('#avatar-home-slot')};
 for(const id of ids.slice(1)){
   const header=document.querySelector(`#${id} .section-head`), slot=document.createElement('div');slot.className='avatar-slot section-avatar-slot';slot.dataset.avatarSlot=id;slot.setAttribute('aria-hidden','true');header.append(slot);slots[id]=slot;
 }
 const label=stage.querySelector('.avatar-label');let current='home',blendFrom='home',blendTo='home',blend=0,compact=false,rect=null,target=null,raf=0,last=0,pointer={x:0,y:0},reactUntil=0,reacted='',lastPointer=-10000,testStarted=-Infinity;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const isPt=()=>document.documentElement.lang.startsWith('pt');
 function activeSection(){let id='home';const line=innerHeight*.38;for(const el of sections)if(el.getBoundingClientRect().top<=line)id=el.id; if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)id='contact';return id;}
 function measure(){
   const id=activeSection();
   // Blend neighbouring poses continuously through the scroll threshold.
   const line=innerHeight*.38, band=Math.min(180,innerHeight*.24);blendFrom=id;blendTo=id;blend=0;
   for(let i=1;i<sections.length;i++){const delta=sections[i].getBoundingClientRect().top-line;if(Math.abs(delta)<band){blendFrom=ids[i-1];blendTo=ids[i];const u=clamp((band-delta)/(2*band),0,1);blend=u*u*(3-2*u);break;}}
   const r=slots[id].getBoundingClientRect(), mobile=innerWidth<=900, top=document.querySelector('.header').getBoundingClientRect().bottom, bottom=mobile?document.querySelector('#dock').getBoundingClientRect().top-8:innerHeight-12;
   // The hero can extend outside the viewport; once its centre is no longer visible,
   // the guide docks unobtrusively. Section slots reserve space for the larger avatar.
   const anchored=id==='studio'?false:id==='home'?r.bottom>top+120&&r.top<bottom-100:r.top>=top-12&&r.bottom<=bottom+12;
   stage.classList.toggle('guide-in-studio',id==='studio'&&document.querySelector('#room-canvas').getBoundingClientRect().bottom>top+100&&document.querySelector('#room-canvas').getBoundingClientRect().top<bottom-100);const mini=!anchored, size=mobile?78:106;
   const next=mini?{x:innerWidth-size-12,y:Math.max(top+8,bottom-size-8),w:size,h:size}:{x:r.left,y:r.top,w:r.width,h:r.height};
   if(id!==current){current=id;reactUntil=performance.now()+550;reacted='section';}
   compact=mini; stage.dataset.scene=current;stage.classList.toggle('guide-compact',compact);stage.classList.toggle('guide-home',id==='home'&&!compact);label.textContent=compact?'ESG.':captions[id][isPt()?0:1];
   target=next; if(!rect||motion.matches)rect={...target};request();
 }
 function request(){if(!raf&&!document.hidden)raf=requestAnimationFrame(update)}
 function update(t){raf=0;const dt=last?Math.min(48,t-last):16;last=t;if(!target)return;let moving=false;const rate=motion.matches?1:1-Math.exp(-dt/64);for(const k of ['x','y','w','h']){const diff=target[k]-rect[k];rect[k]+=diff*rate;if(Math.abs(diff)>.35)moving=true;else rect[k]=target[k];}
   stage.style.transform=`translate3d(${rect.x.toFixed(2)}px,${rect.y.toFixed(2)}px,0)`;stage.style.width=`${rect.w.toFixed(2)}px`;stage.style.height=`${rect.h.toFixed(2)}px`;stage.classList.add('guide-positioned');
   // If WebGL is unavailable, the image still responds to pointer input, without pretending to be 3D.
   const p=sample(t);if(!stage.classList.contains('ready'))fallback.style.transform=motion.matches?'none':`translate(${p.x*10}px,${p.y*8}px) rotate(${p.x*3}deg)`;
   if(moving)request();
 }
 function sample(t){const [yaw,pitch,zoom,offset,strength]=motion.matches?poses[current]:poses[blendFrom].map((v,i)=>v+(poses[blendTo][i]-v)*blend);const reaction=t<reactUntil?Math.sin(Math.PI*clamp((reactUntil-t)/(reacted==='section'?550:420),0,1)):0;const idle=t-lastPointer>4000;const test=t-testStarted;const testing=test>=0&&test<4200;const cx=testing?.55*Math.sin(test/4200*Math.PI*4):idle?.12*Math.sin(t*.0011):pointer.x,cy=testing?.23*Math.sin(test/4200*Math.PI*2):idle?.045*Math.sin(t*.0013):pointer.y;return {x:motion.matches?0:clamp(yaw+cx*strength,-.55,.55),y:motion.matches?0:clamp(pitch+cy*strength-reaction*.055,-.30,.30),zoom:compact?1.75:zoom,offset:compact?-.55:offset,brow:motion.matches?0:reaction*.035,compact};}
 function track(e){if(e.type==='pointermove'&&e.pointerType==='touch'&&!e.isPrimary)return;const r=stage.getBoundingClientRect();pointer.x=clamp((e.clientX-r.left-r.width/2)/Math.max(r.width*.95,1)*.85,-.55,.55);pointer.y=clamp((e.clientY-r.top-r.height/2)/Math.max(r.height,1)*.65,-.28,.28);lastPointer=performance.now();request();}
 function reaction(e){const el=e.target.closest('.tech-item,.project,.cpu-parts button,.scene-button,.dock-item,.contact-links a,.pill');if(!el)return;if(e.type==='pointerover'&&(e.pointerType!=='mouse'||el.contains(e.relatedTarget)))return;reactUntil=performance.now()+420;reacted='interaction';const r=el.getBoundingClientRect();track({type:'pointerdown',clientX:r.left+r.width/2,clientY:r.top+r.height/2});}
 let pending=0;function queue(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;measure()})}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});addEventListener('pointermove',track,{passive:true});addEventListener('pointerdown',track,{passive:true});document.addEventListener('pointerover',reaction,{passive:true});document.addEventListener('focusin',reaction);document.addEventListener('pointerdown',reaction,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue()});motion.addEventListener('change',queue);new ResizeObserver(queue).observe(document.querySelector('main'));new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 measure();return {sample,motion,systemMotion,get mode(){return mode},get rendered(){return rendered},report,setMode(value){if(!['auto','on','off'].includes(value))return;mode=value;try{localStorage.setItem('esg-avatar-motion',mode)}catch{}notify();request();},test(){testStarted=performance.now();request();notify();}};
}
