export function initExperience(motion){
 const deck=document.querySelector('#projects'),prev=document.querySelector('#project-prev'),next=document.querySelector('#project-next');
 function buttons(){prev.disabled=deck.scrollLeft<4;next.disabled=deck.scrollLeft>=deck.scrollWidth-deck.clientWidth-4;let pt=document.documentElement.lang.startsWith('pt');prev.setAttribute('aria-label',pt?'Projeto anterior':'Previous project');next.setAttribute('aria-label',pt?'Próximo projeto':'Next project')}
 function move(dir){const card=deck.querySelector('.project');if(!card)return;deck.scrollBy({left:dir*(card.offsetWidth+16),behavior:motion.matches?'instant':'smooth'});}
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));deck.addEventListener('scroll',buttons,{passive:true});deck.addEventListener('keydown',e=>{if(e.target===deck&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});new ResizeObserver(buttons).observe(deck);new MutationObserver(buttons).observe(deck,{childList:true});
 deck.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||motion.matches)return;const c=e.target.closest('.project');if(!c)return;let b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.setProperty('--tilt-x',`${-y*5}deg`);c.style.setProperty('--tilt-y',`${x*6}deg`);});deck.addEventListener('pointerout',e=>{let c=e.target.closest('.project');if(c&&!c.contains(e.relatedTarget)){c.style.removeProperty('--tilt-x');c.style.removeProperty('--tilt-y')}});
 buttons();
}
