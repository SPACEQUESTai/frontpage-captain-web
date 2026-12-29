// Shots are composed around each photograph. No second animation loop or scroll capture.
(()=>{
 const [picks,dx,dy,push,pace]=[["project-alpine", "material-stone", "material-oak", "material-brass", "craft-workshop"], -10, 2, 10, "fold"], media=matchMedia('(prefers-reduced-motion: reduce)');
 const fixed=new URLSearchParams(location.search).get('motion')==='reduced';
 if(fixed || navigator.connection?.saveData)return;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x);
 const shots=[...document.images].filter(el=>picks.includes(el.getAttribute('src')?.split('/').pop().split('.')[0])&&!el.closest('.cf-roll,.stage,header,nav,dialog,[hidden]'));
 const moving=new Set();
 const restore=el=>{for(const k of ['translate','scale','clip-path'])el.style.removeProperty(k)};
 let raf=0;
 const root=document.documentElement;
 const still=()=>media.matches||root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]');
 let paused=still();
 function syncMotion(){
   const value=still();if(value===paused)return;paused=value;
   if(paused){cancelAnimationFrame(raf);raf=0;moving.forEach(restore)}else tick()
 }
 function frame(){
   raf=0;
   if(paused||document.hidden)return;
   const H=innerHeight;
   const info=[...moving].map(el=>{
     const parent=el.parentElement,box=parent.getBoundingClientRect();
     const b=el.offsetParent===parent?{top:box.top+el.offsetTop,height:el.offsetHeight}:box;
     return [el,b,el.clientWidth,el.clientHeight]
   });
   for(const [el,b,w,h] of info){
     if(w<140||h<125||b.height<1)continue;
     const j=shots.indexOf(el),dir=j%2?-1:1;
     const t=clamp((H-b.top)/(H+b.height)),u=ease(t),v=Math.sin(u*Math.PI);
     const phase=pace==='sync'?u+.042*Math.sin(u*4*Math.PI):pace==='lift'?1-(1-t)**3:pace==='stroke'?u+.065*Math.sin(u*2*Math.PI):pace==='drop'?t*t:pace==='fold'?ease(u):pace==='rise'?1-(1-t)**2:pace==='sweep'?t:u;
     const d=phase-.5;
     const x=dir*dx*d*.62,y=dy*d*.67+(pace==='arc'?-v*1.7:pace==='swell'?Math.sin(2*u*Math.PI)*1.13:0);
     const z=1+Math.max(Math.abs(x),Math.abs(y))*.0202+.01*push*(j%2?phase:1-phase)*.65;
     el.style.translate=x.toFixed(3)+'% '+y.toFixed(3)+'%';
     el.style.scale=z.toFixed(5);
     // Keep the original bounds even when the parent has no overflow clip.
     const r=(z-1)*50;
     el.style.clipPath='inset('+[r-y,r+x,r+y,r-x].map(a=>Math.max(0,a/z).toFixed(3)+'%').join(' ')+')';
   }
 }
 const tick=()=>{if(moving.size&&!raf&&!paused)raf=requestAnimationFrame(frame)};
 const io=new IntersectionObserver(list=>{
   for(const {target:el,isIntersecting} of list){
     if(isIntersecting)moving.add(el);else{moving.delete(el);restore(el)}
   }tick();
 },{rootMargin:'15% 0px'});
 for(const el of shots){
   const cs=getComputedStyle(el);
   if(cs.clipPath==='none'&&cs.translate==='none'&&cs.scale==='none'&&!el.hasAttribute('usemap')){el.dataset.cameraMove='';io.observe(el)}
 }
 media.addEventListener('change',syncMotion);
 new MutationObserver(syncMotion).observe(root,{attributes:true,attributeFilter:['class','data-motion']});
 for(const type of ['scroll','resize','pageshow'])addEventListener(type,tick,{passive:true});
 document.addEventListener('visibilitychange',tick);
})();
