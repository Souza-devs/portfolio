/* Progressive enhancement: content stays readable even when JS or GSAP fails. */
const offlineCinematic = false;
export function initCinematic(journey){
 const root=document.documentElement, motion=journey.motion, sections=[...document.querySelectorAll('main > section')];
 const items=sections.map(section=>{const heading=section.querySelector('.display')||section.querySelector('.hero-left h1');const head=section.querySelector('.section-head')||section.querySelector('.hero-top');const bar=document.createElement('span');bar.className='cinematic-progress';bar.setAttribute('aria-hidden','true');head.append(bar);return {section,heading,bar};});
 const intro=document.querySelector('#esg-intro');let frame=0,driver=null,ready=false;
 const clamp=(x)=>Math.max(0,Math.min(1,x));
 function paint(item,p,entry){item.section.style.setProperty('--scene-progress',clamp(p).toFixed(4));if(item.heading)item.heading.style.setProperty('--scene-entry',clamp(entry).toFixed(4));}
 function reset(){for(const i of items)paint(i,0,1);}
 function update(){frame=0;if(motion.matches){reset();return;}if(driver)return;for(const item of items){const r=item.section.getBoundingClientRect();const h=item.heading?.getBoundingClientRect();paint(item,(innerHeight*.7-r.top)/(r.height+innerHeight*.4),h?(innerHeight*.92-h.top)/(innerHeight*.23):1);}}
 function queue(){if(!frame)frame=requestAnimationFrame(update);}
 function closeIntro(){if(!intro||intro.hidden)return;intro.classList.add('intro-out');setTimeout(()=>{intro.hidden=true;},motion.matches?0:250);}
 let seen=false;try{seen=sessionStorage.getItem('esg-intro-seen')==='1';}catch{}
 if(intro&&!seen&&!motion.matches&&!location.hash&&scrollY<30){intro.hidden=false;try{sessionStorage.setItem('esg-intro-seen','1')}catch{};setTimeout(closeIntro,620);addEventListener('pointerdown',closeIntro,{once:true});addEventListener('keydown',closeIntro,{once:true});addEventListener('scroll',closeIntro,{once:true,passive:true});}
 function configure(){if(motion.matches){closeIntro();driver?.destroy();driver=null;reset();root.dataset.cinematic='reduced';}else{if(ready&&!driver){try{driver=ready(items,paint);root.dataset.cinematic='gsap';}catch(e){console.warn('GSAP unavailable; native scroll enabled',e);root.dataset.cinematic='native';}}else if(!driver){root.dataset.cinematic='native';}queue();}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});motion.addEventListener('change',configure);document.addEventListener('visibilitychange',queue);new ResizeObserver(()=>{queue();driver?.refresh();}).observe(document.querySelector('main'));new MutationObserver(()=>{queue();driver?.refresh();}).observe(root,{attributes:true,attributeFilter:['lang']});configure();
 if(!offlineCinematic){let loading=false;const enhance=()=>{if(loading||motion.matches||document.hidden)return;loading=true;import('./cinematic-gsap.js').then(m=>{ready=m.createCinematicDriver;configure();}).catch(()=>{root.dataset.cinematic=motion.matches?'reduced':'native';queue();});};const schedule=()=>{if('requestIdleCallback' in window)requestIdleCallback(enhance,{timeout:1200});else setTimeout(enhance,0);};if(document.readyState==='complete')schedule();else addEventListener('load',schedule,{once:true});addEventListener('scroll',enhance,{passive:true});motion.addEventListener('change',enhance);document.addEventListener('visibilitychange',enhance);}
}
