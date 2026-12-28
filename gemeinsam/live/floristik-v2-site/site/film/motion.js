window.CaptainFilm={"id":"floristik-v2-site","art":"#webgl","until":0.78,"stage":"#aufbluehen","start":0.15,"holder":".stage__sticky","frames":552,"shield":".stage__poster"};
(()=>{
'use strict'
const spec=window.CaptainFilm,doc=document,root=doc.documentElement
const send=state=>parent.postMessage({channel:'cf-scene',state},'*')
const unavailable=()=>{root.removeAttribute('data-cf-screen');send('unavailable')}
const ref=doc.querySelector(spec.art)
if(!ref){unavailable();return}
const holder=spec.holder?doc.querySelector(spec.holder):ref.parentElement
const stage=spec.stage?doc.querySelector(spec.stage):ref.closest('section')||holder.parentElement
if(!holder||!stage){unavailable();return}
const halm=spec.id==='floristik-v2-site',burger=spec.id==='burger-site'
const layer=doc.createElement('div'),vid=doc.createElement('video')
layer.className='cf-motion'
layer.setAttribute('aria-hidden','true')
layer.dataset.stage=spec.id
holder.classList.add('cf-projection')
ref.classList.add('cf-original')
vid.preload='metadata';vid.muted=true;vid.playsInline=true;vid.disablePictureInPicture=true
vid.setAttribute('muted','');vid.setAttribute('playsinline','')
vid.poster='film/cover.jpg'
layer.append(vid)
if(ref.parentElement===holder)ref.after(layer)
else holder.prepend(layer)
const mq=matchMedia('(prefers-reduced-motion: reduce)'),slim=matchMedia('(max-width:760px)')
let on=new URLSearchParams(location.search).get('film')!=='live',inside=false,fail=false,loaded=false,inFlight=false,progress=0,display=0,goal=0,raf=0,last=0,book=false,explicit=false
const clamp=x=>Math.max(0,Math.min(1,x))
let presented=0
function onPicture(time){
 if(!Number.isFinite(time))return
 if(spec.id==='padel-v2-site'){
    const t=clamp((time*24-451)/29)
    vid.style.objectPosition=(50-35*t*t*(3-2*t))+'% center'
 }
 if(!halm)return
 presented=Math.round(time*24)
 updateLayer()
}
const bookingAt=.869
let choseSize=false
let pickedFrame=null
function selectSize(n){
 const option=doc.querySelector('[data-cfg-count] [data-n="'+n+'"]')
 if(option&&option.getAttribute('aria-checked')!=='true')option.click()
}
const notes=halm?[...holder.querySelectorAll(':scope>article.chapter[data-at]')]:[]
let currentNote=-1
const sizes=doc.createElement('div')
if(halm){
 sizes.className='cf-varieties'
 sizes.innerHTML='<span>Pfingstrosen</span><strong></strong><small></small>'
 const pick=doc.createElement('button')
 pick.type='button'
 pick.textContent='Stielzahl übernehmen →'
 pick.addEventListener('click',()=>{
   pickedFrame=presented/(spec.frames-1)
   choseSize=true
   selectSize([5,10,15][Number(sizes.dataset.index)])
   const dest=stage.getBoundingClientRect().top+scrollY+(stage.offsetHeight-innerHeight)*.93
   scrollTo({top:dest,behavior:'instant'})
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    doc.querySelector('[data-cfg-count] [aria-checked=true]')?.focus({preventScroll:true})
   }))
 })
 for(const name of ['click','keydown','input'])doc.querySelector('#vorbestellen')?.addEventListener(name,e=>{if(e.isTrusted){choseSize=true;const n=e.target.closest?.('[data-n]')?.dataset.n;if(n)pickedFrame=({5:440,10:488,15:551})[n]/(spec.frames-1)}},true)
 sizes.append(pick)
 sizes.inert=true
 holder.append(sizes)
}
function hermite(x,keys){
 let k=1
 while(k<keys.length-1&&x>keys[k][0])k++
 const [a,A]=keys[k-1],[b,B]=keys[k],s=clamp((x-a)/(b-a))
 return A+(B-A)*(.42*s+.58*s*s*(3-2*s))
}
function frameAt(x){
 if(halm)return hermite(x,[[0,0],[.145,.15],[.33,.33],[.51,.51],[.64,.67],[.705,.774],[.735,.794],[.78,.877],[.801,.894],[.842,.98],[.858,1],[1,1]])
 if(burger)return hermite(x,[[0,0],[.24,.185],[.47,.405],[.62,.55],[.8,.78],[1,1]])
 if(spec.linear)return x
 return hermite(x,spec.keys||[[0,0],[1,1]])
}
const requestedStill=new URLSearchParams(location.search).get('motion')==='reduced'
function still(){return mq.matches||requestedStill||root.matches('.rm,.reduce,.reduced,.reduce-motion,.reduced-motion,.stage-static,.motion-reduced,.iv-rm,[data-motion="reduced"]')}
function useUE(){return on&&!fail&&!still()}
let wasStill=still()
function report(){send(fail?'unavailable':still()?'static':'ready')}
function preference(){
 const reduced=still()
 if(reduced!==wasStill){
   wasStill=reduced
   previewY=null
   if(inside&&!reduced)media()
   report()
 }
 updateLayer();wake()
}
// A configurator is a foreground change. It must not expose an old movie
// behind the controls. Only deliberate material edits need a live renderer.
let previewY=null,announced=false
const controls={
 'floristik-v2-site':'[data-cfg-sw] button,[data-cfg-count] button,#openRange',
 'kuechenstudio-v2-site':'[data-front],[data-metal],[data-top]',
 'autohaus-v2-site':'[data-v]',
 'friseur-v2-site':'#glossToggle,#lenRange',
 'mode-v2-site':'[data-cfg-look],[data-cfg-p],#hemRange',
 'patisserie-v2-site':'[data-deco],[data-glaze],[data-size]',
 'shk-v2-site':'#cfgT,#cfgView,[data-fl],[data-ins]',
 'streetwear-v2-site':'[data-cfg-c],[data-cfg-step]',
 'cafe-site':'[data-pour],[data-drink],[data-tilt-allow]',
 'dj-site':'.cut__studio button,.cut__studio input',
 'lindenhof-site':''
}
const control=controls[spec.id]??spec.controls
// A tap on the range track can fire input before the browser decides to
// scroll. Keep the requested value local until the gesture is resolved.
let rangeTouch
function resolveRange(commit=false){
 const touch=rangeTouch
 rangeTouch=null
 if(!touch)return
 if(!commit||touch.vertical||!useUE()){
   touch.node.value=touch.value
   return
 }
 if(!touch.pending)return
 previewY=scrollY
 updateLayer()
 if(touch.node.value!==touch.value)touch.node.dispatchEvent(new Event('input',{bubbles:true}))
}
const watchRange={capture:true,passive:true}
doc.addEventListener('pointerdown',e=>{
 resolveRange()
 const node=e.target
 if(!useUE()||!e.isPrimary||e.button!==0||e.pointerType==='mouse'||
    !node.matches?.('input[type="range"]')||!node.closest(control))return
 rangeTouch={node,id:e.pointerId,x:e.clientX,y:e.clientY,value:node.value}
},watchRange)
doc.addEventListener('pointermove',e=>{
 const touch=rangeTouch
 if(!touch||touch.id!==e.pointerId||touch.vertical)return
 const x=Math.abs(e.clientX-touch.x),y=Math.abs(e.clientY-touch.y)
 if(y>=8&&y>=x)touch.vertical=true
 else if(x>=11&&x>1.3*y)resolveRange(true)
},watchRange)
for(const name of ['pointerup','pointercancel','lostpointercapture']){
 doc.addEventListener(name,e=>{
   if(rangeTouch?.id===e.pointerId)resolveRange(name==='pointerup')
 },watchRange)
}
window.addEventListener('blur',()=>resolveRange())
doc.addEventListener('input',e=>{
 if(rangeTouch?.node!==e.target)return
 rangeTouch.pending=true
 e.stopImmediatePropagation()
},watchRange)

