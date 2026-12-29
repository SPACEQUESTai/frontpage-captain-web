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
  const shop=get('#shop'), fitting=get('#fitting'), title=get('#fitting .sec-head');
  if(shop && fitting){
    // Continue the single WebGL ball from the product grid to the first
    // fitting. Only the unused margin of the store belongs to both scenes.
    const gate=document.createElement('div');
    gate.setAttribute('aria-hidden','true');
    gate.className='rally-crossing';
    gate.style.cssText='position:absolute;inset:-180px 0 0;pointer-events:none;z-index:-1;overflow:hidden;contain:paint';
    fitting.append(gate);
    function bank(d,W,H,inset,diameter) {
      // Unfold the right wall about the point of impact, like a bank shot.
      const reach=Math.min(H*.60,W*.92);
      const fraction=Math.abs(d)/reach;
      if(fraction>=1)return null;
      const weight=1-ease((fraction-.12)/.88);
      const bounce=clamp(Math.abs(d)/Math.min(H*.25,210));
      const lift=2*bounce-bounce*bounce;
      return {
        weight,lift,
        x:W-inset-(W-2*inset)*fraction*.98,
        top:d-diameter*.48-Math.min(H*.075,58)*lift,
        opacity:.71-.22*ease((d+diameter*.4)/(diameter*1.7)),
        gate, offset:180
      };
    }
    function reset(){
      delete fitting.bankShot;
      fitting.style.removeProperty('overflow');
      if(title)for(const property of ['transform','transform-origin'])title.style.removeProperty(property);
    }
    follow(fitting,(p,W,H)=>{
      fitting.style.overflow='visible';
      fitting.bankShot=bank;
      if(!title)return;
      // The next headline turns on the same glass as the ball.
      const angle=(1-ease((p-.27)/.54))*(W<700?8:11);
      if(angle<.01){
        title.style.removeProperty('transform');
        title.style.removeProperty('transform-origin');
        return;
      }
      title.style.transformOrigin='100% 20%';
      title.style.transform='perspective(1520px) rotateY('+(-angle).toFixed(2)+'deg)';
    },reset);
  }
  const court=get('[data-gw-court]');
  if(court){
    // The opening return takes place inside the playable court, before
    // the visitor takes control. It never advances the actual score.
    follow(court,(p,W,H)=>{
      const height=court.clientHeight;
      const start=Math.min(.12*H,.09*height);
      const end=Math.min(.91*H,height+Math.min(96,H*.11));
      const t=clamp((p*H-start)/(end-start));
      court.setReturn?.(.44*t+.56*ease(t));
    },()=>court.setReturn?.(1));
  }
  run();
})();
