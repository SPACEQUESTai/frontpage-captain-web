// Render the temperature inversion against the altitude the flight already reports.
(()=>{
  function mount(){
    const scene=document.querySelector('#aufstieg'), alt=scene?.querySelector('[data-hud-alt]');
    const veil=scene?.querySelector('.asc__veil');
    if(!alt||!veil||scene.querySelector('.flight-haze'))return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const haze=document.createElement('div');
    haze.className='flight-haze'; haze.setAttribute('aria-hidden','true');
    Object.assign(haze.style,{position:'absolute',inset:'0',pointerEvents:'none',opacity:'0',
      background:'linear-gradient(180deg,transparent 28%,rgba(255,244,218,.41) 70%,rgba(236,232,218,.73))'});
    const glare=document.createElement('div');
    Object.assign(glare.style,{position:'absolute',inset:'0',opacity:'0',
      background:'radial-gradient(ellipse at 68% 32%,#fff5ce80 0%,#ffb6672e 29%,transparent 66%)'});
    veil.before(haze,glare);glare.style.pointerEvents='none';
    const smooth=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
    let scheduled=false;
    function draw(){
      scheduled=false;
      const meters=Number(alt.textContent.replace(/[^0-9]/g,''))||0;
      const cloud=smooth(meters,450,765)*(1-smooth(meters,800,1020));
      haze.style.opacity=reduce.matches?'0':String(.76*cloud);
      glare.style.opacity=reduce.matches?'0':String(.52*smooth(meters,885,1210));
      const drift=smooth(meters,430,1110);
      haze.style.transform='translate3d(0,'+(12-12*drift)+'%,0)';
    }
    const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(draw)}};
    new MutationObserver(queue).observe(alt,{subtree:true,characterData:true,childList:true});
    reduce.addEventListener('change',queue);draw();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();

// The canopy and basket follow a common pendulum with a lightly damped crosswind.
window.stillflugDrift=(balloon,sun,sky,camera,t,elapsed,seconds,still)=>{
  if(still)return;
  const height=Math.min(1,t*7);
  const drift=.016*Math.sin(elapsed*.583)+.007*Math.sin(elapsed*1.017);
  balloon.rotation.z=height*drift;
  balloon.rotation.x=height*.008*Math.cos(elapsed*.462);
  const air=balloon.userData;
  air.env.rotation.y-=seconds*.00004;
  air.env.rotation.y=.13*Math.sin(elapsed*.178)+.26*t;
  const fire=air.flame.material.opacity;
  air.flame.scale.y=.74+.25*fire+.054*Math.sin(elapsed*11.7)+.031*Math.sin(elapsed*19.4);
  air.glow.intensity=fire*(94-46*t);
  sky.intensity*=.91;
  sun.intensity*=1.08;
  camera.position.x+=height*.64*Math.sin(elapsed*.194);
};
