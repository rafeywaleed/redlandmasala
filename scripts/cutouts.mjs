// Cut old pack photos off their light backgrounds. Re-run after swapping sources.
import sharp from 'sharp'; import fs from 'node:fs';
const B='source-assets/original/img/', P=B+'product/details/', M=B+'blog/Masalas/';
const map={
 'haldi':P+'product-details-1.jpg','mirchi':P+'product-details-2.jpg','dhaniya':P+'product-details-3.jpg','black-pepper':P+'product-details-4.jpg','white-pepper':P+'product-details-5.jpg','zeera':P+'product-details-6.jpg','methi':P+'product-details-7.jpg','aamchoor':P+'product-details-8.jpg','rasam':P+'product-details-9.jpg','sonth':P+'product-details-10.jpg',
 'ginger-garlic-paste':P+'GG-1.jpg','ginger-garlic-paste-gold':P+'GGGold.jpg','ginger-garlic-paste-premium':P+'GGPre.jpg',
 'chicken':M+'ChickenMasala.jpg','mutton':M+'MeatMasala.jpg','chicken-biryani':M+'ChickenBiryaniMasala.jpg','mutton-biryani':M+'MuttonBiryaniMasala.jpg','veg-biryani':M+'VegBiryani.jpg','hyderabadi-biryani':M+'HyderabadiBiryaniMasala.jpg','chicken-65':M+'C65Masala.jpg','tandoori-chicken':M+'TanChicken.jpg','fish':M+'FishMasala.jpg','nihari':M+'NihariMasala.jpg','bhojwar':M+'BhojwarMasala.jpg','garam':M+'GaramMasala1.jpg','special-garam':M+'GaramMasala.jpg','shahi-garam':M+'SGaramMasala.jpg','sabji':M+'SabjiMasala.jpg','paneer-butter':M+'PaneerMasala.jpg','choley':M+'CholeyMasala.jpg','pav-bhaji':M+'PavBhajiMasala.jpg','sambar':M+'SambarMasala.jpg','idli-karam':M+'IdliKaram.jpg','chat':M+'ChatMasala.jpg','pani-puri':M+'PaniPuriMasala.jpg','tea':M+'TeaMasala.jpg','noodles-fried-rice':M+'NoodlesFriedMasala.jpg','pasta':M+'PastaMasala.jpg','fryums-kurkura':M+'KurkuraMasala.jpg','potli':B+'latest-product/lp-10.jpg'
};
fs.mkdirSync('src/assets/products',{recursive:true});
for(const [slug,src] of Object.entries(map)){
 const {data,info}=await sharp(src).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const {width:w,height:h}=info; const px=i=>[data[i*3],data[i*3+1],data[i*3+2]];
 const seen=new Uint8Array(w*h), q=[];
 const light=c=>Math.min(...c)>222 && Math.max(...c)-Math.min(...c)<16;
 const push=(i,from)=>{ if(seen[i])return; const c=px(i); if(!light(c))return; if(from && Math.hypot(c[0]-from[0],c[1]-from[1],c[2]-from[2])>(slug.startsWith('ginger')?5:14))return; seen[i]=1;q.push(i)};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x)} for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
 // interior panel backgrounds (grey card inside white page) get seeded too
 for(let x=2;x<w;x+=6){push(2*w+x);push((h-3)*w+x)} for(let y=2;y<h;y+=6){for(const x of [8,Math.floor(w*.12),Math.floor(w*.88),w-9])push(y*w+x)}
 while(q.length){const i=q.pop(),x=i%w,y=(i/w)|0,c=px(i); if(x>0)push(i-1,c); if(x<w-1)push(i+1,c); if(y>0)push(i-w,c); if(y<h-1)push(i+w,c)}
 // cartons and sachets are convex: restore white faces eaten by the flood fill with a convex hull
 if(!slug.startsWith('ginger') && slug!=='potli'){
  const pts=[]; for(let y=0;y<h;y++){let a=-1,b=-1;for(let x=0;x<w;x++)if(!seen[y*w+x]){if(a<0)a=x;b=x} if(a>=0){pts.push([a,y],[b+1,y],[a,y+1],[b+1,y+1])}}
  pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
  const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const half=l=>{const r=[];for(const p of l){while(r.length>1&&cr(r[r.length-2],r[r.length-1],p)<=0)r.pop();r.push(p)}r.pop();return r};
  const hull=[...half(pts),...half([...pts].reverse())];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=[x+.5,y+.5];if(hull.every((a,i)=>cr(a,hull[(i+1)%hull.length],p)>=0))seen[y*w+x]=0}
 }
 const out=Buffer.alloc(w*h*4);
 for(let i=0;i<w*h;i++){out[i*4]=data[i*3];out[i*4+1]=data[i*3+1];out[i*4+2]=data[i*3+2];out[i*4+3]=seen[i]?0:255}
 const t=await sharp(out,{raw:{width:w,height:h,channels:4}}).trim({threshold:1}).png().toBuffer();
 const m=await sharp(t).metadata(); const H=900, W=Math.round(m.width*H/m.height);
 await sharp(t).resize(W,H,{kernel:'lanczos3'}).sharpen({sigma:1.1}).png({compressionLevel:9}).toFile(`src/assets/products/${slug}.png`);
}
console.log(Object.keys(map).length);
