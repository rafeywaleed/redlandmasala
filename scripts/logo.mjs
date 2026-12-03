import sharp from 'sharp'; import potrace from 'potrace'; import fs from 'node:fs';
const src='source-assets/original/img/1.png';
const {data,info}=await sharp(src).resize(1500,500,{kernel:'cubic'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
const mask=async(test)=>{const m=Buffer.alloc(info.width*info.height,255);for(let i=0;i<m.length;i++){const[r,g,b,a]=data.subarray(i*4,i*4+4);if(a>110&&test(r,g,b))m[i]=0}return sharp(m,{raw:{width:info.width,height:info.height,channels:1}}).blur(1.6).png().toBuffer()};
const trace=(b,color)=>new Promise((res,rej)=>potrace.trace(b,{threshold:140,turdSize:30,optTolerance:.35,color},(e,svg)=>e?rej(e):res(/d="([^"]+)"/.exec(svg)[1])));
const green=await trace(await mask((r,g,b)=>g>r+18&&g>b+18),'#000');
let dm=await mask((r,g,b)=>!(g>r+18&&g>b+18)&&r+g+b<420);
dm=await sharp(dm).composite([{input:{create:{width:130,height:122,channels:3,background:'#fff'}},left:1370,top:0}]).png().toBuffer();
const dark=await trace(dm,'#000');
// registered symbol redrawn cleanly (the 150px source cannot resolve it)
const reg=(c)=>`<g fill="none" stroke="${c}" stroke-width="9"><circle cx="1438" cy="62" r="46"/><path d="M1422 90V35h20q16 0 16 14t-16 14h-20m20 0 18 27"/></g>`;
fs.mkdirSync('public',{recursive:true});fs.mkdirSync('src/assets/brand',{recursive:true});
const svg=(g,d,bg='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 500" role="img" aria-label="RedLand">${bg}<path fill="${g}" fill-rule="evenodd" d="${green}"/><path fill="${d}" fill-rule="evenodd" d="${dark}"/>${reg(d)}</svg>`;
fs.writeFileSync('public/logo.svg',svg('#5c8a3a','#1B110C'));
fs.writeFileSync('public/logo-paper.svg',svg('#8fbb68','#F2EADF'));
fs.writeFileSync('src/assets/brand/paths.json',JSON.stringify({green,dark,viewBox:'0 0 1500 500'}));
await sharp(Buffer.from(svg('#5c8a3a','#1B110C',`<rect width="1500" height="500" fill="#F2EADF"/>`))).resize(900).png().toFile(process.argv[2]);
