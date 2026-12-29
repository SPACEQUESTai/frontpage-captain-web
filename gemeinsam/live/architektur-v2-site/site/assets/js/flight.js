// Artwork is a child of its own section. Nothing travels on the viewport.
(()=>{
'use strict';
const spec=window.shotList;
if(!spec||!window.IntersectionObserver||new URLSearchParams(location.search).get('motion')==='reduced'||navigator.connection?.saveData)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
const {PI:pi,sin,cos,abs,min,max,sqrt,pow}=Math,tau=2*pi;
const limit=(n,a=0,b=1)=>max(a,min(b,n)),ease=n=>limit(n)**2*(3-2*limit(n));
const active=new Set(),areas=[],sheet=new Image(),relief=new Image();
let frame=0,allowed=false,loaded=false;
function request(){if(allowed&&!frame&&!document.hidden)frame=requestAnimationFrame(render)}
function invalidate(){areas.forEach(o=>o.key='');request()}
const intersection=new IntersectionObserver(list=>{
 for(const item of list){const plane=areas.find(x=>x.target===item.target);
  if(!plane)continue;
  if(item.isIntersecting){active.add(plane);plane.key=''}
  else{active.delete(plane);plane.key='';if(plane.canvas.width>16){plane.canvas.width=plane.canvas.height=1}}
 }request();
},{rootMargin:'210px 0px'});
const resize=new ResizeObserver(()=>invalidate());
document.addEventListener("toggle",e=>{if(e.target instanceof HTMLDetailsElement)invalidate()},{capture:true});
function mount(){
 if(areas.length)return;
 for(const plan of direction.placements){
  const host=document.querySelector(plan.selector);if(!host||host.closest('nav,dialog,[hidden],form,.cf-roll'))continue;
  const target=document.createElement('div'),canvas=document.createElement('canvas');
  target.className='cf-depth';target.setAttribute('aria-hidden','true');target.setAttribute('inert','');
  canvas.className='cf-depth-art';target.appendChild(canvas);
  if(getComputedStyle(host).position==='static')host.setAttribute('data-ground','static');else host.setAttribute('data-ground','');
  host.appendChild(target);
  const object={host,target,canvas,plan,key:'',holds:[],ctx:canvas.getContext('2d',{alpha:true})};
  areas.push(object);
  intersection.observe(target);resize.observe(host);
 }
 relief.decoding='async';relief.fetchPriority='low';
 relief.onload=async()=>{try{await relief.decode()}catch{}invalidate()};relief.src='assets/relief.webp';
 if(direction.sheet){sheet.decoding='async';sheet.fetchPriority='low';sheet.onload=async()=>{try{await sheet.decode()}catch{}loaded=!!sheet.naturalWidth;invalidate()};sheet.src='assets/flight.webp'}
}
function change(){
 const next=!reduced.matches&&!root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]');
 if(next===allowed)return;allowed=next;
 if(allowed){mount();invalidate()}
 for(const a of areas)a.target.hidden=!allowed;
}
const keep='h1,h2,h3,h4,h5,p,dt,dd,figcaption,blockquote,label,button,input,textarea,select,form,details,table,a,legend,[role=button],.ki,.kibild,.ai,.ki-tag,.ki-label,.price,small';
function measure(o,area){
 const {plan,host,target,canvas}=o,w=area.width,h=area.height;
 const slim=w<720,point=slim?plan.small:plan.full;
 let [x,y,side]=point;
 let size=limit(w*(slim?.50:.305)*direction.scale*plan.size,slim?135:225,slim?294:520);
 size=min(size,h*.92,innerHeight*(slim?.525:.80));
 const r=Math.ceil(size*min(devicePixelRatio||1.25,slim?1.65:1.55));
 if(canvas.width!==r||canvas.height!==r)canvas.width=canvas.height=r;canvas.style.width=canvas.style.height=size+'px';
 const cx=x*w,cy=y*h;
 canvas.style.top=(cy-size*.5)+'px';canvas.style.left=(cx-size*.5)+'px';
 o.ctx.setTransform(r/400,0,0,r/400,r*.5,r*.5);
 o.ctx.imageSmoothingQuality='high';
 const rects=[];
 const pad=slim?9:15;
 for(const el of host.querySelectorAll(keep)){
  if(el.closest('dialog,[hidden],[aria-hidden=true]:not(.ki,.kibild,.ai,.ki-tag)'))continue;
  if((el.tagName==='A'||el.tagName==='BUTTON')&&el.clientHeight>128&&el.querySelector('img'))continue;
  let b=el.getBoundingClientRect();
  if(!b.width||!b.height)continue;
  if(b.left>area.left+cx+size*.6||b.right<area.left+cx-size*.6||b.top>area.top+cy+size*.8||b.bottom<area.top+cy-size*.8)continue;
  // Actual line rectangles keep the surrounding air, even in a full-width text column.
  if(el.matches('h1,h2,h3,h4,h5,p,dd,dt,figcaption,blockquote')&&el.childNodes.length&&b.width>size*.53){
   const range=document.createRange();range.selectNodeContents(el);
   const fragments=Array.from(range.getClientRects()).filter(t=>t.width>2&&t.height>4&&t.width<=b.width+30);
   if(fragments.length) b={left:min(...fragments.map(r=>r.left)),right:max(...fragments.map(r=>r.right)),top:b.top,bottom:b.bottom};
  }
  rects.push([b.left-area.left-cx-pad,b.top-area.top-cy-pad,b.right-area.left-cx+pad,b.bottom-area.top-cy+pad])
 }
 // Also reserve unwrapped prices, event dates and text outside normal paragraphs.
 const walker=document.createTreeWalker(host,NodeFilter.SHOW_TEXT),run=document.createRange();
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  if(!node.nodeValue.trim()||node.parentElement.closest(keep+',script,style,noscript,svg,dialog,[hidden],canvas,.sr-only,.sr'))continue;
  run.selectNodeContents(node);
  for(const b of run.getClientRects()){
   if(b.width<3||b.height<6||b.left>area.left+cx+size*.6||b.right<area.left+cx-size*.6||b.top>area.top+cy+size*.8||b.bottom<area.top+cy-size*.8)continue;
   rects.push([b.left-area.left-cx-pad,b.top-area.top-cy-pad,b.right-area.left-cx+pad,b.bottom-area.top-cy+pad])
  }
 }
 o.holds=rects;o.cx=cx;o.cy=cy;o.size=size;o.side=side;o.slim=slim;o.key=w+'-'+h;o.last=null;
 target.style.opacity=String(limit((slim?.89:1)*plan.density*direction.opacity,.06,.36));
}
function render(){
 frame=0;if(!allowed)return;
 for(const o of active){
  const rect=o.target.getBoundingClientRect();
  if(rect.width<8||rect.height<80||!o.ctx)continue;
  if(o.key!==rect.width+'-'+rect.height)measure(o,rect);
  const {ctx:g,size,cy,plan,slim,side}=o;
  const h=innerHeight,travel=h*.5-rect.top-cy,view=h*.65+size*.51;
  if(abs(travel)>view+size*.16)continue;
  const phase=limit(.5+travel/(2*view)),t=ease(phase),u=t-.5;
  const key=Math.round(t*460);
  if(o.last===key)continue;
  o.last=key;
  const dy=limit(travel*plan.parallax,-size*.19,size*.19),dx=(direction.drift*u+sin(t*tau)*direction.bow)*size*side;
  o.canvas.style.transform='translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0)';
  g.clearRect(-201,-201,402,402);
  g.save();
  if(side<0&&!direction.literal)g.scale(-1,1);
  g.rotate(plan.tilt);
  g.lineCap='round';g.lineJoin='round';
  paint(g,t,u,plan.part,plan.dark,side);
  g.restore();
  // Feather the artwork itself, then leave still, clean paper under the copy.
  g.save();g.globalCompositeOperation='destination-in';
  const rim=g.createRadialGradient(0,0,108,0,0,199);
  rim.addColorStop(0,'#000');rim.addColorStop(.55,'rgba(0,0,0,.68)');rim.addColorStop(1,'transparent');
  g.fillStyle=rim;g.fillRect(-201,-201,402,402);g.restore();
  const k=400/size,soft=slim?27:38;
  g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  for(const [x0,y0,x1,y1]of o.holds){
   let a=(x0-dx)*k,b=(y0-dy)*k,w=(x1-x0)*k,z=(y1-y0)*k;
   if(a>236||b>236||a+w< -236||b+z< -236)continue;
   for(let q=6;q>=0;q--){
    const e=soft*q/6;
    g.globalAlpha=q===0?.97:.09+.05*(6-q);g.beginPath();g.roundRect(a-e,b-e,w+2*e,z+2*e,e);g.fill();
   }
  }
  g.restore();
  o.target.dataset.phase=key;o.target.dataset.side=side;
 }
}
function paint(g,t,u,j,dark,side){
 // Interpolate successive camera samples in premultiplied alpha on the clear plane.
 if(direction.relief.includes(j)){
   if(!relief.complete||!relief.naturalWidth)return;
   const p=(j%2?1-t:t)*48,k=Math.floor(p),blend=p-k;
   const size=spec.id===48?359:349;
   g.save();
   if(side<0&&!direction.literal)g.scale(-1,1);
   g.globalCompositeOperation='lighter';
   function pose(v,a){
     g.globalAlpha=a;
     g.drawImage(relief,(v%7)*300,Math.floor(v/7)*300,300,300,-size*.5,-size*.5,size,size)
   }
   pose(k,1-blend);
   if(blend>0)pose(k+1,blend);
   g.restore();
   return
 }
 const ink=dark?direction.light:direction.ink,accent=dark?direction.hot:direction.cold;
 let seed=2179+spec.id*191+j*237;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const range=(n,fn)=>{for(let i=0;i<n;i++)fn(i,n)};
 function group(x,y,r,fn){g.save();g.translate(x,y);g.rotate(r);fn();g.restore()}
 function line(w=1,a=1,c=ink){g.globalAlpha=limit(a);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 function fill(a=1,c=ink){g.globalAlpha=limit(a);g.fillStyle=c;g.fill()}
 function stroke(x,y,X,Y,w=1,a=1,c=ink){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);line(w,a,c)}
 function poly(points,a,c=ink,w=0){
  g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));if(w)line(w,a,c);else{g.closePath();fill(a,c)}
 }
 function oval(x,y,w,h,r=0,a=1,c=ink,weight=0){g.beginPath();g.ellipse(x,y,w,h,r,0,tau);weight?line(weight,a,c):fill(a,c)}
 function arc(x,y,r,start,length,w=1,a=1,c=ink){g.beginPath();g.arc(x,y,r,start,start+length);line(w,a,c)}
 function curve(x,y,a,b,c,d,e,f,w=1,opacity=1,color=ink){g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,c,d,e,f);line(w,opacity,color)}
 function rect(x,y,w,h,a=1,c=ink){g.globalAlpha=limit(a);g.fillStyle=c;g.fillRect(x,y,w,h)}
 function glow(x,y,r,a=.6,c=accent){const gg=g.createRadialGradient(x,y,0,x,y,r);gg.addColorStop(0,c);gg.addColorStop(.57,c+'60');gg.addColorStop(1,c+'00');rect(x-r,y-r,2*r,2*r,a,gg)}
 function ramp(x,y,X,Y,...colors){const l=g.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l}
 function atlas(x,y,s,angle,a=.8,n=.5,flat=false){
  if(!loaded)return;
  const k=Math.round(limit(n)*48);
  group(x,y,angle,()=>{
   g.globalAlpha=limit(a);
   g.drawImage(sheet,k%7*300,Math.floor(k/7)*300,300,300,-s*.5,-s*.5,s,s);
   if(flat){g.globalCompositeOperation='source-atop';rect(-s*.5,-s*.5,s,s,.82,ink)}
  })
 }
 function radial(n,r,len,spin,width,a,delta=0){
  range(n,i=>{const b=tau*i/n+spin,R=r+len+(i%5===0?delta:0);
   stroke(r*cos(b),r*sin(b),R*cos(b),R*sin(b),width,a)
  })
 }
 function dust(n,a,raise=0,angle=0,spread=1){
  range(n,i=>{const x=(rand()-.5)*310,y=(rand()-.5)*210*spread-u*raise*(.55+rand()),r=.47+rand()**3*2.7;
  oval(x,y,r,r*(.5+rand()),angle+.65*rand(),a*(.2+.8*rand()),i%4?ink:accent)})
 }
