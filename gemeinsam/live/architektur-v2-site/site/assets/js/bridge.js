// The anchor belongs to the page already. Its natural box controls the move in both directions.
(()=>{
'use strict';
const cue={"target": "#projekte", "media": ".proj__img", "motion": "rise", "pitch": 6, "yaw": -4, "reach": 45, "stagger": 0.114, "follow": "#studio figure,#studio img", "footer": "footer.footer"},root=document.documentElement;
const rm=matchMedia('(prefers-reduced-motion: reduce)'),one=(q,r=document)=>r&&r.querySelector(q);
const enabled=()=>!rm.matches&&!root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]')&&!navigator.connection?.saveData&&!/[?&]motion=reduced/.test(location.search);
if(!Element.prototype.animate||!window.KeyframeEffect||!('composite' in KeyframeEffect.prototype)||!window.IntersectionObserver)return;
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>(t=clamp(t),t*t*(3-2*t));
const records=[],moving=new Set(),limited=matchMedia('(max-width:740px), (max-height:520px)');
let pending=0,live=enabled(),fold;
const tick=()=>{if(!pending&&live&&!document.hidden)pending=requestAnimationFrame(draw)};
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  for(const item of records)if(item.el===entry.target){
    if(entry.isIntersecting)moving.add(item);else{moving.delete(item);clear(item)}
  }
 }
 tick()
},{rootMargin:'22% 12%'});
function clear(item){
 if(item.anim){item.anim.cancel();item.anim=null}
}
function hold(el,phase,part,slot){
 if(!el||el.matches("[data-camera-move]")||el.querySelector("[data-camera-move]")||records.some(r=>r.el===el||r.el.contains(el)||el.contains(r.el)))return;
 if(el.closest('header[role=banner],nav,dialog,form,[role=dialog],.drawer')||el.matches('button,input,select,textarea,[contenteditable]')||el.querySelector('input,textarea,select,iframe'))return;
 const still=part==='closing'||el.matches('li')||el.querySelector('p,h2,h3,button,a')!==null;
 const item={el,phase,part,slot,still,anim:null,contact:false};
 const end=()=>{item.contact=true;clear(item)};
 el.addEventListener('focusin',end);
 el.addEventListener('pointerdown',end,{passive:true});
 records.push(item);observer.observe(el)
}
function push(scope,query,part,n,delay){
 if(!scope)return;
 let slot=0;
 for(const el of scope.querySelectorAll(query)){
  if(slot===n)break;
  const before=records.length;
  hold(el,Math.min(2,slot)*delay,part,slot);
  if(before!==records.length)slot++;
 }
}
function draw(){
 pending=0;if(!live||document.hidden)return;
 const H=innerHeight,W=innerWidth,small=limited.matches;
 const data=Array.from(moving,item=>{
   const el=item.el,box=el.getBoundingClientRect(),parent=el.offsetParent;
   const r=(parent instanceof HTMLElement&&getComputedStyle(el).position!=='sticky')
     ? {left:box.left,right:box.right,width:el.offsetWidth,height:el.offsetHeight,
        top:parent.getBoundingClientRect().top+parent.clientTop+el.offsetTop-(parent===document.scrollingElement?0:parent.scrollTop),
        bottom:box.bottom}:box;
   return [item,r]
 });
 if(fold)fold(H);
 for(const [item,r]of data){
  if(item.contact||r.width<68||r.height<47||r.left>W+25||r.right< -25||r.bottom<0){clear(item);continue}
  // Measure in layout coordinates before applying the camera transform.
  const top=r.top,tail=item.part==='closing',secondary=item.part==='echo';
  const span=tail?.284:small?.403:.471;
  const t=(H-top)/(H*span+Math.min(r.height,H)*.31)-item.phase*(small?.39:1);
  if(t>=1.006||top>H*1.14){clear(item);continue}
  const a=1-ease(t),mid=Math.sin(Math.PI*clamp(t)),mode=cue.motion;
  const gain=(item.still?.42:1)*(small?.71:1)*(secondary?.68:1);
  let u=0,v=.8,roll=0,far=.043,px=cue.pitch,py=cue.yaw;
  const sign=item.slot%2?-1:1;
  switch(mode){
   case 'pass':case 'slide': u=py<0?.88:-.82;v=.18;far=.019;break;
   case 'hinge':case 'fold':case 'leaf':u=-.2*sign;py*=sign;roll=sign*.71;v=.34;far=.036;break;
   case 'arc':case 'silk':case 'turn':case 'corner':case 'pour':roll=sign*(mode==='turn'?4.2:1.9);u=mid*.65*sign;v=.76;break;
   case 'mix':case 'grip':case 'align':u=.55*sign;v=.35;far=.028;break;
   case 'mist':case 'steam':case 'float':case 'fire':v=1;u=-mid*.17;far=.015;break;
   case 'press':case 'pitch':case 'slope':v=.49;far=.062;break;
   case 'pace':case 'stride':u=-.38;v=.37+.25*mid;far=.022;break;
   case 'ink':case 'glint':roll=sign*.46;u=.33;far=.015;v=.29;break;
   case 'rise':case 'lift':v=1.1;break;
  }
  if(tail){px=py=roll=u=0;v=.43;far=0}
  const amount=a*gain,depth=cue.reach*amount;
  // Keep the whole subject on the page even at phone widths.
  const x=u*Math.min(depth,Math.max(0,(W-r.width)*.17)),y=v*depth;
  const tr='perspective('+Math.max(W*1.23,r.width*2.35,860)+'px) translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotateX('+(px*amount).toFixed(3)+'deg) rotateY('+(py*amount).toFixed(3)+'deg) rotateZ('+(roll*amount).toFixed(3)+'deg) scale('+(1-far*amount).toFixed(5)+')';
  if(a<.0002){clear(item);continue}
  if(!item.anim){
    const anim=item.el.animate([{transform:'none'},{transform:tr}],{duration:1000,fill:'both',composite:'add'});
    anim.pause();anim.currentTime=1000;item.anim=anim;
  }else if(item.key!==tr)item.anim.effect.setKeyframes([{transform:'none'},{transform:tr}]);
  item.key=tr
 }
}
function anchor(){
 const stage=one(window.shotList?.stage?.[0]||'#stage'),next=one(cue.target);
 if(stage){
   // Fade only the rendering plane. Navigation, typography and controls stay untouched.
   const img=one('canvas:not(.cf-depth-art):not([aria-hidden=true].cf-depth-art)',stage);
   const exit=stage.nextElementSibling;
   if(img&&exit&&img.clientWidth>=innerWidth*.83&&stage.offsetHeight>innerHeight*1.28&&getComputedStyle(img).maskImage==='none'){
    const parent=img.parentElement;
    // Under the existing image only, never on a transparent renderer or a HUD.
    let tone=exit,bg;
    do{
      bg=getComputedStyle(tone).backgroundColor;tone=tone.parentElement;
    }while(tone&&(!bg||bg==='transparent'||bg.endsWith(', 0)')));
    const plate=document.createElement('span');
    plate.setAttribute('aria-hidden','true');
    plate.style.cssText='display:none;position:absolute;inset:auto 0 0;height:0;pointer-events:none;user-select:none;background:'+bg+';mask-image:linear-gradient(to bottom,transparent,#0002 27%,#0007 51%,#000e 82%,#000);';
    const passive=getComputedStyle(parent).position==='static';
    let key='';
    fold=H=>{
      const r=stage.getBoundingClientRect();
      if(!live||passive||r.bottom<1||r.bottom>1.17*H||img.clientWidth<innerWidth*.83||img.clientHeight<.77*H||
        Math.abs(parent.getBoundingClientRect().bottom-r.bottom)>H*.23){if(key){plate.style.display='none';key=''}return}
      const u=ease((1.17-r.bottom/H)/.43);
      const n=(u*(limited.matches?9:15)).toFixed(1);
      if(n===key)return;
      if(!plate.isConnected)img.after(plate);
      plate.style.display='block';plate.style.height=n+'%';key=n;
    }
   }
 }
 push(next,cue.media,'subject',8,cue.stagger);
 push(document,cue.follow,'echo',4,.087);
 const footer=one(cue.footer)||one('body>footer,main>footer,#kontakt');
 push(footer,'picture,figure:not([aria-hidden=true]),img:not([aria-hidden=true]),.wordmark,.footer__wordmark,.footer__logo,.foot__brand,h2','closing',2,.052);
 tick()
}
function change(){
 const on=enabled();if(on===live)return;live=on;
 if(!live){for(const item of records)clear(item);fold?.(innerHeight)}else tick()
}
rm.addEventListener('change',change);
new MutationObserver(change).observe(root,{attributes:true,attributeFilter:['class','data-motion']});
for(const event of ['scroll','resize','pageshow','load','visibilitychange'])addEventListener(event,tick,{passive:true});
document.fonts.ready.then(tick);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',anchor,{once:true});else anchor()
})();
