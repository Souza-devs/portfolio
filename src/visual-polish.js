/* Localized light, bounded magnetic arrows and a non-blocking pointer halo. */
const offlinePolish = false;
export function initVisualPolish(motion){
 const root=document.documentElement, fine=matchMedia('(hover:hover) and (pointer:fine)');
 const halo=document.createElement('div');halo.className='pointer-halo';halo.setAttribute('aria-hidden','true');document.body.append(halo);
 let current=null, pending=0, point=null;
 const targets='.project,.pill,.tech-item,.dock-item,.scene-button,.controls button,.contact-links a,.contact-links button';
 function reset(){if(current){current.classList.remove('polish-hover');current.style.removeProperty('--mag-x');current.style.removeProperty('--mag-y');current=null;}halo.classList.remove('visible');}
 function update(){pending=0;if(!point||motion.matches||!fine.matches||document.querySelector('dialog[open]')){reset();return;}const {x,y}=point;const el=document.elementFromPoint(x,y)?.closest(targets);if(el!==current)reset();if(!el)return;current=el;current.classList.add('polish-hover');const r=el.getBoundingClientRect(),dx=x-r.left,dy=y-r.top;el.style.setProperty('--light-x',`${dx}px`);el.style.setProperty('--light-y',`${dy}px`);el.style.setProperty('--mag-x',`${Math.max(-5,Math.min(5,(dx/r.width-.5)*10))}px`);el.style.setProperty('--mag-y',`${Math.max(-4,Math.min(4,(dy/r.height-.5)*8))}px`);halo.style.transform=`translate3d(${x}px,${y}px,0)`;halo.classList.add('visible');}
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;point={x:e.clientX,y:e.clientY};if(!pending)pending=requestAnimationFrame(update);},{passive:true});
 document.addEventListener('pointerleave',()=>{point=null;reset()});addEventListener('blur',()=>{point=null;reset()});addEventListener('scroll',()=>{point=null;reset()},{passive:true});motion.addEventListener('change',reset);fine.addEventListener('change',reset);
 if(!offlinePolish)import('./brand-icons.js').then(({mountBrandIcons})=>{mountBrandIcons();new MutationObserver(mountBrandIcons).observe(root,{attributes:true,attributeFilter:['lang']});}).catch(()=>{});
}