// Section drawing of the office volume. The eaves cast longer shadows in the studio.
const h=61+14*(j%3),rise=22+u*12;
const project=(x,y,z)=>[(x-y)*23,(x+y)*10.4-z];
const pane=(pts,a,color=ink)=>poly(pts.map(v=>project(...v)),a,color);
const edge=(a,b,w,opacity)=>stroke(...project(...a),...project(...b),w,opacity);
group(0,-29,0,()=>{
 pane([[-2,-2,0],[4,-2,0],[4,2,0],[-2,2,0]],.12);
 for(let i=-5;i<7;i++){edge([i,-5,0],[i,7,0],.85,.29);edge([-6,i,0],[7,i,0],.85,.29)}
 for(let i=-3;i<3;i++){
  const q=rise/16;
  pane([[i,2,0],[i+.22,2,0],[i+.22+q,2+q*.5,0],[i+q,2+q*.5,0]],.38,accent);
  pane([[i,2,0],[i+.12,2,0],[i+.12,2,h],[i,2,h]],.71)
 }
 pane([[3,-2,0],[3,2,0],[3,2,h],[3,-2,h]],.4);
 pane([[-3,2,0],[3,2,0],[3,2,h],[-3,2,h]],.15);
 for(let f=0;f<=4;f++){const z=f*h/4;edge([-3,2,z],[3,2,z],1.3,.94);edge([3,2,z],[3,-2,z],1.5,.8)}
 for(let k=-2;k<=2;k++)edge([3,k,0],[3,k,h],1,.93);
 pane([[-3,2,h],[3,2,h],[3,-2,h],[-3,-2,h]],.19,accent);
 edge([-3,2,h],[-3,-2,h],1.4,.76);edge([-3,-2,h],[3,-2,h],1.4,.76);
 for(const x of [-3,3]){g.setLineDash([6,5]);edge([x,2,-30],[x,2,h+46],1,.52);g.setLineDash([])}
})

}
const direction={"ink":"#223b46","light":"#e0e1ce","cold":"#ab7927","hot":"#e8b45b","opacity":0.231,"scale":1.07,"drift":0.058,"bow":0.018,"placements":[{"selector":"#haltung","full":[0.872,0.406,1],"small":[0.827,0.17,1],"part":0,"dark":false,"density":0.94,"tilt":0.0,"size":0.87,"parallax":0.143},{"selector":"#projekte","full":[0.123,0.68,-1],"small":[0.114,0.469,-1],"part":1,"dark":false,"density":0.94,"tilt":0,"size":0.87,"parallax":0.135},{"selector":"#bauherrin","full":[0.877,0.688,1],"small":[0.886,0.625,1],"part":2,"dark":false,"density":0.94,"tilt":0,"size":1,"parallax":0.188},{"selector":"#buero","full":[0.872,0.438,1],"small":[0.827,0.17,1],"part":3,"dark":true,"density":1.035,"tilt":0.0,"size":0.87,"parallax":0.143},{"selector":"#team","full":[0.123,0.094,-1],"small":[0.114,0.062,-1],"part":4,"dark":false,"density":0.94,"tilt":0,"size":0.87,"parallax":0.157},{"selector":"#arbeitsweise","full":[0.128,0.5,-1],"small":[0.827,0.188,1],"part":5,"dark":false,"density":0.94,"tilt":0.0,"size":0.87,"parallax":0.143},{"selector":"#studio","full":[0.123,0.906,-1],"small":[0.114,0.72,-1],"part":6,"dark":false,"density":0.94,"tilt":0,"size":1,"parallax":0.135}],"sheet":false,"literal":true,"relief":[0,3,5]};
const start=()=>{
 reduced.addEventListener('change',change);
 new MutationObserver(change).observe(root,{attributes:true,attributeFilter:['class','data-motion']});
 addEventListener('scroll',()=>{request()},{passive:true});
 addEventListener('resize',invalidate,{passive:true});
 addEventListener('pageshow',invalidate);
 document.addEventListener('visibilitychange',invalidate);
 document.fonts?.ready.then(invalidate);
 change();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
