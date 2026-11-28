// Native favicon switching is more reliable than SVG animations inside browser tabs.
export function initBrand(motion){
 const link=document.querySelector('link[rel="icon"]');const base=link.href;let on=true,timer=0;
 const svg=dot=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#111"/><text x="5" y="40" font-size="23" font-family="Arial,sans-serif" font-weight="900" letter-spacing="-1" fill="#fff">ESG</text><circle cx="56" cy="39" r="3.3" fill="${dot?'#fff':'#111'}"/></svg>`;
 const refresh=()=>{link.href='data:image/svg+xml,'+encodeURIComponent(svg(on));};
 const sync=()=>{clearInterval(timer);on=true;refresh();if(!document.hidden&&!motion.matches)timer=setInterval(()=>{on=!on;refresh()},650)};document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);window.addEventListener('pagehide',()=>{clearInterval(timer);link.href=base});sync();
}
