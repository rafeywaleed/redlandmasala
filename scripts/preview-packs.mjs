import sharp from 'sharp'; import fs from 'node:fs';
const f=fs.readdirSync('src/assets/products');const W=200,H=230,C=7,c=[];
for(let i=0;i<f.length;i++){const b=await sharp('src/assets/products/'+f[i]).resize(W-10,H-10,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();c.push({input:b,left:(i%C)*W+5,top:Math.floor(i/C)*H+5})}
await sharp({create:{width:W*C,height:H*Math.ceil(f.length/C),channels:3,background:'#7a2e1c'}}).composite(c).jpeg().toFile(process.argv[2]);
