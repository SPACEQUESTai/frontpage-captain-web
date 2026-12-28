window.shotList={"id": 51, "stage": ["#wechsel", [0.21, 0.416, 0.635, 0.902]], "extra": [[".night-track", [0.311, 0.57, 0.843]], ["#atlas", [0.126, 0.645, 0.924], ".atlas__intro .panel,.calc__in,.calc__out"]], "still": ["#termine .panel", "#booking", "#manifest", "#vitrine", "#auflagen", "#founding"]};
// Treat a wheel notch as a request to move, not a command to skip a scene.
(()=>{
'use strict';
const spec=window.shotList,root=document.documentElement;
const mobile=matchMedia('(pointer:coarse)'),less=matchMedia('(prefers-reduced-motion:reduce)');
const reduce=()=>less.matches||root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]')||/[?&]motion=reduced/.test(location.search);
const find=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const clean=()=>document.hidden||reduce()||!!find('dialog[open],.menu.is-open,.nav.is-open,[aria-modal=true]:not([aria-hidden=true]):not([hidden]).is-open')||window.__cfDrive?.isStopped||window.__cfDrive?.isLocked;
const [key,poses,children]=spec.stage,scene=find(key);
let marks=[],zones=[],dirty=true,touch=false,last=0,previous=0,dir=0,arrival=0,rest=null,animation=null,startY=0,timer=0,armed=false,magnitude=0,program=0;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),clock=()=>performance.now();
const rect=el=>{const b=el.getBoundingClientRect();return {h:b.height,y:b.top+scrollY}};
function measure(){
 const H=innerHeight,top=Math.min(100,Math.max(46,find('body>header,header.nav,.site-header,.topbar')?.getBoundingClientRect().height||H*.085));
 const end=Math.max(0,root.scrollHeight-H);marks=[];zones=[];
 const put=(y,kind,weight,beat=0)=>{y=Math.round(clamp(y,0,end));if(y<5||y>end-6)return;
   if(!marks.some(m=>Math.abs(m.y-y)<Math.min(126,H*.18)))marks.push({y,kind,weight,beat})};
 function stage(el,beats,kind,sub){
   if(!el||!el.offsetHeight)return;
   const {y,h}=rect(el),span=h-H;
   if(beats.length&&span>H*.29){
     zones.push([y-12,y+span+12]);
     const cards=sub?[...el.querySelectorAll(sub)].filter(e=>e.offsetHeight):[];
     if(cards.length>1&&cards.length===beats.length){
       cards.forEach((card,j)=>{const a=rect(card);put(clamp(sub===".ch"?a.y+a.h-H*.9:a.y+(a.h-H)*.5,y,y+span),kind,1,j)});
     }else beats.forEach((t,j)=>put(y+t*span,kind,1,j));
   }else if(h<H*1.35)put(y+(h-H-top)*.5,kind,1)
 }
 stage(scene,poses,'scene',children);
 for(const [selector,beats,sub]of spec.extra)stage(find(selector),beats,'scene',selector==='#film'&&spec.id===16?'.ch':sub);
 for(const selector of spec.still){
   const section=find(selector);if(!section||!section.offsetHeight)continue;
   const {y,h}=rect(section);
   if(h<(H-top)*1.12)put(y+(h-H-top)*.5,'section',.62);
   else{
     const hero=[...section.querySelectorAll('img,figure,video,.rail,.grid,.sec-head')].find(e=>e.offsetWidth>innerWidth*.22&&e.offsetHeight>H*.24&&e.offsetHeight<H-top);
     if(hero){const q=rect(hero);put(q.y+(q.h-H-top)*.5,'image',.55)}
     else put(y-top-6,'opening',.48);
   }
 }
 marks.sort((a,b)=>a.y-b.y);dirty=false;
}
const invalidate=()=>{dirty=true};
const layout=new ResizeObserver(invalidate);
for(const el of [document.body,scene,...spec.still.map(find)])if(el)layout.observe(el);
document.fonts.ready.then(invalidate);
addEventListener('resize',()=>{invalidate();cancel()},{passive:true});
function nearby(y,sign,windowPx){
 if(dirty)measure();
 let best,score=Infinity;
 for(const mark of marks){
  if(mark.kind==='opening')continue;
  const gap=(mark.y-y)*sign,r=Math.abs(gap);
  const radius=mark.kind==='scene'?windowPx:Math.min(33,windowPx*mark.weight);
  if(gap< -2||r>radius||r>=score)continue;
  best=mark;score=r;
 }
 return best;
}
function cancel(){
 clearTimeout(timer);armed=false;rest=null;arrival=0;program++;
 if(animation?.id)cancelAnimationFrame(animation.id);
 if(animation?.drive&&animation.drive.isScrolling==='smooth')animation.drive.scrollTo(scrollY,{immediate:true});
 animation=null;
}
function place(m,sign,soft=false){
 const drive=window.__cfDrive||window.__lenis,token=++program;
 const from=scrollY,dist=m.y-from,t0=clock(),duration=clamp(235+Math.abs(dist)*.64,240,480);
 const done=()=>{if(token!==program)return;animation=null;rest=m;arrival=clock();armed=!soft&&m.weight===1;dir=sign};
 clearTimeout(timer);animation={m,drive,sign,t0};
 if(drive&&!drive.isStopped){
   drive.scrollTo(m.y,{duration:duration*.001,easing:t=>1-(1-t)**3,onComplete:done});
 }else{
   const move=now=>{if(token!==program)return;if(clean()){cancel();return}
    const t=clamp((now-t0)/duration,0,1);
    scrollTo({top:from+dist*(1-(1-t)**3),behavior:'instant'});
    if(t<1)animation.id=requestAnimationFrame(move);else done()
   };animation.id=requestAnimationFrame(move);
 }
}
function nested(el,sign){
 for(let p=el;p&&p!==document.body&&p!==root;p=p.parentElement){
   if(p.matches('textarea,select,[contenteditable=true],[data-lenis-prevent],dialog,[role=dialog],.sheet,.drawer'))return true;
   if(p.scrollHeight>p.clientHeight+3&&/(auto|scroll)/.test(getComputedStyle(p).overflowY)
     &&(sign>0?p.scrollHeight-p.scrollTop>p.clientHeight+2:p.scrollTop>1))return true;
 }return false;
}
function wheel(e){
 if(!e.cancelable||e.ctrlKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||clean())return;
 const speed=Math.abs(e.deltaY)*(e.deltaMode===1?22:e.deltaMode===2?innerHeight:1);
 const now=clock(),sign=Math.sign(e.deltaY),gap=now-last;last=now;
 if(nested(e.target,sign)){cancel();last=0;e.stopPropagation();return}
 if(e.deltaMode===0&&(speed<12||Math.abs(e.deltaY%1)>.0001||gap<48||speed>=180)){
   if(animation||rest)cancel();clearTimeout(timer);if(sign!==dir||gap>160)startY=scrollY;dir=sign;previous=scrollY;return;
 }
 if(sign!==dir||gap>1100){cancel();startY=scrollY}
 const take=()=>{e.preventDefault();e.stopImmediatePropagation()};
 if(animation){
  if(sign===animation.sign&&now-animation.t0<195&&speed<175){take();return}
  cancel()
 }
 if(rest&&Math.abs(scrollY-rest.y)<4&&sign===dir&&armed){
  // Let one deliberate detent settle, cap trackpad inertia, and release a held wheel.
  const age=now-arrival;
  if(age<440&&speed<160&&gap>=95){
   take();armed=false;return;
  }
 }
 if(rest){rest=null;armed=false}
 dir=sign;
 const drive=window.__cfDrive||window.__lenis;
 const y=scrollY,projected=drive?.isScrolling==='smooth'?drive.targetScroll:y;
 if(dirty)measure();
 const radius=Math.min(innerHeight*.245,212);
 const order=sign===1?marks:[...marks].reverse();
 const m=order.find(m=>m.kind==='scene'&&sign*(m.y-y)>6);
 if(!m||speed>235||speed<12||Math.abs(projected-y)>innerHeight*.8)return;
 const left=sign*(m.y-projected);
 if(left>=-12&&left<=(speed+Math.min(94,speed*.78))*m.weight&&Math.abs(m.y-y)<radius+speed*1.4){
   take();place(m,sign);return
 }
 previous=y;magnitude=speed;
}
function nativeSettle(){
 if(!last||animation||rest||touch||clock()-last>1700||clean())return;
 const delta=scrollY-previous;if(Math.abs(delta)<1)return;
 const s=delta>0?1:-1;previous=scrollY;
 if(dir&&s!==dir)return;
 clearTimeout(timer);
 timer=setTimeout(()=>{
   if(animation||touch||clean()||clock()-last>1700)return;
   if(Math.abs(scrollY-previous)>2)return;
   const m=nearby(scrollY,s,Math.min(78,innerHeight*(mobile.matches?.062:.086)));
   if(m&&Math.abs(m.y-scrollY)>4&&Math.abs(scrollY-startY)>18)place(m,s,true);
 },mobile.matches?172:146)
}
addEventListener('wheel',wheel,{capture:true,passive:false});
addEventListener('scroll',nativeSettle,{passive:true});
addEventListener('touchstart',()=>{cancel();dir=0;startY=previous=scrollY;touch=true;last=0},{passive:true});
addEventListener('touchend',()=>{touch=false;last=clock();nativeSettle()},{passive:true});
for(const event of ['pointerdown','keydown','hashchange','blur','touchcancel'])addEventListener(event,()=>{cancel();last=0;touch=false},{capture:true,passive:true});
document.addEventListener('focusin',event=>{
 if(event.target.closest('dialog,[role=dialog],.drawer,.sheet,.menu')){cancel();last=0}
});
document.addEventListener('visibilitychange',()=>{cancel();last=0});
let wasReduced=reduce();
function syncMotion(){
 const next=reduce();if(next===wasReduced)return;wasReduced=next;
 cancel();last=0;touch=false;dir=0;invalidate()
}
less.addEventListener('change',syncMotion);
new MutationObserver(syncMotion).observe(root,{attributes:true,attributeFilter:['class','data-motion']});
window.sceneStops=()=>{measure();return marks.map(m=>({...m}))};
})();