function inspect(e){
 if(!useUE()||!e.isTrusted||!e.target.closest?.(control))return
 previewY=scrollY
 updateLayer()
}
if(control)for(const type of ['click','input'])doc.addEventListener(type,inspect,true)
function updateLayer(){
 const enabled=useUE()
 const local=enabled&&previewY!==null
 const screen=enabled&&!local
 root.toggleAttribute('data-cf-screen',screen)
 root.toggleAttribute('data-cf-preview',local)
 if(local!==announced){announced=local;send(local?'editing':'restored')}
 const active=enabled&&!book
 // Ferrum cuts to three real training clips above the held film. Tom Lewi
 // deliberately takes the stage out of view when the lighting chapter ends.
 const off=spec.id==='tomlewi-b-site'&&ref.classList.contains('is-off')
 holder.classList.toggle('cf-still',enabled&&book&&!off)
 holder.classList.toggle('cf-show',active)
 if(burger)stage.classList.toggle('cf-playing',useUE())
 if(spec.id==='lindenhof-site')holder.classList.toggle('cf-line-call',book&&useUE()&&loaded)
 if(halm)holder.classList.toggle('cf-holding',active&&progress<bookingAt)
 if(halm){
   const f=presented
   const phase=f<458?0:f<514?1:2
   const vis=active&&progress>=.705&&progress<bookingAt&&f>=420
   // Read the actual decoded bouquet. Avoid parked 10% opacity on the lightfall-to-size transition.
   const note=active&&!vis&&progress>=.065&&progress<bookingAt?(f<132?0:f<232?1:f<325?2:3):-1
   if(currentNote!==note){
     currentNote=note
     notes.forEach((card,i)=>card.classList.toggle('cf-note-on',i===note))
   }
   if(sizes.dataset.index!==String(phase)){
      sizes.dataset.index=phase
      sizes.querySelector('strong').textContent=['5 Stiele','10 Stiele','15 Stiele'][phase]
      sizes.querySelector('small').textContent='Farbbeispiel · Sorte im nächsten Schritt wählen'
   }
   sizes.classList.toggle('cf-on',vis)
   if(sizes.inert===vis)sizes.inert=!vis
   const retreat=clamp((f-359)/61)
   const fit=retreat*retreat*(3-2*retreat)
   vid.style.setProperty('--cf-retreat',String(fit))
   vid.style.objectPosition=(50+15*(1-fit)*Math.sin(Math.PI*clamp(display/.79))+1.2*fit)+'% center'
 }
}
function wake(){if(raf||!useUE()||!inside)return;raf=requestAnimationFrame(anim)}
function anim(ts){
 raf=0
 const dt=last?Math.min(68,ts-last):16
 last=ts
 if(!inside||!useUE()||!Number.isFinite(vid.duration))return
 display+= (goal-display)*(1-Math.exp(-dt/76))
 if(Math.abs(display-goal)<.4/spec.frames)display=goal
 const t=Math.round(display*(spec.frames-1))/24
 if(!inFlight&&!vid.seeking&&Math.abs(t-vid.currentTime)>.38/24){
   inFlight=true
   try{vid.currentTime=t}catch{inFlight=false}
 }
 updateLayer()
 if(Math.abs(goal-display)>.00001)wake()
}
function changed(p){
 const wasBook=book
 progress=clamp(p)
 goal=frameAt(progress)
 book=halm?progress>=bookingAt:spec.until!=null&&progress>spec.until
 if(spec.handoff&&holder.querySelector(spec.handoff))book=true
 if(halm&&book&&pickedFrame!==null)goal=pickedFrame
 if(halm&&useUE()&&book&&!wasBook&&!choseSize&&loaded){selectSize(15);choseSize=true}
 if(!inside||!loaded)display=goal
 updateLayer()
 wake()
}
function measure(){
 const b=stage.getBoundingClientRect()
 const span=b.height-innerHeight
 if(span>innerHeight*.45)changed(-b.top/span)
 else changed((innerHeight-b.top)/(innerHeight+b.height))
}
let scrollId=0
function scroll(){
 if(previewY!==null&&Math.abs(scrollY-previewY)>Math.max(32,innerHeight*.09)){
   previewY=null;updateLayer()
 }
 if(!scrollId)scrollId=requestAnimationFrame(()=>{scrollId=0;if(!explicit||!inside)measure()})}
