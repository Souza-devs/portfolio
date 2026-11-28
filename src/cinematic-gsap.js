import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function createCinematicDriver(items,paint){
 const timelines=[];const triggers=[];
 try{for(const item of items){const state={progress:0,entry:1};const draw=()=>paint(item,state.progress,state.entry);
  timelines.push(gsap.to(state,{progress:1,ease:'none',onUpdate:draw,scrollTrigger:{trigger:item.section,start:'top 70%',end:'bottom 30%',scrub:.18, invalidateOnRefresh:true}}));
  if(item.heading){state.entry=0;const trigger=ScrollTrigger.create({trigger:item.heading,start:'top 92%',end:'top 69%',onUpdate:self=>{state.entry=self.progress;draw();},onRefresh:self=>{state.entry=self.progress;draw();},onLeave:()=>{state.entry=1;draw();},onEnterBack:()=>{state.entry=1;draw();},onLeaveBack:()=>{state.entry=0;draw();}});triggers.push(trigger);}
  draw();}
 }catch(e){for(const t of timelines){t.scrollTrigger?.kill();t.kill();}for(const t of triggers)t.kill();throw e;}
 let timer=0;return {refresh(){clearTimeout(timer);timer=setTimeout(()=>ScrollTrigger.refresh(),120);},destroy(){clearTimeout(timer);for(const t of timelines){t.scrollTrigger?.kill();t.kill();}for(const t of triggers)t.kill();}};
}
