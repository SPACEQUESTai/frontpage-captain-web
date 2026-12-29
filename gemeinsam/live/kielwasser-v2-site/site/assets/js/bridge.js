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
  const notes=get('.notes'),page=get('.notes .book__page'),chronicle=get('#chronik');
  if(notes&&chronicle&&page){
    // The lower right corner of Kalle's sheet lifts, exposing the actual
    // navy paper under it. Nothing is placed over the handwriting.
    const fold=document.createElement('i');
    fold.setAttribute('aria-hidden','true');
    fold.style.cssText='position:absolute;pointer-events:none;right:0;bottom:-1px;display:none;transform-origin:100% 100%';
    notes.append(fold);
    const lines=Array.from(page.querySelectorAll('.hand.l'));
    function shut(){
      fold.style.display='none';
      notes.style.removeProperty('clip-path');
      page.style.removeProperty('rotate');
      page.style.removeProperty('translate');
      page.style.removeProperty('transform-origin');
    }
    follow(chronicle,(p,W,H)=>{
      if(p<-.24||p>=1.04)return shut();
      // Entering from a link or fast wheel gesture must not leave the
      // lower half of the training log blank while the pen catches up.
      if(p>-.12){
        for(const line of lines)line.classList.add('is-in');
        page.parentElement.classList.add('is-in');
      }
      const lift=ease((p+.10)/.81);
      const curl=lift*(1-ease((p-.67)/.35));
      if(curl<.001)return shut();
      const depth=Math.min(parseFloat(getComputedStyle(notes).paddingBottom)*.82,H*.188)*curl;
      const span=Math.min(W*.78,H*1.35)*(.44+.56*lift);
      page.style.transformOrigin='40% 100%';
      page.style.rotate='1 .26 .12 '+(-9.2*curl).toFixed(3)+'deg';
      page.style.translate='0 '+(-depth*.20).toFixed(1)+'px';
      // A quadratic crease and a bowed return face share one tangent.
      const bend=[],turn=[],underside=[];
      for(let j=0;j<=32;j++){
        const u=j/32,left=(span*(1-u)).toFixed(2);
        const rise=depth*(.72*u+.28*u*u);
        bend.push('calc(100% - '+left+'px) calc(100% - '+rise.toFixed(2)+'px)');
        turn.push((100*u)+'% '+(100-100*rise/depth)+'%');
        const curlHeight=(1-u)*(1-u)*(1-.74*u);
        underside.push((100*u)+'% '+(100*curlHeight).toFixed(2)+'%');
      }
      notes.style.clipPath='polygon(0 0,100% 0,'+bend.reverse().join(',')+',0 100%)';
      fold.style.display='block';
      fold.style.width=span+'px';
      fold.style.height=depth+'px';
      fold.style.clipPath='polygon('+turn.concat(underside.reverse()).join(',')+')';
      const angle=Math.PI+Math.atan2(depth,span);
      fold.style.background='linear-gradient('+angle+'rad,#99afbc 5%,#d5e0e6 25%,#fffdf5 38%,#ebebe2 47%,#98aebd 58%)';
    },shut);
  }

  const map=get('svg.map'),arrival=get('.regatta'),river=get('.map__river');
  if(map&&arrival&&river){
    // The actual north bank on the club's map becomes the boundary of
    // the regatta water. No second rowing shell is laid over the chart.
    const bank=[];
    for(let d=0;d<river.getTotalLength();d+=9){
      const xy=river.getPointAtLength(d);
      if(xy.x>=600)break;
      if(xy.x>=0)bank.push([xy.x/6,(xy.y-206)/44]);
    }
    bank.unshift([0,1]); bank.push([100,.38]);
    function reset(){
      for(const rule of ['rotate','translate','transform-origin'])map.style.removeProperty(rule);
      arrival.style.removeProperty('clip-path');
    }
    follow(arrival,(p,W,H)=>{
      if(p<-.39||p>=1.16)return reset();
      const leave=ease((p+.24)/.78);
      map.style.transformOrigin='50% 80%';
      map.style.rotate='1 0 0 '+(leave*14).toFixed(2)+'deg';
      map.style.translate='0 '+(Math.min(H*.084,W*.075)*leave).toFixed(2)+'px';
      const depth=Math.min(parseFloat(getComputedStyle(arrival).paddingTop)*.7,H*.114);
      const progress=ease((p+.20)/.98);
      const rim=bank.map(([u,shift])=>{
        const height=depth*(.15+.81*shift)*(1-ease(progress*1.25-u/400));
        return u.toFixed(3)+'% '+height.toFixed(2)+'px';
      });
      arrival.style.clipPath='polygon('+rim.join(',')+',100% 100%,0 100%)';
    },reset);
  }
  run();
})();
