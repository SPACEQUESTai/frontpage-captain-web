(()=>{
'use strict'
const spec=window.CaptainFilm
if(!spec||!window.CaptainProgress)return
const stage=document.querySelector(spec.stage),holder=document.querySelector(spec.holder)
const video=holder?.querySelector('.cf-motion video')
if(!video||!stage)return
const id=spec.id
const cafe=id==='cafe-site',sushi=id==='sushi-site'
const long=id==='weingut-v2-site'||id==='patisserie-v2-site'
const original=document.querySelector(spec.art)
holder.dataset.cuisine=id
const clamp=x=>Math.min(1,Math.max(0,x))
const inFilm=()=>holder.classList.contains('cf-show')
let pending=0
function schedule(){
  if(!pending)pending=requestAnimationFrame(()=>{pending=0;update()})
}
// The vessel and the maki travel sideways. Reframe on decoded media time so
// that fast reverse scrolling on a phone does not lead the actual shot.
function trackSubject(points){
  function position(){
    const t=video.duration?clamp(video.currentTime/video.duration):0
    const j=points.findIndex((a,k)=>k>0&&a[0]>=t)
    const [x,a]=points[j-1],[y,b]=points[j],u=clamp((t-x)/(y-x))
    video.style.objectPosition=(a+(b-a)*u*u*(3-2*u)).toFixed(2)+'% center'
  }
  video.addEventListener('seeked',position)
  position()
}
if(sushi)trackSubject([[0,46],[.152,42],[.327,54],[.458,61],[.626,55],[.815,53],[.935,61],[1,79]])
if(id==='weingut-v2-site'){
  trackSubject([[0,56],[.11,58],[.305,45],[.43,51],[.54,64],[.667,56],[.76,55],[.84,52],[1,61]])
  const steps=[...holder.querySelectorAll('.pstep')],count=holder.querySelector('#pourNum')
  if(count&&steps.length){
    const select=()=>{
      const active=Number(count.textContent)-1
      if(!steps[active])return
      steps.forEach((s,i)=>s.classList.toggle('cf-wine-current',i===active))
    }
    new MutationObserver(select).observe(count,{childList:true,characterData:true,subtree:true})
    select()
  }
}
if(long){
  // Both of these chapters have a measured ScrollTrigger track already.
  // Leave their original timing, action links and hand-off to the configurator intact.
  return
}
// A short hero gets breathing room only while a valid film is visible.
// Never repurpose the menu rail. All individual plates stay linked to their actual prices.
const track=document.createElement('div')
track.className='cf-culinary-track'
stage.before(track)
track.append(stage)
let extra=0,stop=0,wasActive=false,previousHeight=0
const nav=()=>document.querySelector('.nav,.kopf')?.offsetHeight||parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav'))||0
function layout(){
  const active=inFilm()
  const was=wasActive,old=extra,oldHeight=previousHeight,oldPin=stop
  const scroll=window.scrollY
  const top=(was?track:stage).getBoundingClientRect().top+scroll
  track.classList.toggle('cf-film-track',active)
  if(active){
    const h=stage.offsetHeight
    const mediaY=holder.getBoundingClientRect().top-stage.getBoundingClientRect().top
    const rail=Math.max(0,innerHeight-Math.min(88,nav()))
    // If the original page is taller than the screen, stop with the movie centred.
    const center=innerHeight-rail/2-mediaY-holder.offsetHeight/2
    const cap=cafe?Math.max(-20,nav()+15-(stage.querySelector('.tasse__copy').getBoundingClientRect().top-stage.getBoundingClientRect().top)):0
    stop=sushi||id==='pizzeria-site'?nav():cafe?Math.round(Math.max(cap,Math.min(0,center))):Math.round(Math.min(0,Math.max(innerHeight-h+42,center)))
    extra=Math.round(Math.max(1030,Math.min(2320,rail*(cafe?1.95:2.26))))
    track.style.setProperty('--cf-stop',stop+'px')
    track.style.height=(h+extra)+'px'
    previousHeight=h
  }else{
    extra=0;stop=0
    track.style.removeProperty('height')
    track.style.removeProperty('--cf-stop')
    previousHeight=stage.offsetHeight
  }
  wasActive=active
  if(was!==active){
    if(was&&scroll>top-oldPin){
      const offset=scroll-(top-oldPin)
      const delta=Math.min(old,offset)
      scrollTo({top:Math.max(0,scroll-delta+(offset>old?(previousHeight-oldHeight):0)),behavior:'instant'})
    }else if(active&&scroll>top+previousHeight-16){
      scrollTo({top:scroll+extra+(oldHeight?previousHeight-oldHeight:0),behavior:'instant'})
    }
  }
  schedule()
}
function update(){
  if(!wasActive||!extra)return
  const top=track.getBoundingClientRect().top
  const progress=clamp((stop-top)/extra)
  window.CaptainProgress(progress)

}
new MutationObserver(layout).observe(holder,{attributes:true,attributeFilter:['class']})
new ResizeObserver(layout).observe(stage)
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',layout)
addEventListener('message',e=>{
 if(e.source!==parent||e.data?.channel!=='cf-theatre')return
 if(e.data.action!=='start'||e.data.mode!=='ue')return
 requestAnimationFrame(()=>{
    if(!inFilm())return
    const top=track.getBoundingClientRect().top+scrollY-stop+extra*spec.start
    scrollTo({top:Math.max(0,top),behavior:'instant'})
    schedule()
 })
})
layout()
})()
