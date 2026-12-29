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
  const pool=get('#bahn'), club=get('#verein'), lane=get('#bahn canvas');
  const footer=get('[data-ba]'), deck=get('[data-ba-pool] canvas');

  // A moving waterline takes the actual last frame off the wall. It cuts
  // only the clear rim of the view and leaves the distance markers intact.
  function lip(section,phase,height,bottom){
    if(!height){ section.style.removeProperty('clip-path');return; }
    const edge=[];
    for(let i=0;i<=56;i++){
      const u=i/56;
      const front=height*(.45+.32*Math.sin(6.7*u+phase)+.12*Math.sin(14*u-phase*.8)+.06*Math.sin(26*u+phase*1.7));
      const y=Math.max(0,front).toFixed(2);
      edge.push((u*100).toFixed(2)+'% '+(bottom?'calc(100% - '+y+'px)':y+'px'));
    }
    section.style.clipPath='polygon('+edge.join(',')+','+(bottom?'100% 0,0 0':'100% 100%,0 100%')+')';
  }
  if(pool&&club&&lane)follow(club,(p,W,H)=>{
    lane.surfaceTurn=ease((p+.005)/(W<780 ? .98 : .69));
    const crest=ease(p/.25)*(1-ease((p-.64)/.36));
    lip(pool,6*p,crest*Math.min(W<780?27:69,H*.083),true);
  },()=>{lane.surfaceTurn=0;lip(pool,0,0,true)});

  // Looking down into the pool, the same swell reaches the tiled floor.
  if(deck&&footer)follow(footer,(p,W,H)=>{
    deck.inflow=ease((p+.07)/.96);
    const crest=ease((p+.18)/.21)*(1-ease((p-.39)/.46));
    lip(footer,6*p+2.3,crest*Math.min(W<780?34:73,H*.09),false);
  },()=>{deck.inflow=1;lip(footer,0,0,false)});
  run();
})();
