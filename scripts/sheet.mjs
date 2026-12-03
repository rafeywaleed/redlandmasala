import sharp from 'sharp';
const [,,out,...files]=process.argv; const W=240,H=260,C=6;
const comps=[];
for(let i=0;i<files.length;i++){
 const b=await sharp(files[i]).resize(W,H-24,{fit:'contain',background:'#ddd'}).flatten({background:'#ddd'}).png().toBuffer();
 const label=Buffer.from(`<svg width="${W}" height="24" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#000"/><text x="4" y="16" font-size="12" fill="#fff">${files[i].split('/').slice(-2).join('/')}</text></svg>`);
 comps.push({input:b,left:(i%C)*W,top:Math.floor(i/C)*H},{input:label,left:(i%C)*W,top:Math.floor(i/C)*H+H-24});
}
await sharp({create:{width:W*C,height:H*Math.ceil(files.length/C),channels:3,background:'#fff'}}).composite(comps).jpeg({quality:82}).toFile(out);
