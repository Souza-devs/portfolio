// Verify generated files, not just the source tree. No external dependencies.
import {readFileSync, existsSync, statSync, readdirSync} from 'node:fs';
import {resolve, sep} from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=resolve(root,'dist');
const read=p=>readFileSync(resolve(dist,p),'utf8');
assert(existsSync(resolve(dist,'index.html')), 'Build ausente: execute npm run build.');
const html=read('index.html');
const headers=Object.fromEntries(JSON.parse(readFileSync(resolve(root,'vercel.json'),'utf8')).headers[0].headers.map(x=>[x.key,x.value]));
const ld=html.match(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
assert(ld,'JSON-LD ausente no build');JSON.parse(ld[1]);
assert(headers['Content-Security-Policy'].includes(`'sha256-${createHash('sha256').update(ld[1]).digest('base64')}'`),'Hash CSP não corresponde ao JSON-LD final');
let local=0;
// Parse attribute names separately: data-src is not src (lazy fallback metadata).
const tagPattern=/<(?:script|link|img|source)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi;
const attrPattern=/\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
for(const tag of html.matchAll(tagPattern)){
 for(const attr of tag[0].matchAll(attrPattern)){
  if(!['src','href'].includes(attr[1].toLowerCase()))continue;
  const ref=attr[2]??attr[3]??attr[4]??'';
  if(/^(?:https?:|data:|blob:|#|\/\/)/i.test(ref))continue;
  const path=resolve(dist,decodeURIComponent(ref.split(/[?#]/)[0]).replace(/^\//,''));
  assert(path.startsWith(dist+sep)&&existsSync(path)&&statSync(path).isFile(),`Asset ausente: ${ref}`);local++;
 }
}
assert(local>=3,'Poucos recursos locais encontrados no HTML');
for(const f of ['social-card.jpg','robots.txt'])assert(statSync(resolve(dist,f)).size>0,`Arquivo ausente: ${f}`);
const canonical=html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)||html.match(/<link\b[^>]*href="([^"]+)"[^>]*rel="canonical"/i);
if(canonical){const u=new URL(canonical[1]);assert.equal(u.protocol,'https:');assert(read('sitemap.xml').includes(`<loc>${u.href}</loc>`));assert(read('robots.txt').includes(new URL('sitemap.xml',u).href));assert(html.includes(new URL('social-card.jpg',u).href));}
else {assert(!existsSync(resolve(dist,'sitemap.xml')),'Sitemap presente sem canonical');console.log('AVISO: SITE_URL não configurado; SEO absoluto pendente.');}
let bytes=0,files=0;const emitted=[];
function walk(dir){for(const item of readdirSync(dir,{withFileTypes:true})){const p=resolve(dir,item.name);if(item.isDirectory())walk(p);else{const size=statSync(p).size;files++;bytes+=size;emitted.push({p,size});assert(!/^\.env(?:\.|$)|^.*\.(?:pem|key|pdf)$/i.test(item.name),`Arquivo privado inesperado: ${item.name}`);}}}walk(dist);
// Vite renames assets imported with new URL(..., import.meta.url). Verify the
// actual bytes in dist instead of assuming the original public/ path survives.
const sha=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const runtime=['avatar-views.webp','models/eduardo-prototype.glb','space-invaders.png'];
for(const f of runtime){
 const source=resolve(root,'public',f);assert(existsSync(source),`Recurso fonte ausente: ${f}`);
 const size=statSync(source).size,hash=sha(source);
 assert(emitted.some(e=>e.size===size&&sha(e.p)===hash),`Recurso dinâmico ausente ou alterado no build: ${f}`);
}
console.log(`ESG. build verificado: ${local} referências locais, ${runtime.length} recursos dinâmicos, ${files} arquivos, ${(bytes/1024/1024).toFixed(2)} MiB (não comprimidos). CSP JSON-LD OK.`);
