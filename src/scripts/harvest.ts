// A single reversible timeline. Each canvas uses a 360-unit column.
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const step=(t:number,a:number,b:number)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const pi=Math.PI;
type Images=Record<string,HTMLImageElement>;
const assets=['spices','chilli','jar','biryani','haldi','rai','side','ginger-garlic-paste-premium','ginger-garlic-paste-gold','potli','chicken','special'];
// Remove the pale studio matte once on decode, before compositing on cream.
const prepared=new WeakMap<HTMLImageElement,HTMLCanvasElement>();
function prepare(im:HTMLImageElement){
 const off=document.createElement('canvas');off.width=im.naturalWidth;off.height=im.naturalHeight;
 const ctx=off.getContext('2d')!;ctx.drawImage(im,0,0);
 const pixels=ctx.getImageData(0,0,off.width,off.height),d=pixels.data;
 for(let n=0;n<d.length;n+=4){
  const min=Math.min(d[n],d[n+1],d[n+2]);
  d[n+3]=255*(1-step(min,196,239))*step(d[n+3],115,228)
 }
 ctx.putImageData(pixels,0,0);prepared.set(im,off)
}
function paint(g:CanvasRenderingContext2D,imgs:Images,i:number,h:number,t:number){
 const jar=i===1,seal=step(t,.77,.91),fan=step(t,.88,1),fill=step(t,.415,.755);
 const size=Math.min(jar?280:230,h*.81)*(1+.10*fan);
 const bottom=h-12,top=bottom-size;
 
 function at(x:number,y:number,alpha:number,fn:()=>void){
  if(alpha<=0)return;
  g.save();g.translate(x,y);g.globalAlpha*=alpha;fn();g.restore();
 }
 function oval(x:number,y:number,w:number,b:number,color:string){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,b,0,0,pi*2);g.fill()
 }
 // Coordinates on the original photos keep the product labels untouched.
 function photo(name:string,w:number,b:number,path:string,dx:number,dy:number,dw:number,dh:number){
  const im=imgs[name];if(!im?.naturalWidth)return;
  g.save();g.translate(dx,dy);g.scale(dw/w,dh/b);
  if(path)g.clip(new Path2D(path));g.drawImage(im,0,0,w,b);g.restore()
 }
 g.clearRect(-180,0,360,h);
 const floor=g.createRadialGradient(0,0,0,0,0,122);floor.addColorStop(0,'#56230354');floor.addColorStop(1,'#56230300');
 at(0,bottom,1,()=>{g.scale(1,.107);g.fillStyle=floor;g.fillRect(-123,-123,246,246)});
 // Supporting range opens behind the hero pack after the seal lands.
 if(fan>0){
  const names=[['haldi','rai'],['ginger-garlic-paste-gold','side','ginger-garlic-paste-premium'],['chicken','potli','special']][i];
  names.forEach((name,n)=>{
   const offset=(i>0?[-1.13,1.34,.94]:[-1,1])[n],b=Math.min(218,size*(i>0&&n===2?.60:.72));
   at(offset*fan*Math.min(jar?83:76,size*.36),bottom-10,fan,()=>{
    if(name==='haldi'||name==='potli'){
     g.scale(b/650,b/650);
     photo(name,1600,1066,'M250 218L746 213L742 253L715 282L721 339L703 535L720 680L711 752L757 831V847H264V832L304 768L293 721L305 591L295 522L308 475L278 320L286 280L250 244Z',-505,-858,1600,1066)
    }else if(name==='side')photo(name,1086,1448,'M262 174V68Q270 4 539 4Q810 4 823 68V174Q930 280 872 408L860 1040Q955 1441 550 1441Q138 1441 215 1040L219 422Q140 294 262 174',-b*.375,-b,b*.75,b);
    else if(name==='rai')photo(name,1272,1600,'M37 44L1215 38V96L1113 239L1141 370L1114 611L1172 1054L1131 1350L1244 1460V1544L77 1556L81 1491L158 1361L128 927L159 640L137 482L160 285L38 130Z',-b*.397,-b,b*.795,b);
    else {const im=imgs[name];if(im?.naturalWidth){const w=b*im.naturalWidth/im.naturalHeight;g.drawImage(im,-w/2,-b,w,b)}}
   })
  })
 }
 if(jar){
  at(0,top,1,()=>{
   g.scale(size/1333,size/1333);g.translate(-560,-35);
   const shell=new Path2D('M344 181L341 237C251 288 241 387 298 456L295 1043C246 1124 247 1288 351 1324Q565 1402 771 1324C866 1282 873 1122 825 1043L821 455C875 375 865 290 780 237L776 181Z');
   const glass=g.createLinearGradient(258,0,862,0);
   for(const [x,c] of [[0,'#78553560'],[.08,'#a5875738'],[.24,'#fffaea74'],[.72,'#fff6df82'],[.95,'#92754945'],[1,'#5941256b']] as const)glass.addColorStop(x,c);
   g.fillStyle=glass;g.fill(shell);g.strokeStyle='#745c3b72';g.lineWidth=6;g.stroke(shell);
   g.save();g.clip(shell);
   oval(560,1274,275,65,'#94744933');oval(560,1261,250,56,'#fff9ec85');
   g.strokeStyle='#72512852';
   for(const y of [444,477,1038,1077])g.stroke(new Path2D('M268 '+y+' q300 42 600 0'));
   g.restore();
   const y=mix(1369,167,fill);
   g.save();g.clip(shell);g.beginPath();g.moveTo(200,y);
   for(let x=200;x<930;x+=10)g.lineTo(x,y+Math.sin(x*.018+t*49)*14*(1-fill));
   g.lineTo(930,1450);g.lineTo(200,1450);g.clip();
   photo('jar',1121,1403,'',0,0,1121,1403);g.restore();
   if(fill>0&&fill<1){g.save();g.clip(shell);oval(560,y,310,20,'#eed095');g.restore()}
   // The neck stays on the jar while the cap descends over its threads.
   if(seal<1){
    g.fillStyle='#e6d9bd';g.fillRect(342,91,436,126);
    for(let j=0;j<3;j++){
     const thread=new Path2D('M337 '+(123+j*35)+' Q559 '+(147+j*35)+' 782 '+(107+j*35));
     g.lineCap='round';g.strokeStyle='#907c5e';g.lineWidth=17;g.stroke(thread);
     g.strokeStyle='#f9eedc';g.lineWidth=10;g.stroke(thread)
    }
    oval(560,93,229,40,'#ab9570');oval(560,89,222,34,'#fff6de');
    oval(560,89,203,25,fill>.96?'#dabe7c':'#987d56')
   }
  })
 }
 // Close each pack over the stream so grains vanish inside the opening.
 at(0,top,1,()=>{
  if(jar){
   g.scale(size/1333,size/1333);g.translate(-560,-35);
   photo('jar',1121,1403,'M294 538Q560 550 826 538V968Q575 1113 294 976Z',0,0,1121,1403);
   if(seal===1)photo('jar',1121,1403,'M305 30H815V240Q560 214 305 240Z',0,0,1121,1403);
   else if(t>.754){
    // The cap is a separate, upright cutout, with a shaded lower lip.
    at(560,138-(1-seal)*Math.min(195,top*1270/size),step(t,.754,.8),()=>{
     oval(0,78,252,36,'#ae8647');
     photo('jar',1121,1403,'M309 219L315 110C320 16 798 13 806 110L811 219Q560 254 309 219',-560,-138,1121,1403)
    })
   }
  }else if(i===0){
   g.scale(size/1600*(.81+.19*fill),size/1600);g.translate(-626,0);
   oval(610,101,597,69*(1-seal),'#96700e');
   oval(610,98,524,51*(1-seal),'#683718');
   const edge=mix(107,15,seal);
   photo('chilli',1252,1600,`M6 ${edge} L1216 ${edge-10} Q1214 101 1150 176 Q1177 302 1130 578L1152 920Q1116 1140 1152 1255L1138 1335Q1254 1490 1246 1528V1590L37 1590V1528Q58 1453 125 1400L106 1321Q93 1250 138 1178L121 813L143 654Q92 600 98 440L76 303L96 181Q15 117 6 86Z`,0,0,1252,1600)
  }else{
   const w=size*.738;
   if(seal<1){
    g.fillStyle='#ad7026';g.fillRect(-w*.46,size*.06,w*.9,size*.13);
    g.fillStyle='#d6a24b';g.beginPath();g.moveTo(-w*.45,size*.08);g.lineTo(-w*.56,-size*.07*(1-seal));g.lineTo(w*.29,-size*.05*(1-seal));g.lineTo(w*.42,size*.11);g.fill();
    oval(0,size*.075,w*.43,size*.046*(1-seal),'#422313')
   }
   g.save();g.beginPath();g.rect(-w/2,size*.08*(1-seal),w,size);g.clip();
   photo('biryani',1,1,'',-w/2,0,w,size);g.restore()
  }
 })
}

