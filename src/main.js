import {initFinalContent,renderFinalContent} from './final-content.js';
import {initQuality} from './quality.js';
import {initVisualPolish} from './visual-polish.js';
import {initCinematic} from './cinematic.js';
import {initAvatarEngine,initAvatarDiagnostics} from './avatar-engine.js';
import {initCPUArchitecture} from './cpu-architecture.js';
import {initTerminal} from './terminal.js';
import {initHardware} from './hardware.js';
import {initExperience} from './experience.js';
import {renderInteractive,initInteractive,techMarkup} from './interactive.js';
import {initBrand} from './brand.js';
import {translations,projects,stack,timeline,interests} from './data.js';
import {initAvatarFallback} from './avatar-fallback.js';
import {initAvatarJourney} from './avatar-journey.js';
const spaceScreenshot = new URL('../public/space-invaders.png',import.meta.url).href;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const saved=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};const store=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=saved('esg-lang','pt');if(!['pt','en'].includes(lang))lang='pt';let theme=saved('esg-theme','dark');if(!['light','dark'].includes(theme))theme='dark';
const arts={focus:`<circle cx="180" cy="100" r="53"/><circle cx="180" cy="100" r="34" stroke-dasharray="4 8"/><circle cx="180" cy="100" r="12" fill="currentColor"/><path d="M180 28v32m0 80v32M108 100h32m80 0h32"/>`,diet:`<rect x="113" y="40" width="134" height="120" rx="14"/><path d="M126 108h22l13-30 17 52 14-33 10 11h32" stroke-width="3"/><path d="M130 58h49m-49 86h70" opacity=".45"/>`,game:`<g fill="currentColor" stroke="none"><path d="M141 58h12v12h12V58h30v12h12V58h12v12h12v40h-12v12h-16v-12h-46v12h-16v-12h-12V70h12zm12 22v13h13V80zm54 0h-13v13h13z" fill-rule="evenodd"/><path d="M170 150h20v10h20v11h-60v-11h20z"/></g>`,chip:`<rect x="125" y="44" width="110" height="110" rx="8"/><rect x="145" y="64" width="70" height="70" rx="3"/><path d="M138 30v14m20-14v14m22-14v14m22-14v14m20-14v14M138 154v14m20-14v14m22-14v14m22-14v14m20-14v14M111 57h14m-14 20h14m-14 22h14m-14 22h14m-14 20h14m110-84h14m-14 20h14m-14 22h14m-14 22h14m-14 20h14"/><text x="180" y="107" text-anchor="middle" fill="currentColor" stroke="none" font-family="monospace" font-size="20">CPU</text>`,data:`<path d="M100 155h160M112 144v-40h24v40m17 0V82h24v62m17 0V54h24v90m17 0V94h24v50" stroke-width="2"/>`,code:`<path d="M149 60l-41 40 41 40m62-80 41 40-41 40m-17-95-28 110" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`};
function render(){const t=translations[lang];document.documentElement.lang=lang==='pt'?'pt-BR':'en';$$('[data-i]').forEach(el=>{let v=t[el.dataset.i];if(v===undefined)return;if(['aboutTitle','workTitle','stackTitle','journeyTitle','interestsTitle','contactTitle','hardwareTitle'].includes(el.dataset.i))el.innerHTML=v;else el.textContent=v});$('#lang').textContent=lang==='pt'?'EN':'PT';$('#lang').setAttribute('aria-label',lang==='pt'?'Switch to English':'Mudar para português');updateThemeControl();$('#menu').setAttribute('aria-label',t.menu);$('#copy-status').textContent='';
$('#projects').innerHTML=projects.map((p,i)=>`<article class="project"><div class="project-art" aria-hidden="true"><span class="art-index">/ 0${i+1}</span>${p.art==='game'?'<img class="project-screenshot" src="'+spaceScreenshot+'" alt="" loading="lazy">':`<svg viewBox="0 0 360 200" fill="none" stroke="currentColor" stroke-width="1.6">${arts[p.art]}</svg>`}</div><div class="project-content"><div class="project-meta"><span>${t[p.type]}</span><span>${p.status?t[p.status]:''}</span></div><h3>${p.title}</h3><p>${p[lang]}</p><div class="project-tags">${p.tags.map(x=>`<span class="tag">${x}</span>`).join('')}</div>${p.art==='chip'?`<a class="project-link" href="#hardware">${lang==='pt'?'Explorar modelo 3D ↗':'Explore 3D model ↗'}</a>`:''}${p.url?`<a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${t.repo}</a>`:''}<button type="button" class="project-link detail-trigger" data-project-detail="${i}">${lang==='pt'?'Ver detalhes ↗':'View details ↗'}</button></div></article>`).join('');
$('#stack-items').innerHTML=stack.map(([name,items])=>`<article class="stack-group"><h3>${t[name]}</h3><div class="stack-tags">${items.map(x=>techMarkup(x,lang)).join('')}</div></article>`).join('');
$('#timeline').innerHTML=timeline.map(e=>`<article class="timeline-item"><time>${e.date==='current'?(lang==='pt'?'ATUAL':'CURRENT'):e.date==='unknown'?'—':e.date}</time><div><h3>${lang==='en'&&e.titleEn?e.titleEn:e.title}</h3><p>${e[lang]}</p></div></article>`).join('');$('#interest-items').innerHTML=interests[lang].map(x=>`<span class="interest">${x}</span>`).join('');renderInteractive(lang,t);renderFinalContent(lang);}
function updateThemeControl(){const label=lang==='pt'?(theme==='dark'?'Ativar tema claro':'Ativar tema escuro'):(theme==='dark'?'Switch to light theme':'Switch to dark theme');const button=$('#theme');button.setAttribute('aria-label',label);button.title=label;}
function applyTheme(){document.documentElement.dataset.theme=theme;updateThemeControl();document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#101010':'#f4f3f0';}
$('#lang').addEventListener('click',()=>{lang=lang==='pt'?'en':'pt';store('esg-lang',lang);render()});$('#theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';store('esg-theme',theme);applyTheme()});$('#menu').addEventListener('click',()=>{let open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open))});$$('#nav a').forEach(a=>a.addEventListener('click',()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}));$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('eduardoguimara321@gmail.com');$('#copy-status').textContent=translations[lang].copied}catch{$('#copy-status').textContent='eduardoguimara321@gmail.com'}});$('#year').textContent=new Date().getFullYear();render();applyTheme();
const avatarJourney=initAvatarJourney();
initQuality(avatarJourney.motion);