window.CaptainProgress=p=>{if(Number.isFinite(p)){explicit=true;changed(p)}return p}
window.CaptainStory=p=>{
 window.CaptainProgress(p)
 // Hold the original chapters through lightfall. During the three sizes the order form remains inert.
 return useUE()&&halm?(p<.65?p:p<bookingAt?.65+(.106*clamp((p-.65)/.052)):.821+.179*clamp((p-bookingAt)/(1-bookingAt))):p
}
function media(){
 if(vid.hasAttribute('src')||!useUE())return
 vid.src='film/'+(slim.matches||navigator.connection?.saveData?'mobile':'master')+'.mp4'
 vid.preload='auto'
}
vid.addEventListener('loadedmetadata',()=>{last=0;wake()})
vid.addEventListener('loadeddata',()=>{loaded=true;updateLayer();wake()})
vid.addEventListener('seeked',()=>{inFlight=false;onPicture(vid.currentTime);wake()})
vid.addEventListener('error',()=>{fail=true;updateLayer();send('unavailable')})
const io=new IntersectionObserver(([e])=>{
 inside=e.isIntersecting
 if(inside){media();if(!explicit)measure();wake()}else{last=0;vid.pause()}
},{rootMargin:'75% 0px'})
io.observe(stage)
addEventListener('scroll',scroll,{passive:true})
addEventListener('resize',scroll)
mq.addEventListener?.('change',preference)
addEventListener('message',e=>{
 if(e.source!==parent||e.data?.channel!=='cf-theatre')return
 if(e.data.action==='probe'){report();return}
 if(e.data.action!=='mode'&&e.data.action!=='start')return
 previewY=null
 on=e.data.mode==='ue'
 if(burger){updateLayer();measure()}
 if(e.data.action==='start'){
    const y=scrollY+stage.getBoundingClientRect().top
    scrollTo({top:Math.max(0,y+Math.max(0,stage.offsetHeight-innerHeight)*(spec.start??.025)),behavior:'instant'})
 }
 if(inside)media()
 if(halm)window.dispatchEvent(new CustomEvent('cf-update',{detail:progress}))
 updateLayer();wake()
})
new MutationObserver(preference).observe(root,{attributes:true,attributeFilter:['class','data-motion']})
if(spec.id==='tomlewi-b-site'||spec.id==='patisserie-v2-site'){
 const node=spec.id==='tomlewi-b-site'?ref:holder.querySelector('#torte')
 if(node)new MutationObserver(()=>changed(progress)).observe(node,{attributes:true,attributeFilter:['class']})
}
measure();report()
})()
