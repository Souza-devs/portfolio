import {fileURLToPath} from 'node:url';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const html=read('index.html');
for(const key of ['description','og:title','og:description','twitter:card','application/ld+json','No Distraction','DietIA','HarvardX','aria-labelledby="avatar-diagnostic-title"'])assert(html.includes(key),key);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length,'duplicate ids');
for(const f of ['public/social-card.jpg','public/models/eduardo-prototype.glb','public/avatar-views.webp','vercel.json'])assert(existsSync(new URL('../'+f,import.meta.url)),f);
for(const f of [...readdirSync(new URL('../src/',import.meta.url)).filter(x=>x.endsWith('.js')).map(x=>'src/'+x),'vite.config.js']){
 const result=spawnSync(process.execPath,['--check',fileURLToPath(new URL('../'+f,import.meta.url))],{encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);
}
console.log('ESG. release: static metadata, unique IDs, assets and JS syntax OK');