const avatarStage=$('#avatar-stage');
let fallbackStarted=false;
function startFallback(){if(fallbackStarted)return;fallbackStarted=true;initAvatarFallback(avatarStage,avatarJourney);}
const startAvatarEngine=()=>initAvatarEngine(avatarStage,avatarJourney).then(ok=>{if(!ok)startFallback();else new MutationObserver(()=>{if(!avatarStage.classList.contains('ready'))startFallback();}).observe(avatarStage,{attributes:true,attributeFilter:['class']});}).catch(startFallback);
// Paint the HTML and lightweight poster before starting the GPU pipeline.
requestAnimationFrame(()=>requestAnimationFrame(startAvatarEngine));
initAvatarDiagnostics($('#avatar-stage'),avatarJourney);

initBrand(avatarJourney.motion);
initInteractive();
initVisualPolish(avatarJourney.motion);
initHardware(avatarJourney.motion);
initExperience(avatarJourney.motion);
initCinematic(avatarJourney);

const inlineRelease = false;
if(inlineRelease){initRoom(avatarJourney.motion);}else{
 const studio=$('#studio');let studioStarted=false;
 let observer;const loadStudio=()=>{if(studioStarted)return;studioStarted=true;observer?.disconnect();import('./room.js').then(m=>m.initRoom(avatarJourney.motion)).catch(err=>{console.error('[ESG] Studio:',err);$('#room-engine').textContent='STUDIO / UNAVAILABLE';});};
 if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)loadStudio();},{rootMargin:'600px'});observer.observe(studio);}else loadStudio();
}

// Identify the actual renderer without requiring DevTools.
{const stage=$('#avatar-stage'), label=$('#avatar-renderer');let previous='';function updateRenderer(){const mode=stage.classList.contains('ready')?'webgl':stage.classList.contains('fallback-animated')?'atlas':'image';const pt=document.documentElement.lang.startsWith('pt');const text=mode==='webgl'?(stage.dataset.engine==='three'?'AVATAR / THREE.JS 3D':'AVATAR / WEBGL 3D'):mode==='atlas'?(pt?'AVATAR / ANIMAÇÃO 2D':'AVATAR / 2D ANIMATION'):(pt?'AVATAR / IMAGEM':'AVATAR / IMAGE');if(text!==previous){label.textContent=text;label.title=pt?'Modo de renderização atual':'Current rendering mode';previous=text}}new MutationObserver(updateRenderer).observe(stage,{attributes:true,attributeFilter:['class','data-engine']});new MutationObserver(updateRenderer).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});updateRenderer();}

initTerminal(avatarJourney.motion);

initCPUArchitecture();

initFinalContent();
