// Read the actual incident timeline. The primary scene keeps its own timing.
(() => {
  function mount(){
    const log=document.getElementById('log'), bar=document.querySelector('#film .hud-bar');
    if(!log || !bar || bar.querySelector('.incident-marks'))return;
    const steps=Array.from(log.querySelectorAll('li[data-t]'));
    const end=Number(steps.at(-1)?.dataset.t);
    if(!(end>0))return;
    const overlay=document.createElement('span');
    overlay.className='incident-marks';
    overlay.setAttribute('aria-hidden','true');
    Object.assign(overlay.style,{position:'absolute',inset:'0',pointerEvents:'none'});
    bar.style.position='relative';bar.style.overflow='visible';
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const ticks=steps.map(step=>{
      const dot=document.createElement('span');
      Object.assign(dot.style,{position:'absolute',top:'50%',left:(100*Number(step.dataset.t)/end)+'%',width:'5px',height:'5px',borderRadius:'50%',boxShadow:'0 0 0 2px #0e2230'});
      overlay.append(dot);return dot;
    });
    bar.append(overlay);
    let last=-2;
    function update(){
      const active=steps.findIndex(s=>s.classList.contains('on'));
      if(last===active)return;
      last=active;
      ticks.forEach((dot,i)=>{
        dot.style.transition=reduced.matches?'none':'transform 380ms ease, background 390ms ease';
        dot.style.background=i===active?'#fff':i<active?'#94eadb':'#66818b';
        dot.style.transform='translate(-50%,-50%) scale('+(i===active?1.66:1)+')';
      });
    }
    const observer=new MutationObserver(update);
    steps.forEach(s=>observer.observe(s,{attributes:true,attributeFilter:['class']}));
    update();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();

// Stage the existing graph in depth. The perspective follow light tracks the current event.
(() => {
  const smooth=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
  window.focusIncident=function(t,clock,cam,light,nodes,group,buildings,still){
    const who=t<3.6?'vpn':t<8?'pc':t<12?'fs':t<19?'erp':t<27?'soc':'bk';
    const target=nodes[who].v;
    // Keep the near-field hub smaller than the readable label above it.
    const desk=nodes.soc;
    desk.mesh.scale.setScalar(Math.min(1,.106*cam.position.distanceTo(desk.v)));
    const k=still?1:.08;
    light.position.x+=(target.x-light.position.x)*k;
    light.position.z+=(target.z+3-light.position.z)*k;
    light.intensity=1.42+.32*smooth(t,22,32);
    const isolate=smooth(t,20.5,23.8)*(1-smooth(t,33,38));
    const alarm=smooth(t,.3,4)*(1-smooth(t,28,37));
    buildings.material.color.setRGB(.026+.038*alarm,.069+.035*isolate,.116+.025*isolate);
    buildings.material.metalness=.24;
    buildings.material.roughness=.62;
    if(cam.aspect<1)cam.position.z+=.52*isolate;
    const lift=smooth(t,5,12)*(1-smooth(t,22,29));
    group.rotation.y=.041*lift-.063*isolate;
    group.position.y=.12*isolate;
  };
  window.adjustIncidentLabels=function(nodes,w,h){
    const used=[];
    const sorted=Object.values(nodes).filter(n=>n.el.style.opacity!=='0').sort((a,b)=>Number(b.el.classList.contains('hot'))-Number(a.el.classList.contains('hot')));
    for(const entry of sorted){
      const label=entry.el, size=entry.w, match=/translate\(([.\d-]+)px,([.\d-]+)px/.exec(label.style.transform);
      if(!match)continue;
      const x=+match[1], y=+match[2]+(entry.a?-39:16);
      let offset=0;
      for(let j=0;j<5;j++){
        if(!used.some(u=>u.x<x+size+4&&u.r>x-4&&Math.abs(u.y-(y+offset))<26))break;
        offset+=entry.a?-27:27;
      }
      offset=Math.min(h-y-38,Math.max((w<840?158:103)-y,offset));
      used.push({x,r:x+size,y:y+offset});
      label.style.translate=offset?'0 '+offset+'px':'none';
    }
  };
})();
