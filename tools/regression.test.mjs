import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createCPU} from '../src/cpu-architecture.js';
import {projects} from '../src/data.js';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
function run(program){const cpu=createCPU(program);let s=cpu.snapshot();for(let i=0;i<program.length*4;i++)s=cpu.step();assert(s.halted);assert.deepEqual(cpu.step(),s);return s;}
test('CPU arithmetic and logic commit at writeback',()=>{const p=[{op:'ADD',d:2,a:0,b:1},{op:'SUB',d:3,a:2,b:1},{op:'XOR',d:0,a:3,b:0},{op:'AND',d:1,a:0,b:1}];const c=createCPU(p);for(let i=0;i<3;i++)c.step();assert.equal(c.snapshot().r[2],0);c.step();assert.equal(c.snapshot().r[2],8);assert.deepEqual(run(p).r,[0,0,8,5]);});
test('CPU memory, reset and isolation',()=>{const p=[{op:'LOAD',d:0,addr:0},{op:'LOAD',d:1,addr:1},{op:'ADD',d:2,a:0,b:1},{op:'STORE',a:2,addr:2}];assert.equal(run(p).mem[2],19);const c=createCPU(p);const s=c.snapshot();s.r[0]=99;assert.equal(c.snapshot().r[0],5);c.step();assert.equal(c.reset().pc,0);});
test('CPU borrow and zero flags',()=>{const s=run([{op:'SUB',d:2,a:1,b:0}]);assert.equal(s.r[2],254);assert.equal(s.c,true);assert.equal(run([{op:'XOR',d:2,a:0,b:0}]).z,true);});
test('project links only HTTPS',()=>{for(const p of projects)if(p.url)assert.equal(new URL(p.url).protocol,'https:');});
test('production CSP and JSON-LD integrity',()=>{const h=Object.fromEntries(JSON.parse(read('vercel.json')).headers[0].headers.map(x=>[x.key,x.value]));const c=h['Content-Security-Policy'];const ld=read('index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];assert(c.includes("'sha256-"+createHash('sha256').update(ld).digest('base64')+"'"));assert(!c.includes('unsafe-eval'));assert(!c.match(/script-src[^;]*unsafe-inline/));for(const d of ["frame-ancestors 'none'","object-src 'none'","base-uri 'none'","form-action 'none'"])assert(c.includes(d));assert.equal(h['X-Content-Type-Options'],'nosniff');});
test('terminal is a bounded local interpreter',()=>{const s=read('src/terminal.js');assert(s.includes('raw.slice(0,160)'));assert(s.includes('textContent=value'));assert(!/\beval\s*\(|\bnew Function\s*\(/.test(s));assert(s.includes('output.childElementCount>180'));assert(s.includes('history.length>80'));});
test('first-visit defaults and theme control markup',()=>{const html=read('index.html');assert.match(html,/<option value="on" selected>/);assert.match(html,/<option value="high" selected>/);assert(html.includes('theme-sun'));assert(html.includes('theme-moon'));assert.match(read('src/avatar-journey.js'),/getItem\('esg-avatar-motion'\)\|\|'on'/);assert.match(read('src/quality.js'),/getItem\('esg-quality'\)\|\|'high'/);});
test('known Three.js version and release gate',()=>{const p=JSON.parse(read('package.json'));assert.equal(p.dependencies.three,'0.180.0');assert.equal(p.version,'1.0.0-rc.2');assert(p.scripts['release:check'].includes('npm audit'));assert(p.scripts['release:check'].includes('npm run check:dist'));assert(read('.github/workflows/release-check.yml').includes('npm ci'));});

test('RC2 defers invisible hardware and preserves high default',()=>{assert(read('src/hardware.js').includes('if(!visible||document.hidden)return;'));assert(read('src/quality.js').includes("qualityMode==='auto'||!!diagnostics?.open"));assert(read('index.html').includes('avatar-poster.webp'));assert(read('src/style.css').includes('@media(max-width:1180px)'));});
