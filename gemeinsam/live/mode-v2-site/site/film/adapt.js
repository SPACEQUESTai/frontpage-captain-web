(()=>{
'use strict'
const spec=window.CaptainFilm
if(!spec||!window.CaptainProgress)return
const stage=document.querySelector(spec.stage),slot=document.querySelector(spec.holder)
const ref=document.querySelector(spec.art),movie=slot?.querySelector(':scope > .cf-motion video')
if(!stage||!ref||!movie)return
const name=spec.id.replace(/(-v2)?-site$/,'')
slot.dataset.cfAdapt=name
const clamp=x=>Math.max(0,Math.min(1,x))
const entry=sel=>document.querySelector(sel)
const span=e=>{const r=e.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))}
const anchors={
 architektur:[0,.16,.32,.48,.64,.82,1],
 kielwasser:[0,.18,.32,.46,.59,.78,1],
 padel:[0,.14,.31,.52,.7,.82,1],
 fitness:[0,.15,.28,.7,.88,1],
 uhren:[0,.16,.34,.54,.73,.88,1],
 vogtherr:[0,.15,.3,.49,.65,.82,1]
}[name]||[0,.18,.38,.58,.78,1]
// Undo the 42% smoothstep baked by the capture rig. The chapter DOM and
// the source canvas still use linear scroll time. Avoid a second easing pass.
function sourceTime(p){
 if(p<=0||p>=1)return clamp(p)
 const i=anchors.findIndex(k=>k>=p),a=anchors[i-1],len=anchors[i]-a
 const y=(p-a)/len
 let x=y
 for(let k=0;k<4;k++)x-=((.58*x+.42*x*x*(3-2*x))-y)/(.58+2.52*x*(1-x))
 return a+len*x
}
const direct=['sperrwerk','dj','stillflug','tattoo','klamotten','fitness'].includes(name)
function frame(p){
 if(name==='sperrwerk')return clamp((p-.03)/.80)
 if(name==='padel'){
   // Ease through the final follow shot and keep its last frame until the finder takes over.
   ref.classList.toggle('cf-court-finished',p>spec.handoffAt)
   if(p<=.69)return p
   if(p>=.79)return 1
   const t=(p-.69)/.10
   return .69+t*(.10+t*(.73-.52*t))
 }
 if(direct)return p
 return sourceTime(p)
}
let progress=0,raf=0,loom=null,syncing=false
// Hold non-interactive captions longer between the original story anchors.
// Preserve native focusability and the whole live control timeline.
const labels=[...slot.querySelectorAll(':scope>.chapter[data-at],:scope>.chapters>.chapter[data-at]')]
const lines=labels.map((el,i)=>{
 const cue=Number(el.dataset.at)
 const prev=i?Number(labels[i-1].dataset.at):cue-.135
 const next=i+1<labels.length?Number(labels[i+1].dataset.at):cue+.14
 if(!Number.isFinite(cue)||el.querySelector('button,a,input,select,textarea,[tabindex]'))return null
 let lo=Math.max(cue-.086,(prev+cue)*.5),hi=Math.min(cue+.086,(next+cue)*.5)
 // These stages also have a persistent counter driven by their own source thresholds.
 if(name==='steuerberatung'&&i===3)hi=.762
 if(name==='cannabis'||name==='kanzlei'){
   lo=[.061,.24,.42,.59][i]??lo
   hi=[.24,.42,.59,.831][i]??hi
 }
 if(name==='aydin'){
   lo=i===0?.01:cue-.06
   hi=i===0?.118:i===5?.885:next-.06
 }
 if(name==='fahrschule'){
   lo=cue-.07
   hi=i===4?.815:next-.07
 }
 return {el,lo,hi,opacity:''}
}).filter(Boolean)
// The race has its own HUD. Hold each split until the timing line is crossed,
// even when the reader stops inside the old distance-based blur ramps.
const splits=name==='kielwasser'?[...slot.querySelectorAll(':scope>article.panel[data-to]')]:[]
// Keep the swimmer's five distance marks stationary within the pool stage.
const lanes=name==='blauewelle'?[...stage.querySelectorAll(':scope>.mark>.mark__t')].map(mark=>{
 const node=mark.cloneNode(true)
 node.classList.add('cf-lane')
 node.setAttribute('aria-hidden','true')
 slot.append(node)
 return node
}):[]
let laneIndex=-1
let currentSplit=null
function caption(p){
 if(lanes.length){
   const lane=p<.112?-1:p<.282?0:p<.48?1:p<.673?2:p<.89?3:4
   if(lane!==laneIndex){
     laneIndex=lane
     slot.classList.toggle('cf-swim',lane>=0)
     lanes.forEach((card,i)=>card.classList.toggle('cf-current',i===lane))
   }
 }
 if(splits.length){
   const active=p<.085?null:splits.find(el=>p<Number(el.dataset.to))||null
   if(active!==currentSplit){
     currentSplit=active
     for(const el of splits)el.classList.toggle('cf-split',el===active)
     slot.dataset.bank=active?(active.classList.contains('panel--right')?'right':'left'):''
   }
 }
 for(const line of lines){
   const o=p>=line.lo&&p<line.hi?'1':'0'
   if(line.opacity===o)continue
   line.opacity=o
   line.el.style.setProperty('--cf-copy',o)
   line.el.classList.toggle('cf-reading',o==='1')
   line.el.classList.add('cf-caption')
 }
}
if(name==='griffwerk'){
 // The native layout keeps its full scroll height. Only one paper note follows
 // the grip that the video decoder has actually reached, in both directions.
 const cards=[...stage.querySelectorAll(':scope>.move>.move__card')]
 const intro=stage.querySelector(':scope>.route__intro')
 if(cards.length===6&&intro){
  const rail=document.createElement('div')
  rail.className='cf-grips'
  const first=document.createElement('div')
  first.className='cf-climb-intro'
  for(const tag of ['h2','p']){
    const el=document.createElement(tag)
    el.textContent=intro.querySelector(tag).textContent.trim()
    first.append(el)
  }
  const grades=['Fb 4a','Fb 5a','Fb 5c','Fb 6a','Fb 6b','Fb 6b+']
  const notes=[first,...cards.map((card,i)=>{
    const el=card.cloneNode(true)
    const grade=document.createElement('span')
    grade.textContent=grades[i]
    el.querySelector('.move__n').append(grade)
    el.style.setProperty('--tape',['#F2C230','#2BB3A3','#3D6FE0','#F07F2A','#8C5BD6','#111'][i])
    return el
  })]
  rail.append(...notes)
  slot.append(rail)
  let current=-1
  const align=()=>{
    if(movie.seeking)return
    const f=Math.floor(movie.currentTime*24+.01)
    const step=[111,180,224,264,298,346].filter(n=>n<=f).length
    if(step===current)return
    current=step
    notes.forEach((card,i)=>card.hidden=i!==step)
    rail.dataset.step=step
  }
  for(const event of ['loadeddata','seeked','timeupdate'])movie.addEventListener(event,align)
  align()
 }
}
if(name==='grubenwoelfe'){
 const intro=stage.querySelector(':scope>.sz__intro')
 const rows=[...slot.querySelectorAll('.tick__i')]
 if(intro&&rows.length===4){
  const first=document.createElement('div')
  first.className='cf-ice-intro'
  for(const tag of ['h2','p']){
    const label=document.createElement(tag)
    label.textContent=intro.querySelector(tag).textContent.trim()
    first.append(label)
  }
  slot.append(first)
  let current=-1
  const report=()=>{
    if(movie.seeking)return
    const f=Math.floor(movie.currentTime*24+.01)
    const phase=[55,96,157,320].filter(n=>n<=f).length
    if(phase===current)return
    current=phase
    slot.dataset.rink=phase
    rows.forEach((card,i)=>card.classList.toggle('cf-play',i+1===phase))
  }
  for(const event of ['loadeddata','seeked','timeupdate'])movie.addEventListener(event,report)
  report()
 }
}
if(name==='lindenhof'){
 // Keep the entire stroke in view, with the original copy tied to decoded frames.
 const chips=document.createElement('div')
 chips.className='cf-points'
 chips.setAttribute('aria-hidden','true')
 const origin=stage.querySelector('.flight__intro')
 const intro=document.createElement('div')
 intro.className='beat__card'
 const heading=document.createElement('h3')
 heading.textContent=origin.querySelector('h2').textContent.trim()
 intro.append(heading,origin.querySelector('p').cloneNode(true))
 intro.lastElementChild.removeAttribute('data-rv')
 const beats=[intro,...[...stage.querySelectorAll('.beat:not(.beat--call) .beat__card')].map(e=>e.cloneNode(true))]
 chips.append(...beats);slot.append(chips)
 let current=-1
 function syncPoint(){
   const f=Math.round(movie.currentTime*24)
   const next=f<64?0:f<119?1:f<184?2:f<239?3:4
   if(current===next)return
   current=next
   beats.forEach((card,i)=>card.classList.toggle('cf-active',i===next))
 }
 movie.addEventListener('seeked',syncPoint)
 // Keep the original question, focus and handlers. Its wrapper preserves the scroll distance.
 const place=stage.querySelector('.beat--call'),decision=place.querySelector('[data-call]')
 function placeQuestion(){
    const next=slot.classList.contains('cf-line-call')?slot:place
    if(decision.parentElement!==next)next.append(decision)
 }
 new MutationObserver(placeQuestion).observe(slot,{attributes:true,attributeFilter:['class']})
 placeQuestion()
 syncPoint()
}
if(name==='mode'){
  // Keep the silk dress inside the portrait crop throughout the opening wide shot.
  const clothCrop=()=>{
    const f=Math.round(movie.currentTime*24)
    movie.style.objectPosition=f<46?'8% center':'50% center'
  }
  movie.addEventListener('seeked',clothCrop)
  clothCrop()
}
function weave(){
 // The cloth rack in the original was only a few pixels taller than the viewport.
 // Give each material a full pause while the interactive swatches stay within reach.
 const wrap=document.createElement('div')
 wrap.className='cf-loom'
 stage.before(wrap)
 wrap.append(stage)
 let extra=0,pin=0,active=false
 function layout(){
   const on=slot.classList.contains('cf-show')
   const offset=pin-wrap.getBoundingClientRect().top
   const old=extra,y=scrollY
   wrap.classList.toggle('cf-loom-on',on)
   if(on){
     const sh=stage.offsetHeight
     pin=Math.min(0,Math.round((innerHeight-sh)*.5))
     extra=Math.round(Math.max(1440,Math.min(2470,innerHeight*2.65)))
     wrap.style.setProperty('--cf-pin',pin+'px')
     wrap.style.height=sh+extra+'px'
   }else{
     pin=extra=0
     wrap.style.removeProperty('height')
     wrap.style.removeProperty('--cf-pin')
   }
   if(active&&!on&&offset>0)scrollTo({top:y-Math.min(old,offset),behavior:'instant'})
   if(!active&&on&&offset>stage.offsetHeight)scrollTo({top:y+extra,behavior:'instant'})
   active=on
   update()
 }
 const choices=[...stage.querySelectorAll('[data-stoff]')]
 function cue(){
   if(!active||!movie.duration||document.documentElement.hasAttribute('data-cf-preview'))return
   const i=Math.min(choices.length-1,Math.floor(movie.currentTime*24/120))
   const choice=choices[i]
   if(!choice||choice.getAttribute('aria-checked')==='true')return
   syncing=true
   try{choice.click()}finally{syncing=false}
 }
 movie.addEventListener('seeked',cue)
 new MutationObserver(layout).observe(slot,{attributes:true,attributeFilter:['class']})
 window.addEventListener('resize',layout)
 if('ResizeObserver'in window)new ResizeObserver(layout).observe(stage)
 layout()
 return ()=>extra?clamp((pin-wrap.getBoundingClientRect().top)/extra):0
}
function measure(){
 raf=0
 let p=loom?loom():span(stage)
 // Use the race HUD's integer layout height even at fractional viewport sizes.
 if(name==='kielwasser')p=clamp(-stage.getBoundingClientRect().top/Math.max(1,stage.offsetHeight-innerHeight))
 if(name==='dj'&&innerWidth>=960){
   const b=stage.getBoundingClientRect()
   p=clamp((innerHeight*.08-b.top)/Math.max(1,b.height-innerHeight*.86))
 }else if(name==='tomlewi-b'){
   const t=stage.getBoundingClientRect().top,y=entry('#licht').getBoundingClientRect().top
   p=clamp(-t/Math.max(1,y-t))
 }else if(name==='tomlewi'){
   const n=span(entry('.night-track')),s=span(entry('#wechsel'))
   const intro=clamp((innerHeight-entry('.atlas__intro').getBoundingClientRect().top)/(.9*innerHeight))
   p=n*.5+s/6+intro/3
 }else if(name==='sonnwerk'){
   p=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
 }
 if(name==='sonnwerk'&&innerWidth<=760){
   const bar=entry('#tele')
   if(bar){
    const y=innerHeight-62
    const blocked=[...stage.querySelectorAll('.win,.offer,.plasma__sticky h2,.btn,.hero__inner')].some(card=>{
      const r=card.getBoundingClientRect()
      return r.bottom>y&&r.top<innerHeight+16
    })
    bar.classList.toggle('cf-clear',blocked)
   }
 }
 if(name==='tomlewi-b'&&innerWidth<=760){
   const top=entry('#top'),hero=entry('#top .hero__inner')
   if(hero&&top){
     const y=Math.max(0,-top.getBoundingClientRect().top)
     const t=clamp((y/innerHeight-.54)/.25)
     hero.style.setProperty('--cf-retreat',String(t))
     hero.style.setProperty('--cf-lift',Math.round(Math.min(y,innerHeight)+t*18)+'px')
     hero.classList.toggle('cf-left',t===1)
   }
 }
 if(name==='cannabis'||name==='kanzlei')slot.classList.toggle('cf-fourth',p>=.59&&p<.831)
 caption(p)
 progress=frame(p)
 window.CaptainProgress(progress)
}
function update(){if(!raf)raf=requestAnimationFrame(measure)}
if(name==='klamotten')loom=weave()
window.addEventListener('scroll',update,{passive:true})
window.addEventListener('resize',update)
window.addEventListener('pageshow',update)
window.addEventListener('load',update)
if('ResizeObserver'in window){
 const watch=new ResizeObserver(update)
 watch.observe(stage)
 watch.observe(document.body)
}
document.fonts?.ready.then(update)
measure()
})()
