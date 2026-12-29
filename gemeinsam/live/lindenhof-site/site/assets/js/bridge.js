(() => {
  'use strict';
  const get = selector => document.querySelector(selector);
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = n => { n=clamp(n); return n*n*(3-2*n); };
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const root=document.documentElement;
  const bindings=[];
  let raf=0,disabled=false;
  // Read before writing. Progress is entirely spatial, with no scroll takeover,
  // extra runway, snap points, timers or animation running at rest.
  function follow(anchor,paint,clear){
    if(anchor)bindings.push({anchor,paint,clear,key:null});
  }
  function frame(){
    raf=0;
    const stop=motion.matches || root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]') || /[?&]motion=reduced/.test(location.search);
    if(stop){
      if(!disabled)for(const e of bindings){ e.clear(); e.key=null; }
      disabled=true;
      return;
    }
    disabled=false;
    const H=innerHeight,W=root.clientWidth;
    const poses=bindings.map(e=>Math.max(-.4,Math.min(1.7,1-e.anchor.getBoundingClientRect().top/H)));
    for(let i=0;i<bindings.length;i++){
      const e=bindings[i],p=poses[i];
      const key=W+','+H+','+p.toFixed(5);
      if(e.key===key)continue;
      e.key=key;
      e.paint(p,W,H);
    }
  }
  function request(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
  function reflow(){for(const e of bindings)e.key=null;request()}
  function run(){
    if(!bindings.length)return;
    for(const ev of ['scroll','pageshow'])addEventListener(ev,request,{passive:true});
    addEventListener('resize',reflow,{passive:true});
    document.addEventListener('visibilitychange',reflow);
    document.fonts?.ready.then(reflow);
    motion.addEventListener('change',reflow);
    new MutationObserver(reflow).observe(root,{attributes:true,attributeFilter:['class','data-motion']});
    if(window.ResizeObserver){
      const size=new ResizeObserver(reflow);
      size.observe(document.body);
      for(const row of bindings)size.observe(row.anchor);
    }
    reflow();
  }
  const ground=get('#ballflug canvas'), calendar=get('#plaetze');
  const booking=get('#plaetze .grid-wrap');
  if(ground&&calendar){
    const rules=document.createElement('style');
    rules.textContent=`
      @media(min-width:1050px) and (min-height:570px){
        #ballflug .beat--call {justify-content:flex-start}
        #ballflug .beat--call .call{max-width:min(35vw,426px)}
      }
    `;
    document.head.append(rules);
    // The line call stays usable at the actual point of impact. Once the
    // calendar appears the same camera cranes out to the whole service box.
    follow(calendar,(p,W,H)=>{
      ground.courtLift=ease((p-.025)/(W<700?.5:.64));
      if(!booking)return;
      const angle=8.5*(1-ease((p-.14)/.59));
      booking.style.transformOrigin='center top';
      if(angle>.001 && !booking.matches(':focus-within,:hover')){
        booking.style.transform='perspective(1350px) rotateX('+(-angle).toFixed(2)+'deg)';
      }else booking.style.removeProperty('transform');
    },()=>{
      ground.courtLift=0;
      booking?.style.removeProperty('transform');
      booking?.style.removeProperty('transform-origin');
    });
  }
  const clay=get('[data-pb-stage]');
  if(clay){
    // Use all of the existing court. The net finishes as the baseline
    // becomes visible and can be led back in either direction by scrolling.
    follow(clay,(p,W,H)=>{
      const start=.082;
      const limit=clay.getBoundingClientRect().top+scrollY-(root.scrollHeight-H);
      const end=1-Math.max(-.12*H,limit)/H;
      const u=clamp((p-start)/Math.max(.35,end-start));
      clay.brushAt=.49*u+.51*ease(u);
      clay.moveBrush?.(clay.brushAt);
    },()=>{clay.brushAt=1;clay.moveBrush?.(1)});
  }
  run();
})();