// Sample the silhouette and colour of each whole spice once. Each fleck
// leaves the image where it was sampled and falls into its own pack.
type Grain={x:number;y:number;delay:number;drift:number;size:number;color:string};
function sample(sheet:HTMLCanvasElement,k:number){
 const side=sheet.width/3, data=sheet.getContext('2d')!.getImageData(k*side,0,side,side).data;
 let seed=1946;
 const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 const points:Grain[]=[];
 for(let n=0;n<36000&&points.length<4600;n++){
  const x=random(),y=random(),p=4*(Math.floor(y*side)*side+Math.floor(x*side));
  if(data[p+3]<160)continue;
  points.push({x:x-.5,y:y-.5,delay:.48*(1-y)+.52*random(),drift:random()-.5,size:.45+random()*1.35,color:'rgb('+data[p]+','+data[p+1]+','+data[p+2]+')'})
 }
 return points
}
function context(c:HTMLCanvasElement,w:number,h:number){
 const d=Math.min(2,devicePixelRatio);
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const g=c.getContext('2d')!;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return g
}
// A mirrored tile from the real jar shoulder keeps the coarseness of the
// crushed ginger, without seams or an additional texture download.
function pasteTile(photo:HTMLImageElement){
 const tile=document.createElement('canvas');
 tile.width=184;tile.height=108;
 const g=tile.getContext('2d')!;
 for(const a of [-1,1])for(const b of [-1,1]){
  g.setTransform(a,0,0,b,92,54);
  g.drawImage(photo,255,173,103,59,0,0,92,54);
 }
 return tile;
}
export function mount(root:HTMLElement){
 let texture: HTMLCanvasElement | undefined;
 const cards=Array.from(root.querySelectorAll<HTMLCanvasElement>('.pack-scene'));
 const overlay=root.querySelector<HTMLCanvasElement>('.flight')!;
 const lineup=root.querySelector<HTMLElement>('.lineup')!;
 const imgs:Images={},grains:Grain[][]=[];
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let frame=0,live=true,last=-1;
 function draw(){
  frame=0;
  const rect=root.getBoundingClientRect(),stage=lineup.getBoundingClientRect(),boxes=cards.map(c=>c.getBoundingClientRect());
  if(rect.bottom<0||rect.top>innerHeight||!stage.width)return;
  const base=stage.top+stage.height*.9;
  const start=Math.min(innerHeight*.83,base-rect.top-5);
  const end=Math.min(innerHeight*.14,100);
  const t=reduce.matches?1:clamp((start-base)/(start-end));
  if(last===t)return;
  last=t;root.classList.toggle('finished',t>=.985);
  const top=base-stage.width*.36;
  const height=boxes[0].bottom-top;
  overlay.style.top=top-rect.top+'px';overlay.style.height=height+'px';
  const g=context(overlay,rect.width,height);
  const art=prepared.get(imgs.spices);
  const unit=stage.width;
  function sprite(k:number,x:number,y:number,w:number,a:number){
   if(!art||a<=0)return;
   const b=art.width/3;
   g.globalAlpha=a;g.drawImage(art,k%3*b+2,Math.floor(k/3)*b+2,b-4,b-4,x-w/2,y-w/2,w,w);g.globalAlpha=1
  }
  for(let i=0;i<3;i++){
   const box=boxes[i],ratio=box.width/360;
   const card=context(cards[i],box.width,box.height);
   card.translate(box.width/2,0);card.scale(ratio,ratio);
   paint(card,imgs,i,box.height/ratio,t);
   if(!art||t>=.79)continue;
   const target=box.left-rect.left+box.width/2;
   const size=Math.min((i===1?280:230)*ratio,box.height*.81);
   const mouth=box.bottom-top-12*ratio-size*(i===1?.96:i===0?.945:.93);
   const sx=stage.left-rect.left+unit*[.235,.487,.775][i],sy=base-top+unit*[-.067,-.03,-.058][i];
   const w=unit*[.218,.252,.213][i];
   // Start breaking the silhouettes at their source. The centre follows
   // a descending arc and reaches the neck with a vertical tangent.
   const travel=step(t,.015,.41);
   const x=mix(sx,target,travel),y=mix(sy,mouth-size*.50,travel*travel);
   if(t<.18){
    g.save();g.translate(sx,sy+w*.32);g.scale(1,.16);
    const shadow=g.createRadialGradient(0,0,0,0,0,w*.65);
    shadow.addColorStop(0,'#36070299');shadow.addColorStop(1,'#36070200');g.globalAlpha=1-step(t,0,.18);g.fillStyle=shadow;g.fillRect(-w,-w,w*2,w*2);g.restore()
   }
   if(i===1){
    const merge=step(t,.015,.255),fade=1-step(t,.15,.317);
    sprite(1,x-w*.24*(1-merge),y-w*.032,w*(.78-.45*merge),fade);
    sprite(4,x+w*.25*(1-merge),y+w*.045,w*(.63-.37*merge),fade);
    if(t<.10||!imgs.jar?.naturalWidth)continue;
    // Rounded ribbon. Vary both edges independently, then shade across
    // the flow and carry small flecks down it with the scroll position.
    const amount=step(t,.10,.255),run=step(t,.202,.416),tail=step(t,.525,.776);
    const width=Math.min(w*.31,size*.267)*amount;
    const endY=mouth+size*.004;
    const cy=mix(y,endY,tail),cx=mix(x,target,tail);
    const length=(endY-cy)*run;
    const radius=(f:number)=>width*(1-tail**4)*(
      .238+.025*Math.sin(f*14-t*41)+.009*Math.cos(47*f-t*105)+.37*(1-run)+.19*(1-f)**3*(1-tail)+.085*f**6);
    const center=(f:number)=>mix(cx,target,run*step(f,0,.86))+width*.052*Math.sin(pi*f)*Math.sin(27*t-4*f);
    g.save();g.beginPath();
    const r=radius(0);
    g.moveTo(cx-r,cy);
    g.bezierCurveTo(cx-r*1.22,cy-r*.73,cx+r*.76,cy-r*.95,cx+r,cy);
    for(let n=0;n<=48;n++){
     const f=n/48;g.lineTo(center(f)+radius(f),cy+length*f);
    }
    const tip=center(1),lip=radius(1);
    g.quadraticCurveTo(tip,cy+length+lip*(1.25-run*.92),tip-lip,cy+length);
    for(let n=48;n>=0;n--){
     const f=n/48;g.lineTo(center(f)-radius(f),cy+length*f);
    }
    g.closePath();g.clip();
    const extent=Math.max(.1,r);
    const shade=g.createLinearGradient(cx-extent,0,cx+extent,0);
    ['#ad722c','#e3b967','#ffe09b','#eac278','#b77c32'].forEach((color,n)=>shade.addColorStop(n/4,color));
    g.fillStyle=shade;g.fill();
    texture ??= pasteTile(imgs.jar);
    const pulp=g.createPattern(texture,'repeat');
    if(pulp){
     g.save();g.globalAlpha=.60;g.translate(cx,cy+width*t*6);
     g.scale(Math.max(.36,width/88),Math.max(.38,width/78));
     g.fillStyle=pulp;g.fill();g.restore();
    }
    // Soft folds move with the pulp, closing inward at the rim.
    for(let n=0;n<9;n++){
     const f=(n/9+1.26*t)%1;
     const x0=center(f),y0=cy+f*length,r0=radius(f);
     g.beginPath();g.moveTo(x0-r0,y0-r0*.27);
     g.quadraticCurveTo(x0-r0*.15,y0+r0*.42,x0+r0,y0-r0*.18);
     g.strokeStyle=n%2?'#fff1ba55':'#ab681e36';g.lineWidth=Math.max(.65,r0*.12);g.stroke();
    }
    for(let n=0;n<300;n++){
     const f=((n*.618+t*2)%1)*1.6-.6;
     const dx=Math.sin(n*93.83)*radius(Math.max(0,f));
     const yy=cy+f*(f<0?r*1.5:length);
     g.fillStyle=n%3?'#88512151':'#fff6bf70';
     g.fillRect(center(Math.max(0,f))+dx,yy,.6+n%4*.28,.7+n%5*.31);
    }
    g.restore();
    continue;
   }
   const fade=step(t,.023,.207);
   sprite(i,x,y,w*(1-.14*fade),1-fade);
   if(!fade)continue;
   const colors=i===0?['#9d1a06','#ed4313','#bd2305','#fa6620']:['#663316','#b6681b','#894319','#da8f35'];
   const fine=Math.min(1.34,Math.max(.73,ratio*1.15));
   for(const [j,p] of grains[i].entries()){
    const release=step(t,.012+p.delay*.096,.135+p.delay*.11);
    if(!release)continue;
    const f=clamp((t-.054-p.delay*.335)/.365);
    if(f>=1)continue;
    // Separate flight times leave a trailing plume on wide layouts.
    // The last third funnels straight down, even on the long left arc.
    const fan=Math.sin(f*pi);
    const drift=fan*p.drift*w*.46;
    const xx=mix(sx+w*p.x,target+p.drift*size*.16,1-(1-f)**2.8)+drift*(1-f);
    const yy=mix(sy+w*p.y,mouth+1,f*f)-fan*(w*(.19+p.drift*.44)+Math.abs(sx-target)*.06);
    const r=p.size*fine*release;
    g.fillStyle=release<.54?p.color:colors[j%4];g.fillRect(xx,yy,r,r)
   }
  }
 }
 function schedule(){if(live&&!frame)frame=requestAnimationFrame(draw)}
 function refresh(){last=-1;schedule()}
 for(const key of assets){
  const im=new Image();imgs[key]=im;
  im.onload=()=>{if(!live)return;if(key==='spices'){prepare(im);const art=prepared.get(im)!;for(const k of [0,2])grains[k]=sample(art,k)}refresh()};
  im.src='/journey/'+key+'.webp'
 }
 const watcher=new ResizeObserver(refresh);watcher.observe(root);watcher.observe(lineup);
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',refresh);
 reduce.addEventListener('change',refresh);schedule();
 return ()=>{live=false;cancelAnimationFrame(frame);watcher.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',refresh);reduce.removeEventListener('change',refresh)}
}
