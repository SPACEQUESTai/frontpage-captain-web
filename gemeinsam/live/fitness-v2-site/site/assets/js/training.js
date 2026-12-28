// Original monochrome edit using Mixkit Stock Video Free clips 727, 4596, 40249, 52317.
(()=>{
 const stage=document.querySelector('#eisen'),cuts=[...stage.querySelectorAll('.rushes video')];
 const reel=document.querySelector('.ropes'),film=reel.querySelector('video'),button=reel.querySelector('button'),seek=reel.querySelector('input'),time=reel.querySelector('output');
 const rm=matchMedia('(prefers-reduced-motion:reduce)'),fixed=new URLSearchParams(location.search).get('motion')==='reduced',still=()=>rm.matches||fixed;
 const limit=t=>Math.max(0,Math.min(1,t)),ease=t=>limit(t)**2*(3-2*limit(t));
 const clips=[...cuts,film];
 const values=new Map();
 function render(v){
   if(v.seeking||!isFinite(v.duration)||!v.paused||!values.has(v))return;
   const dest=values.get(v)*(v.duration-.09);
   if(Math.abs(dest-v.currentTime)>.021)v.currentTime=dest;
 }
 for(const v of clips){
  v.addEventListener('loadedmetadata',()=>render(v));
  v.addEventListener('seeked',()=>render(v));
  v.addEventListener('error',()=>{if(v===film)reel.classList.add('still-only')});
 }
 function view(v,p){
   values.set(v,limit(p));
   if(v.preload==='none'){v.preload='auto';v.load()}else render(v);
 }
 const boundaries=[[.218,.42],[.4,.603],[.576,.761]];
 const reelLayer=stage.querySelector('.rushes');
 function fadeTo(v,target) {
   // Keep the poster visible when the decoder stalls or a frame is still being sought.
   if(v.error)return;
   const o=target.toFixed(4);
   if(v.style.opacity!==o)v.style.opacity=o;
 }
 function sync(p){
   if(still())return;
   const a=ease((p-.205)/.074),b=ease((p-.388)/.066),c=ease((p-.56)/.066),d=ease((p-.714)/.074);
   fadeTo(reelLayer,a*(1-d));
   for(const [i,v]of cuts.entries()){
    const [s,e]=boundaries[i];
    fadeTo(v,[1,b,c][i]);
    if(p>s-.155&&p<e+.105)view(v,(p-s)/(e-s));
   }
 }
 stage.addEventListener('training-frame',e=>sync(e.detail));
 const prime=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!still())sync(limit(-stage.getBoundingClientRect().top/Math.max(1,stage.offsetHeight-innerHeight)))},{rootMargin:'85%'});
 prime.observe(stage);
 let manual=false,origin=0,raf=0,visible=false;
 function refresh(){
   raf=0;if(!visible||still())return;
   if(manual&&Math.abs(scrollY-origin)<24)return;
   if(manual){manual=false;film.pause()}
   const r=reel.getBoundingClientRect(),t=ease((innerHeight*.9-r.top)/(innerHeight*.73+r.height*.66));
   reel.style.setProperty('--lens',String(1+.036*(1-t)));
   view(film,t);seek.value=Math.round(t*1000);reel.dataset.frame=seek.value;
   reel.style.setProperty('--shot',ease((t-.05)*2));
 }
 const request=()=>{if(!raf&&visible)raf=requestAnimationFrame(refresh)};
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   if(visible)request();else {manual=false;film.pause()}
 }).observe(reel);
 const label=()=>{button.textContent=film.paused?'Abspielen':'Pause';button.setAttribute('aria-label',film.paused?'Trainingsfilm abspielen':'Trainingsfilm anhalten')};
 button.onclick=()=>{manual=true;origin=scrollY;if(!film.paused){film.pause();return}values.delete(film);if(film.currentTime>=film.duration-.18)film.currentTime=0;film.play().catch(label)};
 film.onplay=film.onpause=label;
 film.ontimeupdate=()=>{time.textContent='0:'+String(Math.floor(film.currentTime)).padStart(2,'0');if(!film.paused)seek.value=1000*film.currentTime/film.duration};
 seek.oninput=()=>{manual=true;origin=scrollY;film.pause();view(film,Number(seek.value)/1000)};
 rm.addEventListener('change',()=>{film.pause();request()});
})();
