// Devicon SVG collection, MIT; brand names and marks belong to their owners.
// Vite imports only the selected SVG assets; a missing variant keeps the local glyph.
const files=import.meta.glob('../node_modules/devicon/icons/{c,cplusplus,python,go,java,javascript,haskell,html5,css3,docker,git,github,linkedin}/*-original{,-wordmark}.svg',{eager:true,query:'?url',import:'default'});
const names={'C':'c','C++':'cplusplus','Python':'python','Go':'go','Java':'java','JavaScript':'javascript','Haskell':'haskell','HTML':'html5','CSS':'css3','Docker':'docker','Git':'git','GitHub':'github','LinkedIn':'linkedin'};
export function mountBrandIcons(){
 for(const item of document.querySelectorAll('.tech-item,.social-item')){
  const name=item.dataset.tech||item.getAttribute('aria-label'),key=Object.hasOwn(names,name)?names[name]:null;if(!key||item.querySelector('.brand-icon'))continue;
  const host=item.querySelector('.tech-orb')||item;
  const path=`../node_modules/devicon/icons/${key}/${key}-original`;
  const url=files[path+'.svg']||files[path+'-wordmark.svg'];if(!url)continue;
  const img=new Image();img.className='brand-icon';img.alt='';img.decoding='async';if(item.classList.contains('tech-item'))img.loading='lazy';img.setAttribute('aria-hidden','true');
  img.onload=()=>{if(host.isConnected)host.classList.add('brand-icon-ready')};img.onerror=()=>img.remove();
  host.prepend(img);img.src=url;
 }
}
