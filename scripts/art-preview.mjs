import sharp from 'sharp';
const f=['bloom-1','bloom-2','bloom-3','bloom-4','brush-1','brush-2','edge'];const c=[];
for(let i=0;i<f.length;i++){const a=await sharp(`public/art/${f[i]}.webp`).resize(400,400,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).ensureAlpha().extractChannel(3).toBuffer();
const col=await sharp({create:{width:400,height:400,channels:3,background:'#A63A20'}}).joinChannel(a).png().toBuffer();c.push({input:col,left:(i%4)*400,top:Math.floor(i/4)*400})}
await sharp({create:{width:1600,height:800,channels:3,background:'#F2EADF'}}).composite(c).jpeg().toFile(process.argv[2]);
