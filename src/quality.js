// Adaptive raster resolution. Independent of the accessibility motion setting.
const QUALITY_PROFILES={eco:{dpr:1,shadows:false},balanced:{dpr:1.35,shadows:true},high:{dpr:1.75,shadows:true}};
const qualityOrder=['eco','balanced','high'];
let qualityMode='high',qualityLevel='high',qualityFPS=null;
function qualityInitial(){return matchMedia('(pointer:coarse)').matches||navigator.deviceMemory&&navigator.deviceMemory<=4?'balanced':'high';}
export function qualitySettings(){return {...QUALITY_PROFILES[qualityLevel],level:qualityLevel,mode:qualityMode,fps:qualityFPS};}
function qualityApply(level){if(level===qualityLevel&&document.documentElement.dataset.quality===level)return;qualityLevel=level;document.documentElement.dataset.quality=level;document.dispatchEvent(new Event('esgqualitychange'));}
export function initQuality(motion){
 const select=document.querySelector('#quality-mode'),label=document.querySelector('#quality-label'),readout=document.querySelector('#quality-readout');
 try{qualityMode=localStorage.getItem('esg-quality')||'high'}catch{}if(!['auto',...qualityOrder].includes(qualityMode))qualityMode='high';
 const diagnostics=document.querySelector('#avatar-diagnostic');
 const needsSampling=()=>qualityMode==='auto'||!!diagnostics?.open;
 let raf=0,start=0,count=0,bad=0,good=0;
 const pt=()=>document.documentElement.lang.startsWith('pt');
 function localize(){label.textContent=pt()?'Qualidade gráfica':'Graphics quality';const names=pt()?['Automática','Econômica','Equilibrada','Alta']:['Automatic','Economy','Balanced','High'];[...select.options].forEach((o,i)=>o.textContent=names[i]);show();}
 function show(){const names=pt()?{eco:'Econômica',balanced:'Equilibrada',high:'Alta'}:{eco:'Economy',balanced:'Balanced',high:'High'};readout.textContent=names[qualityLevel]+' · '+(qualityFPS===null?'—':qualityFPS+' FPS')+' · '+(pt()?'limite de pixels':'pixel ratio cap')+' '+QUALITY_PROFILES[qualityLevel].dpr+'×';}
 function reset(){start=0;count=0;bad=0;good=0;qualityFPS=null;show();}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;reset();}
 function tick(t){raf=0;if(document.hidden||motion.matches||!needsSampling()){reset();return;}if(!start)start=t;else count++;if(t-start>=2200){qualityFPS=Math.round(count*1000/(t-start));start=t;count=0;const idx=qualityOrder.indexOf(qualityLevel);if(qualityMode==='auto'){bad=qualityFPS<43?bad+1:0;good=qualityFPS>=56?good+1:0;if(bad>=2&&idx>0){qualityApply(qualityOrder[idx-1]);bad=good=0;}else if(good>=4&&idx<2&&qualityOrder.indexOf(qualityInitial())>idx){qualityApply(qualityOrder[idx+1]);bad=good=0;}}show();}raf=requestAnimationFrame(tick);}
 function restart(){stop();if(!document.hidden&&!motion.matches&&needsSampling())raf=requestAnimationFrame(tick);}
 function choose(){qualityMode=select.value;try{localStorage.setItem('esg-quality',qualityMode)}catch{}qualityApply(qualityMode==='auto'?qualityInitial():qualityMode);restart();}
 select.value=qualityMode;qualityApply(qualityMode==='auto'?qualityInitial():qualityMode);select.addEventListener('change',choose);document.addEventListener('visibilitychange',restart);motion.addEventListener('change',restart);new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});if(diagnostics)new MutationObserver(restart).observe(diagnostics,{attributes:true,attributeFilter:['open']});localize();restart();
}
