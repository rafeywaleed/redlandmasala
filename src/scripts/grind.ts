// A single reversible timeline. Each canvas uses a 360-unit column.
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const step=(t:number,a:number,b:number)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const pi=Math.PI;
type Images=Record<string,HTMLImageElement>;
const assets=['spices','chilli','jar','garam','haldi','rai','side','ginger-garlic-paste-premium','ginger-garlic-paste-gold','potli','chicken'];
// Remove the pale studio matte once on decode, before compositing on cream.
const prepared=new WeakMap<HTMLImageElement,HTMLCanvasElement>();
function prepare(im:HTMLImageElement){
 const off=document.createElement('canvas');off.width=im.naturalWidth;off.height=im.naturalHeight;
 const ctx=off.getContext('2d')!;ctx.drawImage(im,0,0);
 const pixels=ctx.getImageData(0,0,off.width,off.height),d=pixels.data;
 for(let n=0;n<d.length;n+=4){
  const min=Math.min(d[n],d[n+1],d[n+2]);
  d[n+3]=255*(1-step(min,216,247))*step(d[n+3],75,205)
 }
 ctx.putImageData(pixels,0,0);prepared.set(im,off)
}
function paint(g:CanvasRenderingContext2D,imgs:Images,i:number,h:number,t:number){
 const jar=i===1,seal=step(t,.74,.88),fan=step(t,.83,.99),fill=step(t,.415,.76);
 const size=Math.min(jar?302:250,h*.48)*(1+.38*fan);
 const bottom=h-10,top=bottom-size,raw=h*.272;
 const mouth=top+size*(jar?.117:i===0?.058:.05);
 function at(x:number,y:number,r:number,alpha:number,fn:()=>void){
  if(alpha<=0)return;
  g.save();g.translate(x,y);g.rotate(r);g.globalAlpha*=alpha;fn();g.restore();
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
 at(0,bottom,0,1,()=>{g.scale(1,.107);g.fillStyle=floor;g.fillRect(-123,-123,246,246)});
 // Supporting range opens behind the hero pack after the seal lands.
 if(fan>0){
  const names=[['haldi','rai'],['ginger-garlic-paste-gold','side','ginger-garlic-paste-premium'],['chicken','potli']][i];
  names.forEach((name,n)=>{
   const offset=(jar?[-1,.97,.58]:[-1,1])[n],b=Math.min(218,size*(jar&&n===2?.60:.72));
   at(offset*fan*Math.min(jar?83:76,size*.36),bottom-10,offset*fan*.115,fan,()=>{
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
  at(0,top,0,1,()=>{
   g.scale(size/1333,size/1333);g.translate(-560,-35);
   const body='M326 200C257 281 235 377 299 457L296 1040C251 1106 253 1272 340 1322Q556 1410 781 1322C862 1280 880 1112 824 1040L822 457C877 378 858 293 791 200Z';
   const shell=new Path2D(body);
   const glass=g.createLinearGradient(260,0,855,0);
   ['#96744c88','#fffc','#ffffff44','#fff7','#b39b6577','#fff9','#82613f88'].forEach((c,j)=>glass.addColorStop(j/6,c));
   g.fillStyle=glass;g.fill(shell);g.strokeStyle='#93632680';g.lineWidth=7;g.stroke(shell);
   const y=mix(1369,167,fill);
   g.save();g.clip(shell);g.beginPath();g.moveTo(200,y);
   for(let x=200;x<930;x+=10)g.lineTo(x,y+Math.sin(x*.018+t*49)*14*(1-fill));
   g.lineTo(930,1450);g.lineTo(200,1450);g.clip();
   photo('jar',1121,1403,'',0,0,1121,1403);g.restore();
   if(fill>0&&fill<1){g.save();g.clip(shell);oval(560,y,310,20,'#eed095');g.restore()}
   if(seal<1){oval(560,202,235,43,'#ae8856');oval(560,199,219,34,'#674827');oval(560,204,205,23,'#c3a26b')}
  })
 }
 // Turn the two roots into a viscous strand. Its leading edge follows the fill level.
 if(jar&&t>.18&&t<.79){
  const u=step(t,.18,.38),flow=step(t,.33,.46),tail=step(t,.66,.79);
  const y=raw+tail*(mouth-raw),end=mix(raw,mouth+size*.89*(1-fill),flow);
  const r=Math.max(0,Math.min(61,h*.126)*u*Math.sqrt(1-step(t,.43,.71)));
  const center=(f:number)=>Math.sin(f*pi)*(Math.sin(f*5+t*20)*9+Math.sin(t*24)*12);
  const cream=g.createLinearGradient(-Math.max(18,r),0,Math.max(18,r),0);
  cream.addColorStop(0,'#d59d50');cream.addColorStop(.42,'#ffe1a1');cream.addColorStop(1,'#d39a50');
  g.fillStyle=cream;g.beginPath();
  for(const side of [-1,1])for(let j=0;j<=38;j++){
   const f=side<0?j/38:1-j/38;
   const w=(Math.min(17,h*.027)+r*.49*(1-f)**5+Math.sin(f*14-t*48)*1.7+5*f**5)*flow*(1-tail);
   g.lineTo(side*w+center(f),mix(y,end,f))
  }
  g.fill();
  for(let n=0;n<105;n++){
   const f=(n*.618+t*4)%1,w=flow*(1-tail)*Math.min(14,h*.023);
   if(flow>.2)oval(w*Math.sin(n*13)*.8+center(f),mix(y,end,f),w*.07,w*.105,'#98532260')
  }
  if(r>0){g.fillStyle=cream;g.beginPath();for(let k=0;k<=100;k++){
   const a=k*pi/50,b=r*(1+.066*Math.sin(a*5+t*46));g.lineTo(Math.cos(a)*b,y+Math.sin(a)*b*.69)
  }g.fill();for(let j=0;j<64;j++){const a=j*5+t*13;oval(Math.cos(a)*r*j/70,y+Math.sin(a)*r*j/106,r*.029,r*.022,'#97612280')}}
 }
 const art=prepared.get(imgs.spices);
 const scale=Math.min(278,h*.392);
 const turn=step(t,.01,.325);
 function sprite(k:number,x:number,y:number,w:number,rot:number,a:number){
  if(!art?.width)return;
  const b=art.width/3;
  at(x,y,rot,a,()=>g.drawImage(art,k%3*b+1,Math.floor(k/3)*b+1,b-2,b-2,-w/2,-w/2,w,w))
 }
 if(jar){
  const r=scale*.255*(1-turn),a=turn*3.6,x=Math.cos(a)*r,y=Math.sin(a)*r;
  sprite(1,-x,raw-y-scale*.048,scale*(.75-.51*turn),a,1-step(t,.19,.33));
  sprite(4,x,raw+y+scale*.05,scale*(.65-.41*turn),a,1-step(t,.19,.33))
 }else{
  const powder=step(t,.21,.35)*(1-step(t,.39,.62));
  sprite(i,0,raw,scale*(1-.55*turn),turn*(i?2.2:-1.55),1-step(t,.13,.3));
  sprite(i+3,0,raw,scale*.84*powder,0,powder);
  // Deterministic grain paths can be scrubbed in either direction.
  if(t>.08&&t<.78){
   const palette=i?['#693311','#a74a0a','#d57815','#dda449']:['#b12008','#eb3e09','#891003','#ff7520'];
   let seed=444;
   const rnd=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
   for(let j=0;j<1050;j++){
    const a=rnd()*pi*2,d=rnd(),delay=rnd(),v=step(t,.08+.12*delay,.34),f=clamp((t-.32-delay*.29)/.16);
    const spin=a+v*4+f*2,rx=scale*(.16+Math.sin(v*pi)*.29)*d;
    const x=Math.cos(spin)*rx*(1-f)+Math.sin(a)*scale*.047*f+Math.sin(f*pi)*Math.sin(t*27+f*4)*scale*.06;
    const y=raw+Math.sin(spin)*rx*.72*(1-f)+f*f*(mouth-raw+6);
    const sz=(1+rnd()*2.7)*Math.min(1.6,scale/138)*step(v,0,.43);
    if(f===1||!sz)continue;
    g.fillStyle=palette[j%4];g.fillRect(x,y,sz,sz*.88)
   }
  }
 }
 // Close each pack over the stream so grains vanish inside the opening.
 at(0,top,0,1,()=>{
  if(jar){
   g.scale(size/1333,size/1333);g.translate(-560,-35);
   photo('jar',1121,1403,'M294 538Q560 550 826 538V968Q575 1113 294 976Z',0,0,1121,1403);
   const land=step(t,.743,.87);
   at(560+(1-land)*265,141-(1-land)*310,.44*(1-land),step(t,.708,.779),()=>{
    g.scale(1-.035*Math.sin(land*3*pi),1);
    photo('jar',1121,1403,'M309 222L315 109C320 19 798 15 806 110L811 222Q772 160 560 163Q343 160 309 222',-560,-141,1121,1403)
   })
  }else if(i===0){
   g.scale(size/1600*(.81+.19*fill),size/1600);g.translate(-626,0);
   oval(610,101,597,69*(1-seal),'#96700e');
   oval(610,98,524,51*(1-seal),'#683718');
   const edge=mix(107,15,seal);
   photo('chilli',1252,1600,`M6 ${edge} L1216 ${edge-10} Q1214 101 1150 176 Q1177 302 1130 578L1152 920Q1116 1140 1152 1255L1138 1335Q1254 1490 1246 1528V1590L37 1590V1528Q58 1453 125 1400L106 1321Q93 1250 138 1178L121 813L143 654Q92 600 98 440L76 303L96 181Q15 117 6 86Z`,0,0,1252,1600)
  }else{
   const w=size*.609;
   if(seal<1){
    g.fillStyle='#49412b';g.fillRect(-w*.46,size*.06,w*.9,size*.13);
    g.fillStyle='#71843b';g.beginPath();g.moveTo(-w*.45,size*.08);g.lineTo(-w*.56,-size*.07*(1-seal));g.lineTo(w*.29,-size*.05*(1-seal));g.lineTo(w*.42,size*.11);g.fill();
    oval(0,size*.075,w*.43,size*.046*(1-seal),'#422313')
   }
   g.save();g.beginPath();g.rect(-w/2,size*.08*(1-seal),w,size);g.clip();
   photo('garam',1,1,'',-w/2,0,w,size);g.restore()
  }
 })
}
export function mount(root:HTMLElement){
 const canvases=Array.from(root.querySelectorAll('canvas'));
 const buttons=Array.from(root.querySelectorAll<HTMLButtonElement>('[data-step]'));
 const imgs:Images={};
 const reduced=matchMedia('(prefers-reduced-motion:reduce), (max-height:530px)');
 let frame=0,active=true,previous=-1;
 function draw(){
  frame=0;
  const rect=root.getBoundingClientRect(),range=rect.height-root.firstElementChild!.clientHeight;
  const t=reduced.matches||range<=0?1:clamp(-rect.top/range);
  root.classList.toggle('in-view',rect.bottom>innerHeight*.6&&rect.top<innerHeight);
  if(rect.bottom<0||rect.top>innerHeight||previous===t)return;
  previous=t;
  root.style.setProperty('--reveal',String(step(t,.77,1)));
  root.style.setProperty('--fade',String(1-step(t,.03,.22)));
  buttons.slice(0,4).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===(t<.18?0:t<.45?1:t<.78?2:3))));
  buttons[4].disabled=t>.2;
  canvases.forEach((c,i)=>{
   const {width,height}=c.getBoundingClientRect();if(!width||!height)return;
   const d=Math.min(2,devicePixelRatio),w=Math.round(width*d),h=Math.round(height*d);
   if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   const g=c.getContext('2d')!;g.setTransform(w/360,0,0,w/360,w/2,0);
   paint(g,imgs,i,h*360/w,t)
  })
 }
 function schedule(){if(active&&!frame)frame=requestAnimationFrame(draw)}
 for(const key of assets){
  const im=new Image();im.decoding='async';im.onload=()=>{if(key==='spices'&&active)prepare(im);previous=-1;schedule()};im.src='/journey/'+key+'.webp';imgs[key]=im
 }
 function jump(e:Event){
  const fraction=Number((e.currentTarget as HTMLElement).dataset.step);
  const r=root.getBoundingClientRect();
  window.scrollTo({top:scrollY+r.top+(r.height-root.firstElementChild!.clientHeight)*fraction,behavior:'smooth'})
 }
 buttons.forEach(b=>b.addEventListener('click',jump));
 const ro=new ResizeObserver(()=>{previous=-1;schedule()});ro.observe(root);ro.observe(canvases[0]);
 window.addEventListener('scroll',schedule,{passive:true});reduced.addEventListener('change',schedule);schedule();
 return ()=>{active=false;cancelAnimationFrame(frame);ro.disconnect();window.removeEventListener('scroll',schedule);reduced.removeEventListener('change',schedule);buttons.forEach(b=>b.removeEventListener('click',jump))}
}
