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
  const teams=get('#teams'),range=get('[data-age-in]'),video=get('video[data-film]');
  if(teams&&range&&video){
    const skin=document.createElement('style');
    skin.textContent=`
      #teams{overflow-x:clip}
      .age__track input::-webkit-slider-thumb{opacity:var(--puck-at-rest,1)}
      .age__track input::-moz-range-thumb{opacity:var(--puck-at-rest,1)}
    `;
    document.head.append(skin);
    // The incoming pass lands on the native range thumb. Focus, touch or
    // pointer interaction immediately hands the puck over to the visitor.
    const puck=document.createElement('canvas'),ink=puck.getContext('2d');
    puck.setAttribute('aria-hidden','true');
    puck.width=212;puck.height=140;
    puck.style.cssText='position:absolute;pointer-events:none;left:0;top:0;display:block;z-index:1;visibility:hidden';
    teams.append(puck);
    let held=false;
    const park=()=>{
      range.style.removeProperty('--puck-at-rest');
      puck.style.visibility='hidden';
    };
    const own=()=>{held=true;park()};
    for(const action of ['pointerdown','pointermove','focus','input','keydown'])range.addEventListener(action,own,{passive:true});
    function render(t,H){
      const ctx=ink;
      ctx.clearRect(0,0,212,140);
      ctx.save();ctx.translate(106,66);
      const turn=4.8*t,ang=-.26*Math.sin(t*Math.PI);
      const cast=ctx.createRadialGradient(0,21,5,0,21,98);
      cast.addColorStop(0,'rgba(9,24,36,.48)');cast.addColorStop(1,'rgba(9,24,36,0)');
      ctx.save();ctx.scale(1,.47);ctx.fillStyle=cast;ctx.fillRect(-106,-60,212,250);ctx.restore();
      ctx.rotate(ang);
      const side=ctx.createLinearGradient(-63,0,63,0);
      side.addColorStop(0,'#2d3237');side.addColorStop(.24,'#0d141a');side.addColorStop(.83,'#080d12');side.addColorStop(1,'#282e33');
      ctx.fillStyle=side;
      ctx.beginPath();ctx.ellipse(0,7,63,H,0,0,Math.PI);ctx.lineTo(-63,-10);ctx.ellipse(0,-10,63,H,0,Math.PI,2*Math.PI);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(151,168,174,.22)';
      for(let k=0;k<76;k++){
        const a=(turn+k*Math.PI/76)%Math.PI;
        const x=63*Math.cos(a),y=H*Math.sin(a);
        ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(x+2*Math.sin(a),y+5);ctx.stroke();
      }
      const top=ctx.createRadialGradient(-26,-23,5,-11,-12,62);
      top.addColorStop(0,'#404a55');top.addColorStop(.7,'#19232c');top.addColorStop(1,'#0d1218');
      ctx.fillStyle=top;ctx.strokeStyle='#4d5660';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.ellipse(0,-10,63,H,0,0,7);ctx.fill();ctx.stroke();
      ctx.scale(1,H/63);ctx.translate(0,-10*63/H);ctx.rotate(turn);
      ctx.strokeStyle='rgba(176,189,197,.35)';
      ctx.beginPath();ctx.arc(0,0,47,1.08,4.76);ctx.stroke();
      ctx.beginPath();ctx.arc(0,0,54,.22,1.35);ctx.stroke();
      ctx.restore();
    }
    function clear(){park();video.style.removeProperty('translate')}
    follow(teams,(p,W,H)=>{
      if(p<0||p>=1.55){clear();return}
      // Keep the player's eyes in the picture as the rink comes into view.
      video.style.translate='0 '+(Math.min(1,p)*H*.285).toFixed(2)+'px';
      if(held||!ink)return park();
      const input=range.getBoundingClientRect(),base=teams.getBoundingClientRect();
      const y=input.top-base.top+input.height*.5;
      const room=W-input.right,small=W<820,margin=small?25:44;
      const travel=y+H*(small?.18:.25);
      const t=clamp((p*H-H*.065)/travel);
      if(!t||t>=1)return park();
      const side=W-Math.max(small?25:44,Math.min(room*.44,W*.064));
      const first=small?W*.37:W*.65;
      const stop=input.left+23+(input.width-46)*((+range.value-+range.min)/(+range.max-+range.min));
      const skate=ease(t/.34);
      const bank=Math.min(.91,Math.max(.56,(y+margin-H*.065)/travel));
      const z=clamp((t-bank)/(1-bank));
      const glide=z*z*(2.68-1.68*z);
      const x=first+(side-first)*skate+(stop-side)*glide;
      const inLane=ease((t-.27)/.36);
      const py=Math.min((small?38:66)+(y-(small?38:66))*inLane,p*H-margin);
      const bend=Math.sin(Math.PI*inLane);
      const d=(small?36:78)+(46-(small?36:78))*ease(z)-(small?12:5)*bend;
      render(t,18+10*t);
      const op=ease(t/.1)*(1-ease((t-.965)/.035));
      range.style.setProperty('--puck-at-rest',String(ease((t-.965)/.035)));
      puck.style.visibility='visible';
      puck.style.opacity=String(op);
      puck.style.width=(d*212/126)+'px';
      puck.style.height=(d*140/126)+'px';
      puck.style.transform='translate3d('+x+'px,'+py+'px,0) translate(-50%,-50%)';
    },clear);
  }
  const rink=get('[data-tl-rink]'),floor=get('[data-tl-rink] canvas');
  if(rink&&floor)follow(rink,p=>{floor.lampSweep=ease((p-.035)/.62)},()=>{floor.lampSweep=1});
  run();
})();
