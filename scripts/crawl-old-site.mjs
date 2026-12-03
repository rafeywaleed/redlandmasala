// Crawl the old static site: pages, text, images.
import fs from 'node:fs/promises';
import path from 'node:path';
const BASE='https://redlandmasala.com/', OUT='source-assets/original';
const queue=['index.html'], seen=new Set(), images=new Set(), pages={};
const strip=h=>h.replace(/<(script|style)[\s\S]*?<\/\1>/gi,'').replace(/<[^>]+>/g,'\n').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').split('\n').map(s=>s.trim()).filter(Boolean).join('\n');
while(queue.length){
  const p=queue.shift(); if(seen.has(p)) continue; seen.add(p);
  const r=await fetch(BASE+p); if(!r.ok){console.log('404',p);continue}
  const html=await r.text(); pages[p]=html;
  for(const m of html.matchAll(/href=["']\.?\/?([\w-]+\.html)["']/g)) if(!seen.has(m[1])) queue.push(m[1]);
  for(const m of html.matchAll(/(?:src|data-setbg)=["']\.?\/?(img\/[^"']+)["']/g)) images.add(m[1]);
}
const manifest=[];
for(const i of images){
  const r=await fetch(BASE+i.replace(/ /g,'%20')); if(!r.ok){console.log('404 img',i);continue}
  const f=path.join(OUT,i); await fs.mkdir(path.dirname(f),{recursive:true});
  await fs.writeFile(f,Buffer.from(await r.arrayBuffer())); manifest.push(i);
}
await fs.writeFile(OUT+'/content.md',Object.entries(pages).map(([p,h])=>`\n## ${p}\n\n${strip(h)}`).join('\n'));
await fs.writeFile(OUT+'/manifest.json',JSON.stringify({pages:Object.keys(pages),images:manifest},null,1));
await fs.mkdir(OUT+'/html',{recursive:true});
for(const [p,h] of Object.entries(pages)) await fs.writeFile(OUT+'/html/'+p,h);
console.log(Object.keys(pages).length,'pages',manifest.length,'images');
