// The page stays mounted. Only the frame layer changes; forms, audio and
// custom configuration remain owned by the original studio website.
;(()=>{
 'use strict'
 const spec={"name":"Polhöhe","product":"Torfgrat","category":"Sternwarte","frames":528,"bg":"#040811","story":"Der Film zeigt die Mondoberfläche und eine volle Umrundung. Sonnenstand, Phasen und Finsternis sind interaktiv. Für die eigenen Entdeckungen öffnest du den Mondatlas.","live":"#sun,#orbit,[data-orbit]","route":[{"id":"start","a":476,"b":527,"side":"right"},{"id":"relief","a":384,"b":475,"side":"left"},{"id":"umrundung","a":0,"b":383,"side":"right"}],"canvas":"body:not(#atlas) > canvas#film","slug":"sternwarte"},root=document.documentElement
 const el=q=>document.querySelector(q),native=el(spec.canvas)
 if(!native)return
 const video=document.createElement('video')
 video.className='scopeFilm'
 video.setAttribute('aria-hidden','true')
 video.defaultMuted=video.muted=video.playsInline=video.disablePictureInPicture=true
 video.setAttribute('playsinline','')
 video.setAttribute('webkit-playsinline','')
 video.tabIndex=-1
 video.preload='auto'
 native.before(video)
 const route=spec.route.map(c=>({...c,section:document.getElementById(c.id)}))
 const bus='cf-scope',limit=f=>Math.min(1,Math.max(0,f))
 let mode=new URLSearchParams(location.search).get('mode')==='3d'?'3d':'unreal'
 let expected=0,step='',live=true,loaded=false,inRange=true,broken=false,auto=false
 let ticket=0,raf=0,nextSeek=0,projected=false,paused=()=>{},refresh=()=>{}
 // Native interludes are deliberate parts of the story. A gap between
 // measured rectangles must never expose an old image from another shot.
 const interludes={
  erde:['rand'],formlicht:['atelier'],lichtspur:['sucher','abzug'],
  roestgrad:['sorten'],tonwerk:['aufbau','holz','daten','besuch'],
  sternwarte:['phase','finsternis','programm','besuch'],
  pelagos:['kalender','eintritt']
 }
 const liveSections=(interludes[spec.slug]||[]).map(id=>document.getElementById(id)).filter(Boolean)
 const send=(type,extra={})=>{
  if(parent!==window)parent.postMessage({channel:bus,mode,type,active:inRange,live,isLoading:mode==='unreal'&&!loaded&&!broken&&projected,projected,...extra},'*')
 }
 root.dataset.studio=spec.slug
 function queue(){
  if(!nextSeek&&!auto&&mode==='unreal')nextSeek=requestAnimationFrame(seek)
 }
 function seek(){
  nextSeek=0
  if(!video.duration||auto||mode!=='unreal'||video.seeking)return
  const to=(expected+.15)/24
  if(Math.abs(to-video.currentTime)>.5/24){video.currentTime=to;return}
  if(video.readyState<2)return
  video.classList.add('primed')
  if(!loaded){
   loaded=true
   send('media',{seconds:video.duration})
  }
 }
 function show(frame){
  expected=Math.max(0,Math.min(spec.frames-1,Math.round(frame)))
  if(!video.hasAttribute('src')){
   video.poster='media/cover.jpg'
   video.src='media/unreal.mp4'
   video.load()
  }
  queue()
 }
 function stop(){
  ++ticket
  video.pause()
  auto=false
 }
 // The two continuous journeys follow the decoder while playing so dropped
 // browser frames never accumulate timing drift. Manual seeking follows scroll.
 function play(p){
  if(mode!=='unreal')return
  show(limit(p)*(spec.frames-1))
  const token=++ticket
  if(video.duration)video.currentTime=(expected+.15)/24
  auto=true
  video.play().catch(()=>{
   if(token!==ticket||video.error)return
   stop();paused();send('paused')
  })
 }
 function use(projection,chapter=''){
  if(!chapter)root.removeAttribute('data-live-chapter')
  else if(root.dataset.liveChapter!==chapter)root.dataset.liveChapter=chapter
  if(projected===projection)return
  projected=projection
  root.classList.toggle('projected',projection)
  send('chapter')
  dispatchEvent(new CustomEvent('scope-change'))
 }
 function measure(){
  raf=0
  const h=innerHeight
  const end=route[route.length-1].section.getBoundingClientRect().bottom
  const visible=end>h*.25&&scrollY+h<document.documentElement.scrollHeight-4
  if(inRange!==visible){inRange=visible;send('visible')}
  if(mode!=='unreal'){use(false);return}
  if(spec.reel){
   root.style.setProperty('--scope',spec.bg)
   use(true)
   return
  }
  const contains=section=>{
   const rect=section.getBoundingClientRect()
   return rect.top<=h*.44&&rect.bottom>h*.44
  }
  const cue=route.find(c=>contains(c.section))
  if(!cue){use(false,liveSections.find(contains)?.id);return}
  const rect=cue.section.getBoundingClientRect()
  const stick=spec.pathway||cue.id==='umrundung'||cue.id==='strom'||cue.id==='werk'
  const start=stick||cue===route[0]&&!spec.jump?0:h*.44
  const span=stick?rect.height-h:rect.height+start-h*.44
  const v=limit((start-rect.top)/Math.max(span,1))
  if(spec.pathway&&v>=.413&&v<.629){
   // During this chapter the genuine game takes pointer and keyboard input.
   use(false,'play')
   return
  }
  if(step!==cue.id){
   // Keep the last decoded frame visible until the next seek commits.
   step=cue.id
   root.dataset.cue=cue.id
   root.dataset.side=cue.side
   root.style.setProperty('--scope',cue.bg||spec.bg)
  }
  use(true)
  let frame=cue.a+(cue.b-cue.a)*v
  if(spec.pathway){
   const stops=[[0,0],[.134,159],[.413,335],[.629,336],[.864,442],[1,spec.frames-1]]
   const i=Math.max(1,stops.findIndex(([p])=>p>=v)),[a,b]=stops[i-1],[x,y]=stops[i]
   frame=b+(y-b)*(v-a)/(x-a)
  }
  show(frame)
 }
 function update(){
  if(!raf)raf=requestAnimationFrame(measure)
 }
 function choose(next,reason){
  if(next!=='3d'&&next!=='unreal'||next==='unreal'&&broken)return
  stop()
  paused()
  mode=next
  root.dataset.render=mode
  if(spec.reel&&mode==='unreal')show(limit(-route[0].section.getBoundingClientRect().top/Math.max(1,route[0].section.offsetHeight-el('.screen').offsetHeight))*spec.frames)
  measure()
  refresh()
  send(reason||'mode')
 }
 window.cfTimeline={
  get on(){return mode==='unreal'},
  get visible(){return projected},
  seconds:spec.frames/24,
  mount(onPause,onChange){paused=onPause;refresh=onChange},
  stop,play,
  frame(p){if(!auto&&mode==='unreal')show(limit(p)*(spec.frames-1))},
  position(p){return !auto||!video.duration?p:video.ended?1:limit(video.currentTime/video.duration)},
  status(ok){if(live!==ok){live=ok;send('gpu')}}
 }
 for(const evt of ['loadedmetadata','loadeddata','seeked','canplay','playing'])video.addEventListener(evt,()=>{
  if(!auto)return queue()
  if(evt==='loadedmetadata')video.currentTime=(expected+.15)/24
  if(video.readyState>=2){
   video.classList.add('primed')
   if(!loaded){loaded=true;send('media',{seconds:video.duration})}
  }
 })
 video.addEventListener('error',()=>{
  if(!video.error)return
  broken=true
  choose('3d')
  send('error',{failed:'unreal'})
 })
 for(const type of ['scroll','resize','pageshow','load'])addEventListener(type,update,{passive:true})
 document.fonts.ready.then(update)
 new ResizeObserver(update).observe(document.body)
 addEventListener('message',e=>{
  if(e.source!==parent||e.data?.channel!==bus)return
  if(e.data.type==='choose'){
   choose(e.data.mode)
   if(mode==='unreal'&&spec.jump&&route[0].section.getBoundingClientRect().top>innerHeight*.44)
     route[0].section.scrollIntoView({behavior:'instant'})
  }
  if(e.data.type==='ready')send('ready')
  if(e.data.type==='pause'){paused();stop()}
  if(e.data.type==='tofilm'){
   choose('unreal')
   route[0].section.scrollIntoView({behavior:'instant'})
   update()
  }
  if(e.data.type==='rewind'){
   stop();paused()
   for(const panel of document.querySelectorAll('dialog[open]'))panel.close()
   scrollTo({top:0,behavior:'instant'})
   window.focus()
   update()
  }
 })
 // Buttons switch on click (including keyboard activation). Orbit surfaces
 // keep native pointer capture and vertical panning until the axis is clear.
 const capture={capture:true,passive:true}
 const control=e=>mode==='unreal'&&projected&&e.target.closest?.(spec.live)
 let gesture=null
 function endGesture(commit=false){
  const g=gesture
  gesture=null
  if(!g||mode!=='unreal')return
  const activate=commit&&projected&&!g.vertical
  if(g.orbit){
   if(activate)choose('3d','interaction')
  }else if(g.pending){
   if(!activate)g.node.value=g.value
   else if(g.node.value!==g.value)g.node.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 document.addEventListener('pointerdown',e=>{
  endGesture()
  const node=control(e)
  if(!node||!e.isPrimary||e.button!==0)return
  const orbit=node.matches('.orbit')
  if(!orbit&&(e.pointerType==='mouse'||!node.matches('input[type=range]')))return
  gesture={node,orbit,id:e.pointerId,x:e.clientX,y:e.clientY,value:node.value}
 },capture)
 document.addEventListener('pointermove',e=>{
  const g=gesture
  if(!g||g.id!==e.pointerId||g.vertical)return
  const dx=Math.abs(e.clientX-g.x),dy=Math.abs(e.clientY-g.y)
  if(dy>=9&&dy>=dx)g.vertical=true
  else if(dx>=12&&dx>1.3*dy)endGesture(true)
 },capture)
 for(const evt of ['pointerup','pointercancel','lostpointercapture']){
  document.addEventListener(evt,e=>{
   if(gesture?.id===e.pointerId)endGesture(evt==='pointerup'&&!gesture.orbit)
  },capture)
 }
 addEventListener('blur',()=>endGesture())
 document.addEventListener('click',e=>{
  const node=control(e)
  if(node&&node.matches('button:not(:disabled)'))choose('3d','interaction')
 },capture)
 document.addEventListener('input',e=>{
  const node=control(e)
  if(!node||!node.matches('input'))return
  // Chromium fires input on first contact with a slider, even if a vertical
  // swipe later cancels it. Deliver only an accepted value to the live model.
  if(gesture?.node===node){
   gesture.pending=true
   e.stopImmediatePropagation()
   return
  }
  choose('3d','interaction')
 },capture)
 if(!spec.reel){
  const gpu=()=>window.cfTimeline.status(!root.matches('.fallback,.still-image'))
  new MutationObserver(gpu).observe(root,{attributes:true,attributeFilter:['class']})
  gpu()
 }
 addEventListener('pageshow',()=>send('ready'))
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stop();paused()}else update()
 })
 choose(mode)
 send('ready')
})();

(()=>{var mz=Object.defineProperty;var xz=(s,e)=>{for(var t in e)mz(s,t,{get:e[t],enumerable:!0})};var Uu={};xz(Uu,{ACESFilmicToneMapping:()=>Jo,AddEquation:()=>Ir,AddOperation:()=>Fv,AdditiveAnimationBlendMode:()=>ic,AdditiveBlending:()=>Ei,AgXToneMapping:()=>Qo,AlphaFormat:()=>rc,AlwaysCompare:()=>uc,AlwaysDepth:()=>Lf,AlwaysStencilFunc:()=>Cv,AmbientLight:()=>Ra,AnimationAction:()=>Ka,AnimationClip:()=>gr,AnimationLoader:()=>_d,AnimationMixer:()=>co,AnimationObjectGroup:()=>oo,AnimationUtils:()=>Bd,ArcCurve:()=>ta,ArrayCamera:()=>ka,ArrowHelper:()=>No,AttachedBindMode:()=>qd,Audio:()=>ga,AudioAnalyser:()=>uo,AudioContext:()=>Di,AudioListener:()=>fo,AudioLoader:()=>so,AxesHelper:()=>Ro,BackSide:()=>gt,BasicDepthPacking:()=>Iv,BasicShadowMap:()=>u9,BatchedMesh:()=>Jf,BezierInterpolant:()=>ja,Bone:()=>bi,BooleanKeyframeTrack:()=>$n,Box2:()=>Ea,Box3:()=>Rt,Box3Helper:()=>Mo,BoxGeometry:()=>Gr,BoxHelper:()=>Ho,BufferAttribute:()=>Pt,BufferGeometry:()=>Ee,BufferGeometryLoader:()=>Ga,ByteType:()=>$o,Cache:()=>Yn,Camera:()=>Hs,CameraHelper:()=>qo,CanvasTexture:()=>Jd,CapsuleGeometry:()=>Bf,CatmullRomCurve3:()=>na,CineonToneMapping:()=>Io,CircleGeometry:()=>_f,ClampToEdgeWrapping:()=>fn,Clock:()=>mo,Color:()=>Te,ColorKeyframeTrack:()=>wi,ColorManagement:()=>tt,Compatibility:()=>Q9,CompressedArrayTexture:()=>Ed,CompressedCubeTexture:()=>Id,CompressedTexture:()=>Ts,CompressedTextureLoader:()=>$d,ConeGeometry:()=>Zi,ConstantAlphaFactor:()=>wv,ConstantColorFactor:()=>Uv,Controls:()=>Uo,CubeCamera:()=>Ls,CubeDepthTexture:()=>Oi,CubeReflectionMapping:()=>tr,CubeRefractionMapping:()=>Jr,CubeTexture:()=>wr,CubeTextureLoader:()=>eo,CubicBezierCurve:()=>Ai,CubicBezierCurve3:()=>ra,CubicInterpolant:()=>Aa,CullFaceBack:()=>Go,CullFaceFront:()=>bv,CullFaceFrontBack:()=>a9,CullFaceNone:()=>Xv,Curve:()=>hn,CurvePath:()=>ia,CustomBlending:()=>Ov,CustomToneMapping:()=>Co,CylinderGeometry:()=>Ti,Cylindrical:()=>Xo,Data3DTexture:()=>xs,DataArrayTexture:()=>ms,DataTexture:()=>an,DataTextureLoader:()=>to,DataUtils:()=>Rd,DecrementStencilOp:()=>A9,DecrementWrapStencilOp:()=>j9,DefaultLoadingManager:()=>al,DepthFormat:()=>Cn,DepthStencilFormat:()=>nr,DepthTexture:()=>_n,DetachedBindMode:()=>gv,DirectionalLight:()=>Na,DirectionalLightHelper:()=>jo,DiscreteInterpolant:()=>Wa,DodecahedronGeometry:()=>$f,DoubleSide:()=>kn,DstAlphaFactor:()=>Mv,DstColorFactor:()=>Nv,DynamicCopyUsage:()=>D9,DynamicDrawUsage:()=>Y9,DynamicReadUsage:()=>k9,EdgesGeometry:()=>ea,EllipseCurve:()=>Zs,EqualCompare:()=>_v,EqualDepth:()=>Rf,EqualStencilFunc:()=>L9,EquirectangularReflectionMapping:()=>Ji,EquirectangularRefractionMapping:()=>Ci,Euler:()=>An,EventDispatcher:()=>pn,ExternalTexture:()=>Vi,ExtrudeGeometry:()=>da,FileLoader:()=>Wn,Float16BufferAttribute:()=>kd,Float32BufferAttribute:()=>Ae,FloatType:()=>$t,Fog:()=>Ff,FogExp2:()=>kf,FramebufferTexture:()=>Kd,FrontSide:()=>Or,Frustum:()=>Bn,FrustumArray:()=>yi,GLBufferAttribute:()=>po,GLSL1:()=>E9,GLSL3:()=>dc,GreaterCompare:()=>$v,GreaterDepth:()=>Uf,GreaterEqualCompare:()=>ac,GreaterEqualDepth:()=>Sf,GreaterEqualStencilFunc:()=>U9,GreaterStencilFunc:()=>R9,GridHelper:()=>Ao,Group:()=>Pr,HTMLTexture:()=>Cd,HalfFloatType:()=>qn,HemisphereLight:()=>Ha,HemisphereLightHelper:()=>Zo,IcosahedronGeometry:()=>oa,ImageBitmapLoader:()=>ro,ImageLoader:()=>Dr,ImageUtils:()=>Gf,IncrementStencilOp:()=>Z9,IncrementWrapStencilOp:()=>W9,InstancedBufferAttribute:()=>mr,InstancedBufferGeometry:()=>wa,InstancedInterleavedBuffer:()=>Po,InstancedMesh:()=>If,Int16BufferAttribute:()=>wd,Int32BufferAttribute:()=>Gd,Int8BufferAttribute:()=>Sd,IntType:()=>Ja,InterleavedBuffer:()=>Os,InterleavedBufferAttribute:()=>Ur,Interpolant:()=>yr,InterpolateBezier:()=>Hd,InterpolateDiscrete:()=>ci,InterpolateLinear:()=>wf,InterpolateSmooth:()=>Af,InterpolationSamplingMode:()=>C9,InterpolationSamplingType:()=>J9,InvertStencilOp:()=>q9,KeepStencilOp:()=>Wf,KeyframeTrack:()=>dn,LOD:()=>Df,LatheGeometry:()=>ca,Layers:()=>Xs,LessCompare:()=>Bv,LessDepth:()=>Nf,LessEqualCompare:()=>fc,LessEqualDepth:()=>ps,LessEqualStencilFunc:()=>N9,LessStencilFunc:()=>M9,Light:()=>Gn,LightProbe:()=>Ua,LightShadow:()=>qs,Line:()=>wn,Line3:()=>yo,LineBasicMaterial:()=>Ft,LineCurve:()=>Wi,LineCurve3:()=>sa,LineDashedMaterial:()=>Za,LineLoop:()=>Cf,LineSegments:()=>yn,LinearFilter:()=>bt,LinearInterpolant:()=>Yi,LinearMipMapLinearFilter:()=>l9,LinearMipMapNearestFilter:()=>v9,LinearMipmapLinearFilter:()=>jn,LinearMipmapNearestFilter:()=>Qi,LinearSRGBColorSpace:()=>li,LinearToneMapping:()=>Ko,LinearTransfer:()=>zi,Loader:()=>Et,LoaderUtils:()=>gi,LoadingManager:()=>ki,LoopOnce:()=>Dv,LoopPingPong:()=>Ev,LoopRepeat:()=>Kv,MOUSE:()=>i9,Material:()=>Nt,MaterialBlending:()=>d9,MaterialLoader:()=>Ya,MathUtils:()=>s7,Matrix2:()=>bo,Matrix3:()=>Ke,Matrix4:()=>ge,MaxEquation:()=>Av,Mesh:()=>Xt,MeshBasicMaterial:()=>Qn,MeshDepthMaterial:()=>Si,MeshDistanceMaterial:()=>Ui,MeshLambertMaterial:()=>Va,MeshMatcapMaterial:()=>Ta,MeshNormalMaterial:()=>Oa,MeshPhongMaterial:()=>ba,MeshPhysicalMaterial:()=>Xa,MeshStandardMaterial:()=>Ri,MeshToonMaterial:()=>ya,MinEquation:()=>Zv,MirroredRepeatWrapping:()=>oi,MixOperation:()=>kv,MultiplyBlending:()=>Fo,MultiplyOperation:()=>Ii,NearestFilter:()=>Zt,NearestMipMapLinearFilter:()=>c9,NearestMipMapNearestFilter:()=>o9,NearestMipmapLinearFilter:()=>Ss,NearestMipmapNearestFilter:()=>_o,NeutralToneMapping:()=>Bo,NeverCompare:()=>Qv,NeverDepth:()=>Mf,NeverStencilFunc:()=>H9,NoBlending:()=>Er,NoColorSpace:()=>sr,NoNormalPacking:()=>b9,NoToneMapping:()=>Fn,NormalAnimationBlendMode:()=>qu,NormalBlending:()=>Rs,NormalGAPacking:()=>O9,NormalRGPacking:()=>y9,NotEqualCompare:()=>el,NotEqualDepth:()=>Yf,NotEqualStencilFunc:()=>S9,NumberKeyframeTrack:()=>Ws,Object3D:()=>dt,ObjectLoader:()=>no,ObjectSpaceNormalMap:()=>Jv,OctahedronGeometry:()=>Li,OneFactor:()=>jv,OneMinusConstantAlphaFactor:()=>Gv,OneMinusConstantColorFactor:()=>Yv,OneMinusDstAlphaFactor:()=>Lv,OneMinusDstColorFactor:()=>Rv,OneMinusSrcAlphaFactor:()=>Do,OneMinusSrcColorFactor:()=>Hv,OrthographicCamera:()=>Ms,PCFShadowMap:()=>Ki,PCFSoftShadowMap:()=>yv,PMREMGenerator:()=>Nu,Path:()=>kr,PerspectiveCamera:()=>jt,Plane:()=>Tn,PlaneGeometry:()=>Xr,PlaneHelper:()=>Lo,PointLight:()=>La,PointLightHelper:()=>To,Points:()=>Vs,PointsMaterial:()=>Yr,PolarGridHelper:()=>Wo,PolyhedronGeometry:()=>xr,PositionalAudio:()=>ao,PropertyBinding:()=>vt,PropertyMixer:()=>Da,QuadraticBezierCurve:()=>ji,QuadraticBezierCurve3:()=>qi,Quaternion:()=>kt,QuaternionKeyframeTrack:()=>js,QuaternionLinearInterpolant:()=>qa,R11_EAC_Format:()=>au,RED_GREEN_RGTC2_Format:()=>rf,RED_RGTC1_Format:()=>Au,REVISION:()=>xv,RG11_EAC_Format:()=>nf,RGBADepthPacking:()=>m9,RGBAFormat:()=>un,RGBAIntegerFormat:()=>$a,RGBA_ASTC_10x10_Format:()=>bu,RGBA_ASTC_10x5_Format:()=>mu,RGBA_ASTC_10x6_Format:()=>xu,RGBA_ASTC_10x8_Format:()=>Xu,RGBA_ASTC_12x10_Format:()=>yu,RGBA_ASTC_12x12_Format:()=>Ou,RGBA_ASTC_4x4_Format:()=>ou,RGBA_ASTC_5x4_Format:()=>cu,RGBA_ASTC_5x5_Format:()=>vu,RGBA_ASTC_6x5_Format:()=>lu,RGBA_ASTC_6x6_Format:()=>zu,RGBA_ASTC_8x5_Format:()=>Pu,RGBA_ASTC_8x6_Format:()=>pu,RGBA_ASTC_8x8_Format:()=>hu,RGBA_BPTC_Format:()=>Vu,RGBA_ETC2_EAC_Format:()=>fu,RGBA_PVRTC_2BPPV1_Format:()=>ru,RGBA_PVRTC_4BPPV1_Format:()=>nu,RGBA_S3TC_DXT1_Format:()=>$i,RGBA_S3TC_DXT3_Format:()=>ef,RGBA_S3TC_DXT5_Format:()=>tf,RGBDepthPacking:()=>x9,RGBFormat:()=>sc,RGBIntegerFormat:()=>z9,RGB_BPTC_SIGNED_Format:()=>Tu,RGB_BPTC_UNSIGNED_Format:()=>Zu,RGB_ETC1_Format:()=>su,RGB_ETC2_Format:()=>iu,RGB_PVRTC_2BPPV1_Format:()=>tu,RGB_PVRTC_4BPPV1_Format:()=>eu,RGB_S3TC_DXT1_Format:()=>_i,RGDepthPacking:()=>X9,RGFormat:()=>Vr,RGIntegerFormat:()=>_a,RawShaderMaterial:()=>Ni,Ray:()=>hr,Raycaster:()=>ho,RectAreaLight:()=>Sa,RedFormat:()=>Ba,RedIntegerFormat:()=>Bi,ReinhardToneMapping:()=>Eo,RenderObjectRefreshType:()=>B9,RenderTarget:()=>hi,RenderTarget3D:()=>vo,RepeatWrapping:()=>Jn,ReplaceStencilOp:()=>T9,ReverseSubtractEquation:()=>Tv,RingGeometry:()=>va,SIGNED_R11_EAC_Format:()=>uu,SIGNED_RED_GREEN_RGTC2_Format:()=>ju,SIGNED_RED_RGTC1_Format:()=>Wu,SIGNED_RG11_EAC_Format:()=>du,SRGBColorSpace:()=>sn,SRGBTransfer:()=>ct,Scene:()=>ys,ShaderChunk:()=>_e,ShaderLib:()=>gn,ShaderMaterial:()=>Kt,ShadowMaterial:()=>xa,Shape:()=>Fr,ShapeGeometry:()=>la,ShapePath:()=>So,ShapeUtils:()=>Zn,ShortType:()=>ec,Skeleton:()=>Ef,SkeletonHelper:()=>Vo,SkinnedMesh:()=>Kf,Source:()=>Md,Sphere:()=>Lt,SphereGeometry:()=>br,Spherical:()=>xo,SphericalHarmonics3:()=>Fi,SplineCurve:()=>Hi,SpotLight:()=>Ma,SpotLightHelper:()=>Oo,Sprite:()=>gf,SpriteMaterial:()=>Xi,SrcAlphaFactor:()=>go,SrcAlphaSaturateFactor:()=>Sv,SrcColorFactor:()=>qv,StaticCopyUsage:()=>g9,StaticDrawUsage:()=>Hu,StaticReadUsage:()=>G9,StereoCamera:()=>io,StreamCopyUsage:()=>K9,StreamDrawUsage:()=>w9,StreamReadUsage:()=>F9,StringKeyframeTrack:()=>er,SubtractEquation:()=>Vv,SubtractiveBlending:()=>ko,TOUCH:()=>f9,TangentSpaceNormalMap:()=>rr,TetrahedronGeometry:()=>za,Texture:()=>At,TextureLoader:()=>Kr,TextureSource:()=>bn,TextureUtils:()=>Yo,Timer:()=>Fa,TimestampQuery:()=>I9,TorusGeometry:()=>Pa,TorusKnotGeometry:()=>pa,Triangle:()=>Un,TriangleFanDrawMode:()=>h9,TriangleStripDrawMode:()=>p9,TrianglesDrawMode:()=>P9,TubeGeometry:()=>ha,UVMapping:()=>Ia,Uint16BufferAttribute:()=>mi,Uint32BufferAttribute:()=>xi,Uint8BufferAttribute:()=>Ud,Uint8ClampedBufferAttribute:()=>Yd,Uniform:()=>lo,UniformsGroup:()=>zo,UniformsLib:()=>Oe,UniformsUtils:()=>fl,UnsignedByteType:()=>on,UnsignedInt101111Type:()=>nc,UnsignedInt248Type:()=>Cr,UnsignedInt5999Type:()=>tc,UnsignedIntType:()=>On,UnsignedShort4444Type:()=>Ca,UnsignedShort5551Type:()=>Qa,UnsignedShortType:()=>Us,VSMShadowMap:()=>Ns,Vector2:()=>ne,Vector3:()=>j,Vector4:()=>lt,VectorKeyframeTrack:()=>Gi,VideoFrameTexture:()=>Dd,VideoTexture:()=>Qf,WebGL3DRenderTarget:()=>Nd,WebGLArrayRenderTarget:()=>Ld,WebGLCoordinateSystem:()=>Pn,WebGLCubeRenderTarget:()=>ff,WebGLRenderTarget:()=>en,WebGLRenderer:()=>Ru,WebGLUtils:()=>E7,WebGPUCoordinateSystem:()=>Rr,WebXRController:()=>bs,WireframeGeometry:()=>ma,WrapAroundEnding:()=>vi,ZeroCurvatureEnding:()=>Lr,ZeroFactor:()=>Wv,ZeroSlopeEnding:()=>Nr,ZeroStencilOp:()=>V9,createCanvasElement:()=>tl,error:()=>Ne,getConsoleFunction:()=>e7,log:()=>pi,setConsoleFunction:()=>$9,warn:()=>be,warnOnce:()=>In});var xv="187",i9={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},f9={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xv=0,Go=1,bv=2,a9=3,u9=0,Ki=1,yv=2,Ns=3,Or=0,gt=1,kn=2,Er=0,Rs=1,Ei=2,ko=3,Fo=4,Ov=5,d9=6,Ir=100,Vv=101,Tv=102,Zv=103,Av=104,Wv=200,jv=201,qv=202,Hv=203,go=204,Do=205,Mv=206,Lv=207,Nv=208,Rv=209,Sv=210,Uv=211,Yv=212,wv=213,Gv=214,Mf=0,Lf=1,Nf=2,ps=3,Rf=4,Sf=5,Uf=6,Yf=7,Ii=0,kv=1,Fv=2,Fn=0,Ko=1,Eo=2,Io=3,Jo=4,Co=5,Qo=6,Bo=7,qd="attached",gv="detached",Ia=300,tr=301,Jr=302,Ji=303,Ci=304,Jn=1e3,fn=1001,oi=1002,Zt=1003,_o=1004,o9=1004,Ss=1005,c9=1005,bt=1006,Qi=1007,v9=1007,jn=1008,l9=1008,on=1009,$o=1010,ec=1011,Us=1012,Ja=1013,On=1014,$t=1015,qn=1016,Ca=1017,Qa=1018,Cr=1020,tc=35902,nc=35899,rc=1021,sc=1022,un=1023,Cn=1026,nr=1027,Ba=1028,Bi=1029,Vr=1030,_a=1031,z9=1032,$a=1033,_i=33776,$i=33777,ef=33778,tf=33779,eu=35840,tu=35841,nu=35842,ru=35843,su=36196,iu=37492,fu=37496,au=37488,uu=37489,nf=37490,du=37491,ou=37808,cu=37809,vu=37810,lu=37811,zu=37812,Pu=37813,pu=37814,hu=37815,mu=37816,xu=37817,Xu=37818,bu=37819,yu=37820,Ou=37821,Vu=36492,Tu=36494,Zu=36495,Au=36283,Wu=36284,rf=36285,ju=36286,Dv=2200,Kv=2201,Ev=2202,ci=2300,wf=2301,Af=2302,Hd=2303,Lr=2400,Nr=2401,vi=2402,qu=2500,ic=2501,P9=0,p9=1,h9=2,Iv=3200,m9=3201,x9=3202,X9=3203,rr=0,Jv=1,sr="",sn="srgb",li="srgb-linear",zi="linear",ct="srgb",b9="",y9="rg",O9="ga",V9=0,Wf=7680,T9=7681,Z9=7682,A9=7683,W9=34055,j9=34056,q9=5386,H9=512,M9=513,L9=514,N9=515,R9=516,S9=517,U9=518,Cv=519,Qv=512,Bv=513,_v=514,fc=515,$v=516,el=517,ac=518,uc=519,Hu=35044,Y9=35048,w9=35040,G9=35045,k9=35049,F9=35041,g9=35046,D9=35050,K9=35042,E9="100",dc="300 es",Pn=2e3,Rr=2001,I9={COMPUTE:"compute",RENDER:"render"},J9={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},C9={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Q9={TEXTURE_COMPARE:"depthTextureCompare"},B9={NONE:0,SHARED:1,FULL:2};function Xz(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var bz={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ai(s,e){return new bz[s](e)}function _9(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tl(){let s=Pi("canvas");return s.style.display="block",s}var Kl={},Sr=null;function $9(s){Sr=s}function e7(){return Sr}function pi(...s){let e="THREE."+s.shift();Sr?Sr("log",e,...s):console.log(e,...s)}function t7(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function be(...s){s=t7(s);let e="THREE."+s.shift();if(Sr)Sr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ne(...s){s=t7(s);let e="THREE."+s.shift();if(Sr)Sr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function In(...s){let e=s.join(" ");e in Kl||(Kl[e]=!0,be(...s))}function n7(s,e,t){return new Promise(function(n,r){function i(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(i,t);break;default:n()}}setTimeout(i,t)})}var r7={[Mf]:Mf,[Nf]:Uf,[Rf]:Rf,[ps]:Sf,[Lf]:Lf,[Uf]:Nf,[Yf]:Yf,[Sf]:ps},pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let i=0,f=r.length;i<f;i++)r[i].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],El=1234567,Ps=Math.PI/180,hs=180/Math.PI;function Hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[s&255]+Ct[s>>8&255]+Ct[s>>16&255]+Ct[s>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function Fe(s,e,t){return Math.max(e,Math.min(t,s))}function nl(s,e){return(s%e+e)%e}function yz(s,e,t,n,r){return n+(s-e)*(r-n)/(t-e)}function Oz(s,e,t){return s!==e?(t-s)/(e-s):0}function jf(s,e,t){return(1-t)*s+t*e}function Vz(s,e,t,n){return jf(s,e,1-Math.exp(-t*n))}function Tz(s,e=1){return e-Math.abs(nl(s,e*2)-e)}function Zz(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Az(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Wz(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jz(s,e){return s+Math.random()*(e-s)}function qz(s){return s*(.5-Math.random())}function Hz(s){s!==void 0&&(El=s);let e=El+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mz(s){return s*Ps}function Lz(s){return s*hs}function Nz(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Rz(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sz(s,e,t,n,r){let i=Math.cos,f=Math.sin,a=i(t/2),u=f(t/2),d=i((e+n)/2),o=f((e+n)/2),c=i((e-n)/2),v=f((e-n)/2),l=i((n-e)/2),z=f((n-e)/2);switch(r){case"XYX":s.set(a*o,u*c,u*v,a*d);break;case"YZY":s.set(u*v,a*o,u*c,a*d);break;case"ZXZ":s.set(u*c,u*v,a*o,a*d);break;case"XZX":s.set(a*o,u*z,u*l,a*d);break;case"YXY":s.set(u*l,a*o,u*z,a*d);break;case"ZYZ":s.set(u*z,u*l,a*o,a*d);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zs(s,e){if(e.constructor===Float32Array)return s;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function _t(s,e){if(e.constructor===Float32Array)return s;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var s7={DEG2RAD:Ps,RAD2DEG:hs,generateUUID:Hn,clamp:Fe,euclideanModulo:nl,mapLinear:yz,inverseLerp:Oz,lerp:jf,damp:Vz,pingpong:Tz,smoothstep:Zz,smootherstep:Az,randInt:Wz,randFloat:jz,randFloatSpread:qz,seededRandom:Hz,degToRad:Mz,radToDeg:Lz,isPowerOfTwo:Nz,ceilPowerOfTwo:Rz,floorPowerOfTwo:rl,setQuaternionFromProperEuler:Sz,normalize:_t,denormalize:zs},ol=class ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,f=this.y-e.y;return this.x=i*n-f*r+e.x,this.y=i*r+f*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ol.prototype.isVector2=!0;var ne=ol,kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,f,a){let u=n[r+0],d=n[r+1],o=n[r+2],c=n[r+3],v=i[f+0],l=i[f+1],z=i[f+2],h=i[f+3];if(c!==h||u!==v||d!==l||o!==z){let P=u*v+d*l+o*z+c*h;P<0&&(v=-v,l=-l,z=-z,h=-h,P=-P);let p=1-a;if(P<.9995){let x=Math.acos(P),b=Math.sin(x);p=Math.sin(p*x)/b,a=Math.sin(a*x)/b,u=u*p+v*a,d=d*p+l*a,o=o*p+z*a,c=c*p+h*a}else{u=u*p+v*a,d=d*p+l*a,o=o*p+z*a,c=c*p+h*a;let x=1/Math.sqrt(u*u+d*d+o*o+c*c);u*=x,d*=x,o*=x,c*=x}}e[t]=u,e[t+1]=d,e[t+2]=o,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,i,f){let a=n[r],u=n[r+1],d=n[r+2],o=n[r+3],c=i[f],v=i[f+1],l=i[f+2],z=i[f+3];return e[t]=a*z+o*c+u*l-d*v,e[t+1]=u*z+o*v+d*c-a*l,e[t+2]=d*z+o*l+a*v-u*c,e[t+3]=o*z-a*c-u*v-d*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,f=e._order,a=Math.cos,u=Math.sin,d=a(n/2),o=a(r/2),c=a(i/2),v=u(n/2),l=u(r/2),z=u(i/2);switch(f){case"XYZ":this._x=v*o*c+d*l*z,this._y=d*l*c-v*o*z,this._z=d*o*z+v*l*c,this._w=d*o*c-v*l*z;break;case"YXZ":this._x=v*o*c+d*l*z,this._y=d*l*c-v*o*z,this._z=d*o*z-v*l*c,this._w=d*o*c+v*l*z;break;case"ZXY":this._x=v*o*c-d*l*z,this._y=d*l*c+v*o*z,this._z=d*o*z+v*l*c,this._w=d*o*c-v*l*z;break;case"ZYX":this._x=v*o*c-d*l*z,this._y=d*l*c+v*o*z,this._z=d*o*z-v*l*c,this._w=d*o*c+v*l*z;break;case"YZX":this._x=v*o*c+d*l*z,this._y=d*l*c+v*o*z,this._z=d*o*z-v*l*c,this._w=d*o*c-v*l*z;break;case"XZY":this._x=v*o*c-d*l*z,this._y=d*l*c-v*o*z,this._z=d*o*z+v*l*c,this._w=d*o*c+v*l*z;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],f=t[1],a=t[5],u=t[9],d=t[2],o=t[6],c=t[10],v=n+a+c;if(v>0){let l=.5/Math.sqrt(v+1);this._w=.25/l,this._x=(o-u)*l,this._y=(i-d)*l,this._z=(f-r)*l}else if(n>a&&n>c){let l=2*Math.sqrt(1+n-a-c);this._w=(o-u)/l,this._x=.25*l,this._y=(r+f)/l,this._z=(i+d)/l}else if(a>c){let l=2*Math.sqrt(1+a-n-c);this._w=(i-d)/l,this._x=(r+f)/l,this._y=.25*l,this._z=(u+o)/l}else{let l=2*Math.sqrt(1+c-n-a);this._w=(f-r)/l,this._x=(i+d)/l,this._y=(u+o)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,f=e._w,a=t._x,u=t._y,d=t._z,o=t._w;return this._x=n*o+f*a+r*d-i*u,this._y=r*o+f*u+i*a-n*d,this._z=i*o+f*d+n*u-r*a,this._w=f*o-n*a-r*u-i*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,f=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,i=-i,f=-f,a=-a);let u=1-t;if(a<.9995){let d=Math.acos(a),o=Math.sin(d);u=Math.sin(u*d)/o,t=Math.sin(t*d)/o,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+i*t,this._w=this._w*u+f*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+i*t,this._w=this._w*u+f*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cl=class cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,f=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*f,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*f,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*f,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,f=e.y,a=e.z,u=e.w,d=2*(f*r-a*n),o=2*(a*t-i*r),c=2*(i*n-f*t);return this.x=t+u*d+f*c-a*o,this.y=n+u*o+a*d-i*c,this.z=r+u*c+i*o-f*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,f=t.x,a=t.y,u=t.z;return this.x=r*u-i*a,this.y=i*f-n*u,this.z=n*a-r*f,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;var j=cl,Vc=new j,Il=new kt,vl=class vl{constructor(e,t,n,r,i,f,a,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,f,a,u,d)}set(e,t,n,r,i,f,a,u,d){let o=this.elements;return o[0]=e,o[1]=r,o[2]=a,o[3]=t,o[4]=i,o[5]=u,o[6]=n,o[7]=f,o[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,f=n[0],a=n[3],u=n[6],d=n[1],o=n[4],c=n[7],v=n[2],l=n[5],z=n[8],h=r[0],P=r[3],p=r[6],x=r[1],b=r[4],X=r[7],Z=r[2],T=r[5],m=r[8];return i[0]=f*h+a*x+u*Z,i[3]=f*P+a*b+u*T,i[6]=f*p+a*X+u*m,i[1]=d*h+o*x+c*Z,i[4]=d*P+o*b+c*T,i[7]=d*p+o*X+c*m,i[2]=v*h+l*x+z*Z,i[5]=v*P+l*b+z*T,i[8]=v*p+l*X+z*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],f=e[4],a=e[5],u=e[6],d=e[7],o=e[8];return t*f*o-t*a*d-n*i*o+n*a*u+r*i*d-r*f*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],f=e[4],a=e[5],u=e[6],d=e[7],o=e[8],c=o*f-a*d,v=a*u-o*i,l=d*i-f*u,z=t*c+n*v+r*l;if(z===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/z;return e[0]=c*h,e[1]=(r*d-o*n)*h,e[2]=(a*n-r*f)*h,e[3]=v*h,e[4]=(o*t-r*u)*h,e[5]=(r*i-a*t)*h,e[6]=l*h,e[7]=(n*u-d*t)*h,e[8]=(f*t-n*i)*h,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,f,a){let u=Math.cos(i),d=Math.sin(i);return this.set(n*u,n*d,-n*(u*f+d*a)+f+e,-r*d,r*u,-r*(-d*f+u*a)+a+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vl.prototype.isMatrix3=!0;var Ke=vl,Tc=new Ke,Jl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uz(){let s={enabled:!0,workingColorSpace:li,spaces:{},convert:function(r,i,f){return this.enabled===!1||i===f||!i||!f||(this.spaces[i].transfer===ct&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[i].primaries!==this.spaces[f].primaries&&(r.applyMatrix3(this.spaces[i].toXYZ),r.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===ct&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b))),r},workingToColorSpace:function(r,i){return this.convert(r,this.workingColorSpace,i)},colorSpaceToWorking:function(r,i){return this.convert(r,i,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?zi:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,i=this.workingColorSpace){return r.fromArray(this.spaces[i].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,i,f){return r.copy(this.spaces[f].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[li]:{primaries:e,whitePoint:n,transfer:zi,toXYZ:Jl,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Jl,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),s}var tt=Uz();function pr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function di(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,Gf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=Pi("canvas")),ks.width=e.width,ks.height=e.height;let r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let f=0;f<i.length;f++)i[f]=pr(i[f]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pr(t[n]/255)*255):t[n]=pr(t[n]);return{data:t,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yz=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yz++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let i;if(Array.isArray(r)){i=[];for(let f=0,a=r.length;f<a;f++)r[f].isDataTexture?i.push(Zc(r[f].image)):i.push(Zc(r[f]))}else i=Zc(r);n.url=i}return t||(e.images[this.uuid]=n),n}};function Zc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var Md=class extends bn{constructor(e=null){In('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},wz=0,Ac=new j,At=class s extends pn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,r=fn,i=bt,f=jn,a=un,u=on,d=s.DEFAULT_ANISOTROPY,o=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wz++}),this.uuid=Hn(),this.name="",this.source=new bn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=i,this.minFilter=f,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=u,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){be(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ia)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case oi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case oi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=Ia;At.DEFAULT_ANISOTROPY=1;var ll=class ll{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,f=e.elements;return this.x=f[0]*t+f[4]*n+f[8]*r+f[12]*i,this.y=f[1]*t+f[5]*n+f[9]*r+f[13]*i,this.z=f[2]*t+f[6]*n+f[10]*r+f[14]*i,this.w=f[3]*t+f[7]*n+f[11]*r+f[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,u=e.elements,d=u[0],o=u[4],c=u[8],v=u[1],l=u[5],z=u[9],h=u[2],P=u[6],p=u[10];if(Math.abs(o-v)<.01&&Math.abs(c-h)<.01&&Math.abs(z-P)<.01){if(Math.abs(o+v)<.1&&Math.abs(c+h)<.1&&Math.abs(z+P)<.1&&Math.abs(d+l+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(d+1)/2,X=(l+1)/2,Z=(p+1)/2,T=(o+v)/4,m=(c+h)/4,y=(z+P)/4;return b>X&&b>Z?b<.01?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(b),r=T/n,i=m/n):X>Z?X<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(X),n=T/r,i=y/r):Z<.01?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(Z),n=m/i,r=y/i),this.set(n,r,i,t),this}let x=Math.sqrt((P-z)*(P-z)+(c-h)*(c-h)+(v-o)*(v-o));return Math.abs(x)<.001&&(x=1),this.x=(P-z)/x,this.y=(c-h)/x,this.z=(v-o)/x,this.w=Math.acos((d+l+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ll.prototype.isVector4=!0;var lt=ll,hi=class extends pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new At({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends hi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ms=class extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ld=class extends en{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ms(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},xs=class extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nd=class extends en{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new xs(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},wo=class wo{constructor(e,t,n,r,i,f,a,u,d,o,c,v,l,z,h,P){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,f,a,u,d,o,c,v,l,z,h,P)}set(e,t,n,r,i,f,a,u,d,o,c,v,l,z,h,P){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=i,p[5]=f,p[9]=a,p[13]=u,p[2]=d,p[6]=o,p[10]=c,p[14]=v,p[3]=l,p[7]=z,p[11]=h,p[15]=P,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),i=1/Fs.setFromMatrixColumn(e,1).length(),f=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*f,t[9]=n[9]*f,t[10]=n[10]*f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,f=Math.cos(n),a=Math.sin(n),u=Math.cos(r),d=Math.sin(r),o=Math.cos(i),c=Math.sin(i);if(e.order==="XYZ"){let v=f*o,l=f*c,z=a*o,h=a*c;t[0]=u*o,t[4]=-u*c,t[8]=d,t[1]=l+z*d,t[5]=v-h*d,t[9]=-a*u,t[2]=h-v*d,t[6]=z+l*d,t[10]=f*u}else if(e.order==="YXZ"){let v=u*o,l=u*c,z=d*o,h=d*c;t[0]=v+h*a,t[4]=z*a-l,t[8]=f*d,t[1]=f*c,t[5]=f*o,t[9]=-a,t[2]=l*a-z,t[6]=h+v*a,t[10]=f*u}else if(e.order==="ZXY"){let v=u*o,l=u*c,z=d*o,h=d*c;t[0]=v-h*a,t[4]=-f*c,t[8]=z+l*a,t[1]=l+z*a,t[5]=f*o,t[9]=h-v*a,t[2]=-f*d,t[6]=a,t[10]=f*u}else if(e.order==="ZYX"){let v=f*o,l=f*c,z=a*o,h=a*c;t[0]=u*o,t[4]=z*d-l,t[8]=v*d+h,t[1]=u*c,t[5]=h*d+v,t[9]=l*d-z,t[2]=-d,t[6]=a*u,t[10]=f*u}else if(e.order==="YZX"){let v=f*u,l=f*d,z=a*u,h=a*d;t[0]=u*o,t[4]=h-v*c,t[8]=z*c+l,t[1]=c,t[5]=f*o,t[9]=-a*o,t[2]=-d*o,t[6]=l*c+z,t[10]=v-h*c}else if(e.order==="XZY"){let v=f*u,l=f*d,z=a*u,h=a*d;t[0]=u*o,t[4]=-c,t[8]=d*o,t[1]=v*c+h,t[5]=f*o,t[9]=l*c-z,t[2]=z*c-l,t[6]=a*o,t[10]=h*c+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gz,e,kz)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ar.crossVectors(n,xn),Ar.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ar.crossVectors(n,xn)),Ar.normalize(),ku.crossVectors(xn,Ar),r[0]=Ar.x,r[4]=ku.x,r[8]=xn.x,r[1]=Ar.y,r[5]=ku.y,r[9]=xn.y,r[2]=Ar.z,r[6]=ku.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,f=n[0],a=n[4],u=n[8],d=n[12],o=n[1],c=n[5],v=n[9],l=n[13],z=n[2],h=n[6],P=n[10],p=n[14],x=n[3],b=n[7],X=n[11],Z=n[15],T=r[0],m=r[4],y=r[8],q=r[12],A=r[1],H=r[5],R=r[9],g=r[13],M=r[2],U=r[6],F=r[10],k=r[14],se=r[3],K=r[7],B=r[11],te=r[15];return i[0]=f*T+a*A+u*M+d*se,i[4]=f*m+a*H+u*U+d*K,i[8]=f*y+a*R+u*F+d*B,i[12]=f*q+a*g+u*k+d*te,i[1]=o*T+c*A+v*M+l*se,i[5]=o*m+c*H+v*U+l*K,i[9]=o*y+c*R+v*F+l*B,i[13]=o*q+c*g+v*k+l*te,i[2]=z*T+h*A+P*M+p*se,i[6]=z*m+h*H+P*U+p*K,i[10]=z*y+h*R+P*F+p*B,i[14]=z*q+h*g+P*k+p*te,i[3]=x*T+b*A+X*M+Z*se,i[7]=x*m+b*H+X*U+Z*K,i[11]=x*y+b*R+X*F+Z*B,i[15]=x*q+b*g+X*k+Z*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],f=e[1],a=e[5],u=e[9],d=e[13],o=e[2],c=e[6],v=e[10],l=e[14],z=e[3],h=e[7],P=e[11],p=e[15],x=u*l-d*v,b=a*l-d*c,X=a*v-u*c,Z=f*l-d*o,T=f*v-u*o,m=f*c-a*o;return t*(h*x-P*b+p*X)-n*(z*x-P*Z+p*T)+r*(z*b-h*Z+p*m)-i*(z*X-h*T+P*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],f=e[5],a=e[9],u=e[2],d=e[6],o=e[10];return t*(f*o-a*d)-n*(i*o-a*u)+r*(i*d-f*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],f=e[4],a=e[5],u=e[6],d=e[7],o=e[8],c=e[9],v=e[10],l=e[11],z=e[12],h=e[13],P=e[14],p=e[15],x=t*a-n*f,b=t*u-r*f,X=t*d-i*f,Z=n*u-r*a,T=n*d-i*a,m=r*d-i*u,y=o*h-c*z,q=o*P-v*z,A=o*p-l*z,H=c*P-v*h,R=c*p-l*h,g=v*p-l*P,M=x*g-b*R+X*H+Z*A-T*q+m*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/M;return e[0]=(a*g-u*R+d*H)*U,e[1]=(r*R-n*g-i*H)*U,e[2]=(h*m-P*T+p*Z)*U,e[3]=(v*T-c*m-l*Z)*U,e[4]=(u*A-f*g-d*q)*U,e[5]=(t*g-r*A+i*q)*U,e[6]=(P*X-z*m-p*b)*U,e[7]=(o*m-v*X+l*b)*U,e[8]=(f*R-a*A+d*y)*U,e[9]=(n*A-t*R-i*y)*U,e[10]=(z*T-h*X+p*x)*U,e[11]=(c*X-o*T-l*x)*U,e[12]=(a*q-f*H-u*y)*U,e[13]=(t*H-n*q+r*y)*U,e[14]=(h*b-z*Z-P*x)*U,e[15]=(o*Z-c*b+v*x)*U,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,f=e.x,a=e.y,u=e.z,d=i*f,o=i*a;return this.set(d*f+n,d*a-r*u,d*u+r*a,0,d*a+r*u,o*a+n,o*u-r*f,0,d*u-r*a,o*u+r*f,i*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,f){return this.set(1,n,i,0,e,1,f,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,f=t._y,a=t._z,u=t._w,d=i+i,o=f+f,c=a+a,v=i*d,l=i*o,z=i*c,h=f*o,P=f*c,p=a*c,x=u*d,b=u*o,X=u*c,Z=n.x,T=n.y,m=n.z;return r[0]=(1-(h+p))*Z,r[1]=(l+X)*Z,r[2]=(z-b)*Z,r[3]=0,r[4]=(l-X)*T,r[5]=(1-(v+p))*T,r[6]=(P+x)*T,r[7]=0,r[8]=(z+b)*m,r[9]=(P-x)*m,r[10]=(1-(v+h))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let f=Fs.set(r[0],r[1],r[2]).length(),a=Fs.set(r[4],r[5],r[6]).length(),u=Fs.set(r[8],r[9],r[10]).length();i<0&&(f=-f),Ln.copy(this);let d=1/f,o=1/a,c=1/u;return Ln.elements[0]*=d,Ln.elements[1]*=d,Ln.elements[2]*=d,Ln.elements[4]*=o,Ln.elements[5]*=o,Ln.elements[6]*=o,Ln.elements[8]*=c,Ln.elements[9]*=c,Ln.elements[10]*=c,t.setFromRotationMatrix(Ln),n.x=f,n.y=a,n.z=u,this}makePerspective(e,t,n,r,i,f,a=Pn,u=!1){let d=this.elements,o=2*i/(t-e),c=2*i/(n-r),v=(t+e)/(t-e),l=(n+r)/(n-r),z,h;if(u)z=i/(f-i),h=f*i/(f-i);else if(a===Pn)z=-(f+i)/(f-i),h=-2*f*i/(f-i);else if(a===Rr)z=-f/(f-i),h=-f*i/(f-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return d[0]=o,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=c,d[9]=l,d[13]=0,d[2]=0,d[6]=0,d[10]=z,d[14]=h,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,i,f,a=Pn,u=!1){let d=this.elements,o=2/(t-e),c=2/(n-r),v=-(t+e)/(t-e),l=-(n+r)/(n-r),z,h;if(u)z=1/(f-i),h=f/(f-i);else if(a===Pn)z=-2/(f-i),h=-(f+i)/(f-i);else if(a===Rr)z=-1/(f-i),h=-i/(f-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return d[0]=o,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=c,d[9]=0,d[13]=l,d[2]=0,d[6]=0,d[10]=z,d[14]=h,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wo.prototype.isMatrix4=!0;var ge=wo,Fs=new j,Ln=new ge,Gz=new j(0,0,0),kz=new j(1,1,1),Ar=new j,ku=new j,xn=new j,Ql=new ge,Bl=new kt,An=class s{constructor(e=0,t=0,n=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],f=r[4],a=r[8],u=r[1],d=r[5],o=r[9],c=r[2],v=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-o,l),this._z=Math.atan2(-f,i)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-c,i),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-c,l),this._z=Math.atan2(-f,d)):(this._y=0,this._z=Math.atan2(u,i));break;case"ZYX":this._y=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,l),this._z=Math.atan2(u,i)):(this._x=0,this._z=Math.atan2(-f,d));break;case"YZX":this._z=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-o,d),this._y=Math.atan2(-c,i)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-o,l),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fz=0,_l=new j,gs=new kt,ur=new ge,Fu=new j,zf=new j,gz=new j,Dz=new kt,$l=new j(1,0,0),e3=new j(0,1,0),t3=new j(0,0,1),n3={type:"added"},Kz={type:"removed"},Ds={type:"childadded",child:null},Wc={type:"childremoved",child:null},dt=class s extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fz++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new j,t=new An,n=new kt,r=new j(1,1,1);function i(){n.setFromEuler(t,!1)}function f(){t.setFromQuaternion(n,void 0,!1)}t._onChange(i),n._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ge},normalMatrix:{value:new Ke}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(e3,e)}rotateZ(e){return this.rotateOnAxis(t3,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(e3,e)}translateZ(e){return this.translateOnAxis(t3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fu.copy(e):Fu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zf.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(zf,Fu,this.up):ur.lookAt(Fu,zf,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),gs.setFromRotationMatrix(ur),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n3),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kz),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n3),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let f=this.children[n].getObjectByProperty(e,t);if(f!==void 0)return f}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,f=r.length;i<f;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zf,e,gz),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zf,Dz,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let i=this.children;for(let f=0,a=i.length;f<a;f++)i[f].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let d=0,o=u.length;d<o;d++){let c=u[d];i(e.shapes,c)}else i(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,d=this.material.length;u<d;u++)a.push(i(e.materials,this.material[u]));r.material=a}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];r.animations.push(i(e.animations,u))}}if(t){let a=f(e.geometries),u=f(e.materials),d=f(e.textures),o=f(e.images),c=f(e.shapes),v=f(e.skeletons),l=f(e.animations),z=f(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),o.length>0&&(n.images=o),c.length>0&&(n.shapes=c),v.length>0&&(n.skeletons=v),l.length>0&&(n.animations=l),z.length>0&&(n.nodes=z)}return n.object=r,n;function f(a){let u=[];for(let d in a){let o=a[d];delete o.metadata,u.push(o)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dt.DEFAULT_UP=new j(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pr=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ez={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,f=null,a=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){f=!0;for(let h of e.hand.values()){let P=t.getJointPose(h,n),p=this._getHandJoint(d,h);P!==null&&(p.matrix.fromArray(P.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=P.radius),p.visible=P!==null}let o=d.joints["index-finger-tip"],c=d.joints["thumb-tip"],v=o.position.distanceTo(c.position),l=.02,z=.005;d.inputState.pinching&&v>l+z?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=l-z&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(u.matrix.fromArray(i.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,i.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(i.linearVelocity)):u.hasLinearVelocity=!1,i.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(i.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ez)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=i!==null),d!==null&&(d.visible=f!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},i7={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},gu={h:0,s:0,l:0};function jc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=nl(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{let i=n<=.5?n*(1+t):n+t-n*t,f=2*n-i;this.r=jc(f,i,e+1/3),this.g=jc(f,i,e),this.b=jc(f,i,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(i){i!==void 0&&parseFloat(i)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,f=r[1],a=r[2];switch(f){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=r[1],f=i.length;if(f===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(f===6)return this.setHex(parseInt(i,16),t);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=i7[e.toLowerCase()];return n!==void 0?this.setHex(n,t):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return tt.workingToColorSpace(Qt.copy(this),e),Math.round(Fe(Qt.r*255,0,255))*65536+Math.round(Fe(Qt.g*255,0,255))*256+Math.round(Fe(Qt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,r=Qt.g,i=Qt.b,f=Math.max(n,r,i),a=Math.min(n,r,i),u,d,o=(a+f)/2;if(a===f)u=0,d=0;else{let c=f-a;switch(d=o<=.5?c/(f+a):c/(2-f-a),f){case n:u=(r-i)/c+(r<i?6:0);break;case r:u=(i-n)/c+2;break;case i:u=(n-r)/c+4;break}u/=6}return e.h=u,e.s=d,e.l=o,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=sn){tt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,r=Qt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(gu);let n=jf(Wr.h,gu.h,t),r=jf(Wr.s,gu.s,t),i=jf(Wr.l,gu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Te;Te.NAMES=i7;var kf=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ff=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new j,dr=new j,qc=new j,or=new j,Ks=new j,Es=new j,r3=new j,Hc=new j,Mc=new j,Lc=new j,Nc=new lt,Rc=new lt,Sc=new lt,Un=class s{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Nn.subVectors(r,t),dr.subVectors(n,t),qc.subVectors(e,t);let f=Nn.dot(Nn),a=Nn.dot(dr),u=Nn.dot(qc),d=dr.dot(dr),o=dr.dot(qc),c=f*d-a*a;if(c===0)return i.set(0,0,0),null;let v=1/c,l=(d*u-a*o)*v,z=(f*o-a*u)*v;return i.set(1-l-z,z,l)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,n,r,i,f,a,u){return this.getBarycoord(e,t,n,r,or)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(i,or.x),u.addScaledVector(f,or.y),u.addScaledVector(a,or.z),u)}static getInterpolatedAttribute(e,t,n,r,i,f){return Nc.setScalar(0),Rc.setScalar(0),Sc.setScalar(0),Nc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,r),f.setScalar(0),f.addScaledVector(Nc,i.x),f.addScaledVector(Rc,i.y),f.addScaledVector(Sc,i.z),f}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),dr.subVectors(e,t),Nn.cross(dr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Nn.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,i){return s.getInterpolation(e,this.a,this.b,this.c,t,n,r,i)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,f,a;Ks.subVectors(r,n),Es.subVectors(i,n),Hc.subVectors(e,n);let u=Ks.dot(Hc),d=Es.dot(Hc);if(u<=0&&d<=0)return t.copy(n);Mc.subVectors(e,r);let o=Ks.dot(Mc),c=Es.dot(Mc);if(o>=0&&c<=o)return t.copy(r);let v=u*c-o*d;if(v<=0&&u>=0&&o<=0&&u-o>0)return f=u/(u-o),t.copy(n).addScaledVector(Ks,f);Lc.subVectors(e,i);let l=Ks.dot(Lc),z=Es.dot(Lc);if(z>=0&&l<=z)return t.copy(i);let h=l*d-u*z;if(h<=0&&d>=0&&z<=0)return a=d/(d-z),t.copy(n).addScaledVector(Es,a);let P=o*z-l*c;if(P<=0&&c-o>=0&&l-z>=0)return r3.subVectors(i,r),a=(c-o)/(c-o+(l-z)),t.copy(r).addScaledVector(r3,a);let p=1/(P+h+v);return f=h*p,a=v*p,t.copy(n).addScaledVector(Ks,f).addScaledVector(Es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rt=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let i=n.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let f=0,a=i.count;f<a;f++)e.isMesh===!0?e.getVertexPosition(f,Rn):Rn.fromBufferAttribute(i,f),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Du.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Du.copy(n.boundingBox)),Du.applyMatrix4(e.matrixWorld),this.union(Du)}let r=e.children;for(let i=0,f=r.length;i<f;i++)this.expandByObject(r[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pf),Ku.subVectors(this.max,Pf),Is.subVectors(e.a,Pf),Js.subVectors(e.b,Pf),Cs.subVectors(e.c,Pf),jr.subVectors(Js,Is),qr.subVectors(Cs,Js),rs.subVectors(Is,Cs);let t=[0,-jr.z,jr.y,0,-qr.z,qr.y,0,-rs.z,rs.y,jr.z,0,-jr.x,qr.z,0,-qr.x,rs.z,0,-rs.x,-jr.y,jr.x,0,-qr.y,qr.x,0,-rs.y,rs.x,0];return!Uc(t,Is,Js,Cs,Ku)||(t=[1,0,0,0,1,0,0,0,1],!Uc(t,Is,Js,Cs,Ku))?!1:(Eu.crossVectors(jr,qr),t=[Eu.x,Eu.y,Eu.z],Uc(t,Is,Js,Cs,Ku))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new j,new j,new j,new j,new j,new j,new j,new j],Rn=new j,Du=new Rt,Is=new j,Js=new j,Cs=new j,jr=new j,qr=new j,rs=new j,Pf=new j,Ku=new j,Eu=new j,ss=new j;function Uc(s,e,t,n,r){for(let i=0,f=s.length-3;i<=f;i+=3){ss.fromArray(s,i);let a=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),u=e.dot(ss),d=t.dot(ss),o=n.dot(ss);if(Math.max(-Math.max(u,d,o),Math.min(u,d,o))>a)return!1}return!0}var zr=Iz();function Iz(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),r=new Uint32Array(512);for(let u=0;u<256;++u){let d=u-127;d<-27?(n[u]=0,n[u|256]=32768,r[u]=24,r[u|256]=24):d<-14?(n[u]=1024>>-d-14,n[u|256]=1024>>-d-14|32768,r[u]=-d-1,r[u|256]=-d-1):d<=15?(n[u]=d+15<<10,n[u|256]=d+15<<10|32768,r[u]=13,r[u|256]=13):d<128?(n[u]=31744,n[u|256]=64512,r[u]=24,r[u|256]=24):(n[u]=31744,n[u|256]=64512,r[u]=13,r[u|256]=13)}let i=new Uint32Array(2048),f=new Uint32Array(64),a=new Uint32Array(64);for(let u=1;u<1024;++u){let d=u<<13,o=0;for(;(d&8388608)===0;)d<<=1,o-=8388608;d&=-8388609,o+=947912704,i[u]=d|o}for(let u=1024;u<2048;++u)i[u]=939524096+(u-1024<<13);for(let u=1;u<31;++u)f[u]=u<<23;f[31]=1199570944,f[32]=2147483648;for(let u=33;u<63;++u)f[u]=2147483648+(u-32<<23);f[63]=3347054592;for(let u=1;u<64;++u)u!==32&&(a[u]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:i,exponentTable:f,offsetTable:a}}function zn(s){Math.abs(s)>65504&&be("DataUtils.toHalfFloat(): Value out of range."),s=Fe(s,-65504,65504),zr.floatView[0]=s;let e=zr.uint32View[0],t=e>>23&511;return zr.baseTable[t]+((e&8388607)>>zr.shiftTable[t])}function Tf(s){let e=s>>10;return zr.uint32View[0]=zr.mantissaTable[zr.offsetTable[e]+(s&1023)]+zr.exponentTable[e],zr.floatView[0]}var Rd=class{static toHalfFloat(e){return zn(e)}static fromHalfFloat(e){return Tf(e)}},Mt=new j,Iu=new ne,Jz=0,Pt=class extends pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jz++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=$t,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Iu.fromBufferAttribute(this,t),Iu.applyMatrix3(e),this.setXY(t,Iu.x,Iu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zs(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_t(e,this.array)}},Sd=class extends Pt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ud=class extends Pt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Yd=class extends Pt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},wd=class extends Pt{constructor(e,t,n){super(new Int16Array(e),t,n)}},mi=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Gd=class extends Pt{constructor(e,t,n){super(new Int32Array(e),t,n)}},xi=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},kd=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Tf(this.array[e*this.itemSize]);return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=zn(t),this}getY(e){let t=Tf(this.array[e*this.itemSize+1]);return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=zn(t),this}getZ(e){let t=Tf(this.array[e*this.itemSize+2]);return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=zn(t),this}getW(e){let t=Tf(this.array[e*this.itemSize+3]);return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=zn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=zn(t),this.array[e+1]=zn(n),this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.array[e+0]=zn(t),this.array[e+1]=zn(n),this.array[e+2]=zn(r),this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),i=_t(i,this.array)),this.array[e+0]=zn(t),this.array[e+1]=zn(n),this.array[e+2]=zn(r),this.array[e+3]=zn(i),this}},Ae=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cz=new Rt,pf=new j,Yc=new j,Lt=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cz.setFromPoints(e).getCenter(n);let r=0;for(let i=0,f=e.length;i<f;i++)r=Math.max(r,n.distanceToSquared(e[i]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pf.subVectors(e,this.center);let t=pf.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(pf,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pf.copy(e.center).add(Yc)),this.expandByPoint(pf.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qz=0,Vn=new ge,wc=new dt,Qs=new j,Xn=new Rt,hf=new Rt,Gt=new j,Ee=class s extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qz++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xz(e)?xi:mi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let i=new Ke().getNormalMatrix(e);n.applyNormalMatrix(i),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,i=e.length;r<i;r++){let f=e[r];n.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let i=e[r];t.setXYZ(r,i.x,i.y,i.z||0)}e.length>t.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let i=t[n];Xn.setFromBufferAttribute(i),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let i=0,f=t.length;i<f;i++){let a=t[i];hf.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(Xn.min,hf.min),Xn.expandByPoint(Gt),Gt.addVectors(Xn.max,hf.max),Xn.expandByPoint(Gt)):(Xn.expandByPoint(hf.min),Xn.expandByPoint(hf.max))}Xn.getCenter(n);let r=0;for(let i=0,f=e.count;i<f;i++)Gt.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(Gt));if(t)for(let i=0,f=t.length;i<f;i++){let a=t[i],u=this.morphTargetsRelative;for(let d=0,o=a.count;d<o;d++)Gt.fromBufferAttribute(a,d),u&&(Qs.fromBufferAttribute(e,d),Gt.add(Qs)),r=Math.max(r,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,i=t.uv,f=this.getAttribute("tangent");(f===void 0||f.count!==n.count)&&(f=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",f));let a=[],u=[],d=new Uint8Array(n.count);for(let q=0;q<n.count;q++)a[q]=new j,u[q]=new j;let o=new j,c=new j,v=new j,l=new ne,z=new ne,h=new ne,P=new j,p=new j;function x(q,A,H){d[q]=d[A]=d[H]=1,o.fromBufferAttribute(n,q),c.fromBufferAttribute(n,A),v.fromBufferAttribute(n,H),l.fromBufferAttribute(i,q),z.fromBufferAttribute(i,A),h.fromBufferAttribute(i,H),c.sub(o),v.sub(o),z.sub(l),h.sub(l);let R=1/(z.x*h.y-h.x*z.y);isFinite(R)&&(P.copy(c).multiplyScalar(h.y).addScaledVector(v,-z.y).multiplyScalar(R),p.copy(v).multiplyScalar(z.x).addScaledVector(c,-h.x).multiplyScalar(R),a[q].add(P),a[A].add(P),a[H].add(P),u[q].add(p),u[A].add(p),u[H].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let q=0,A=b.length;q<A;++q){let H=b[q],R=H.start,g=H.count;for(let M=R,U=R+g;M<U;M+=3)x(e.getX(M+0),e.getX(M+1),e.getX(M+2))}let X=new j,Z=new j,T=new j,m=new j;function y(q){T.fromBufferAttribute(r,q),m.copy(T);let A=a[q];X.copy(A),X.sub(T.multiplyScalar(T.dot(A))).normalize(),Z.crossVectors(m,A);let R=Z.dot(u[q])<0?-1:1;f.setXYZW(q,X.x,X.y,X.z,R)}for(let q=0,A=n.count;q<A;++q)d[q]&&y(q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let v=0,l=n.count;v<l;v++)n.setXYZ(v,0,0,0);let r=new j,i=new j,f=new j,a=new j,u=new j,d=new j,o=new j,c=new j;if(e)for(let v=0,l=e.count;v<l;v+=3){let z=e.getX(v+0),h=e.getX(v+1),P=e.getX(v+2);r.fromBufferAttribute(t,z),i.fromBufferAttribute(t,h),f.fromBufferAttribute(t,P),o.subVectors(f,i),c.subVectors(r,i),o.cross(c),a.fromBufferAttribute(n,z),u.fromBufferAttribute(n,h),d.fromBufferAttribute(n,P),a.add(o),u.add(o),d.add(o),n.setXYZ(z,a.x,a.y,a.z),n.setXYZ(h,u.x,u.y,u.z),n.setXYZ(P,d.x,d.y,d.z)}else for(let v=0,l=t.count;v<l;v+=3)r.fromBufferAttribute(t,v+0),i.fromBufferAttribute(t,v+1),f.fromBufferAttribute(t,v+2),o.subVectors(f,i),c.subVectors(r,i),o.cross(c),n.setXYZ(v+0,o.x,o.y,o.z),n.setXYZ(v+1,o.x,o.y,o.z),n.setXYZ(v+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,u){let d=a.array,o=a.itemSize,c=a.normalized,v=new d.constructor(u.length*o),l=0,z=0;for(let h=0,P=u.length;h<P;h++){a.isInterleavedBufferAttribute?l=u[h]*a.data.stride+a.offset:l=u[h]*o;for(let p=0;p<o;p++)v[z++]=d[l++]}return new Pt(v,o,c)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,r=this.attributes;for(let a in r){let u=r[a],d=e(u,n);t.setAttribute(a,d)}let i=this.morphAttributes;for(let a in i){let u=[],d=i[a];for(let o=0,c=d.length;o<c;o++){let v=d[o],l=e(v,n);u.push(l)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;let f=this.groups;for(let a=0,u=f.length;a<u;a++){let d=f[a];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},i=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],o=[];for(let c=0,v=d.length;c<v;c++){let l=d[c];o.push(l.toJSON(e.data))}o.length>0&&(r[u]=o,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let o=r[d];this.setAttribute(d,o.clone(t))}let i=e.morphAttributes;for(let d in i){let o=[],c=i[d];for(let v=0,l=c.length;v<l;v++)o.push(c[v].clone(t));this.morphAttributes[d]=o}this.morphTargetsRelative=e.morphTargetsRelative;let f=e.groups;for(let d=0,o=f.length;d<o;d++){let c=f[d];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=s3(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=s3(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function s3(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var rn=new j,Ur=class s{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(e){if(e===void 0){pi("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[r+i])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pi("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[r+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zs(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_t(e,this.data.array)}},Gc=new j,Bz=new j,_z=new Ke,Tn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gc.subVectors(n,t).cross(Bz.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Gc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let f=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(f<0||f>1)?null:t.copy(e.start).addScaledVector(r,f)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_z.getNormalMatrix(e),r=this.coplanarPoint(Gc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$z=0,Nt=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$z++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Rs,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=Do,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wf,this.stencilZFail=Wf,this.stencilZPass=Wf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(i){let f=[];for(let a in i){let u=i[a];delete u.metadata,f.push(u)}return f}if(t){let i=r(e.textures),f=r(e.images);i.length>0&&(n.textures=i),f.length>0&&(n.images=f)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let i=0;i!==r;++i)n[i]=t[i].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xi=class extends Nt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs,mf=new j,_s=new j,$s=new j,ei=new ne,xf=new ne,f7=new ge,Ju=new j,Xf=new j,Cu=new j,i3=new ne,kc=new ne,f3=new ne,gf=class extends dt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Ee;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Os(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Ur(n,3,0,!1)),Bs.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),f7.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-$s.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let f=this.center;Qu(Ju.set(-.5,-.5,0),$s,f,_s,r,i),Qu(Xf.set(.5,-.5,0),$s,f,_s,r,i),Qu(Cu.set(.5,.5,0),$s,f,_s,r,i),i3.set(0,0),kc.set(1,0),f3.set(1,1);let a=e.ray.intersectTriangle(Ju,Xf,Cu,!1,mf);if(a===null&&(Qu(Xf.set(-.5,.5,0),$s,f,_s,r,i),kc.set(0,1),a=e.ray.intersectTriangle(Ju,Cu,Xf,!1,mf),a===null))return;let u=e.ray.origin.distanceTo(mf);u<e.near||u>e.far||t.push({distance:u,point:mf.clone(),uv:Un.getInterpolation(mf,Ju,Xf,Cu,i3,kc,f3,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qu(s,e,t,n,r,i){ei.subVectors(s,t).addScalar(.5).multiply(n),r!==void 0?(xf.x=i*ei.x-r*ei.y,xf.y=r*ei.x+i*ei.y):xf.copy(ei),s.copy(e),s.x+=xf.x,s.y+=xf.y,s.applyMatrix4(f7)}var Bu=new j,a3=new j,Df=class extends dt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let i=t[n];this.addLevel(i.object.clone(),i.distance,i.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i;for(i=0;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let r=t.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let i=t[n].distance;if(t[n].object.visible&&(i-=i*t[n].hysteresis),e<i)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Bu.setFromMatrixPosition(this.matrixWorld);let r=e.ray.origin.distanceTo(Bu);this.getObjectForDistance(r).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Bu.setFromMatrixPosition(e.matrixWorld),a3.setFromMatrixPosition(this.matrixWorld);let n=Bu.distanceTo(a3)/e.zoom;t[0].object.visible=!0;let r,i;for(r=1,i=t.length;r<i;r++){let f=t[r].distance;if(t[r].object.visible&&(f-=f*t[r].hysteresis),n>=f)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let r=0,i=n.length;r<i;r++){let f=n[r];t.object.levels.push({object:f.object.uuid,distance:f.distance,hysteresis:f.hysteresis})}return t}},vr=new j,Fc=new j,_u=new j,$u=new j,hr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fc.copy(e).add(t).multiplyScalar(.5),_u.copy(t).sub(e).normalize(),$u.copy(this.origin).sub(Fc);let i=e.distanceTo(t)*.5,f=-this.direction.dot(_u),a=$u.dot(this.direction),u=-$u.dot(_u),d=$u.lengthSq(),o=Math.abs(1-f*f),c,v,l,z;if(o>0)if(c=f*u-a,v=f*a-u,z=i*o,c>=0)if(v>=-z)if(v<=z){let h=1/o;c*=h,v*=h,l=c*(c+f*v+2*a)+v*(f*c+v+2*u)+d}else v=i,c=Math.max(0,-(f*v+a)),l=-c*c+v*(v+2*u)+d;else v=-i,c=Math.max(0,-(f*v+a)),l=-c*c+v*(v+2*u)+d;else v<=-z?(c=Math.max(0,-(-f*i+a)),v=c>0?-i:Math.min(Math.max(-i,-u),i),l=-c*c+v*(v+2*u)+d):v<=z?(c=0,v=Math.min(Math.max(-i,-u),i),l=v*(v+2*u)+d):(c=Math.max(0,-(f*i+a)),v=c>0?i:Math.min(Math.max(-i,-u),i),l=-c*c+v*(v+2*u)+d);else v=f>0?-i:i,c=Math.max(0,-(f*v+a)),l=-c*c+v*(v+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Fc).addScaledVector(_u,v),l}intersectSphere(e,t){if(e.radius<0)return null;vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),r=vr.dot(vr)-n*n,i=e.radius*e.radius;if(r>i)return null;let f=Math.sqrt(i-r),a=n-f,u=n+f;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,f,a,u,d=1/this.direction.x,o=1/this.direction.y,c=1/this.direction.z,v=this.origin;return d>=0?(n=(e.min.x-v.x)*d,r=(e.max.x-v.x)*d):(n=(e.max.x-v.x)*d,r=(e.min.x-v.x)*d),o>=0?(i=(e.min.y-v.y)*o,f=(e.max.y-v.y)*o):(i=(e.max.y-v.y)*o,f=(e.min.y-v.y)*o),n>f||i>r||((i>n||isNaN(n))&&(n=i),(f<r||isNaN(r))&&(r=f),c>=0?(a=(e.min.z-v.z)*c,u=(e.max.z-v.z)*c):(a=(e.max.z-v.z)*c,u=(e.min.z-v.z)*c),n>u||a>r)||((a>n||n!==n)&&(n=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,i){let f=this.origin,a=this.direction,u=a.x,d=a.y,o=a.z,c=e.x-f.x,v=e.y-f.y,l=e.z-f.z,z=t.x-f.x,h=t.y-f.y,P=t.z-f.z,p=n.x-f.x,x=n.y-f.y,b=n.z-f.z,X=Math.abs(u),Z=Math.abs(d),T=Math.abs(o),m,y,q,A,H,R,g,M,U,F,k,se;if(X>=Z&&X>=T?(q=u,R=c,U=z,se=p,u>=0?(m=d,y=o,A=v,H=l,g=h,M=P,F=x,k=b):(m=o,y=d,A=l,H=v,g=P,M=h,F=b,k=x)):Z>=T?(q=d,R=v,U=h,se=x,d>=0?(m=o,y=u,A=l,H=c,g=P,M=z,F=b,k=p):(m=u,y=o,A=c,H=l,g=z,M=P,F=p,k=b)):(q=o,R=l,U=P,se=b,o>=0?(m=u,y=d,A=c,H=v,g=z,M=h,F=p,k=x):(m=d,y=u,A=v,H=c,g=h,M=z,F=x,k=p)),q===0)return null;let K=m/q,B=y/q,te=1/q,We=A-K*R,Ye=H-B*R,J=g-K*U,D=M-B*U,re=F-K*se,fe=k-B*se,ue=re*D-fe*J,Re=We*fe-Ye*re,ft=J*Ye-D*We;if(r){if(ue<0||Re<0||ft<0)return null}else if((ue<0||Re<0||ft<0)&&(ue>0||Re>0||ft>0))return null;let we=ue+Re+ft;if(we===0)return null;let Je=te*(ue*R+Re*U+ft*se);return(we>0?Je<0:Je>0)?null:this.at(Je/we,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Nt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ii,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},u3=new ge,is=new hr,ed=new Lt,d3=new j,td=new j,nd=new j,rd=new j,gc=new j,sd=new j,o3=new j,id=new j,Xt=class extends dt{constructor(e=new Ee,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,f=r.length;i<f;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,f=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(i&&a){sd.set(0,0,0);for(let u=0,d=i.length;u<d;u++){let o=a[u],c=i[u];o!==0&&(gc.fromBufferAttribute(c,e),f?sd.addScaledVector(gc,o):sd.addScaledVector(gc.sub(t),o))}t.add(sd)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ed.copy(n.boundingSphere),ed.applyMatrix4(i),is.copy(e.ray).recast(e.near),!(ed.containsPoint(is.origin)===!1&&(is.intersectSphere(ed,d3)===null||is.origin.distanceToSquared(d3)>(e.far-e.near)**2))&&(u3.copy(i).invert(),is.copy(e.ray).applyMatrix4(u3),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,f=this.material,a=i.index,u=i.attributes.position,d=i.attributes.uv,o=i.attributes.uv1,c=i.attributes.normal,v=i.groups,l=i.drawRange;if(a!==null)if(Array.isArray(f))for(let z=0,h=v.length;z<h;z++){let P=v[z],p=f[P.materialIndex],x=Math.max(P.start,l.start),b=Math.min(a.count,Math.min(P.start+P.count,l.start+l.count));for(let X=x,Z=b;X<Z;X+=3){let T=a.getX(X),m=a.getX(X+1),y=a.getX(X+2);r=fd(this,p,e,n,d,o,c,T,m,y),r&&(r.faceIndex=Math.floor(X/3),r.face.materialIndex=P.materialIndex,t.push(r))}}else{let z=Math.max(0,l.start),h=Math.min(a.count,l.start+l.count);for(let P=z,p=h;P<p;P+=3){let x=a.getX(P),b=a.getX(P+1),X=a.getX(P+2);r=fd(this,f,e,n,d,o,c,x,b,X),r&&(r.faceIndex=Math.floor(P/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(f))for(let z=0,h=v.length;z<h;z++){let P=v[z],p=f[P.materialIndex],x=Math.max(P.start,l.start),b=Math.min(u.count,Math.min(P.start+P.count,l.start+l.count));for(let X=x,Z=b;X<Z;X+=3){let T=X,m=X+1,y=X+2;r=fd(this,p,e,n,d,o,c,T,m,y),r&&(r.faceIndex=Math.floor(X/3),r.face.materialIndex=P.materialIndex,t.push(r))}}else{let z=Math.max(0,l.start),h=Math.min(u.count,l.start+l.count);for(let P=z,p=h;P<p;P+=3){let x=P,b=P+1,X=P+2;r=fd(this,f,e,n,d,o,c,x,b,X),r&&(r.faceIndex=Math.floor(P/3),t.push(r))}}}};function eP(s,e,t,n,r,i,f,a){let u;if(e.side===gt?u=n.intersectTriangle(f,i,r,!0,a):u=n.intersectTriangle(r,i,f,e.side===Or,a),u===null)return null;id.copy(a),id.applyMatrix4(s.matrixWorld);let d=t.ray.origin.distanceTo(id);return d<t.near||d>t.far?null:{distance:d,point:id.clone(),object:s}}function fd(s,e,t,n,r,i,f,a,u,d){s.getVertexPosition(a,td),s.getVertexPosition(u,nd),s.getVertexPosition(d,rd);let o=eP(s,e,t,n,td,nd,rd,o3);if(o){let c=new j;Un.getBarycoord(o3,td,nd,rd,c),r&&(o.uv=Un.getInterpolatedAttribute(r,a,u,d,c,new ne)),i&&(o.uv1=Un.getInterpolatedAttribute(i,a,u,d,c,new ne)),f&&(o.normal=Un.getInterpolatedAttribute(f,a,u,d,c,new j),o.normal.dot(n.direction)>0&&o.normal.multiplyScalar(-1));let v={a,b:u,c:d,normal:new j,materialIndex:0};Un.getNormal(td,nd,rd,v.normal),o.face=v,o.barycoord=c}return o}var bf=new lt,c3=new lt,v3=new lt,tP=new lt,l3=new ge,ad=new j,Dc=new Lt,z3=new ge,Kc=new hr,Kf=class extends Xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qd,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ad),this.boundingBox.expandByPoint(ad)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ad),this.boundingSphere.expandByPoint(ad)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dc.copy(this.boundingSphere),Dc.applyMatrix4(r),e.ray.intersectsSphere(Dc)!==!1&&(z3.copy(r).invert(),Kc.copy(e.ray).applyMatrix4(z3),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let i=1/e.manhattanLength();i!==1/0?e.multiplyScalar(i):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gv?this.bindMatrixInverse.copy(this.bindMatrix).invert():be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;c3.fromBufferAttribute(r.attributes.skinIndex,e),v3.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(bf.copy(t),t.set(0,0,0,0)):(bf.set(t.x,t.y,t.z,1),t.set(0,0,0)),bf.applyMatrix4(this.bindMatrix);for(let i=0;i<4;i++){let f=v3.getComponent(i);if(f!==0){let a=c3.getComponent(i);l3.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tP.copy(bf).applyMatrix4(l3),f)}}return t.isVector4&&(t.w=bf.w),t.applyMatrix4(this.bindMatrixInverse)}},bi=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends At{constructor(e=null,t=1,n=1,r,i,f,a,u,d=Zt,o=Zt,c,v){super(null,f,a,u,d,o,r,i,c,v),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},P3=new ge,nP=new ge,Ef=class s{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let i=0,f=e.length;i<f;i++){let a=e[i]?e[i].matrixWorld:nP;P3.multiplyMatrices(a,t[i]),P3.toArray(n,i*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new an(t,e,e,un,$t);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let i=e.bones[n],f=t[i];f===void 0&&(be("Skeleton: No bone found with UUID:",i),f=new bi),this.bones.push(f),this.boneInverses.push(new ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let f=t[r];e.bones.push(f.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},mr=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ti=new ge,p3=new ge,ud=[],h3=new Rt,rP=new ge,yf=new Xt,Of=new Lt,If=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,rP)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ti),h3.copy(e.boundingBox).applyMatrix4(ti),this.boundingBox.union(h3)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ti),Of.copy(e.boundingSphere).applyMatrix4(ti),this.boundingSphere.union(Of)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=n.length+1,f=e*i+1;for(let a=0;a<n.length;a++)n[a]=r[f+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yf.geometry=this.geometry,yf.material=this.material,yf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Of.copy(this.boundingSphere),Of.applyMatrix4(n),e.ray.intersectsSphere(Of)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ti),p3.multiplyMatrices(n,ti),yf.matrixWorld=p3,yf.raycast(e,ud);for(let f=0,a=ud.length;f<a;f++){let u=ud[f];u.instanceId=i,u.object=this,t.push(u)}ud.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(r*this.count),r,this.count,Ba,$t));let i=this.morphTexture.source.data.data,f=0;for(let d=0;d<n.length;d++)f+=n[d];let a=this.geometry.morphTargetsRelative?1:1-f,u=r*e;return i[u]=a,i.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new Lt,sP=new ne(.5,.5),dd=new j,Bn=class{constructor(e=new Tn,t=new Tn,n=new Tn,r=new Tn,i=new Tn,f=new Tn){this.planes=[e,t,n,r,i,f]}set(e,t,n,r,i,f){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(i),a[5].copy(f),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,i=e.elements,f=i[0],a=i[1],u=i[2],d=i[3],o=i[4],c=i[5],v=i[6],l=i[7],z=i[8],h=i[9],P=i[10],p=i[11],x=i[12],b=i[13],X=i[14],Z=i[15];if(r[0].setComponents(d-f,l-o,p-z,Z-x).normalize(),r[1].setComponents(d+f,l+o,p+z,Z+x).normalize(),r[2].setComponents(d+a,l+c,p+h,Z+b).normalize(),r[3].setComponents(d-a,l-c,p-h,Z-b).normalize(),n)r[4].setComponents(u,v,P,X).normalize(),r[5].setComponents(d-u,l-v,p-P,Z-X).normalize();else if(r[4].setComponents(d-u,l-v,p-P,Z-X).normalize(),t===Pn)r[5].setComponents(d+u,l+v,p+P,Z+X).normalize();else if(t===Rr)r[5].setComponents(u,v,P,X).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=sP.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dd.x=r.normal.x>0?e.max.x:e.min.x,dd.y=r.normal.y>0?e.max.y:e.min.y,dd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m3=new ge,yi=class s{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let i=t[r];m3.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),n[r]===void 0&&(n[r]=new Bn),n[r].setFromProjectionMatrix(m3,i.coordinateSystem,i.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Bn),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new s().copy(this)}};function Ec(s,e){return s-e}function iP(s,e){return s.z-e.z}function fP(s,e){return e.z-s.z}var av=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,f=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let a=i[this.index];f.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},ln=new ge,aP=new Te(1,1,1),uP=new Bn,dP=new yi,od=new Rt,as=new Lt,Ic=new j,x3=new j,X3=new j,oP=new j,Jc=new av,Bt=new Xt,cd=[];function cP(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let r=s.count;for(let i=0;i<r;i++)for(let f=0;f<n;f++)e.setComponent(i+t,f,s.getComponent(i,f))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Kn(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Jf=class extends Xt{constructor(e,t,n=t*2,r){super(new Ee,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new an(t,e,e,un,$t);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new an(t,e,e,Bi,On);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new an(t,e,e,un,$t);n.colorSpace=tt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let i in e.attributes){let f=e.getAttribute(i),{array:a,itemSize:u,normalized:d}=f,o=new a.constructor(n*u),c=new Pt(o,u,d);t.setAttribute(i,c)}if(e.getIndex()!==null){let i=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Pt(i,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let i=t[n].geometryIndex;this.getMatrixAt(n,ln),this.getBoundingBoxAt(i,od).applyMatrix4(ln),e.union(od)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let i=t[n].geometryIndex;this.getMatrixAt(n,ln),this.getBoundingSphereAt(i,as).applyMatrix4(ln),e.union(as)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ec),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let i=this._matricesTexture;ln.identity().toArray(i.image.data,r*16),i.needsUpdate=!0;let f=this._colorsTexture;return f&&(aP.toArray(f.image.data,r*4),f.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let f=e.getIndex();if(f!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?f.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ec),u=this._availableGeometryIds.shift(),i[u]=r):(u=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(u,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,u}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),f=t.getIndex(),a=this._geometryInfo[e];if(r&&f.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let u=a.vertexStart,d=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let o in n.attributes){let c=t.getAttribute(o),v=n.getAttribute(o);cP(c,v,u);let l=c.itemSize;for(let z=c.count,h=d;z<h;z++){let P=u+z;for(let p=0;p<l;p++)v.setComponent(P,p,0)}v.needsUpdate=!0,v.addUpdateRange(u*l,d*l)}if(r){let o=a.indexStart,c=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let v=0;v<f.count;v++)i.setX(o+v,u+f.getX(v));for(let v=f.count,l=c;v<l;v++)i.setX(o+v,u);i.needsUpdate=!0,i.addUpdateRange(o,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let r=0,i=n.length;r<i;r++)n[r].active&&n[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((f,a)=>a).sort((f,a)=>n[f].vertexStart-n[a].vertexStart),i=this.geometry;for(let f=0,a=n.length;f<a;f++){let u=r[f],d=n[u];if(d.active!==!1){if(i.index!==null){if(d.indexStart!==t){let{indexStart:o,vertexStart:c,reservedIndexCount:v}=d,l=i.index,z=l.array,h=e-c;for(let P=o;P<o+v;P++)z[P]=z[P]+h;l.array.copyWithin(t,o,o+v),l.addUpdateRange(t,v),l.needsUpdate=!0,d.indexStart=t}t+=d.reservedIndexCount}if(d.vertexStart!==e){let{vertexStart:o,reservedVertexCount:c}=d,v=i.attributes;for(let l in v){let z=v[l],{array:h,itemSize:P}=z;h.copyWithin(e*P,o*P,(o+c)*P),z.addUpdateRange(e*P,c*P),z.needsUpdate=!0}d.vertexStart=e}e+=d.reservedVertexCount,d.start=i.index?d.indexStart:d.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let i=new Rt,f=n.index,a=n.attributes.position;for(let u=r.start,d=r.start+r.count;u<d;u++){let o=u;f&&(o=f.getX(o)),i.expandByPoint(Ic.fromBufferAttribute(a,o))}r.boundingBox=i}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let i=new Lt;this.getBoundingBoxAt(e,od),od.getCenter(i.center);let f=n.index,a=n.attributes.position,u=0;for(let d=r.start,o=r.start+r.count;d<o;d++){let c=d;f&&(c=f.getX(c)),Ic.fromBufferAttribute(a,c),u=Math.max(u,i.center.distanceToSquared(Ic))}i.radius=Math.sqrt(u),r.boundingSphere=i}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Ec);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);Kn(this._multiDrawCounts,r),Kn(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let f=new Int32Array(e),a=new Int32Array(e),u=new Int32Array(e);Kn(this._mergedDrawCounts,f),Kn(this._mergedDrawStarts,a),Kn(this._mergedDrawInstanceCounts,u),this._mergedDrawCounts=f,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=u,this._maxInstanceCount=e;let d=this._indirectTexture,o=this._matricesTexture,c=this._colorsTexture;d.dispose(),this._initIndirectTexture(),Kn(d.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Kn(o.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Kn(c.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(u=>u.indexStart+u.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let i=this.geometry;i.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ee,this._initializeGeometry(i));let f=this.geometry;i.index&&Kn(i.index.array,f.index.array);for(let a in i.attributes)Kn(i.attributes[a].array,f.attributes[a].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,f=this.geometry;Bt.material=this.material,Bt.geometry.index=f.index,Bt.geometry.attributes=f.attributes,Bt.geometry.boundingBox===null&&(Bt.geometry.boundingBox=new Rt),Bt.geometry.boundingSphere===null&&(Bt.geometry.boundingSphere=new Lt);for(let a=0,u=n.length;a<u;a++){if(!n[a].visible||!n[a].active)continue;let d=n[a].geometryIndex,o=r[d];Bt.geometry.setDrawRange(o.start,o.count),this.getMatrixAt(a,Bt.matrixWorld).premultiply(i),this.getBoundingBoxAt(d,Bt.geometry.boundingBox),this.getBoundingSphereAt(d,Bt.geometry.boundingSphere),Bt.raycast(e,cd);for(let c=0,v=cd.length;c<v;c++){let l=cd[c];l.object=this,l.batchId=a,t.push(l)}cd.length=0}Bt.material=null,Bt.geometry.index=null,Bt.geometry.attributes={},Bt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,r="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let i=t.getIndex(),f=i===null?1:i.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,f=t.attributes.position.count>65535?4:2);let u=this._instanceInfo,d=this._multiDrawStarts,o=this._multiDrawCounts,c=this._mergedDrawStarts,v=this._mergedDrawCounts,l=this._mergedDrawInstanceCounts,z=this._geometryInfo,h=this.perObjectFrustumCulled,P=this._indirectTexture,p=P.image.data,x=e.isArrayCamera?dP:uP;h&&(e.isArrayCamera?x.setFromArrayCamera(e):(ln.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),x.setFromProjectionMatrix(ln,e.coordinateSystem,e.reversedDepth)));let b=0,X=0;if(this.sortObjects){ln.copy(this.matrixWorld).invert(),x3.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ln),X3.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(ln);for(let m=0,y=u.length;m<y;m++)if(u[m].visible&&u[m].active){let q=u[m].geometryIndex;this.getMatrixAt(m,ln),this.getBoundingSphereAt(q,as).applyMatrix4(ln);let A=!1;if(h&&(A=!x.intersectsSphere(as)),!A){let H=z[q],R=oP.subVectors(as.center,x3).dot(X3);Jc.push(H.start,H.count,R,m)}}let Z=Jc.list,T=this.customSort;T===null?Z.sort(n.transparent?fP:iP):T.call(this,Z,e);for(let m=0,y=Z.length;m<y;m++){let q=Z[m],A=q.start*f*a,H=q.count*a;r==="merged"?X>0&&c[X-1]===A&&v[X-1]===H?l[X-1]++:(c[X]=A,v[X]=H,l[X]=1,X++):(d[b]=A,o[b]=H),p[b]=q.index,b++}Jc.reset()}else for(let Z=0,T=u.length;Z<T;Z++)if(u[Z].visible&&u[Z].active){let m=u[Z].geometryIndex,y=!1;if(h&&(this.getMatrixAt(Z,ln),this.getBoundingSphereAt(m,as).applyMatrix4(ln),y=!x.intersectsSphere(as)),!y){let q=z[m],A=q.start*f*a,H=q.count*a;r==="merged"?X>0&&c[X-1]===A&&v[X-1]===H?l[X-1]++:(c[X]=A,v[X]=H,l[X]=1,X++):(d[b]=A,o[b]=H),p[b]=Z,b++}}P.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=X,this._multiDrawBytesPerElement=f,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,f){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,f)}},Ft=class extends Nt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fd=new j,gd=new j,b3=new ge,Vf=new hr,vd=new Lt,Cc=new j,y3=new j,wn=class extends dt{constructor(e=new Ee,t=new Ft){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,i=t.count;r<i;r++)Fd.fromBufferAttribute(t,r-1),gd.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Fd.distanceTo(gd);e.setAttribute("lineDistance",new Ae(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,f=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vd.copy(n.boundingSphere),vd.applyMatrix4(r),vd.radius+=i,e.ray.intersectsSphere(vd)===!1)return;b3.copy(r).invert(),Vf.copy(e.ray).applyMatrix4(b3);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,d=this.isLineSegments?2:1,o=n.index,v=n.attributes.position;if(o!==null){let l=Math.max(0,f.start),z=Math.min(o.count,f.start+f.count);for(let h=l,P=z-1;h<P;h+=d){let p=o.getX(h),x=o.getX(h+1),b=ld(this,e,Vf,u,p,x,h);b&&t.push(b)}if(this.isLineLoop){let h=o.getX(z-1),P=o.getX(l),p=ld(this,e,Vf,u,h,P,z-1);p&&t.push(p)}}else{let l=Math.max(0,f.start),z=Math.min(v.count,f.start+f.count);for(let h=l,P=z-1;h<P;h+=d){let p=ld(this,e,Vf,u,h,h+1,h);p&&t.push(p)}if(this.isLineLoop){let h=ld(this,e,Vf,u,z-1,l,z-1);h&&t.push(h)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,f=r.length;i<f;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function ld(s,e,t,n,r,i,f){let a=s.geometry.attributes.position;if(Fd.fromBufferAttribute(a,r),gd.fromBufferAttribute(a,i),t.distanceSqToSegment(Fd,gd,Cc,y3)>n)return;Cc.applyMatrix4(s.matrixWorld);let d=e.ray.origin.distanceTo(Cc);if(!(d<e.near||d>e.far))return{distance:d,point:y3.clone().applyMatrix4(s.matrixWorld),index:f,face:null,faceIndex:null,barycoord:null,object:s}}var O3=new j,V3=new j,yn=class extends wn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,i=t.count;r<i;r+=2)O3.fromBufferAttribute(t,r),V3.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+O3.distanceTo(V3);e.setAttribute("lineDistance",new Ae(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cf=class extends wn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends Nt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T3=new ge,uv=new hr,zd=new Lt,Pd=new j,Vs=class extends dt{constructor(e=new Ee,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,f=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zd.copy(n.boundingSphere),zd.applyMatrix4(r),zd.radius+=i,e.ray.intersectsSphere(zd)===!1)return;T3.copy(r).invert(),uv.copy(e.ray).applyMatrix4(T3);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,d=n.index,c=n.attributes.position;if(d!==null){let v=Math.max(0,f.start),l=Math.min(d.count,f.start+f.count);for(let z=v,h=l;z<h;z++){let P=d.getX(z);Pd.fromBufferAttribute(c,P),Z3(Pd,P,u,r,e,t,this)}}else{let v=Math.max(0,f.start),l=Math.min(c.count,f.start+f.count);for(let z=v,h=l;z<h;z++)Pd.fromBufferAttribute(c,z),Z3(Pd,z,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,f=r.length;i<f;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Z3(s,e,t,n,r,i,f){let a=uv.distanceSqToPoint(s);if(a<t){let u=new j;uv.closestPointToPoint(s,u),u.applyMatrix4(n);let d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;i.push({distance:d,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}var Qf=class extends At{constructor(e,t,n,r,i=bt,f=bt,a,u,d){super(e,t,n,r,i,f,a,u,d),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let o=this;function c(){o.needsUpdate=!0,o._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Dd=class extends Qf{constructor(e,t,n,r,i,f,a,u){super({},e,t,n,r,i,f,a,u),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Kd=class extends At{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Zt,this.minFilter=Zt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this}},Ts=class extends At{constructor(e=[],t,n,r,i,f,a,u,d,o,c,v){super(null,f,a,u,d,o,r,i,c,v),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ed=class extends Ts{constructor(e,t,n,r,i,f){super(e,t,n,i,f),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=fn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Id=class extends Ts{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,tr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},wr=class extends At{constructor(e=[],t=tr,n,r,i,f,a,u,d,o){super(e,t,n,r,i,f,a,u,d,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jd=class extends At{constructor(e,t,n,r,i,f,a,u,d){super(e,t,n,r,i,f,a,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cd=class extends At{constructor(e,t,n,r,i,f,a,u,d){super(e,t,n,r,i,f,a,u,d),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let o=e?e.parentNode:null;o!==null&&"requestPaint"in o&&(o.onpaint=()=>{this.needsUpdate=!0},o.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},_n=class extends At{constructor(e,t,n=On,r,i,f,a=Zt,u=Zt,d,o=Cn,c=1){if(o!==Cn&&o!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let v={width:e,height:t,depth:c};super(v,r,i,f,a,u,o,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oi=class extends _n{constructor(e,t=On,n=tr,r,i,f=Zt,a=Zt,u,d=Cn){let o={width:e,height:e,depth:1},c=[o,o,o,o,o,o];super(e,e,t,n,r,i,f,a,u,d),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vi=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gr=class s extends Ee{constructor(e=1,t=1,n=1,r=1,i=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:f};let a=this;r=Math.floor(r),i=Math.floor(i),f=Math.floor(f);let u=[],d=[],o=[],c=[],v=0,l=0;z("z","y","x",-1,-1,n,t,e,f,i,0),z("z","y","x",1,-1,n,t,-e,f,i,1),z("x","z","y",1,1,e,n,t,r,f,2),z("x","z","y",1,-1,e,n,-t,r,f,3),z("x","y","z",1,-1,e,t,n,r,i,4),z("x","y","z",-1,-1,e,t,-n,r,i,5),this.setIndex(u),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2));function z(h,P,p,x,b,X,Z,T,m,y,q){let A=X/m,H=Z/y,R=X/2,g=Z/2,M=T/2,U=m+1,F=y+1,k=0,se=0,K=new j;for(let B=0;B<F;B++){let te=B*H-g;for(let We=0;We<U;We++){let Ye=We*A-R;K[h]=Ye*x,K[P]=te*b,K[p]=M,d.push(K.x,K.y,K.z),K[h]=0,K[P]=0,K[p]=T>0?1:-1,o.push(K.x,K.y,K.z),c.push(We/m),c.push(1-B/y),k+=1}}for(let B=0;B<y;B++)for(let te=0;te<m;te++){let We=v+te+U*B,Ye=v+te+U*(B+1),J=v+(te+1)+U*(B+1),D=v+(te+1)+U*B;u.push(We,Ye,D),u.push(Ye,J,D),se+=6}a.addGroup(l,se,q),l+=se,v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Bf=class s extends Ee{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let f=[],a=[],u=[],d=[],o=t/2,c=Math.PI/2*e,v=t,l=2*c+v,z=n*2+i,h=r+1,P=new j,p=new j;for(let x=0;x<=z;x++){let b=0,X=0,Z=0,T=0;if(x<=n){let q=x/n,A=q*Math.PI/2;X=-o-e*Math.cos(A),Z=e*Math.sin(A),T=-e*Math.cos(A),b=q*c}else if(x<=n+i){let q=(x-n)/i;X=-o+q*t,Z=e,T=0,b=c+q*v}else{let q=(x-n-i)/n,A=q*Math.PI/2;X=o+e*Math.sin(A),Z=e*Math.cos(A),T=e*Math.sin(A),b=c+v+q*c}let m=Math.max(0,Math.min(1,b/l)),y=0;x===0?y=.5/r:x===z&&(y=-.5/r);for(let q=0;q<=r;q++){let A=q/r,H=A*Math.PI*2,R=Math.sin(H),g=Math.cos(H);p.x=-Z*g,p.y=X,p.z=Z*R,a.push(p.x,p.y,p.z),P.set(-Z*g,T,Z*R),P.normalize(),u.push(P.x,P.y,P.z),d.push(A+y,m)}if(x>0){let q=(x-1)*h;for(let A=0;A<r;A++){let H=q+A,R=q+A+1,g=x*h+A,M=x*h+A+1;f.push(H,R,g),f.push(R,M,g)}}}this.setIndex(f),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_f=class s extends Ee{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],f=[],a=[],u=[],d=new j,o=new ne;f.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let c=0,v=3;c<=t;c++,v+=3){let l=n+c/t*r;d.x=e*Math.cos(l),d.y=e*Math.sin(l),f.push(d.x,d.y,d.z),a.push(0,0,1),o.x=(f[v]/e+1)/2,o.y=(f[v+1]/e+1)/2,u.push(o.x,o.y)}for(let c=1;c<=t;c++)i.push(c,c+1,0);this.setIndex(i),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ti=class s extends Ee{constructor(e=1,t=1,n=1,r=32,i=1,f=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:f,thetaStart:a,thetaLength:u};let d=this;r=Math.floor(r),i=Math.floor(i);let o=[],c=[],v=[],l=[],z=0,h=[],P=n/2,p=0;x(),f===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(l,2));function x(){let X=new j,Z=new j,T=0,m=(t-e)/n;for(let y=0;y<=i;y++){let q=[],A=y/i,H=A*(t-e)+e;for(let R=0;R<=r;R++){let g=R/r,M=g*u+a,U=Math.sin(M),F=Math.cos(M);Z.x=H*U,Z.y=-A*n+P,Z.z=H*F,c.push(Z.x,Z.y,Z.z),X.set(U,m,F).normalize(),v.push(X.x,X.y,X.z),l.push(g,1-A),q.push(z++)}h.push(q)}for(let y=0;y<r;y++)for(let q=0;q<i;q++){let A=h[q][y],H=h[q+1][y],R=h[q+1][y+1],g=h[q][y+1];(e>0||q!==0)&&(o.push(A,H,g),T+=3),(t>0||q!==i-1)&&(o.push(H,R,g),T+=3)}d.addGroup(p,T,0),p+=T}function b(X){let Z=z,T=new ne,m=new j,y=0,q=X===!0?e:t,A=X===!0?1:-1;for(let R=1;R<=r;R++)c.push(0,P*A,0),v.push(0,A,0),l.push(.5,.5),z++;let H=z;for(let R=0;R<=r;R++){let M=R/r*u+a,U=Math.cos(M),F=Math.sin(M);m.x=q*F,m.y=P*A,m.z=q*U,c.push(m.x,m.y,m.z),v.push(0,A,0),T.x=U*.5+.5,T.y=F*.5*A+.5,l.push(T.x,T.y),z++}for(let R=0;R<r;R++){let g=Z+R,M=H+R;X===!0?o.push(M,M+1,g):o.push(M+1,M,g),y+=3}d.addGroup(p,y,X===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class s extends Ti{constructor(e=1,t=1,n=32,r=1,i=!1,f=0,a=Math.PI*2){super(0,e,t,n,r,i,f,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:f,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class s extends Ee{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],f=[];a(r),d(n),o(),this.setAttribute("position",new Ae(i,3)),this.setAttribute("normal",new Ae(i.slice(),3)),this.setAttribute("uv",new Ae(f,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new j,X=new j,Z=new j;for(let T=0;T<t.length;T+=3)l(t[T+0],b),l(t[T+1],X),l(t[T+2],Z),u(b,X,Z,x)}function u(x,b,X,Z){let T=Z+1,m=[];for(let y=0;y<=T;y++){m[y]=[];let q=x.clone().lerp(X,y/T),A=b.clone().lerp(X,y/T),H=T-y;for(let R=0;R<=H;R++)R===0&&y===T?m[y][R]=q:m[y][R]=q.clone().lerp(A,R/H)}for(let y=0;y<T;y++)for(let q=0;q<2*(T-y)-1;q++){let A=Math.floor(q/2);q%2===0?(v(m[y][A+1]),v(m[y+1][A]),v(m[y][A])):(v(m[y][A+1]),v(m[y+1][A+1]),v(m[y+1][A]))}}function d(x){let b=new j;for(let X=0;X<i.length;X+=3)b.x=i[X+0],b.y=i[X+1],b.z=i[X+2],b.normalize().multiplyScalar(x),i[X+0]=b.x,i[X+1]=b.y,i[X+2]=b.z}function o(){let x=new j;for(let b=0;b<i.length;b+=3){x.x=i[b+0],x.y=i[b+1],x.z=i[b+2];let X=P(x)/2/Math.PI+.5,Z=p(x)/Math.PI+.5;f.push(X,1-Z)}z(),c()}function c(){for(let x=0;x<f.length;x+=6){let b=f[x+0],X=f[x+2],Z=f[x+4],T=Math.max(b,X,Z),m=Math.min(b,X,Z);T>.9&&m<.1&&(b<.2&&(f[x+0]+=1),X<.2&&(f[x+2]+=1),Z<.2&&(f[x+4]+=1))}}function v(x){i.push(x.x,x.y,x.z)}function l(x,b){let X=x*3;b.x=e[X+0],b.y=e[X+1],b.z=e[X+2]}function z(){let x=new j,b=new j,X=new j,Z=new j,T=new ne,m=new ne,y=new ne;for(let q=0,A=0;q<i.length;q+=9,A+=6){x.set(i[q+0],i[q+1],i[q+2]),b.set(i[q+3],i[q+4],i[q+5]),X.set(i[q+6],i[q+7],i[q+8]),T.set(f[A+0],f[A+1]),m.set(f[A+2],f[A+3]),y.set(f[A+4],f[A+5]),Z.copy(x).add(b).add(X).divideScalar(3);let H=P(Z);h(T,A+0,x,H),h(m,A+2,b,H),h(y,A+4,X,H)}}function h(x,b,X,Z){Z<0&&x.x===1&&(f[b]=x.x-1),X.x===0&&X.z===0&&(f[b]=Z/2/Math.PI+.5)}function P(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},$f=class s extends xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],f=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(i,f,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},pd=new j,hd=new j,Qc=new j,md=new Un,ea=class extends Ee{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),i=Math.cos(Ps*t),f=e.getIndex(),a=e.getAttribute("position"),u=f?f.count:a.count,d=[0,0,0],o=["a","b","c"],c=new Array(3),v=new Map,l=[];for(let z=0;z<u;z+=3){f?(d[0]=f.getX(z),d[1]=f.getX(z+1),d[2]=f.getX(z+2)):(d[0]=z,d[1]=z+1,d[2]=z+2);let{a:h,b:P,c:p}=md;if(h.fromBufferAttribute(a,d[0]),P.fromBufferAttribute(a,d[1]),p.fromBufferAttribute(a,d[2]),md.getNormal(Qc),c[0]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,c[1]=`${Math.round(P.x*r)},${Math.round(P.y*r)},${Math.round(P.z*r)}`,c[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let x=0;x<3;x++){let b=(x+1)%3,X=c[x],Z=c[b],T=md[o[x]],m=md[o[b]],y=`${X}_${Z}`,q=`${Z}_${X}`,A=v.get(q);A?(Qc.dot(A.normal)<=i&&(l.push(T.x,T.y,T.z),l.push(m.x,m.y,m.z)),v.set(q,null)):v.has(y)||v.set(y,{index0:d[x],index1:d[b],normal:Qc.clone()})}}for(let z of v.values())if(z){let{index0:h,index1:P}=z;pd.fromBufferAttribute(a,h),hd.fromBufferAttribute(a,P),l.push(pd.x,pd.y,pd.z),l.push(hd.x,hd.y,hd.z)}this.setAttribute("position",new Ae(l,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let f=1;f<=e;f++)n=this.getPoint(f/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,f;t?f=t:f=e*n[i-1];let a=0,u=i-1,d;for(;a<=u;)if(r=Math.floor(a+(u-a)/2),d=n[r]-f,d<0)a=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===f)return r/(i-1);let o=n[r],v=n[r+1]-o,l=(f-o)/v;return(r+l)/(i-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let f=this.getPoint(r),a=this.getPoint(i),u=t||(f.isVector2?new ne:new j);return u.copy(a).sub(f).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,r=[],i=[],f=[],a=new j,u=new ge;for(let l=0;l<=e;l++){let z=l/e;r[l]=this.getTangentAt(z,new j)}i[0]=new j,f[0]=new j;let d=Number.MAX_VALUE,o=Math.abs(r[0].x),c=Math.abs(r[0].y),v=Math.abs(r[0].z);o<=d&&(d=o,n.set(1,0,0)),c<=d&&(d=c,n.set(0,1,0)),v<=d&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],a),f[0].crossVectors(r[0],i[0]);for(let l=1;l<=e;l++){if(i[l]=i[l-1].clone(),f[l]=f[l-1].clone(),a.crossVectors(r[l-1],r[l]),a.length()>Number.EPSILON){a.normalize();let z=Math.acos(Fe(r[l-1].dot(r[l]),-1,1));i[l].applyMatrix4(u.makeRotationAxis(a,z))}f[l].crossVectors(r[l],i[l])}if(t===!0){let l=Math.acos(Fe(i[0].dot(i[e]),-1,1));l/=e,r[0].dot(a.crossVectors(i[0],i[e]))>0&&(l=-l);for(let z=1;z<=e;z++)i[z].applyMatrix4(u.makeRotationAxis(r[z],l*z)),f[z].crossVectors(r[z],i[z])}return{tangents:r,normals:i,binormals:f}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends hn{constructor(e=0,t=0,n=1,r=1,i=0,f=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=f,this.aClockwise=a,this.aRotation=u}getPoint(e,t=new ne){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,f=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=r;for(;i>r;)i-=r;i<Number.EPSILON&&(f?i=0:i=r),this.aClockwise===!0&&!f&&(i===r?i=-r:i=i-r);let a=this.aStartAngle+e*i,u=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let o=Math.cos(this.aRotation),c=Math.sin(this.aRotation),v=u-this.aX,l=d-this.aY;u=v*o-l*c+this.aX,d=v*c+l*o+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ta=class extends Zs{constructor(e,t,n,r,i,f){super(e,t,n,n,r,i,f),this.isArcCurve=!0,this.type="ArcCurve"}};function sl(){let s=0,e=0,t=0,n=0;function r(i,f,a,u){s=i,e=a,t=-3*i+3*f-2*a-u,n=2*i-2*f+a+u}return{initCatmullRom:function(i,f,a,u,d){r(f,a,d*(a-i),d*(u-f))},initNonuniformCatmullRom:function(i,f,a,u,d,o,c){let v=(f-i)/d-(a-i)/(d+o)+(a-f)/o,l=(a-f)/o-(u-f)/(o+c)+(u-a)/c;v*=o,l*=o,r(f,a,v,l)},calc:function(i){let f=i*i,a=f*i;return s+e*i+t*f+n*a}}}var A3=new j,W3=new j,Bc=new sl,_c=new sl,$c=new sl,na=class extends hn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=t,r=this.points,i=r.length,f=(i-(this.closed?0:1))*e,a=Math.floor(f),u=f-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/i)+1)*i:u===0&&a===i-1&&(a=i-2,u=1);let d,o;this.closed||a>0?d=r[(a-1)%i]:(W3.subVectors(r[0],r[1]).add(r[0]),d=W3);let c=r[a%i],v=r[(a+1)%i];if(this.closed||a+2<i?o=r[(a+2)%i]:(A3.subVectors(r[i-1],r[i-2]).add(r[i-1]),o=A3),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,z=Math.pow(d.distanceToSquared(c),l),h=Math.pow(c.distanceToSquared(v),l),P=Math.pow(v.distanceToSquared(o),l);h<1e-4&&(h=1),z<1e-4&&(z=h),P<1e-4&&(P=h),Bc.initNonuniformCatmullRom(d.x,c.x,v.x,o.x,z,h,P),_c.initNonuniformCatmullRom(d.y,c.y,v.y,o.y,z,h,P),$c.initNonuniformCatmullRom(d.z,c.z,v.z,o.z,z,h,P)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(d.x,c.x,v.x,o.x,this.tension),_c.initCatmullRom(d.y,c.y,v.y,o.y,this.tension),$c.initCatmullRom(d.z,c.z,v.z,o.z,this.tension));return n.set(Bc.calc(u),_c.calc(u),$c.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function j3(s,e,t,n,r){let i=(n-e)*.5,f=(r-t)*.5,a=s*s,u=s*a;return(2*t-2*n+i+f)*u+(-3*t+3*n-2*i-f)*a+i*s+t}function vP(s,e){let t=1-s;return t*t*e}function lP(s,e){return 2*(1-s)*s*e}function zP(s,e){return s*s*e}function qf(s,e,t,n){return vP(s,e)+lP(s,t)+zP(s,n)}function PP(s,e){let t=1-s;return t*t*t*e}function pP(s,e){let t=1-s;return 3*t*t*s*e}function hP(s,e){return 3*(1-s)*s*s*e}function mP(s,e){return s*s*s*e}function Hf(s,e,t,n,r){return PP(s,e)+pP(s,t)+hP(s,n)+mP(s,r)}var Ai=class extends hn{constructor(e=new ne,t=new ne,n=new ne,r=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ne){let n=t,r=this.v0,i=this.v1,f=this.v2,a=this.v3;return n.set(Hf(e,r.x,i.x,f.x,a.x),Hf(e,r.y,i.y,f.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends hn{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=t,r=this.v0,i=this.v1,f=this.v2,a=this.v3;return n.set(Hf(e,r.x,i.x,f.x,a.x),Hf(e,r.y,i.y,f.y,a.y),Hf(e,r.z,i.z,f.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wi=class extends hn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends hn{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ji=class extends hn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,r=this.v0,i=this.v1,f=this.v2;return n.set(qf(e,r.x,i.x,f.x),qf(e,r.y,i.y,f.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qi=class extends hn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,r=this.v0,i=this.v1,f=this.v2;return n.set(qf(e,r.x,i.x,f.x),qf(e,r.y,i.y,f.y),qf(e,r.z,i.z,f.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hi=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,r=this.points,i=(r.length-1)*e,f=Math.floor(i),a=i-f,u=r[f===0?f:f-1],d=r[f],o=r[f>r.length-2?r.length-1:f+1],c=r[f>r.length-3?r.length-1:f+2];return n.set(j3(a,u.x,d.x,o.x,c.x),j3(a,u.y,d.y,o.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ne().fromArray(r))}return this}},Qd=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:na,CubicBezierCurve:Ai,CubicBezierCurve3:ra,EllipseCurve:Zs,LineCurve:Wi,LineCurve3:sa,QuadraticBezierCurve:ji,QuadraticBezierCurve3:qi,SplineCurve:Hi}),ia=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let f=r[i]-n,a=this.curves[i],u=a.getLength(),d=u===0?0:1-f/u;return a.getPointAt(d,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let f=i[r],a=f.isEllipseCurve?e*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?e*f.points.length:e,u=f.getPoints(a);for(let d=0;d<u.length;d++){let o=u[d];n&&n.equals(o)||(t.push(o),n=o)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Qd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},kr=class extends ia{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wi(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ji(this.currentPoint.clone(),new ne(e,t),new ne(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,f){let a=new Ai(this.currentPoint.clone(),new ne(e,t),new ne(n,r),new ne(i,f));return this.curves.push(a),this.currentPoint.set(i,f),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,f){let a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,r,i,f),this}absarc(e,t,n,r,i,f){return this.absellipse(e,t,n,n,r,i,f),this}ellipse(e,t,n,r,i,f,a,u){let d=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(e+d,t+o,n,r,i,f,a,u),this}absellipse(e,t,n,r,i,f,a,u){let d=new Zs(e,t,n,r,i,f,a,u);if(this.curves.length>0){let c=d.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(d);let o=d.getPoint(1);return this.currentPoint.copy(o),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fr=class extends kr{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new kr().fromJSON(r))}return this}};function xP(s,e,t=2){let n=e&&e.length,r=n?e[0]*t:s.length,i=a7(s,0,r,t,!0),f=[];if(!i||i.next===i.prev)return f;let a,u,d;if(n&&(i=VP(s,e,i,t)),s.length>80*t){a=s[0],u=s[1];let o=a,c=u;for(let v=t;v<r;v+=t){let l=s[v],z=s[v+1];l<a&&(a=l),z<u&&(u=z),l>o&&(o=l),z>c&&(c=z)}d=Math.max(o-a,c-u),d=d!==0?32767/d:0}return fa(i,f,t,a,u,d,0),f}function a7(s,e,t,n,r){let i;if(r===RP(s,e,t,n)>0)for(let f=e;f<t;f+=n)i=q3(f/n|0,s[f],s[f+1],i);else for(let f=t-n;f>=e;f-=n)i=q3(f/n|0,s[f],s[f+1],i);return i&&Mi(i,i.next)&&(ua(i),i=i.next),i}function As(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Mi(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fa(s,e,t,n,r,i,f){if(!s)return;!f&&i&&jP(s,n,r,i);let a=s;for(;s.prev!==s.next;){let u=s.prev,d=s.next;if(i?bP(s,n,r,i):XP(s)){e.push(u.i,s.i,d.i),ua(s),s=d.next,a=d.next;continue}if(s=d,s===a){f?f===1?(s=yP(As(s),e),fa(s,e,t,n,r,i,2)):f===2&&OP(s,e,t,n,r,i):fa(As(s),e,t,n,r,i,1);break}}}function XP(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let r=e.x,i=t.x,f=n.x,a=e.y,u=t.y,d=n.y,o=Math.min(r,i,f),c=Math.min(a,u,d),v=Math.max(r,i,f),l=Math.max(a,u,d),z=n.next;for(;z!==e;){if(z.x>=o&&z.x<=v&&z.y>=c&&z.y<=l&&Zf(r,a,i,u,f,d,z.x,z.y)&&Ot(z.prev,z,z.next)>=0)return!1;z=z.next}return!0}function bP(s,e,t,n){let r=s.prev,i=s,f=s.next;if(Ot(r,i,f)>=0)return!1;let a=r.x,u=i.x,d=f.x,o=r.y,c=i.y,v=f.y,l=Math.min(a,u,d),z=Math.min(o,c,v),h=Math.max(a,u,d),P=Math.max(o,c,v),p=dv(l,z,e,t,n),x=dv(h,P,e,t,n),b=s.prevZ,X=s.nextZ;for(;b&&b.z>=p&&X&&X.z<=x;){if(b.x>=l&&b.x<=h&&b.y>=z&&b.y<=P&&b!==r&&b!==f&&Zf(a,o,u,c,d,v,b.x,b.y)&&Ot(b.prev,b,b.next)>=0||(b=b.prevZ,X.x>=l&&X.x<=h&&X.y>=z&&X.y<=P&&X!==r&&X!==f&&Zf(a,o,u,c,d,v,X.x,X.y)&&Ot(X.prev,X,X.next)>=0))return!1;X=X.nextZ}for(;b&&b.z>=p;){if(b.x>=l&&b.x<=h&&b.y>=z&&b.y<=P&&b!==r&&b!==f&&Zf(a,o,u,c,d,v,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;X&&X.z<=x;){if(X.x>=l&&X.x<=h&&X.y>=z&&X.y<=P&&X!==r&&X!==f&&Zf(a,o,u,c,d,v,X.x,X.y)&&Ot(X.prev,X,X.next)>=0)return!1;X=X.nextZ}return!0}function yP(s,e){let t=s;do{let n=t.prev,r=t.next.next;!Mi(n,r)&&d7(n,t,t.next,r)&&aa(n,r)&&aa(r,n)&&(e.push(n.i,t.i,r.i),ua(t),ua(t.next),t=s=r),t=t.next}while(t!==s);return As(t)}function OP(s,e,t,n,r,i){let f=s;do{let a=f.next.next;for(;a!==f.prev;){if(f.i!==a.i&&MP(f,a)){let u=o7(f,a);f=As(f,f.next),u=As(u,u.next),fa(f,e,t,n,r,i,0),fa(u,e,t,n,r,i,0);return}a=a.next}f=f.next}while(f!==s)}function VP(s,e,t,n){let r=[];for(let i=0,f=e.length;i<f;i++){let a=e[i]*n,u=i<f-1?e[i+1]*n:s.length,d=a7(s,a,u,n,!1);d===d.next&&(d.steiner=!0),r.push(HP(d))}r.sort(TP);for(let i=0;i<r.length;i++)t=ZP(r[i],t);return t}function TP(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function ZP(s,e){let t=AP(s,e);if(!t)return e;let n=o7(t,s);return As(n,n.next),As(t,t.next)}function AP(s,e){let t=e,n=s.x,r=s.y,i=-1/0,f;if(Mi(s,t))return t;do{if(Mi(s,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let c=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>i&&(i=c,f=t.x<t.next.x?t:t.next,c===n))return f}t=t.next}while(t!==e);if(!f)return null;let a=f,u=f.x,d=f.y,o=1/0;t=f;do{if(n>=t.x&&t.x>=u&&n!==t.x&&u7(r<d?n:i,r,u,d,r<d?i:n,r,t.x,t.y)){let c=Math.abs(r-t.y)/(n-t.x);aa(t,s)&&(c<o||c===o&&(t.x>f.x||t.x===f.x&&WP(f,t)))&&(f=t,o=c)}t=t.next}while(t!==a);return f}function WP(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function jP(s,e,t,n){let r=s;do r.z===0&&(r.z=dv(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,qP(r)}function qP(s){let e,t=1;do{let n=s,r;s=null;let i=null;for(e=0;n;){e++;let f=n,a=0;for(let d=0;d<t&&(a++,f=f.nextZ,!!f);d++);let u=t;for(;a>0||u>0&&f;)a!==0&&(u===0||!f||n.z<=f.z)?(r=n,n=n.nextZ,a--):(r=f,f=f.nextZ,u--),i?i.nextZ=r:s=r,r.prevZ=i,i=r;n=f}i.nextZ=null,t*=2}while(e>1);return s}function dv(s,e,t,n,r){return s=(s-t)*r|0,e=(e-n)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function HP(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function u7(s,e,t,n,r,i,f,a){return(r-f)*(e-a)>=(s-f)*(i-a)&&(s-f)*(n-a)>=(t-f)*(e-a)&&(t-f)*(i-a)>=(r-f)*(n-a)}function Zf(s,e,t,n,r,i,f,a){return!(s===f&&e===a)&&u7(s,e,t,n,r,i,f,a)}function MP(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!LP(s,e)&&(aa(s,e)&&aa(e,s)&&NP(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||Mi(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Mi(s,e){return s.x===e.x&&s.y===e.y}function d7(s,e,t,n){let r=Xd(Ot(s,e,t)),i=Xd(Ot(s,e,n)),f=Xd(Ot(t,n,s)),a=Xd(Ot(t,n,e));return!!(r!==i&&f!==a||r===0&&xd(s,t,e)||i===0&&xd(s,n,e)||f===0&&xd(t,s,n)||a===0&&xd(t,e,n))}function xd(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Xd(s){return s>0?1:s<0?-1:0}function LP(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&d7(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function aa(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function NP(s,e){let t=s,n=!1,r=(s.x+e.x)/2,i=(s.y+e.y)/2;do t.y>i!=t.next.y>i&&t.next.y!==t.y&&r<(t.next.x-t.x)*(i-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function o7(s,e){let t=ov(s.i,s.x,s.y),n=ov(e.i,e.x,e.y),r=s.next,i=e.prev;return s.next=e,e.prev=s,t.next=r,r.prev=t,n.next=t,t.prev=n,i.next=n,n.prev=i,n}function q3(s,e,t,n){let r=ov(s,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ua(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ov(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function RP(s,e,t,n){let r=0;for(let i=e,f=t-n;i<t;i+=n)r+=(s[f]-s[i])*(s[i+1]+s[f+1]),f=i;return r}var cv=class{static triangulate(e,t,n=2){return xP(e,t,n)}},Zn=class s{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],r=[],i=[];H3(e),M3(n,e);let f=e.length;t.forEach(H3);for(let u=0;u<t.length;u++)r.push(f),f+=t[u].length,M3(n,t[u]);let a=cv.triangulate(n,r);for(let u=0;u<a.length;u+=3)i.push(a.slice(u,u+3));return i}};function H3(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function M3(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var da=class s extends Ee{constructor(e=new Fr([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let a=0,u=e.length;a<u;a++){let d=e[a];f(d)}this.setAttribute("position",new Ae(r,3)),this.setAttribute("uv",new Ae(i,2)),this.computeVertexNormals();function f(a){let u=[],d=t.curveSegments!==void 0?t.curveSegments:12,o=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,v=t.bevelEnabled!==void 0?t.bevelEnabled:!0,l=t.bevelThickness!==void 0?t.bevelThickness:.2,z=t.bevelSize!==void 0?t.bevelSize:l-.1,h=t.bevelOffset!==void 0?t.bevelOffset:0,P=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:SP,b,X=!1,Z,T,m,y;if(p){b=p.getSpacedPoints(o),X=!0,v=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;Z=p.computeFrenetFrames(o,ee),T=new j,m=new j,y=new j}v||(P=0,l=0,z=0,h=0);let q=a.extractPoints(d),A=q.shape,H=q.holes;if(!Zn.isClockWise(A)){A=A.reverse();for(let ee=0,ze=H.length;ee<ze;ee++){let ce=H[ee];Zn.isClockWise(ce)&&(H[ee]=ce.reverse())}}function g(ee){let ce=10000000000000001e-36,je=ee[0];for(let ye=1;ye<=ee.length;ye++){let Qe=ye%ee.length,Se=ee[Qe],nt=Se.x-je.x,rt=Se.y-je.y,ut=nt*nt+rt*rt,S=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(je.x),Math.abs(je.y)),qt=ce*S*S;if(ut<=qt){ee.splice(Qe,1),ye--;continue}je=Se}}g(A),H.forEach(g);let M=H.length,U=A;for(let ee=0;ee<M;ee++){let ze=H[ee];A=A.concat(ze)}function F(ee,ze,ce){return ze||Ne("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ze,ce)}let k=A.length;function se(ee,ze,ce){let je,ye,Qe,Se=ee.x-ze.x,nt=ee.y-ze.y,rt=ce.x-ee.x,ut=ce.y-ee.y,S=Se*Se+nt*nt,qt=Se*ut-nt*rt;if(Math.abs(qt)>Number.EPSILON){let et=Math.sqrt(S),pt=Math.sqrt(rt*rt+ut*ut),me=ze.x-nt/et,Vt=ze.y+Se/et,ke=ce.x-ut/pt,De=ce.y+rt/pt,W=((ke-me)*ut-(De-Vt)*rt)/(Se*ut-nt*rt);je=me+Se*W-ee.x,ye=Vt+nt*W-ee.y;let O=je*je+ye*ye;if(O<=2)return new ne(je,ye);Qe=Math.sqrt(O/2)}else{let et=!1;Se>Number.EPSILON?rt>Number.EPSILON&&(et=!0):Se<-Number.EPSILON?rt<-Number.EPSILON&&(et=!0):Math.sign(nt)===Math.sign(ut)&&(et=!0),et?(je=-nt,ye=Se,Qe=Math.sqrt(S)):(je=Se,ye=nt,Qe=Math.sqrt(S/2))}return new ne(je/Qe,ye/Qe)}let K=[];for(let ee=0,ze=U.length,ce=ze-1,je=ee+1;ee<ze;ee++,ce++,je++)ce===ze&&(ce=0),je===ze&&(je=0),K[ee]=se(U[ee],U[ce],U[je]);let B=[],te,We=K.concat();for(let ee=0,ze=M;ee<ze;ee++){let ce=H[ee];te=[];for(let je=0,ye=ce.length,Qe=ye-1,Se=je+1;je<ye;je++,Qe++,Se++)Qe===ye&&(Qe=0),Se===ye&&(Se=0),te[je]=se(ce[je],ce[Qe],ce[Se]);B.push(te),We=We.concat(te)}let Ye;if(P===0)Ye=Zn.triangulateShape(U,H);else{let ee=[],ze=[];for(let ce=0;ce<P;ce++){let je=ce/P,ye=l*Math.cos(je*Math.PI/2),Qe=z*Math.sin(je*Math.PI/2)+h;for(let Se=0,nt=U.length;Se<nt;Se++){let rt=F(U[Se],K[Se],Qe);Re(rt.x,rt.y,-ye),je===0&&ee.push(rt)}for(let Se=0,nt=M;Se<nt;Se++){let rt=H[Se];te=B[Se];let ut=[];for(let S=0,qt=rt.length;S<qt;S++){let et=F(rt[S],te[S],Qe);Re(et.x,et.y,-ye),je===0&&ut.push(et)}je===0&&ze.push(ut)}}Ye=Zn.triangulateShape(ee,ze)}let J=Ye.length,D=z+h;for(let ee=0;ee<k;ee++){let ze=v?F(A[ee],We[ee],D):A[ee];X?(m.copy(Z.normals[0]).multiplyScalar(ze.x),T.copy(Z.binormals[0]).multiplyScalar(ze.y),y.copy(b[0]).add(m).add(T),Re(y.x,y.y,y.z)):Re(ze.x,ze.y,0)}for(let ee=1;ee<=o;ee++)for(let ze=0;ze<k;ze++){let ce=v?F(A[ze],We[ze],D):A[ze];X?(m.copy(Z.normals[ee]).multiplyScalar(ce.x),T.copy(Z.binormals[ee]).multiplyScalar(ce.y),y.copy(b[ee]).add(m).add(T),Re(y.x,y.y,y.z)):Re(ce.x,ce.y,c/o*ee)}for(let ee=P-1;ee>=0;ee--){let ze=ee/P,ce=l*Math.cos(ze*Math.PI/2),je=z*Math.sin(ze*Math.PI/2)+h;for(let ye=0,Qe=U.length;ye<Qe;ye++){let Se=F(U[ye],K[ye],je);Re(Se.x,Se.y,c+ce)}for(let ye=0,Qe=H.length;ye<Qe;ye++){let Se=H[ye];te=B[ye];for(let nt=0,rt=Se.length;nt<rt;nt++){let ut=F(Se[nt],te[nt],je);X?Re(ut.x,ut.y+b[o-1].y,b[o-1].x+ce):Re(ut.x,ut.y,c+ce)}}}re(),fe();function re(){let ee=r.length/3;if(v){let ze=0,ce=k*ze;for(let je=0;je<J;je++){let ye=Ye[je];ft(ye[2]+ce,ye[1]+ce,ye[0]+ce)}ze=o+P*2,ce=k*ze;for(let je=0;je<J;je++){let ye=Ye[je];ft(ye[0]+ce,ye[1]+ce,ye[2]+ce)}}else{for(let ze=0;ze<J;ze++){let ce=Ye[ze];ft(ce[2],ce[1],ce[0])}for(let ze=0;ze<J;ze++){let ce=Ye[ze];ft(ce[0]+k*o,ce[1]+k*o,ce[2]+k*o)}}n.addGroup(ee,r.length/3-ee,0)}function fe(){let ee=r.length/3,ze=0;ue(U,ze),ze+=U.length;for(let ce=0,je=H.length;ce<je;ce++){let ye=H[ce];ue(ye,ze),ze+=ye.length}n.addGroup(ee,r.length/3-ee,1)}function ue(ee,ze){let ce=ee.length;for(;--ce>=0;){let je=ce,ye=ce-1;ye<0&&(ye=ee.length-1);for(let Qe=0,Se=o+P*2;Qe<Se;Qe++){let nt=k*Qe,rt=k*(Qe+1),ut=ze+je+nt,S=ze+ye+nt,qt=ze+ye+rt,et=ze+je+rt;we(ut,S,qt,et)}}}function Re(ee,ze,ce){u.push(ee),u.push(ze),u.push(ce)}function ft(ee,ze,ce){Je(ee),Je(ze),Je(ce);let je=r.length/3,ye=x.generateTopUV(n,r,je-3,je-2,je-1);Ce(ye[0]),Ce(ye[1]),Ce(ye[2])}function we(ee,ze,ce,je){Je(ee),Je(ze),Je(je),Je(ze),Je(ce),Je(je);let ye=r.length/3,Qe=x.generateSideWallUV(n,r,ye-6,ye-3,ye-2,ye-1);Ce(Qe[0]),Ce(Qe[1]),Ce(Qe[3]),Ce(Qe[1]),Ce(Qe[2]),Ce(Qe[3])}function Je(ee){r.push(u[ee*3+0]),r.push(u[ee*3+1]),r.push(u[ee*3+2])}function Ce(ee){i.push(ee.x),i.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return UP(t,n,e)}static fromJSON(e,t){let n=[];for(let i=0,f=e.shapes.length;i<f;i++){let a=t[e.shapes[i]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Qd[r.type]().fromJSON(r)),new s(n,e.options)}},SP={generateTopUV:function(s,e,t,n,r){let i=e[t*3],f=e[t*3+1],a=e[n*3],u=e[n*3+1],d=e[r*3],o=e[r*3+1];return[new ne(i,f),new ne(a,u),new ne(d,o)]},generateSideWallUV:function(s,e,t,n,r,i){let f=e[t*3],a=e[t*3+1],u=e[t*3+2],d=e[n*3],o=e[n*3+1],c=e[n*3+2],v=e[r*3],l=e[r*3+1],z=e[r*3+2],h=e[i*3],P=e[i*3+1],p=e[i*3+2];return Math.abs(a-o)<Math.abs(f-d)?[new ne(f,1-u),new ne(d,1-c),new ne(v,1-z),new ne(h,1-p)]:[new ne(a,1-u),new ne(o,1-c),new ne(l,1-z),new ne(P,1-p)]}};function UP(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,r=s.length;n<r;n++){let i=s[n];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oa=class s extends xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,i,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ca=class s extends Ee{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Fe(r,0,Math.PI*2);let i=[],f=[],a=[],u=[],d=[],o=1/t,c=new j,v=new ne,l=new j,z=new j,h=new j,P=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:P=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,l.x=p*1,l.y=-P,l.z=p*0,h.copy(l),l.normalize(),u.push(l.x,l.y,l.z);break;case e.length-1:h.normalize(),u.push(h.x,h.y,h.z);break;default:P=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,l.x=p*1,l.y=-P,l.z=p*0,z.copy(l),l.x+=h.x,l.y+=h.y,l.z+=h.z,l.normalize(),u.push(l.x,l.y,l.z),h.copy(z)}for(let x=0;x<=t;x++){let b=n+x*o*r,X=Math.sin(b),Z=Math.cos(b);for(let T=0;T<=e.length-1;T++){c.x=e[T].x*X,c.y=e[T].y,c.z=e[T].x*Z,f.push(c.x,c.y,c.z),v.x=x/t,v.y=T/(e.length-1),a.push(v.x,v.y);let m=u[3*T+0]*X,y=u[3*T+1],q=u[3*T+0]*Z;d.push(m,y,q)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let X=b+x*e.length,Z=X,T=X+e.length,m=X+e.length+1,y=X+1;i.push(Z,T,y),i.push(m,y,T)}this.setIndex(i),this.setAttribute("position",new Ae(f,3)),this.setAttribute("uv",new Ae(a,2)),this.setAttribute("normal",new Ae(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Li=class s extends xr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Xr=class s extends Ee{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,f=t/2,a=Math.floor(n),u=Math.floor(r),d=a+1,o=u+1,c=e/a,v=t/u,l=[],z=[],h=[],P=[];for(let p=0;p<o;p++){let x=p*v-f;for(let b=0;b<d;b++){let X=b*c-i;z.push(X,-x,0),h.push(0,0,1),P.push(b/a),P.push(1-p/u)}}for(let p=0;p<u;p++)for(let x=0;x<a;x++){let b=x+d*p,X=x+d*(p+1),Z=x+1+d*(p+1),T=x+1+d*p;l.push(b,X,T),l.push(X,Z,T)}this.setIndex(l),this.setAttribute("position",new Ae(z,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(P,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},va=class s extends Ee{constructor(e=.5,t=1,n=32,r=1,i=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:f},n=Math.max(3,n),r=Math.max(1,r);let a=[],u=[],d=[],o=[],c=e,v=(t-e)/r,l=new j,z=new ne;for(let h=0;h<=r;h++){for(let P=0;P<=n;P++){let p=i+P/n*f;l.x=c*Math.cos(p),l.y=c*Math.sin(p),u.push(l.x,l.y,l.z),d.push(0,0,1),z.x=(l.x/t+1)/2,z.y=(l.y/t+1)/2,o.push(z.x,z.y)}c+=v}for(let h=0;h<r;h++){let P=h*(n+1);for(let p=0;p<n;p++){let x=p+P,b=x,X=x+n+1,Z=x+n+2,T=x+1;a.push(b,X,T),a.push(X,Z,T)}}this.setIndex(a),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},la=class s extends Ee{constructor(e=new Fr([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],f=[],a=0,u=0;if(Array.isArray(e)===!1)d(e);else for(let o=0;o<e.length;o++)d(e[o]),this.addGroup(a,u,o),a+=u,u=0;this.setIndex(n),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(i,3)),this.setAttribute("uv",new Ae(f,2));function d(o){let c=r.length/3,v=o.extractPoints(t),l=v.shape,z=v.holes;Zn.isClockWise(l)===!1&&(l=l.reverse());for(let P=0,p=z.length;P<p;P++){let x=z[P];Zn.isClockWise(x)===!0&&(z[P]=x.reverse())}let h=Zn.triangulateShape(l,z);for(let P=0,p=z.length;P<p;P++){let x=z[P];l=l.concat(x)}for(let P=0,p=l.length;P<p;P++){let x=l[P];r.push(x.x,x.y,0),i.push(0,0,1),f.push(x.x,x.y)}for(let P=0,p=h.length;P<p;P++){let x=h[P],b=x[0]+c,X=x[1]+c,Z=x[2]+c;n.push(b,X,Z),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return YP(t,e)}static fromJSON(e,t){let n=[];for(let r=0,i=e.shapes.length;r<i;r++){let f=t[e.shapes[r]];n.push(f)}return new s(n,e.curveSegments)}};function YP(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let r=s[t];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e}var br=class s extends Ee{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,f=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:f,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(f+a,Math.PI),d=0,o=[],c=new j,v=new j,l=[],z=[],h=[],P=[];for(let p=0;p<=n;p++){let x=[],b=p/n,X=f+b*a,Z=e*Math.cos(X),T=Math.sqrt(e*e-Z*Z),m=0;p===0&&f===0?m=.5/t:p===n&&u===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let q=y/t,A=r+q*i;c.x=-T*Math.cos(A),c.y=Z,c.z=T*Math.sin(A),z.push(c.x,c.y,c.z),v.copy(c).normalize(),h.push(v.x,v.y,v.z),P.push(q+m,1-b),x.push(d++)}o.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let b=o[p][x+1],X=o[p][x],Z=o[p+1][x],T=o[p+1][x+1];(p!==0||f>0)&&l.push(b,X,T),(p!==n-1||u<Math.PI)&&l.push(X,Z,T)}this.setIndex(l),this.setAttribute("position",new Ae(z,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(P,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},za=class s extends xr{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Pa=class s extends Ee{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,f=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:f,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let u=[],d=[],o=[],c=[],v=new j,l=new j,z=new j;for(let h=0;h<=n;h++){let P=f+h/n*a;for(let p=0;p<=r;p++){let x=p/r*i;l.x=(e+t*Math.cos(P))*Math.cos(x),l.y=(e+t*Math.cos(P))*Math.sin(x),l.z=t*Math.sin(P),d.push(l.x,l.y,l.z),v.x=e*Math.cos(x),v.y=e*Math.sin(x),z.subVectors(l,v).normalize(),o.push(z.x,z.y,z.z),c.push(p/r),c.push(h/n)}}for(let h=1;h<=n;h++)for(let P=1;P<=r;P++){let p=(r+1)*h+P-1,x=(r+1)*(h-1)+P-1,b=(r+1)*(h-1)+P,X=(r+1)*h+P;u.push(p,x,X),u.push(x,b,X)}this.setIndex(u),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},pa=class s extends Ee{constructor(e=1,t=.4,n=64,r=8,i=2,f=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:f},n=Math.floor(n),r=Math.floor(r);let a=[],u=[],d=[],o=[],c=new j,v=new j,l=new j,z=new j,h=new j,P=new j,p=new j;for(let b=0;b<=n;++b){let X=b/n*i*Math.PI*2;x(X,i,f,e,l),x(X+.01,i,f,e,z),P.subVectors(z,l),p.addVectors(z,l),h.crossVectors(P,p),p.crossVectors(h,P),h.normalize(),p.normalize();for(let Z=0;Z<=r;++Z){let T=Z/r*Math.PI*2,m=-t*Math.cos(T),y=t*Math.sin(T);c.x=l.x+(m*p.x+y*h.x),c.y=l.y+(m*p.y+y*h.y),c.z=l.z+(m*p.z+y*h.z),u.push(c.x,c.y,c.z),v.subVectors(c,l).normalize(),d.push(v.x,v.y,v.z),o.push(b/n),o.push(Z/r)}}for(let b=1;b<=n;b++)for(let X=1;X<=r;X++){let Z=(r+1)*(b-1)+(X-1),T=(r+1)*b+(X-1),m=(r+1)*b+X,y=(r+1)*(b-1)+X;a.push(Z,T,y),a.push(T,m,y)}this.setIndex(a),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(o,2));function x(b,X,Z,T,m){let y=Math.cos(b),q=Math.sin(b),A=Z/X*b,H=Math.cos(A);m.x=T*(2+H)*.5*y,m.y=T*(2+H)*q*.5,m.z=T*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ha=class s extends Ee{constructor(e=new qi(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let f=e.computeFrenetFrames(t,i);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;let a=new j,u=new j,d=new ne,o=new j,c=[],v=[],l=[],z=[];h(),this.setIndex(z),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(l,2));function h(){for(let b=0;b<t;b++)P(b);P(i===!1?t:0),x(),p()}function P(b){o=e.getPointAt(b/t,o);let X=f.normals[b],Z=f.binormals[b];for(let T=0;T<=r;T++){let m=T/r*Math.PI*2,y=Math.sin(m),q=-Math.cos(m);u.x=q*X.x+y*Z.x,u.y=q*X.y+y*Z.y,u.z=q*X.z+y*Z.z,u.normalize(),v.push(u.x,u.y,u.z),a.x=o.x+n*u.x,a.y=o.y+n*u.y,a.z=o.z+n*u.z,c.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let X=1;X<=r;X++){let Z=(r+1)*(b-1)+(X-1),T=(r+1)*b+(X-1),m=(r+1)*b+X,y=(r+1)*(b-1)+X;z.push(Z,T,y),z.push(T,m,y)}}function x(){for(let b=0;b<=t;b++)for(let X=0;X<=r;X++)d.x=b/t,d.y=X/r,l.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Qd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ma=class extends Ee{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new j,i=new j;if(e.index!==null){let f=e.attributes.position,a=e.index,u=e.groups;u.length===0&&(u=[{start:0,count:a.count,materialIndex:0}]);for(let d=0,o=u.length;d<o;++d){let c=u[d],v=c.start,l=c.count;for(let z=v,h=v+l;z<h;z+=3)for(let P=0;P<3;P++){let p=a.getX(z+P),x=a.getX(z+(P+1)%3);r.fromBufferAttribute(f,p),i.fromBufferAttribute(f,x),L3(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let f=e.attributes.position;for(let a=0,u=f.count/3;a<u;a++)for(let d=0;d<3;d++){let o=3*a+d,c=3*a+(d+1)%3;r.fromBufferAttribute(f,o),i.fromBufferAttribute(f,c),L3(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function L3(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}var N3=Object.freeze({__proto__:null,BoxGeometry:Gr,CapsuleGeometry:Bf,CircleGeometry:_f,ConeGeometry:Zi,CylinderGeometry:Ti,DodecahedronGeometry:$f,EdgesGeometry:ea,ExtrudeGeometry:da,IcosahedronGeometry:oa,LatheGeometry:ca,OctahedronGeometry:Li,PlaneGeometry:Xr,PolyhedronGeometry:xr,RingGeometry:va,ShapeGeometry:la,SphereGeometry:br,TetrahedronGeometry:za,TorusGeometry:Pa,TorusKnotGeometry:pa,TubeGeometry:ha,WireframeGeometry:ma}),xa=class extends Nt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Te(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let r=s[t][n];if(R3(r))r.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(R3(r[0])){let i=[];for(let f=0,a=r.length;f<a;f++)i[f]=r[f].clone();e[t][n]=i}else e[t][n]=r.slice();else e[t][n]=r}}return e}function tn(s){let e={};for(let t=0;t<s.length;t++){let n=Ys(s[t]);for(let r in n)e[r]=n[r]}return e}function R3(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wP(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function il(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var fl={clone:Ys,merge:tn},GP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Nt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GP,this.fragmentShader=kP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=wP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let f=this.uniforms[r].value;f&&f.isTexture?t.uniforms[r]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?t.uniforms[r]={type:"c",value:f.getHex()}:f&&f.isVector2?t.uniforms[r]={type:"v2",value:f.toArray()}:f&&f.isVector3?t.uniforms[r]={type:"v3",value:f.toArray()}:f&&f.isVector4?t.uniforms[r]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?t.uniforms[r]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?t.uniforms[r]={type:"m4",value:f.toArray()}:t.uniforms[r]={value:f}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(r.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new j().fromArray(r.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ni=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends Nt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xa=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ba=class extends Nt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ii,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends Nt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oa=class extends Nt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Va=class extends Nt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ii,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Si=class extends Nt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ui=class extends Nt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ta=class extends Nt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Te(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends Ft{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Sn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ui(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function c7(s){function e(r,i){return s[r]-s[i]}let t=s.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function vv(s,e,t){let n=s.length,r=new s.constructor(n);for(let i=0,f=0;f!==n;++i){let a=t[i]*e;for(let u=0;u!==e;++u)r[f++]=s[a+u]}return r}function v7(s,e,t,n){let r=1,i=s[0];for(;i!==void 0&&i[n]===void 0;)i=s[r++];if(i===void 0)return;let f=i[n];if(f!==void 0)if(Array.isArray(f))do f=i[n],f!==void 0&&(e.push(i.time),t.push(...f)),i=s[r++];while(i!==void 0);else if(f.toArray!==void 0)do f=i[n],f!==void 0&&(e.push(i.time),f.toArray(t,t.length)),i=s[r++];while(i!==void 0);else do f=i[n],f!==void 0&&(e.push(i.time),t.push(f)),i=s[r++];while(i!==void 0)}function FP(s,e,t,n,r=30){let i=s.clone();i.name=e;let f=[];for(let u=0;u<i.tracks.length;++u){let d=i.tracks[u],o=d.getValueSize(),c=[],v=[];for(let l=0;l<d.times.length;++l){let z=d.times[l]*r;if(!(z<t||z>=n)){c.push(d.times[l]);for(let h=0;h<o;++h)v.push(d.values[l*o+h])}}c.length!==0&&(d.times=Sn(c,d.times.constructor),d.values=Sn(v,d.values.constructor),f.push(d))}i.tracks=f;let a=1/0;for(let u=0;u<i.tracks.length;++u)a>i.tracks[u].times[0]&&(a=i.tracks[u].times[0]);for(let u=0;u<i.tracks.length;++u)i.tracks[u].shift(-1*a);return i.resetDuration(),i}function gP(s,e=0,t=s,n=30){n<=0&&(n=30);let r=t.tracks.length,i=e/n;for(let f=0;f<r;++f){let a=t.tracks[f],u=a.ValueTypeName;if(u==="bool"||u==="string")continue;let d=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===u});if(d===void 0)continue;let o=0,c=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=c/3);let v=0,l=d.getValueSize();d.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(v=l/3);let z=a.times.length-1,h;if(i<=a.times[0]){let p=o,x=c-o;h=a.values.slice(p,x)}else if(i>=a.times[z]){let p=z*c+o,x=p+c-o;h=a.values.slice(p,x)}else{let p=a.createInterpolant();p.evaluate(i),h=p.resultBuffer.slice()}u==="quaternion"&&new kt().fromArray(h).normalize().conjugate().toArray(h);let P=d.times.length;for(let p=0;p<P;++p){let x=p*l+v;if(u==="quaternion")kt.multiplyQuaternionsFlat(d.values,x,h,0,d.values,x);else{let b=l-v*2;for(let X=0;X<b;++X)d.values[x+X]-=h[X]}}}return s.blendMode=ic,s}var Bd=class{static convertArray(e,t){return Sn(e,t)}static isTypedArray(e){return _9(e)}static hasTangents(e){return ui(e)}static getKeyframeOrder(e){return c7(e)}static sortedArray(e,t,n){return vv(e,t,n)}static flattenJSON(e,t,n,r){v7(e,t,n,r)}static subclip(e,t,n,r,i=30){return FP(e,t,n,r,i)}static makeClipAdditive(e,t=0,n=e,r=30){return gP(e,t,n,r)}},yr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let f;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}f=t.length;break n}if(!(e>=i)){let a=t[1];e<a&&(n=2,i=a);for(let u=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=i,i=t[--n-1],e>=i)break t}f=n,n=0;break n}break e}for(;n<f;){let a=n+f>>>1;e<t[a]?f=a:n=a+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let f=0;f!==r;++f)t[f]=n[i+f];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends yr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lr,endingEnd:Lr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,f=e+1,a=r[i],u=r[f];if(a===void 0)switch(this.getSettings_().endingStart){case Nr:i=e,a=2*t-n;break;case vi:i=r.length-2,a=t+r[i]-r[i+1];break;default:i=e,a=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Nr:f=e,u=2*n-t;break;case vi:f=1,u=n+r[1]-r[0];break;default:f=e-1,u=t}let d=(n-t)*.5,o=this.valueSize;this._weightPrev=d/(t-a),this._weightNext=d/(u-n),this._offsetPrev=i*o,this._offsetNext=f*o}interpolate_(e,t,n,r){let i=this.resultBuffer,f=this.sampleValues,a=this.valueSize,u=e*a,d=u-a,o=this._offsetPrev,c=this._offsetNext,v=this._weightPrev,l=this._weightNext,z=(n-t)/(r-t),h=z*z,P=h*z,p=-v*P+2*v*h-v*z,x=(1+v)*P+(-1.5-2*v)*h+(-.5+v)*z+1,b=(-1-l)*P+(1.5+l)*h+.5*z,X=l*P-l*h;for(let Z=0;Z!==a;++Z)i[Z]=p*f[o+Z]+x*f[d+Z]+b*f[u+Z]+X*f[c+Z];return i}},Yi=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,f=this.sampleValues,a=this.valueSize,u=e*a,d=u-a,o=(n-t)/(r-t),c=1-o;for(let v=0;v!==a;++v)i[v]=f[d+v]*c+f[u+v]*o;return i}},Wa=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends yr{interpolate_(e,t,n,r){let i=this.resultBuffer,f=this.sampleValues,a=this.valueSize,u=e*a,d=u-a,o=this.inTangents,c=this.outTangents;if(!o||!c){let z=(n-t)/(r-t),h=1-z;for(let P=0;P!==a;++P)i[P]=f[d+P]*h+f[u+P]*z;return i}let v=a*2,l=e-1;for(let z=0;z!==a;++z){let h=f[d+z],P=f[u+z],p=l*v+z*2,x=c[p],b=c[p+1],X=e*v+z*2,Z=o[X],T=o[X+1],m=KP(n,t,x,Z,r);i[z]=l7(m,h,b,T,P)}return i}};function l7(s,e,t,n,r){let i=1-s;return i*i*i*e+3*i*i*s*t+3*i*s*s*n+s*s*s*r}function DP(s,e,t,n,r){let i=1-s;return 3*i*i*(t-e)+6*i*s*(n-t)+3*s*s*(r-n)}function KP(s,e,t,n,r){let i=(s-e)/(r-e);for(let f=0;f<8;f++){let a=l7(i,e,t,n,r)-s;if(Math.abs(a)<1e-10)break;let u=DP(i,e,t,n,r);if(Math.abs(u)<1e-10)break;i=Math.max(0,Math.min(1,i-a/u))}return i}var dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sn(t,this.TimeBufferType),this.values=Sn(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sn(e.times,Array),values:Sn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ui(e.settings)&&(n.settings={inTangents:Sn(e.settings.inTangents,Array),outTangents:Sn(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ci:t=this.InterpolantFactoryMethodDiscrete;break;case wf:t=this.InterpolantFactoryMethodLinear;break;case Af:t=this.InterpolantFactoryMethodSmooth;break;case Hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return wf;case this.InterpolantFactoryMethodSmooth:return Af;case this.InterpolantFactoryMethodBezier:return Hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ui(this.settings)&&(S3(this.settings.inTangents,e),S3(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ui(this.settings)&&(U3(this.settings.inTangents,e),U3(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,f=r-1;for(;i!==r&&n[i]<e;)++i;for(;f!==-1&&n[f]>t;)--f;if(++f,i!==0||f!==r){i>=f&&(f=Math.max(f,1),i=f-1);let a=this.getValueSize();this.times=n.slice(i,f),this.values=this.values.slice(i*a,f*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let f=null;for(let a=0;a!==i;a++){let u=n[a];if(typeof u=="number"&&isNaN(u)){Ne("KeyframeTrack: Time is not a valid number.",this,a,u),e=!1;break}if(f!==null&&f>u){Ne("KeyframeTrack: Out of order keys.",this,a,u,f),e=!1;break}f=u}if(r!==void 0&&_9(r))for(let a=0,u=r.length;a!==u;++a){let d=r[a];if(isNaN(d)){Ne("KeyframeTrack: Value is not a valid number.",this,a,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Af,i=e.length-1,f=1;for(let a=1;a<i;++a){let u=!1,d=e[a],o=e[a+1];if(d!==o&&(a!==1||d!==e[0]))if(r)u=!0;else{let c=a*n,v=c-n,l=c+n;for(let z=0;z!==n;++z){let h=t[c+z];if(h!==t[v+z]||h!==t[l+z]){u=!0;break}}}if(u){if(a!==f){e[f]=e[a];let c=a*n,v=f*n;for(let l=0;l!==n;++l)t[v+l]=t[c+l]}++f}}if(i>0){e[f]=e[i];for(let a=i*n,u=f*n,d=0;d!==n;++d)t[u+d]=t[a+d];++f}return f!==e.length?(this.times=e.slice(0,f),this.values=t.slice(0,f*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ui(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function S3(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function U3(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=wf;var $n=class extends dn{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=ci;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};wi.prototype.ValueTypeName="color";var Ws=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Ws.prototype.ValueTypeName="number";var qa=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,f=this.sampleValues,a=this.valueSize,u=(n-t)/(r-t),d=e*a;for(let o=d+a;d!==o;d+=4)kt.slerpFlat(i,0,f,d-a,f,d,u);return i}},js=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends dn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ci;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Gi.prototype.ValueTypeName="vector";var gr=class{constructor(e="",t=-1,n=[],r=qu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let f=0,a=n.length;f!==a;++f)t.push(IP(n[f]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||"{}"),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let i=0,f=n.length;i!==f;++i)t.push(dn.toJSON(n[i]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,f=[];for(let a=0;a<i;a++){let u=[],d=[];u.push((a+i-1)%i,a,(a+1)%i),d.push(0,1,0);let o=c7(u);u=vv(u,1,o),d=vv(d,1,o),!r&&u[0]===0&&(u.push(i),d.push(d[0])),f.push(new Ws(".morphTargetInfluences["+t[a].name+"]",u,d).scale(1/n))}return new this(e,-1,f)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let a=0,u=e.length;a<u;a++){let d=e[a],o=d.name.match(i);if(o&&o.length>1){let c=o[1],v=r[c];v||(r[c]=v=[]),v.push(d)}}let f=[];for(let a in r)f.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return f}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let i=this.tracks[n];t=Math.max(t,i.times[i.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function EP(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ws;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return wi;case"quaternion":return js;case"bool":case"boolean":return $n;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function IP(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=EP(s.type);if(s.times===void 0){let n=[],r=[];v7(s.keys,n,r,"value"),s.times=n,s.values=r}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ui(s.settings)&&(t.settings={inTangents:Sn(s.settings.inTangents,Float32Array),outTangents:Sn(s.settings.outTangents,Float32Array)}),t}var Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Y3(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Y3(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Y3(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ki=class{constructor(e,t,n){let r=this,i=!1,f=0,a=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(o){a++,i===!1&&r.onStart!==void 0&&r.onStart(o,f,a),i=!0},this.itemEnd=function(o){f++,r.onProgress!==void 0&&r.onProgress(o,f,a),f===a&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(o){r.onError!==void 0&&r.onError(o)},this.resolveURL=function(o){return o=o.normalize("NFC"),u?u(o):o},this.setURLModifier=function(o){return u=o,this},this.addHandler=function(o,c){return d.push(o,c),this},this.removeHandler=function(o){let c=d.indexOf(o);return c!==-1&&d.splice(c,2),this},this.getHandler=function(o){for(let c=0,v=d.length;c<v;c+=2){let l=d[c],z=d[c+1];if(l.global&&(l.lastIndex=0),l.test(o))return z}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},al=new ki,Et=class{constructor(e){this.manager=e!==void 0?e:al,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Et.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr={},lv=class extends Error{constructor(e,t){super(e),this.response=t}},Wn=class extends Et{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Yn.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(lr[e]!==void 0){lr[e].push({onLoad:t,onProgress:n,onError:r});return}lr[e]=[],lr[e].push({onLoad:t,onProgress:n,onError:r});let f=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,u=this.responseType;fetch(f).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;let o=lr[e],c=d.body.getReader(),v=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),l=v?parseInt(v):0,z=l!==0,h=0,P=new ReadableStream({start(p){x();function x(){c.read().then(({done:b,value:X})=>{if(b)p.close();else{h+=X.byteLength;let Z=new ProgressEvent("progress",{lengthComputable:z,loaded:h,total:l});for(let T=0,m=o.length;T<m;T++){let y=o[T];y.onProgress&&y.onProgress(Z)}p.enqueue(X),x()}},b=>{p.error(b)})}}});return new Response(P)}else throw new lv(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(u){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(o=>new DOMParser().parseFromString(o,a));case"json":return d.json();default:if(a==="")return d.text();{let c=/charset="?([^;"\s]*)"?/i.exec(a),v=c&&c[1]?c[1].toLowerCase():void 0,l=new TextDecoder(v);return d.arrayBuffer().then(z=>l.decode(z))}}}).then(d=>{Yn.add(`file:${e}`,d);let o=lr[e];delete lr[e];for(let c=0,v=o.length;c<v;c++){let l=o[c];l.onLoad&&l.onLoad(d)}}).catch(d=>{let o=lr[e];if(o===void 0)throw this.manager.itemError(e),d;delete lr[e];for(let c=0,v=o.length;c<v;c++){let l=o[c];l.onError&&l.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_d=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=this,f=new Wn(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setPath(this.path),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(e,function(a){try{t(i.parse(JSON.parse(a)))}catch(u){r?r(u):Ne(u),i.manager.itemError(e)}},n,r)}parse(e){let t=[];for(let n=0;n<e.length;n++){let r=gr.parse(e[n]);t.push(r)}return t}},$d=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=this,f=[],a=new Ts,u=new Wn(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(i.withCredentials);let d=0;function o(c){u.load(e[c],function(v){let l=i.parse(v,!0);f[c]={width:l.width,height:l.height,format:l.format,mipmaps:l.mipmaps},d+=1,d===6&&(l.mipmapCount===1&&(a.minFilter=bt),a.image=f,a.format=l.format,a.needsUpdate=!0,t&&t(a))},n,r)}if(Array.isArray(e))for(let c=0,v=e.length;c<v;++c)o(c);else u.load(e,function(c){let v=i.parse(c,!0);if(v.isCubemap){let l=v.mipmaps.length/v.mipmapCount;for(let z=0;z<l;z++){f[z]={mipmaps:[]};for(let h=0;h<v.mipmapCount;h++)f[z].mipmaps.push(v.mipmaps[z*v.mipmapCount+h]),f[z].format=v.format,f[z].width=v.width,f[z].height=v.height}a.image=f}else a.image.width=v.width,a.image.height=v.height,a.mipmaps=v.mipmaps;v.mipmapCount===1&&(a.minFilter=bt),a.format=v.format,a.needsUpdate=!0,t&&t(a)},n,r);return a}},ni=new WeakMap,Dr=class extends Et{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,f=Yn.get(`image:${e}`);if(f!==void 0){if(f.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(f),i.manager.itemEnd(e)},0);else{let c=ni.get(f);c===void 0&&(c=[],ni.set(f,c)),c.push({onLoad:t,onError:r})}return f}let a=Pi("img");function u(){o(),t&&t(this);let c=ni.get(this)||[];for(let v=0;v<c.length;v++){let l=c[v];l.onLoad&&l.onLoad(this)}ni.delete(this),i.manager.itemEnd(e)}function d(c){o(),r&&r(c),Yn.remove(`image:${e}`);let v=ni.get(this)||[];for(let l=0;l<v.length;l++){let z=v[l];z.onError&&z.onError(c)}ni.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function o(){a.removeEventListener("load",u,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",u,!1),a.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),i.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},eo=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=new wr;i.colorSpace=sn;let f=new Dr(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setCrossOrigin(this.crossOrigin),f.setPath(this.path);let a=0;function u(d){f.load(e[d],function(o){i.images[d]=o,a++,a===6&&(i.needsUpdate=!0,t&&t(i))},void 0,r)}for(let d=0;d<e.length;++d)u(d);return i}},to=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=this,f=new an,a=new Wn(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(i.withCredentials),a.load(e,function(u){let d;try{d=i.parse(u)}catch(o){r!==void 0?r(o):Ne(o);return}i._applyTexData(f,d),t&&t(f,d)},n,r),f}createDataTexture(e){let t=new an;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:fn,e.wrapT=t.wrapT!==void 0?t.wrapT:fn,e.magFilter=t.magFilter!==void 0?t.magFilter:bt,e.minFilter=t.minFilter!==void 0?t.minFilter:bt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=jn),t.mipmapCount===1&&(e.minFilter=bt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Kr=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=new At,f=new Dr(this.manager);return f.setPriority(this.priority),f.setCache(this.cache),f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(e,function(a){i.image=a,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Gn=class extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ha=class extends Gn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ev=new ge,w3=new j,G3=new j,qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;w3.setFromMatrixPosition(e.matrixWorld),t.position.copy(w3),G3.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(G3),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ev.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ev,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,f=r?r.z/i.x:1,a=r?r.w/i.y:1,u=r?r.x/i.x:0,d=r?r.y/i.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*f,0,0,.5*f+u,0,.5*a,0,.5*a+d,0,0,1,0,0,0,0,1):t.set(.5*f,0,0,.5*f+u,0,.5*a,0,.5*a+d,0,0,.5,.5,0,0,0,1),t.multiply(ev)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bd=new j,yd=new kt,En=new j,Hs=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bd,yd,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,yd,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bd,yd,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,yd,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hr=new j,k3=new ne,F3=new ne,jt=class extends Hs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,k3,F3),t.subVectors(F3,k3)}setViewOffset(e,t,n,r,i,f){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,f=this.view;if(this.view!==null&&this.view.enabled){let u=f.fullWidth,d=f.fullHeight;i+=f.offsetX*r/u,t-=f.offsetY*n/d,r*=f.width/u,n*=f.height/d}let a=this.filmOffset;a!==0&&(i+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zv=class extends qs{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends Gn{constructor(e,t,n=0,r=Math.PI/3,i=0,f=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=r,this.penumbra=i,this.decay=f,this.map=null,this.shadow=new zv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Pv=class extends qs{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends Gn{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Pv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends Hs{constructor(e=-1,t=1,n=1,r=-1,i=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=f,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,f=n+e,a=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=d*this.view.offsetX,f=i+d*this.view.width,a-=o*this.view.offsetY,u=a-o*this.view.height}this.projectionMatrix.makeOrthographic(i,f,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pv=class extends qs{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends Gn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new pv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ra=class extends Gn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Sa=class extends Gn{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Fi=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new j)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,r=e.y,i=e.z,f=this.coefficients;return t.copy(f[0]).multiplyScalar(.282095),t.addScaledVector(f[1],.488603*r),t.addScaledVector(f[2],.488603*i),t.addScaledVector(f[3],.488603*n),t.addScaledVector(f[4],1.092548*(n*r)),t.addScaledVector(f[5],1.092548*(r*i)),t.addScaledVector(f[6],.315392*(3*i*i-1)),t.addScaledVector(f[7],1.092548*(n*i)),t.addScaledVector(f[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){let n=e.x,r=e.y,i=e.z,f=this.coefficients;return t.copy(f[0]).multiplyScalar(.886227),t.addScaledVector(f[1],2*.511664*r),t.addScaledVector(f[2],2*.511664*i),t.addScaledVector(f[3],2*.511664*n),t.addScaledVector(f[4],2*.429043*n*r),t.addScaledVector(f[5],2*.429043*r*i),t.addScaledVector(f[6],.743125*i*i-.247708),t.addScaledVector(f[7],2*.429043*n*i),t.addScaledVector(f[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let n=e.x,r=e.y,i=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*i,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*i,t[6]=.315392*(3*i*i-1),t[7]=1.092548*n*i,t[8]=.546274*(n*n-r*r)}},Ua=class extends Gn{constructor(e=new Fi,t=1){super(void 0,t),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},g3={},Ya=class s extends Et{constructor(e){super(e),this.textures={}}load(e,t,n,r){let i=this,f=new Wn(i.manager);f.setPriority(i.priority),f.setCache(i.cache),f.setPath(i.path),f.setRequestHeader(i.requestHeader),f.setWithCredentials(i.withCredentials),f.load(e,function(a){try{t(i.parse(JSON.parse(a)))}catch(u){r?r(u):Ne(u),i.manager.itemError(e)}},n,r)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:xa,SpriteMaterial:Xi,RawShaderMaterial:Ni,ShaderMaterial:Kt,PointsMaterial:Yr,MeshPhysicalMaterial:Xa,MeshStandardMaterial:Ri,MeshPhongMaterial:ba,MeshToonMaterial:ya,MeshNormalMaterial:Oa,MeshLambertMaterial:Va,MeshDepthMaterial:Si,MeshDistanceMaterial:Ui,MeshBasicMaterial:Qn,MeshMatcapMaterial:Ta,LineDashedMaterial:Za,LineBasicMaterial:Ft,Material:Nt,...g3}[e],r;return n===void 0?(In(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),r=new Nt):r=new n,r}static registerMaterial(e,t){g3[e]=t}},gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},wa=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ga=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=this,f=new Wn(i.manager);f.setPriority(i.priority),f.setCache(i.cache),f.setPath(i.path),f.setRequestHeader(i.requestHeader),f.setWithCredentials(i.withCredentials),f.load(e,function(a){try{t(i.parse(JSON.parse(a)))}catch(u){r?r(u):Ne(u),i.manager.itemError(e)}},n,r)}parse(e){let t={},n={};function r(l,z){if(t[z]!==void 0)return t[z];let P=l.interleavedBuffers[z],p=i(l,P.buffer),x=ai(P.type,p),b=new Os(x,P.stride);return b.uuid=P.uuid,P.usage!==void 0&&b.setUsage(P.usage),t[z]=b,b}function i(l,z){if(n[z]!==void 0)return n[z];let P=l.arrayBuffers[z],p=new Uint32Array(P).buffer;return n[z]=p,p}let f=e.isInstancedBufferGeometry?new wa:new Ee,a=e.data.index;if(a!==void 0){let l=ai(a.type,a.array);f.setIndex(new Pt(l,1))}let u=e.data.attributes;for(let l in u){let z=u[l],h;if(z.isInterleavedBufferAttribute){let P=r(e.data,z.data);h=new Ur(P,z.itemSize,z.offset,z.normalized)}else{let P=ai(z.type,z.array),p=z.isInstancedBufferAttribute?mr:Pt;h=new p(P,z.itemSize,z.normalized)}z.name!==void 0&&(h.name=z.name),z.usage!==void 0&&h.setUsage(z.usage),z.gpuType!==void 0&&(h.gpuType=z.gpuType),f.setAttribute(l,h)}let d=e.data.morphAttributes;if(d)for(let l in d){let z=d[l],h=[];for(let P=0,p=z.length;P<p;P++){let x=z[P],b;if(x.isInterleavedBufferAttribute){let X=r(e.data,x.data);b=new Ur(X,x.itemSize,x.offset,x.normalized)}else{let X=ai(x.type,x.array);b=new Pt(X,x.itemSize,x.normalized)}x.name!==void 0&&(b.name=x.name),x.usage!==void 0&&b.setUsage(x.usage),x.gpuType!==void 0&&(b.gpuType=x.gpuType),h.push(b)}f.morphAttributes[l]=h}e.data.morphTargetsRelative&&(f.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let l=0,z=c.length;l!==z;++l){let h=c[l];f.addGroup(h.start,h.count,h.materialIndex)}let v=e.data.boundingSphere;return v!==void 0&&(f.boundingSphere=new Lt().fromJSON(v)),e.name&&(f.name=e.name),e.userData&&(f.userData=e.userData),f}},tv={},no=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=this,f=this.path===""?gi.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||f;let a=new Wn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(u){let d=null;try{d=JSON.parse(u)}catch(c){r!==void 0&&r(c),Ne("ObjectLoader: Can't parse "+e+".",c.message);return}let o=d.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),Ne("ObjectLoader: Can't load "+e);return}i.parse(d,t)},n,r)}async loadAsync(e,t){let n=this,r=this.path===""?gi.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let i=new Wn(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let f=await i.loadAsync(e,t),a;try{a=JSON.parse(f)}catch(d){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+d.message)}let u=a.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,r),f=this.parseImages(e.images,function(){t!==void 0&&t(d)}),a=this.parseTextures(e.textures,f),u=this.parseMaterials(e.materials,a),d=this.parseObject(e.object,i,u,a,n),o=this.parseSkeletons(e.skeletons,d);if(this.bindSkeletons(d,o),this.bindLightTargets(d),t!==void 0){let c=!1;for(let v in f)if(f[v].data instanceof HTMLImageElement){c=!0;break}c===!1&&t(d)}return d}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),i=await this.parseImagesAsync(e.images),f=this.parseTextures(e.textures,i),a=this.parseMaterials(e.materials,f),u=this.parseObject(e.object,r,a,f,t),d=this.parseSkeletons(e.skeletons,u);return this.bindSkeletons(u,d),this.bindLightTargets(u),u}static registerGeometry(e,t){tv[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){let i=new Fr().fromJSON(e[n]);t[i.uuid]=i}return t}parseSkeletons(e,t){let n={},r={};if(t.traverse(function(i){i.isBone&&(r[i.uuid]=i)}),e!==void 0)for(let i=0,f=e.length;i<f;i++){let a=new Ef().fromJSON(e[i],r);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let r=new Ga;for(let i=0,f=e.length;i<f;i++){let a,u=e[i];switch(u.type){case"BufferGeometry":case"InstancedBufferGeometry":a=r.parse(u);break;default:u.type in N3?a=N3[u.type].fromJSON(u,t):u.type in tv?a=tv[u.type].fromJSON(u,t):be(`ObjectLoader: Unknown geometry type "${u.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=u.uuid,u.name!==void 0&&(a.name=u.name),u.userData!==void 0&&(a.userData=u.userData),n[u.uuid]=a}}return n}parseMaterials(e,t){let n={},r={};if(e!==void 0){let i=new Ya;i.setTextures(t);for(let f=0,a=e.length;f<a;f++){let u=e[f];n[u.uuid]===void 0&&(n[u.uuid]=i.parse(u)),r[u.uuid]=n[u.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let r=e[n],i=gr.parse(r);t[i.uuid]=i}return t}parseImages(e,t){let n=this,r={},i;function f(u){return u=n.manager.resolveURL(u),n.manager.itemStart(u),i.load(u,function(){n.manager.itemEnd(u)},void 0,function(){n.manager.itemError(u),n.manager.itemEnd(u)})}function a(u){if(typeof u=="string"){let d=u,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(d)?d:n.resourcePath+d;return f(o)}else return u.data?{data:ai(u.type,u.data),width:u.width,height:u.height}:null}if(e!==void 0&&e.length>0){let u=new ki(t);i=new Dr(u),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let d=0,o=e.length;d<o;d++){let c=e[d],v=c.url;if(Array.isArray(v)){let l=[];for(let z=0,h=v.length;z<h;z++){let P=v[z],p=a(P);p!==null&&(p instanceof HTMLImageElement?l.push(p):l.push(new an(p.data,p.width,p.height)))}r[c.uuid]=new bn(l)}else{let l=a(c.url);r[c.uuid]=new bn(l)}}}return r}async parseImagesAsync(e){let t=this,n={},r;async function i(f){if(typeof f=="string"){let a=f,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await r.loadAsync(u)}else return f.data?{data:ai(f.type,f.data),width:f.width,height:f.height}:null}if(e!==void 0&&e.length>0){r=new Dr(this.manager),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let f=0,a=e.length;f<a;f++){let u=e[f],d=u.url;if(Array.isArray(d)){let o=[];for(let c=0,v=d.length;c<v;c++){let l=d[c],z=await i(l);z!==null&&(z instanceof HTMLImageElement?o.push(z):o.push(new an(z.data,z.width,z.height)))}n[u.uuid]=new bn(o)}else{let o=await i(u.url);n[u.uuid]=new bn(o)}}}return n}parseTextures(e,t){function n(i,f){return typeof i=="number"?i:(be("ObjectLoader.parseTexture: Constant should be in numeric form.",i),f[i])}let r={};if(e!==void 0)for(let i=0,f=e.length;i<f;i++){let a=e[i];a.image===void 0&&be('ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&be("ObjectLoader: Undefined image",a.image);let u=t[a.image],d=u.data,o;Array.isArray(d)?(o=new wr,d.length===6&&(o.needsUpdate=!0)):(d&&d.data?o=new an:o=new At,d&&(o.needsUpdate=!0)),o.source=u,o.uuid=a.uuid,a.name!==void 0&&(o.name=a.name),a.mapping!==void 0&&(o.mapping=n(a.mapping,JP)),a.channel!==void 0&&(o.channel=a.channel),a.offset!==void 0&&o.offset.fromArray(a.offset),a.repeat!==void 0&&o.repeat.fromArray(a.repeat),a.center!==void 0&&o.center.fromArray(a.center),a.rotation!==void 0&&(o.rotation=a.rotation),a.wrap!==void 0&&(o.wrapS=n(a.wrap[0],D3),o.wrapT=n(a.wrap[1],D3)),a.format!==void 0&&(o.format=a.format),a.internalFormat!==void 0&&(o.internalFormat=a.internalFormat),a.type!==void 0&&(o.type=a.type),a.colorSpace!==void 0&&(o.colorSpace=a.colorSpace),a.minFilter!==void 0&&(o.minFilter=n(a.minFilter,K3)),a.magFilter!==void 0&&(o.magFilter=n(a.magFilter,K3)),a.anisotropy!==void 0&&(o.anisotropy=a.anisotropy),a.flipY!==void 0&&(o.flipY=a.flipY),a.generateMipmaps!==void 0&&(o.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(o.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(o.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(o.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(o.compareFunction=a.compareFunction),a.normalized!==void 0&&(o.normalized=a.normalized),a.userData!==void 0&&(o.userData=a.userData),r[a.uuid]=o}return r}parseObject(e,t,n,r,i){let f;function a(v){return t[v]===void 0&&be("ObjectLoader: Undefined geometry",v),t[v]}function u(v){if(v!==void 0){if(Array.isArray(v)){let l=[];for(let z=0,h=v.length;z<h;z++){let P=v[z];n[P]===void 0&&be("ObjectLoader: Undefined material",P),l.push(n[P])}return l}return n[v]===void 0&&be("ObjectLoader: Undefined material",v),n[v]}}function d(v){return r[v]===void 0&&be("ObjectLoader: Undefined texture",v),r[v]}let o,c;switch(e.type){case"Scene":f=new ys,e.background!==void 0&&(Number.isInteger(e.background)?f.background=new Te(e.background):f.background=d(e.background)),e.environment!==void 0&&(f.environment=d(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?f.fog=new Ff(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(f.fog=new kf(e.fog.color,e.fog.density)),e.fog.name!==""&&(f.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(f.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(f.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&f.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(f.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&f.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":f=new jt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(f.focus=e.focus),e.zoom!==void 0&&(f.zoom=e.zoom),e.filmGauge!==void 0&&(f.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(f.filmOffset=e.filmOffset),e.view!==void 0&&(f.view=Object.assign({},e.view));break;case"OrthographicCamera":f=new Ms(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(f.zoom=e.zoom),e.view!==void 0&&(f.view=Object.assign({},e.view));break;case"AmbientLight":f=new Ra(e.color,e.intensity);break;case"DirectionalLight":f=new Na(e.color,e.intensity),f.target=e.target||"";break;case"PointLight":f=new La(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":f=new Sa(e.color,e.intensity,e.width,e.height);break;case"SpotLight":f=new Ma(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),f.target=e.target||"",e.map!==void 0&&(f.map=d(e.map));break;case"HemisphereLight":f=new Ha(e.color,e.groundColor,e.intensity);break;case"LightProbe":let v=new Fi().fromArray(e.sh);f=new Ua(v,e.intensity);break;case"SkinnedMesh":o=a(e.geometry),c=u(e.material),f=new Kf(o,c),e.bindMode!==void 0&&(f.bindMode=e.bindMode),e.bindMatrix!==void 0&&f.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(f.skeleton=e.skeleton);break;case"Mesh":o=a(e.geometry),c=u(e.material),f=new Xt(o,c);break;case"InstancedMesh":o=a(e.geometry),c=u(e.material);let l=e.count,z=e.instanceMatrix,h=e.instanceColor;f=new If(o,c,l),f.instanceMatrix=new mr(new Float32Array(z.array),16),h!==void 0&&(f.instanceColor=new mr(new Float32Array(h.array),h.itemSize));break;case"BatchedMesh":o=a(e.geometry),c=u(e.material),f=new Jf(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),f.geometry=o,f.perObjectFrustumCulled=e.perObjectFrustumCulled,f.sortObjects=e.sortObjects,f._drawRanges=e.drawRanges,f._reservedRanges=e.reservedRanges,f._geometryInfo=e.geometryInfo.map(P=>{let p=null,x=null;return P.boundingBox!==void 0&&(p=new Rt().fromJSON(P.boundingBox)),P.boundingSphere!==void 0&&(x=new Lt().fromJSON(P.boundingSphere)),{...P,boundingBox:p,boundingSphere:x}}),f._instanceInfo=e.instanceInfo,f._availableInstanceIds=e.availableInstanceIds,f._availableGeometryIds=e.availableGeometryIds,f._nextIndexStart=e.nextIndexStart,f._nextVertexStart=e.nextVertexStart,f._geometryCount=e.geometryCount,f._maxInstanceCount=e.maxInstanceCount,f._maxVertexCount=e.maxVertexCount,f._maxIndexCount=e.maxIndexCount,f._geometryInitialized=e.geometryInitialized,f._matricesTexture=d(e.matricesTexture.uuid),f._indirectTexture=d(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(f._colorsTexture=d(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(f.boundingSphere=new Lt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(f.boundingBox=new Rt().fromJSON(e.boundingBox));break;case"LOD":f=new Df;break;case"Line":f=new wn(a(e.geometry),u(e.material));break;case"LineLoop":f=new Cf(a(e.geometry),u(e.material));break;case"LineSegments":f=new yn(a(e.geometry),u(e.material));break;case"PointCloud":case"Points":f=new Vs(a(e.geometry),u(e.material));break;case"Sprite":f=new gf(u(e.material)),e.center!==void 0&&f.center.fromArray(e.center);break;case"Group":f=new Pr;break;case"Bone":f=new bi;break;default:f=new dt}if(f.uuid=e.uuid,e.name!==void 0&&(f.name=e.name),e.pivot!==void 0&&(f.pivot=new j().fromArray(e.pivot)),e.matrix!==void 0?(f.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(f.matrixAutoUpdate=e.matrixAutoUpdate),f.matrixAutoUpdate&&(f.matrix.decompose(f.position,f.quaternion,f.scale),f.pivot!==null&&f.position.copy(f.pivot).applyMatrix4(f.matrix).sub(f.pivot))):(e.position!==void 0&&f.position.fromArray(e.position),e.rotation!==void 0&&f.rotation.fromArray(e.rotation),e.quaternion!==void 0&&f.quaternion.fromArray(e.quaternion),e.scale!==void 0&&f.scale.fromArray(e.scale)),e.up!==void 0&&f.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(f.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(f.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(f.castShadow=e.castShadow),e.receiveShadow!==void 0&&(f.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(f.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(f.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(f.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(f.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(f.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(f.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(f.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&f.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(f.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(f.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(f.visible=e.visible),e.frustumCulled!==void 0&&(f.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(f.renderOrder=e.renderOrder),e.static!==void 0&&(f.static=e.static),e.userData!==void 0&&(f.userData=e.userData),e.layers!==void 0&&(f.layers.mask=e.layers),e.children!==void 0){let v=e.children;for(let l=0;l<v.length;l++)f.add(this.parseObject(v[l],t,n,r,i))}if(e.animations!==void 0){let v=e.animations;for(let l=0;l<v.length;l++){let z=v[l];f.animations.push(i[z])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(f.autoUpdate=e.autoUpdate);let v=e.levels;for(let l=0;l<v.length;l++){let z=v[l],h=f.getObjectByProperty("uuid",z.object);h!==void 0&&f.addLevel(h,z.distance,z.hysteresis)}}return f}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let r=t[n.skeleton];r===void 0?be("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(r,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,r=e.getObjectByProperty("uuid",n);r!==void 0?t.target=r:t.target=new dt}})}},JP={UVMapping:Ia,CubeReflectionMapping:tr,CubeRefractionMapping:Jr,EquirectangularReflectionMapping:Ji,EquirectangularRefractionMapping:Ci},D3={RepeatWrapping:Jn,ClampToEdgeWrapping:fn,MirroredRepeatWrapping:oi},K3={NearestFilter:Zt,NearestMipmapNearestFilter:_o,NearestMipmapLinearFilter:Ss,LinearFilter:bt,LinearMipmapNearestFilter:Qi,LinearMipmapLinearFilter:jn},nv=new WeakMap,ro=class extends Et{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,f=Yn.get(`image-bitmap:${e}`);if(f!==void 0){if(i.manager.itemStart(e),f.then){f.then(d=>{nv.has(f)===!0?(r&&r(nv.get(f)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(d),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(f),i.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let u=fetch(e,a).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign({},i.options,{colorSpaceConversion:"none"}))}).then(function(d){return Yn.add(`image-bitmap:${e}`,d),t&&t(d),i.manager.itemEnd(e),d}).catch(function(d){r&&r(d),nv.set(u,d),Yn.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,u),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Od,Di=class{static getContext(){return Od===void 0&&(Od=new(window.AudioContext||window.webkitAudioContext)),Od}static setContext(e){Od=e}},so=class extends Et{constructor(e){super(e)}load(e,t,n,r){let i=this,f=new Wn(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setResponseType("arraybuffer"),f.setPath(this.path),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(e,function(u){try{let d=u.slice(0),o=Di.getContext(),c=e+"#decode";i.manager.itemStart(c),o.decodeAudioData(d,function(v){t(v),i.manager.itemEnd(c)}).catch(function(v){a(v),i.manager.itemEnd(c)})}catch(d){a(d)}},n,r);function a(u){r?r(u):Ne(u),i.manager.itemError(e)}}},E3=new ge,I3=new ge,us=new ge,io=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new jt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new jt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,us.copy(e.projectionMatrix);let r=t.eyeSep/2,i=r*t.near/t.focus,f=t.near*Math.tan(Ps*t.fov*.5)/t.zoom,a,u;I3.elements[12]=-r,E3.elements[12]=r,a=-f*t.aspect+i,u=f*t.aspect+i,us.elements[0]=2*t.near/(u-a),us.elements[8]=(u+a)/(u-a),this.cameraL.projectionMatrix.copy(us),a=-f*t.aspect-i,u=f*t.aspect-i,us.elements[0]=2*t.near/(u-a),us.elements[8]=(u+a)/(u-a),this.cameraR.projectionMatrix.copy(us)}this.cameraL.matrix.copy(e.matrixWorld).multiply(I3),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(E3),this.cameraR.matrixWorldNeedsUpdate=!0}},ri=-90,si=1,Ls=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new jt(ri,si,e,t);r.layers=this.layers,this.add(r);let i=new jt(ri,si,e,t);i.layers=this.layers,this.add(i);let f=new jt(ri,si,e,t);f.layers=this.layers,this.add(f);let a=new jt(ri,si,e,t);a.layers=this.layers,this.add(a);let u=new jt(ri,si,e,t);u.layers=this.layers,this.add(u);let d=new jt(ri,si,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,f,a,u]=t;for(let d of t)this.remove(d);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,f,a,u,d,o]=this.children,c=e.getRenderTarget(),v=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),z=e.xr.enabled;e.xr.enabled=!1;let h=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let P=!1;e.isWebGLRenderer===!0?P=e.state.buffers.depth.getReversed():P=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),P&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),P&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,2,r),P&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),P&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),P&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=h,e.setRenderTarget(n,5,r),P&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(c,v,l),e.xr.enabled=z,n.texture.needsPMREMUpdate=!0}},ka=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=CP.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function CP(){this._document.hidden===!1&&this.reset()}var ds=new j,rv=new kt,QP=new j,os=new j,cs=new j,fo=class extends dt{constructor(){super(),this.type="AudioListener",this.context=Di.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Fa}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ds,rv,QP),os.set(0,0,-1).applyQuaternion(rv),cs.set(0,1,0).applyQuaternion(rv),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ds.x,n),t.positionY.linearRampToValueAtTime(ds.y,n),t.positionZ.linearRampToValueAtTime(ds.z,n),t.forwardX.linearRampToValueAtTime(os.x,n),t.forwardY.linearRampToValueAtTime(os.y,n),t.forwardZ.linearRampToValueAtTime(os.z,n),t.upX.linearRampToValueAtTime(cs.x,n),t.upY.linearRampToValueAtTime(cs.y,n),t.upZ.linearRampToValueAtTime(cs.z,n)}else t.setPosition(ds.x,ds.y,ds.z),t.setOrientation(os.x,os.y,os.z,cs.x,cs.y,cs.z)}},ga=class extends dt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){be("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(be("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(be("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},vs=new j,J3=new kt,BP=new j,ls=new j,ao=class extends ga{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(vs,J3,BP),ls.set(0,0,1).applyQuaternion(J3);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(vs.x,n),t.positionY.linearRampToValueAtTime(vs.y,n),t.positionZ.linearRampToValueAtTime(vs.z,n),t.orientationX.linearRampToValueAtTime(ls.x,n),t.orientationY.linearRampToValueAtTime(ls.y,n),t.orientationZ.linearRampToValueAtTime(ls.z,n)}else t.setPosition(vs.x,vs.y,vs.z),t.setOrientation(ls.x,ls.y,ls.z)}},uo=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Da=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,f;switch(t){case"quaternion":r=this._slerp,i=this._slerpAdditive,f=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,i=this._select,f=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,f=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=f,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,f=this.cumulativeWeight;if(f===0){for(let a=0;a!==r;++a)n[i+a]=n[a];f=t}else{f+=t;let a=t/f;this._mixBufferRegion(n,i,0,a,r)}this.cumulativeWeight=f}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,f=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let u=t*this._origIndex;this._mixBufferRegion(n,r,u,1-i,t)}f>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let u=t,d=t+t;u!==d;++u)if(n[u]!==n[u+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let i=n,f=r;i!==f;++i)t[i]=t[r+i%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let f=0;f!==i;++f)e[t+f]=e[n+f]}_slerp(e,t,n,r){kt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let f=this._workIndex*i;kt.multiplyQuaternionsFlat(e,f,e,t,e,n),kt.slerpFlat(e,t,e,t,e,f,r)}_lerp(e,t,n,r,i){let f=1-r;for(let a=0;a!==i;++a){let u=t+a;e[u]=e[u]*f+e[n+a]*r}}_lerpAdditive(e,t,n,r,i){for(let f=0;f!==i;++f){let a=t+f;e[a]=e[a]+e[n+f]*r}}},ul="\\[\\]\\.:\\/",_P=new RegExp("["+ul+"]","g"),dl="[^"+ul+"]",$P="[^"+ul.replace("\\.","")+"]",e1=/((?:WC+[\/:])*)/.source.replace("WC",dl),t1=/(WCOD+)?/.source.replace("WCOD",$P),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),s1=new RegExp("^"+e1+t1+n1+r1+"$"),i1=["material","materials","bones","map"],hv=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_P,"")}static parseTrackName(e){let t=s1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let i=n.nodeName.substring(r+1);i1.indexOf(i)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=i)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(i){for(let f=0;f<i.length;f++){let a=i[f];if(a.name===t||a.uuid===t)return a;let u=n(a.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,i=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let o=0;o<e.length;o++)if(e[o].name===d){d=o;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let f=e[r];if(f===void 0){let d=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(i!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[i]!==void 0&&(i=e.morphTargetDictionary[i])}u=this.BindingType.ArrayElement,this.resolvedProperty=f,this.propertyIndex=i}else f.fromArray!==void 0&&f.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=f):Array.isArray(f)?(u=this.BindingType.EntireArray,this.resolvedProperty=f):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=hv;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oo=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Hn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,r=arguments.length;n!==r;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,i=this._bindings,f=i.length,a,u=e.length,d=this.nCachedObjects_;for(let o=0,c=arguments.length;o!==c;++o){let v=arguments[o],l=v.uuid,z=t[l];if(z===void 0){z=u++,t[l]=z,e.push(v);for(let h=0,P=f;h!==P;++h)i[h].push(new vt(v,n[h],r[h]))}else if(z<d){a=e[z];let h=--d,P=e[h];t[P.uuid]=z,e[z]=P,t[l]=h,e[h]=v;for(let p=0,x=f;p!==x;++p){let b=i[p],X=b[h],Z=b[z];b[z]=X,Z===void 0&&(Z=new vt(v,n[p],r[p])),b[h]=Z}}else e[z]!==a&&Ne("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=d}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_;for(let f=0,a=arguments.length;f!==a;++f){let u=arguments[f],d=u.uuid,o=t[d];if(o!==void 0&&o>=i){let c=i++,v=e[c];t[v.uuid]=o,e[o]=v,t[d]=c,e[c]=u;for(let l=0,z=r;l!==z;++l){let h=n[l],P=h[c],p=h[o];h[o]=P,h[c]=p}}}this.nCachedObjects_=i}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_,f=e.length;for(let a=0,u=arguments.length;a!==u;++a){let d=arguments[a],o=d.uuid,c=t[o];if(c!==void 0)if(delete t[o],c<i){let v=--i,l=e[v],z=--f,h=e[z];c!==v&&(t[l.uuid]=c),e[c]=l,v!==z&&(t[h.uuid]=v),e[v]=h,e.pop();for(let P=0,p=r;P!==p;++P){let x=n[P],b=x[v],X=x[z];x[c]=b,x[v]=X,x.pop()}}else{let v=--f,l=e[v];c!==v&&(t[l.uuid]=c),e[c]=l,e.pop();for(let z=0,h=r;z!==h;++z){let P=n[z];P[c]=P[v],P.pop()}}}this.nCachedObjects_=i}subscribe_(e,t){let n=this._bindingsIndicesByPath,r=n[e],i=this._bindings;if(r!==void 0)return i[r];let f=this._paths,a=this._parsedPaths,u=this._objects,d=u.length,o=this.nCachedObjects_,c=new Array(d);r=i.length,n[e]=r,f.push(e),a.push(t),i.push(c);for(let v=o,l=u.length;v!==l;++v){let z=u[v];c[v]=new vt(z,e,t)}return c}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let r=this._paths,i=this._parsedPaths,f=this._bindings,a=f.length-1,u=f[a],d=r[a];t[d]=n,f[n]=u,f.pop(),i[n]=i[a],i.pop(),r[n]=r[a],r.pop()}}},Ka=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,f=i.length,a=new Array(f),u={endingStart:Lr,endingEnd:Lr};for(let d=0;d!==f;++d){let o=i[d].createInterpolant(null);a[d]=o,o.settings=u}this._interpolantSettings=u,this._interpolants=a,this._propertyBindings=new Array(f),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Kv,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,i=e._clip.duration,f=i/r,a=r/i;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,f,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,f=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let u=a.parameterPositions,d=a.sampleValues;return u[0]=i,u[1]=i+n,d[0]=e/f,d[1]=t/f,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let u=(e-i)*n;u<0||n===0?t=0:(this._startTime=null,t=n*u)}t*=this._updateTimeScale(e);let f=this._updateTime(t),a=this._updateWeight(e);if(a>0){let u=this._interpolants,d=this._propertyBindings;switch(this.blendMode){case ic:for(let o=0,c=u.length;o!==c;++o)u[o].evaluate(f),d[o].accumulateAdditive(a);break;case qu:default:for(let o=0,c=u.length;o!==c;++o)u[o].evaluate(f),d[o].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,f=n===Ev;if(e===0)return i===-1?r:f&&(i&1)===1?t-r:r;if(n===Dv){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,f)):this._setEndings(this.repetitions===0,!0,f)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,i+=Math.abs(a);let u=this.repetitions-i;if(u<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(u===1){let d=e<0;this._setEndings(d,!d,f)}else this._setEndings(!1,!1,f);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=i,this.time=r;if(f&&(i&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Nr,r.endingEnd=Nr):(e?r.endingStart=this.zeroSlopeAtStart?Nr:Lr:r.endingStart=vi,t?r.endingEnd=this.zeroSlopeAtEnd?Nr:Lr:r.endingEnd=vi)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,f=this._weightInterpolant;f===null&&(f=r._lendControlInterpolant(),this._weightInterpolant=f);let a=f.parameterPositions,u=f.sampleValues;return a[0]=i,u[0]=t,a[1]=i+e,u[1]=n,this}},f1=new Float32Array(1),co=class extends pn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,f=e._propertyBindings,a=e._interpolants,u=n.uuid,d=this._bindingsByRootAndName,o=d[u];o===void 0&&(o={},d[u]=o);for(let c=0;c!==i;++c){let v=r[c],l=v.name,z=o[l];if(z!==void 0)++z.referenceCount,f[c]=z;else{if(z=f[c],z!==void 0){z._cacheIndex===null&&(++z.referenceCount,this._addInactiveBinding(z,u,l));continue}let h=t&&t._propertyBindings[c].binding.parsedPath;z=new Da(vt.create(n,l,h),v.ValueTypeName,v.getValueSize()),++z.referenceCount,this._addInactiveBinding(z,u,l),f[c]=z}a[c].resultBuffer=z.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,i=this._actionsByClip[r];this._bindAction(e,i&&i.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let i=t[n];i.useCount++===0&&(this._lendBinding(i),i.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let i=t[n];--i.useCount===0&&(i.restoreOriginalState(),this._takeBackBinding(i))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,f=i[t];if(f===void 0)f={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=f;else{let a=f.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),f.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,f=this._actionsByClip,a=f[i],u=a.knownActions,d=u[u.length-1],o=e._byClipCacheIndex;d._byClipCacheIndex=o,u[o]=d,u.pop(),e._byClipCacheIndex=null;let c=a.actionByRoot,v=(e._localRoot||this._root).uuid;delete c[v],u.length===0&&delete f[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let i=t[n];--i.referenceCount===0&&this._removeInactiveBinding(i)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,f=r[t];f===void 0&&(f={},r[t]=f),f[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,f=this._bindingsByRootAndName,a=f[r],u=t[t.length-1],d=e._cacheIndex;u._cacheIndex=d,t[d]=u,t.pop(),delete a[i],Object.keys(a).length===0&&delete f[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Yi(new Float32Array(2),new Float32Array(2),1,f1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,f=typeof e=="string"?gr.findByName(r,e):e,a=f!==null?f.uuid:e,u=this._actionsByClip[a],d=null;if(n===void 0&&(f!==null?n=f.blendMode:n=qu),u!==void 0){let c=u.actionByRoot[i];if(c!==void 0&&c.blendMode===n)return c;d=u.knownActions[0],f===null&&(f=d._clip)}if(f===null)return null;let o=new Ka(this,f,t,n);return this._bindAction(o,d),this._addInactiveAction(o,a,i),o}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e=="string"?gr.findByName(n,e):e,f=i?i.uuid:e,a=this._actionsByClip[f];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),f=this._accuIndex^=1;for(let d=0;d!==n;++d)t[d]._update(r,e,i,f);let a=this._bindings,u=this._nActiveBindings;for(let d=0;d!==u;++d)a[d].apply(f);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let f=i.knownActions;for(let a=0,u=f.length;a!==u;++a){let d=f[a];this._deactivateAction(d);let o=d._cacheIndex,c=t[t.length-1];d._cacheIndex=null,d._byClipCacheIndex=null,c._cacheIndex=o,t[o]=c,t.pop(),this._removeInactiveBindingsForAction(d)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let f in n){let a=n[f].actionByRoot,u=a[t];u!==void 0&&(this._deactivateAction(u),this._removeInactiveAction(u))}let r=this._bindingsByRootAndName,i=r[t];if(i!==void 0)for(let f in i){let a=i[f];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},vo=class extends hi{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=n;for(let i=0;i<this.textures.length;i++){let f=new xs(null,e,t,n);f.isRenderTargetTexture=!0,f.renderTarget=this,this.textures[i]=f}this._setTextureOptions(r)}},lo=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},a1=0,zo=class extends pn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.usage=Hu,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,r=t.length;n<r;n++){let i=t[n];Array.isArray(i)?this.uniforms.push(i.map(f=>f.clone())):this.uniforms.push(i.clone())}return this}clone(){return new this.constructor().copy(this)}},Po=class extends Os{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},po=class{constructor(e,t,n,r,i,f=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=i,this.normalized=f,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},C3=new ge,ho=class{constructor(e,t,n=0,r=1/0){this.ray=new hr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return C3.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(C3),this}intersectObject(e,t=!0,n=[]){return mv(e,this,n,t),n.sort(Q3),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mv(e[r],this,n,t);return n.sort(Q3),n}};function Q3(s,e){return s.distance-e.distance}function mv(s,e,t,n){let r=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let i=s.children;for(let f=0,a=i.length;f<a;f++)mv(i[f],e,t,!0)}}var mo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},xo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Xo=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},zl=class zl{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};zl.prototype.isMatrix2=!0;var bo=zl,B3=new ne,Ea=class{constructor(e=new ne(1/0,1/0),t=new ne(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=B3.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,B3).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_3=new j,Vd=new j,ii=new j,fi=new j,sv=new j,u1=new j,d1=new j,yo=class{constructor(e=new j,t=new j){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_3.subVectors(e,this.start),Vd.subVectors(this.end,this.start);let n=Vd.dot(Vd);if(n===0)return 0;let i=Vd.dot(_3)/n;return t&&(i=Fe(i,0,1)),i}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=u1,n=d1){let r=10000000000000001e-32,i,f,a=this.start,u=e.start,d=this.end,o=e.end;ii.subVectors(d,a),fi.subVectors(o,u),sv.subVectors(a,u);let c=ii.dot(ii),v=fi.dot(fi),l=fi.dot(sv);if(c<=r&&v<=r)return t.copy(a),n.copy(u),t.distanceToSquared(n);if(c<=r)i=0,f=l/v,f=Fe(f,0,1);else{let z=ii.dot(sv);if(v<=r)f=0,i=Fe(-z/c,0,1);else{let h=ii.dot(fi),P=c*v-h*h;P!==0?i=Fe((h*l-z*v)/P,0,1):i=0,f=(h*i+l)/v,f<0?(f=0,i=Fe(-z/c,0,1)):f>1&&(f=1,i=Fe((h-z)/c,0,1))}}return t.copy(a).addScaledVector(ii,i),n.copy(u).addScaledVector(fi,f),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},$3=new j,Oo=class extends dt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ee,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let f=0,a=1,u=32;f<u;f++,a++){let d=f/u*Math.PI*2,o=a/u*Math.PI*2;r.push(Math.cos(d),Math.sin(d),1,Math.cos(o),Math.sin(o),1)}n.setAttribute("position",new Ae(r,3));let i=new Ft({fog:!1,toneMapped:!1});this.cone=new yn(n,i),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),$3.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt($3),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Mr=new j,Td=new ge,iv=new ge,Vo=class extends yn{constructor(e){let t=z7(e),n=new Ee,r=[],i=[];for(let d=0;d<t.length;d++){let o=t[d];o.parent&&o.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),i.push(0,0,0),i.push(0,0,0))}n.setAttribute("position",new Ae(r,3)),n.setAttribute("color",new Ae(i,3));let f=new Ft({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,f),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Te(255),u=new Te(65280);this.setColors(a,u)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,r=n.getAttribute("position");iv.copy(this.root.matrixWorld).invert();for(let i=0,f=0;i<t.length;i++){let a=t[i];a.parent&&a.parent.isBone&&(Td.multiplyMatrices(iv,a.matrixWorld),Mr.setFromMatrixPosition(Td),r.setXYZ(f,Mr.x,Mr.y,Mr.z),Td.multiplyMatrices(iv,a.parent.matrixWorld),Mr.setFromMatrixPosition(Td),r.setXYZ(f+1,Mr.x,Mr.y,Mr.z),f+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let r=this.geometry.getAttribute("color");for(let i=0;i<r.count;i+=2)r.setXYZ(i,e.r,e.g,e.b),r.setXYZ(i+1,t.r,t.g,t.b);return r.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function z7(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...z7(s.children[t]));return e}var To=class extends Xt{constructor(e,t,n){let r=new br(t,4,2),i=new Qn({wireframe:!0,fog:!1,toneMapped:!1});super(r,i),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},o1=new j,e9=new Te,t9=new Te,Zo=class extends dt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let r=new Li(t);r.rotateY(Math.PI*.5),this.material=new Qn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let i=r.getAttribute("position"),f=new Float32Array(i.count*3);r.setAttribute("color",new Pt(f,3)),this.add(new Xt(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");e9.copy(this.light.color),t9.copy(this.light.groundColor);for(let n=0,r=t.count;n<r;n++){let i=n<r/2?e9:t9;t.setXYZ(n,i.r,i.g,i.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(o1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ao=class extends yn{constructor(e=10,t=10,n=4473924,r=8947848){n=new Te(n),r=new Te(r);let i=t/2,f=e/t,a=e/2,u=[],d=[];for(let v=0,l=0,z=-a;v<=t;v++,z+=f){u.push(-a,0,z,a,0,z),u.push(z,0,-a,z,0,a);let h=v===i?n:r;h.toArray(d,l),l+=3,h.toArray(d,l),l+=3,h.toArray(d,l),l+=3,h.toArray(d,l),l+=3}let o=new Ee;o.setAttribute("position",new Ae(u,3)),o.setAttribute("color",new Ae(d,3));let c=new Ft({vertexColors:!0,toneMapped:!1});super(o,c),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Wo=class extends yn{constructor(e=10,t=16,n=8,r=64,i=4473924,f=8947848){i=new Te(i),f=new Te(f);let a=[],u=[];if(t>1)for(let c=0;c<t;c++){let v=c/t*(Math.PI*2),l=Math.sin(v)*e,z=Math.cos(v)*e;a.push(0,0,0),a.push(l,0,z);let h=c&1?i:f;u.push(h.r,h.g,h.b),u.push(h.r,h.g,h.b)}for(let c=0;c<n;c++){let v=c&1?i:f,l=e-e/n*c;for(let z=0;z<r;z++){let h=z/r*(Math.PI*2),P=Math.sin(h)*l,p=Math.cos(h)*l;a.push(P,0,p),u.push(v.r,v.g,v.b),h=(z+1)/r*(Math.PI*2),P=Math.sin(h)*l,p=Math.cos(h)*l,a.push(P,0,p),u.push(v.r,v.g,v.b)}}let d=new Ee;d.setAttribute("position",new Ae(a,3)),d.setAttribute("color",new Ae(u,3));let o=new Ft({vertexColors:!0,toneMapped:!1});super(d,o),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},n9=new j,Zd=new j,r9=new j,jo=class extends dt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new Ee;r.setAttribute("position",new Ae([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let i=new Ft({fog:!1,toneMapped:!1});this.lightPlane=new wn(r,i),this.add(this.lightPlane),r=new Ee,r.setAttribute("position",new Ae([0,0,0,0,0,1],3)),this.targetLine=new wn(r,i),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),n9.setFromMatrixPosition(this.light.matrixWorld),Zd.setFromMatrixPosition(this.light.target.matrixWorld),r9.subVectors(Zd,n9),this.lightPlane.lookAt(Zd),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Zd),this.targetLine.scale.z=r9.length()}},Ad=new j,Tt=new Hs,qo=class extends yn{constructor(e){let t=new Ee,n=new Ft({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],i=[],f={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(z,h){u(z),u(h)}function u(z){r.push(0,0,0),i.push(0,0,0),f[z]===void 0&&(f[z]=[]),f[z].push(r.length/3-1)}t.setAttribute("position",new Ae(r,3)),t.setAttribute("color",new Ae(i,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=f,this.update();let d=new Te(16755200),o=new Te(16711680),c=new Te(43775),v=new Te(16777215),l=new Te(3355443);this.setColors(d,o,c,v,l)}setColors(e,t,n,r,i){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,i.r,i.g,i.b),a.setXYZ(41,i.r,i.g,i.b),a.setXYZ(42,i.r,i.g,i.b),a.setXYZ(43,i.r,i.g,i.b),a.setXYZ(44,i.r,i.g,i.b),a.setXYZ(45,i.r,i.g,i.b),a.setXYZ(46,i.r,i.g,i.b),a.setXYZ(47,i.r,i.g,i.b),a.setXYZ(48,i.r,i.g,i.b),a.setXYZ(49,i.r,i.g,i.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,r=1,i,f;if(Tt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)i=1,f=0;else if(this.camera.coordinateSystem===Pn)i=-1,f=1;else if(this.camera.coordinateSystem===Rr)i=0,f=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Wt("c",t,e,Tt,0,0,i),Wt("t",t,e,Tt,0,0,f),Wt("n1",t,e,Tt,-n,-r,i),Wt("n2",t,e,Tt,n,-r,i),Wt("n3",t,e,Tt,-n,r,i),Wt("n4",t,e,Tt,n,r,i),Wt("f1",t,e,Tt,-n,-r,f),Wt("f2",t,e,Tt,n,-r,f),Wt("f3",t,e,Tt,-n,r,f),Wt("f4",t,e,Tt,n,r,f),Wt("u1",t,e,Tt,n*.7,r*1.1,i),Wt("u2",t,e,Tt,-n*.7,r*1.1,i),Wt("u3",t,e,Tt,0,r*2,i),Wt("cf1",t,e,Tt,-n,0,f),Wt("cf2",t,e,Tt,n,0,f),Wt("cf3",t,e,Tt,0,-r,f),Wt("cf4",t,e,Tt,0,r,f),Wt("cn1",t,e,Tt,-n,0,i),Wt("cn2",t,e,Tt,n,0,i),Wt("cn3",t,e,Tt,0,-r,i),Wt("cn4",t,e,Tt,0,r,i),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Wt(s,e,t,n,r,i,f){Ad.set(r,i,f).unproject(n);let a=e[s];if(a!==void 0){let u=t.getAttribute("position");for(let d=0,o=a.length;d<o;d++)u.setXYZ(a[d],Ad.x,Ad.y,Ad.z)}}var Wd=new Rt,Ho=class extends yn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),i=new Ee;i.setIndex(new Pt(n,1)),i.setAttribute("position",new Pt(r,3)),super(i,new Ft({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Wd.setFromObject(this.object),Wd.isEmpty())return;let e=Wd.min,t=Wd.max,n=this.geometry.attributes.position,r=n.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Mo=class extends yn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],i=new Ee;i.setIndex(new Pt(n,1)),i.setAttribute("position",new Ae(r,3)),super(i,new Ft({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Lo=class extends wn{constructor(e,t=1,n=16776960){let r=n,i=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],f=new Ee;f.setAttribute("position",new Ae(i,3)),f.computeBoundingSphere(),super(f,new Ft({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],u=new Ee;u.setAttribute("position",new Ae(a,3)),u.computeBoundingSphere(),this.add(new Xt(u,new Qn({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},s9=new j,jd,fv,No=class extends dt{constructor(e=new j(0,0,1),t=new j(0,0,0),n=1,r=16776960,i=n*.2,f=i*.2){super(),this.type="ArrowHelper",jd===void 0&&(jd=new Ee,jd.setAttribute("position",new Ae([0,0,0,0,1,0],3)),fv=new Zi(.5,1,5,1),fv.translate(0,-.5,0)),this.position.copy(t),this.line=new wn(jd,new Ft({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Xt(fv,new Qn({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,f)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{s9.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(s9,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ro=class extends yn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Ee;r.setAttribute("position",new Ae(t,3)),r.setAttribute("color",new Ae(n,3));let i=new Ft({vertexColors:!0,toneMapped:!1});super(r,i),this.type="AxesHelper"}setColors(e,t,n){let r=new Te,i=this.geometry.attributes.color.array;return r.set(e),r.toArray(i,0),r.toArray(i,3),r.set(t),r.toArray(i,6),r.toArray(i,9),r.set(n),r.toArray(i,12),r.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},So=class{constructor(){this.type="ShapePath",this.color=new Te,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new kr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,f){return this.currentPath.bezierCurveTo(e,t,n,r,i,f),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(u,d){let o=!1,c=d.length;for(let v=0,l=c-1;v<c;l=v++){let z=d[v],h=d[l];z.y>u.y!=h.y>u.y&&u.x<(h.x-z.x)*(u.y-z.y)/(h.y-z.y)+z.x&&(o=!o)}return o}function t(u,d){let o=d.getCenter(new ne);if(e(o,u))return o;let c=o.y,v=[],l=u.length;for(let z=0;z<l;z++){let h=u[z],P=u[(z+1)%l];if(h.y>c!=P.y>c){let p=h.x+(c-h.y)*(P.x-h.x)/(P.y-h.y);v.push(p)}}return v.length>1&&(v.sort((z,h)=>z-h),o.x=(v[0]+v[1])/2),o}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(be('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let r=n==="nonzero"?(u=>u!==0):(u=>(u&1)!==0),i=[];for(let u of this.subPaths){let d=u.getPoints();if(d.length<3)continue;let o=Zn.area(d);if(o===0)continue;let c=new Ea;for(let v=0;v<d.length;v++)c.expandByPoint(d[v]);i.push({subPath:u,points:d,boundingBox:c,interiorPoint:t(d,c),absArea:Math.abs(o),winding:o<0?-1:1,container:null,exclude:!1,role:null})}i.sort((u,d)=>d.absArea-u.absArea);for(let u=0;u<i.length;u++){let d=i[u],o=0;for(let c=u-1;c>=0;c--){let v=i[c];if(v.boundingBox.containsBox(d.boundingBox)&&e(d.interiorPoint,v.points)){d.container=v.exclude?v.container:v,o=v.winding,d.winding+=o;break}}r(d.winding)===r(o)&&(d.exclude=!0)}for(let u of i)u.exclude||(u.role=u.container===null||u.container.role==="hole"?"outer":"hole");let f=[],a=new Map;for(let u of i){if(u.exclude||u.role!=="outer")continue;let d=new Fr;d.curves=u.subPath.curves,f.push(d),a.set(u,d)}for(let u of i){if(u.exclude||u.role!=="hole")continue;let d=a.get(u.container);if(!d)continue;let o=new kr;o.curves=u.subPath.curves,d.holes.push(o)}return f}},Uo=class extends pn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function c1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function v1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function l1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function cc(s,e,t,n){let r=z1(n);switch(t){case rc:return s*e;case Ba:return s*e/r.components*r.byteLength;case Bi:return s*e/r.components*r.byteLength;case Vr:return s*e*2/r.components*r.byteLength;case _a:return s*e*2/r.components*r.byteLength;case sc:return s*e*3/r.components*r.byteLength;case un:return s*e*4/r.components*r.byteLength;case $a:return s*e*4/r.components*r.byteLength;case _i:case $i:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ef:case tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tu:case ru:return Math.max(s,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(s,8)*Math.max(e,8)/2;case su:case iu:case au:case uu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fu:case nf:case du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case xu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Tu:case Zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Au:case Wu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case rf:case ju:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z1(s){switch(s){case on:case $o:return{byteLength:1,components:1};case Us:case ec:case qn:return{byteLength:2,components:1};case Ca:case Qa:return{byteLength:2,components:4};case On:case Ja:case $t:return{byteLength:4,components:1};case tc:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Yo=class{static contain(e,t){return c1(e,t)}static cover(e,t){return v1(e,t)}static fill(e){return l1(e)}static getByteLength(e,t,n,r){return cc(e,t,n,r)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function S7(){let s=null,e=!1,t=null,n=null;function r(i,f){n=s.requestAnimationFrame(r),t(i,f)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(r),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(i){t=i},setContext:function(i){s=i}}}function P1(s){let e=new WeakMap;function t(a,u){let d=a.array,o=a.usage,c=d.byteLength,v=s.createBuffer();s.bindBuffer(u,v),s.bufferData(u,d,o),a.onUploadCallback();let l;if(d instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)l=s.HALF_FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)l=s.SHORT;else if(d instanceof Uint32Array)l=s.UNSIGNED_INT;else if(d instanceof Int32Array)l=s.INT;else if(d instanceof Int8Array)l=s.BYTE;else if(d instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:l,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,u,d){let o=u.array,c=u.updateRanges;if(s.bindBuffer(d,a),c.length===0)s.bufferSubData(d,0,o);else{c.sort((l,z)=>l.start-z.start);let v=0;for(let l=1;l<c.length;l++){let z=c[v],h=c[l];h.start<=z.start+z.count+1?z.count=Math.max(z.count,h.start+h.count-z.start):(++v,c[v]=h)}c.length=v+1;for(let l=0,z=c.length;l<z;l++){let h=c[l];s.bufferSubData(d,h.start*o.BYTES_PER_ELEMENT,o,h.start,h.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function i(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(s.deleteBuffer(u.buffer),e.delete(a))}function f(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let o=e.get(a);(!o||o.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let d=e.get(a);if(d===void 0)e.set(a,t(a,u));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,u),d.version=a.version}}return{get:r,remove:i,update:f}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,j1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,q1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,G1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ap=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e5=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n5=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,r5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s5=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u5=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d5=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o5=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,z5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p5=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m5=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b5=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y5=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O5=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V5=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,T5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A5=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W5=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j5=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,q5=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H5=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M5=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L5=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,N5=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R5=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,S5=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,U5=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y5=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w5=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G5=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k5=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F5=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g5=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,D5=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K5=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E5=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I5=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J5=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:p1,alphahash_pars_fragment:h1,alphamap_fragment:m1,alphamap_pars_fragment:x1,alphatest_fragment:X1,alphatest_pars_fragment:b1,aomap_fragment:y1,aomap_pars_fragment:O1,batching_pars_vertex:V1,batching_vertex:T1,begin_vertex:Z1,beginnormal_vertex:A1,bsdfs:W1,iridescence_fragment:j1,bumpmap_pars_fragment:q1,clipping_planes_fragment:H1,clipping_planes_pars_fragment:M1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:N1,color_fragment:R1,color_pars_fragment:S1,color_pars_vertex:U1,color_vertex:Y1,common:w1,defaultnormal_vertex:G1,displacementmap_pars_vertex:k1,displacementmap_vertex:F1,emissivemap_fragment:g1,emissivemap_pars_fragment:D1,colorspace_fragment:K1,colorspace_pars_fragment:E1,envmap_fragment:I1,envmap_common_pars_fragment:J1,envmap_pars_fragment:C1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:ap,envmap_vertex:B1,fog_vertex:_1,fog_pars_vertex:$1,fog_fragment:ep,fog_pars_fragment:tp,gradientmap_pars_fragment:np,lightmap_pars_fragment:rp,lights_lambert_fragment:sp,lights_lambert_pars_fragment:ip,lights_pars_begin:fp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:op,lights_phong_pars_fragment:cp,lights_physical_fragment:vp,lights_physical_pars_fragment:lp,lights_fragment_begin:zp,lights_fragment_maps:Pp,lights_fragment_end:pp,lightprobes_pars_fragment:hp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:bp,map_fragment:yp,map_pars_fragment:Op,map_particle_fragment:Vp,map_particle_pars_fragment:Tp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Wp,morphcolor_vertex:jp,morphnormal_vertex:qp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Mp,normal_fragment_begin:Lp,normal_fragment_maps:Np,normal_pars_fragment:Rp,normal_pars_vertex:Sp,normal_vertex:Up,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Fp,opaque_fragment:gp,packing:Dp,premultiplied_alpha_fragment:Kp,project_vertex:Ep,dithering_fragment:Ip,dithering_pars_fragment:Jp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:_p,shadowmap_vertex:$p,shadowmask_pars_fragment:e5,skinbase_vertex:t5,skinning_pars_vertex:n5,skinning_vertex:r5,skinnormal_vertex:s5,specularmap_fragment:i5,specularmap_pars_fragment:f5,tonemapping_fragment:a5,tonemapping_pars_fragment:u5,transmission_fragment:d5,transmission_pars_fragment:o5,uv_pars_fragment:c5,uv_pars_vertex:v5,uv_vertex:l5,worldpos_vertex:z5,background_vert:P5,background_frag:p5,backgroundCube_vert:h5,backgroundCube_frag:m5,cube_vert:x5,cube_frag:X5,depth_vert:b5,depth_frag:y5,distance_vert:O5,distance_frag:V5,equirect_vert:T5,equirect_frag:Z5,linedashed_vert:A5,linedashed_frag:W5,meshbasic_vert:j5,meshbasic_frag:q5,meshlambert_vert:H5,meshlambert_frag:M5,meshmatcap_vert:L5,meshmatcap_frag:N5,meshnormal_vert:R5,meshnormal_frag:S5,meshphong_vert:U5,meshphong_frag:Y5,meshphysical_vert:w5,meshphysical_frag:G5,meshtoon_vert:k5,meshtoon_frag:F5,points_vert:g5,points_frag:D5,shadow_vert:K5,shadow_frag:E5,sprite_vert:I5,sprite_frag:J5},Oe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},gn={basic:{uniforms:tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:tn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:tn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:tn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:tn([Oe.points,Oe.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:tn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:tn([Oe.common,Oe.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:tn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:tn([Oe.sprite,Oe.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:tn([Oe.common,Oe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:tn([Oe.lights,Oe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};gn.physical={uniforms:tn([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var vc={r:0,b:0,g:0},C5=new ge,U7=new Ke;U7.set(-1,0,0,0,1,0,0,0,1);function Q5(s,e,t,n,r,i){let f=new Te(0),a=r===!0?0:1,u,d,o=null,c=0,v=null;function l(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let X=x.backgroundBlurriness>0;b=e.get(b,X)}return b}function z(x){let b=!1,X=l(x);X===null?P(f,a):X&&X.isColor&&(P(X,1),b=!0);let Z=s.xr.getEnvironmentBlendMode();Z==="additive"?t.buffers.color.setClear(0,0,0,1,i):Z==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,i),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function h(x,b){let X=l(b);X&&X.isCubeTexture?(d===void 0&&(d=new Xt(new Gr(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Ys(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(Z,T,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=X,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(C5.makeRotationFromEuler(b.backgroundRotation)).transpose(),X.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(U7),d.material.toneMapped=tt.getTransfer(X.colorSpace)!==ct,(o!==X||c!==X.version||v!==s.toneMapping)&&(d.material.needsUpdate=!0,o=X,c=X.version,v=s.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):X&&X.isTexture&&(u===void 0&&(u=new Xt(new Xr(2,2),new Kt({name:"BackgroundMaterial",uniforms:Ys(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=X,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=tt.getTransfer(X.colorSpace)!==ct,X.matrixAutoUpdate===!0&&X.updateMatrix(),u.material.uniforms.uvTransform.value.copy(X.matrix),(o!==X||c!==X.version||v!==s.toneMapping)&&(u.material.needsUpdate=!0,o=X,c=X.version,v=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function P(x,b){x.getRGB(vc,il(s)),t.buffers.color.setClear(vc.r,vc.g,vc.b,b,i)}function p(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return f},setClearColor:function(x,b=1){f.set(x),a=b,P(f,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,P(f,a)},render:z,addToRenderList:h,dispose:p}}function B5(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},r=v(null),i=r,f=!1;function a(H,R,g,M,U){let F=!1,k=c(H,M,g,R);i!==k&&(i=k,d(i.object)),F=l(H,M,g,U),F&&z(H,M,g,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(F||f)&&(f=!1,X(H,R,g,M),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function u(){return s.createVertexArray()}function d(H){return s.bindVertexArray(H)}function o(H){return s.deleteVertexArray(H)}function c(H,R,g,M){let U=M.wireframe===!0,F=n[R.id];F===void 0&&(F={},n[R.id]=F);let k=H.isInstancedMesh===!0?H.id:0,se=F[k];se===void 0&&(se={},F[k]=se);let K=se[g.id];K===void 0&&(K={},se[g.id]=K);let B=K[U];return B===void 0&&(B=v(u()),K[U]=B),B}function v(H){let R=[],g=[],M=[];for(let U=0;U<t;U++)R[U]=0,g[U]=0,M[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:g,attributeDivisors:M,object:H,attributes:{},index:null}}function l(H,R,g,M){let U=i.attributes,F=R.attributes,k=0,se=g.getAttributes();for(let K in se)if(se[K].location>=0){let te=U[K],We=F[K];if(We===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(We=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(We=H.instanceColor)),te===void 0||te.attribute!==We||We&&te.data!==We.data)return!0;k++}return i.attributesNum!==k||i.index!==M}function z(H,R,g,M){let U={},F=R.attributes,k=0,se=g.getAttributes();for(let K in se)if(se[K].location>=0){let te=F[K];te===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(te=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(te=H.instanceColor));let We={};We.attribute=te,te&&te.data&&(We.data=te.data),U[K]=We,k++}i.attributes=U,i.attributesNum=k,i.index=M}function h(){let H=i.newAttributes;for(let R=0,g=H.length;R<g;R++)H[R]=0}function P(H){p(H,0)}function p(H,R){let g=i.newAttributes,M=i.enabledAttributes,U=i.attributeDivisors;g[H]=1,M[H]===0&&(s.enableVertexAttribArray(H),M[H]=1),U[H]!==R&&(s.vertexAttribDivisor(H,R),U[H]=R)}function x(){let H=i.newAttributes,R=i.enabledAttributes;for(let g=0,M=R.length;g<M;g++)R[g]!==H[g]&&(s.disableVertexAttribArray(g),R[g]=0)}function b(H,R,g,M,U,F,k){k===!0?s.vertexAttribIPointer(H,R,g,U,F):s.vertexAttribPointer(H,R,g,M,U,F)}function X(H,R,g,M){h();let U=M.attributes,F=g.getAttributes(),k=R.defaultAttributeValues;for(let se in F){let K=F[se];if(K.location>=0){let B=U[se];if(B===void 0&&(se==="instanceMatrix"&&H.instanceMatrix&&(B=H.instanceMatrix),se==="instanceColor"&&H.instanceColor&&(B=H.instanceColor)),B!==void 0){let te=B.normalized,We=B.itemSize,Ye=e.get(B);if(Ye===void 0)continue;let J=Ye.buffer,D=Ye.type,re=Ye.bytesPerElement,fe=D===s.INT||D===s.UNSIGNED_INT||B.gpuType===Ja;if(B.isInterleavedBufferAttribute){let ue=B.data,Re=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,ft=B.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let we=0;we<K.locationSize;we++)p(K.location+we,ue.meshPerAttribute);H.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let we=0;we<K.locationSize;we++)P(K.location+we);s.bindBuffer(s.ARRAY_BUFFER,J);for(let we=0;we<K.locationSize;we++)b(K.location+we,We/K.locationSize,D,te,Re*re,(ft+We/K.locationSize*we)*re,fe)}else{if(B.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)p(K.location+ue,B.meshPerAttribute);H.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ue=0;ue<K.locationSize;ue++)P(K.location+ue);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ue=0;ue<K.locationSize;ue++)b(K.location+ue,We/K.locationSize,D,te,We*re,We/K.locationSize*ue*re,fe)}}else if(k!==void 0){let te=k[se];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(K.location,te);break;case 3:s.vertexAttrib3fv(K.location,te);break;case 4:s.vertexAttrib4fv(K.location,te);break;default:s.vertexAttrib1fv(K.location,te)}}}}x()}function Z(){q();for(let H in n){let R=n[H];for(let g in R){let M=R[g];for(let U in M){let F=M[U];for(let k in F)o(F[k].object),delete F[k];delete M[U]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let R=n[H.id];for(let g in R){let M=R[g];for(let U in M){let F=M[U];for(let k in F)o(F[k].object),delete F[k];delete M[U]}}delete n[H.id]}function m(H){for(let R in n){let g=n[R];for(let M in g){let U=g[M];if(U[H.id]===void 0)continue;let F=U[H.id];for(let k in F)o(F[k].object),delete F[k];delete U[H.id]}}}function y(H){for(let R in n){let g=n[R],M=H.isInstancedMesh===!0?H.id:0,U=g[M];if(U!==void 0){for(let F in U){let k=U[F];for(let se in k)o(k[se].object),delete k[se];delete U[F]}delete g[M],Object.keys(g).length===0&&delete n[R]}}}function q(){A(),f=!0,i!==r&&(i=r,d(i.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:q,resetDefaultState:A,dispose:Z,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:h,enableAttribute:P,disableUnusedAttributes:x}}function _5(s,e,t){let n;function r(u){n=u}function i(u,d){s.drawArrays(n,u,d),t.update(d,n,1)}function f(u,d,o){o!==0&&(s.drawArraysInstanced(n,u,d,o),t.update(d,n,o))}function a(u,d,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,o);let v=0;for(let l=0;l<o;l++)v+=d[l];t.update(v,n,1)}this.setMode=r,this.render=i,this.renderInstances=f,this.renderMultiDraw=a}function $5(s,e,t,n){let r;function i(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function f(m){return!(m!==un&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let y=m===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==on&&m!==$t&&!y&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function u(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",o=u(d);o!==d&&(be("WebGLRenderer:",d,"not supported, using",o,"instead."),d=o);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),z=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=s.getParameter(s.MAX_TEXTURE_SIZE),P=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),X=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Z=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:u,textureFormatReadable:f,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:c,maxTextures:l,maxVertexTextures:z,maxTextureSize:h,maxCubemapSize:P,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:X,maxSamples:Z,samples:T}}function eh(s){let e=this,t=null,n=0,r=!1,i=!1,f=new Tn,a=new Ke,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,v){let l=c.length!==0||v||n!==0||r;return r=v,n=c.length,l},this.beginShadows=function(){i=!0,o(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(c,v){t=o(c,v,0)},this.setState=function(c,v,l){let z=c.clippingPlanes,h=c.clipIntersection,P=c.clipShadows,p=s.get(c);if(!r||z===null||z.length===0||i&&!P)i?o(null):d();else{let x=i?0:n,b=x*4,X=p.clippingState||null;u.value=X,X=o(z,v,b,l);for(let Z=0;Z!==b;++Z)X[Z]=t[Z];p.clippingState=X,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=x}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function o(c,v,l,z){let h=c!==null?c.length:0,P=null;if(h!==0){if(P=u.value,z!==!0||P===null){let p=l+h*4,x=v.matrixWorldInverse;a.getNormalMatrix(x),(P===null||P.length<p)&&(P=new Float32Array(p));for(let b=0,X=l;b!==h;++b,X+=4)f.copy(c[b]).applyMatrix4(x,a),f.normal.toArray(P,X),P[X+3]=f.constant}u.value=P,u.needsUpdate=!0}return e.numPlanes=h,e.numIntersection=0,P}}var ff=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Gr(5,5,5),i=new Kt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gt,blending:Er});i.uniforms.tEquirect.value=t;let f=new Xt(r,i),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=bt),new Ls(1,10,this).update(e,f),t.minFilter=a,f.geometry.dispose(),f.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(t,n,r);e.setRenderTarget(i)}},P7=256,th=3,nh=20,Y7=256,w7=16,rh=3,sh=new j,ih=new Te,Nu=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Xt(new Gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:f=256,position:a=sh}=i,u=this._renderer;this._setSize(f);let d=this._allocateTarget(),o=this._getSourceTarget(!0);t>0&&(o.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,v=u.autoClearColor,l=u.autoClearDepth,z=u.autoClearStencil,h=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,h===null&&(e.background=u.getClearColor(ih));let P=new Ls(n,r,o);return P.position.copy(a),P.update(u,e),u.autoClear=c,u.autoClearColor=v,u.autoClearDepth=l,u.autoClearStencil=z,e.background=h,t>0&&(o.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m7(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h7(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(P7,rl(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===Jr?this._setSize(e.image.length===0?P7:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=p7(e,!1,!1),n=Math.log2(e)-th;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p7(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let f=e.width>>t;e.viewport.set(0,0,f,f),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tr||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=m7()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h7()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fh(),this._integrationMaterial=ah());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(t/w7);for(let f=0;f<=n;f++){let a=s.lodToRoughness(f,n);if(f>n-rh)i.roughness.value=a,this._renderCube(e,f,this._integrationMaterial);else{let u=a>0?Math.log2(t)+.5*Math.log2(6/(Y7*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=u,this._renderCube(e,f,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function p7(s,e,t){return new ff(s,{minFilter:jn,generateMipmaps:e,type:qn,colorSpace:li,depthBuffer:t})}function Su(s,e,t){return new Kt({name:s,uniforms:e,vertexShader:_e.cube_vert,fragmentShader:t,side:gt,blending:Er,depthTest:!1,depthWrite:!1})}function fh(){return Su("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Y7}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ah(){return Su("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w7}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uh(){return Su("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function h7(){return Su("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function m7(){return Su("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dh(s){let e=new WeakMap,t=new WeakMap,n=null;function r(v,l=!1){return v==null?null:l?f(v):i(v)}function i(v){if(v&&v.isTexture){let l=v.mapping;if(l===Ji||l===Ci)if(e.has(v)){let z=e.get(v).texture;return a(z,v.mapping)}else{let z=v.image;if(z&&z.height>0){let h=new ff(z.height);return h.fromEquirectangularTexture(s,v),e.set(v,h),v.addEventListener("dispose",d),a(h.texture,v.mapping)}else return null}}return v}function f(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){let l=v.mapping,z=l===Ji||l===Ci,h=l===tr||l===Jr;if(z||h){let P=t.get(v),p=P!==void 0?P.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==p)return n===null&&(n=new Nu(s)),P=z?n.fromEquirectangular(v,P):n.fromCubemap(v,P),P.texture.pmremVersion=v.pmremVersion,t.set(v,P),P.texture;if(P!==void 0)return P.texture;{let x=v.image;return z&&x&&x.height>0||h&&x&&u(x)?(n===null&&(n=new Nu(s)),P=z?n.fromEquirectangular(v):n.fromCubemap(v),P.texture.pmremVersion=v.pmremVersion,t.set(v,P),v.addEventListener("dispose",o),P.texture):null}}}return v}function a(v,l){return l===Ji?v.mapping=tr:l===Ci&&(v.mapping=Jr),v}function u(v){let l=0,z=6;for(let h=0;h<z;h++)v[h]!==void 0&&l++;return l===z}function d(v){let l=v.target;l.removeEventListener("dispose",d);let z=e.get(l);z!==void 0&&(e.delete(l),z.dispose())}function o(v){let l=v.target;l.removeEventListener("dispose",o);let z=t.get(l);z!==void 0&&(t.delete(l),z.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:c}}function oh(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=s.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&In("WebGLRenderer: "+n+" extension not supported."),r}}}function ch(s,e,t,n){let r={},i=new WeakMap,f=new FinalizationRegistry(z=>delete r[z]);function a(z){u(z.target)}function u(z){z.index!==null&&e.remove(z.index);for(let P in z.attributes)e.remove(z.attributes[P]);z.removeEventListener("dispose",a),delete r[z.id],f.unregister(z);let h=i.get(z);h&&(e.remove(h),i.delete(z)),n.releaseStatesOfGeometry(z),z.isInstancedBufferGeometry===!0&&delete z._maxInstanceCount,t.memory.geometries--}function d(z,h){return r[h.id]!==void 0||(h.addEventListener("dispose",a),r[h.id]=new WeakRef(h),f.register(h,h.id,h),t.memory.geometries++),h}function o(z){let h=z.attributes;for(let P in h)e.update(h[P],s.ARRAY_BUFFER)}function c(z){let h=z.index,P=z.attributes.position,p=0;if(P===void 0)return;let x=h!==null?h.array.length:P.array.length/3-1,b=P.count>=65535?xi:mi,X=new b(Math.ceil(x/3)*6,1),Z=X.array;if(h!==null){let m=h.array;p=h.version;for(let y=0,q=0;y<x;y+=3){let A=m[y+0],H=m[y+1],R=m[y+2];Z[q++]=A,Z[q++]=H,Z[q++]=H,Z[q++]=R,Z[q++]=R,Z[q++]=A}}else{p=P.version;for(let m=0,y=0;m<x;m+=3){let q=m+0,A=m+1,H=m+2;Z[y++]=q,Z[y++]=A,Z[y++]=A,Z[y++]=H,Z[y++]=H,Z[y++]=q}}X.version=p;let T=i.get(z);T&&e.remove(T),i.set(z,X)}function v(z){let h=i.get(z);if(h){let P=z.index;P!==null&&h.version<P.version&&c(z)}else c(z);return i.get(z)}function l(){for(let z in r){let h=r[z].deref();h!==void 0&&u(h)}}return{get:d,update:o,getWireframeAttribute:v,dispose:l}}function vh(s,e,t){let n;function r(c){n=c}let i,f;function a(c){i=c.type,f=c.bytesPerElement}function u(c,v){s.drawElements(n,v,i,c*f),t.update(v,n,1)}function d(c,v,l){l!==0&&(s.drawElementsInstanced(n,v,i,c*f,l),t.update(v,n,l))}function o(c,v,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,i,c,0,l);let h=0;for(let P=0;P<l;P++)h+=v[P];t.update(h,n,1)}this.setMode=r,this.setIndex=a,this.render=u,this.renderInstances=d,this.renderMultiDraw=o}function lh(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(i,f,a){switch(t.calls++,f){case s.TRIANGLES:t.triangles+=a*(i/3);break;case s.LINES:t.lines+=a*(i/2);break;case s.LINE_STRIP:t.lines+=a*(i-1);break;case s.LINE_LOOP:t.lines+=a*i;break;case s.POINTS:t.points+=a*i;break;default:Ne("WebGLInfo: Unknown draw mode:",f);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function zh(s,e,t){let n=new WeakMap,r=new lt;function i(f,a,u){let d=f.morphTargetInfluences,o=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=o!==void 0?o.length:0,v=n.get(a);if(v===void 0||v.count!==c){let q=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",q)};v!==void 0&&v.texture.dispose();let l=a.morphAttributes.position!==void 0,z=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,P=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;l===!0&&(b=1),z===!0&&(b=2),h===!0&&(b=3);let X=a.attributes.position.count*b,Z=1;X>e.maxTextureSize&&(Z=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);let T=new Float32Array(X*Z*4*c),m=new ms(T,X,Z,c);m.type=$t,m.needsUpdate=!0;let y=b*4;for(let A=0;A<c;A++){let H=P[A],R=p[A],g=x[A],M=X*Z*4*A;for(let U=0;U<H.count;U++){let F=U*y;l===!0&&(r.fromBufferAttribute(H,U),T[M+F+0]=r.x,T[M+F+1]=r.y,T[M+F+2]=r.z,T[M+F+3]=0),z===!0&&(r.fromBufferAttribute(R,U),T[M+F+4]=r.x,T[M+F+5]=r.y,T[M+F+6]=r.z,T[M+F+7]=0),h===!0&&(r.fromBufferAttribute(g,U),T[M+F+8]=r.x,T[M+F+9]=r.y,T[M+F+10]=r.z,T[M+F+11]=g.itemSize===4?r.w:1)}}v={count:c,texture:m,size:new ne(X,Z)},n.set(a,v),a.addEventListener("dispose",q)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",f.morphTexture,t);else{let l=0;for(let h=0;h<d.length;h++)l+=d[h];let z=a.morphTargetsRelative?1:1-l;u.getUniforms().setValue(s,"morphTargetBaseInfluence",z),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:i}}function Ph(s,e,t,n,r){let i=new WeakMap;function f(d){let o=r.render.frame,c=d.geometry,v=e.get(d,c);if(i.get(v)!==o&&(e.update(v),i.set(v,o)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),i.get(d)!==o&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),i.set(d,o))),d.isSkinnedMesh){let l=d.skeleton;i.get(l)!==o&&(l.update(),i.set(l,o))}return v}function a(){i=new WeakMap}function u(d){let o=d.target;o.removeEventListener("dispose",u),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:f,dispose:a}}var ph={[Ko]:"LINEAR_TONE_MAPPING",[Eo]:"REINHARD_TONE_MAPPING",[Io]:"CINEON_TONE_MAPPING",[Jo]:"ACES_FILMIC_TONE_MAPPING",[Qo]:"AGX_TONE_MAPPING",[Bo]:"NEUTRAL_TONE_MAPPING",[Co]:"CUSTOM_TONE_MAPPING"};function hh(s,e,t,n,r,i){let f=new en(e,t,{type:s,depthBuffer:r,stencilBuffer:i,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,u=null,d=null,o=new Ee;o.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let c=new Ni({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Xt(o,c),l=new Ms(-1,1,1,-1,0,1),z=null,h=null,P=!1,p,x=null,b=[],X=!1;this.setSize=function(Z,T){f.setSize(Z,T),a!==null&&a.setSize(Z,T),u!==null&&u.setSize(Z,T);for(let m=0;m<b.length;m++){let y=b[m];y.setSize&&y.setSize(Z,T)}},this.setEffects=function(Z){b=Z,X=b.length>0&&b[0].isRenderPass===!0;let T=f.width,m=f.height;b.length>0&&a===null&&(a=new en(T,m,{type:qn,depthBuffer:!1,stencilBuffer:!1}),u=new en(T,m,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let y=r===!0&&b.some(q=>q.needsDepthTexture===!0);y!==(f.depthTexture!==null)&&(y===!0&&d===null&&(d=new _n(T,m),i===!0&&(d.format=nr,d.type=Cr)),f.dispose(),f.depthTexture=y?d:null,f.resolveDepthBuffer=y,f.storeMultisampledDepthBuffer=y);for(let q=0;q<b.length;q++){let A=b[q];A.setSize&&A.setSize(T,m),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(d)}},this.begin=function(Z,T){if(P||Z.toneMapping===Fn&&b.length===0)return!1;if(x=T,T!==null){let m=T.width,y=T.height;(f.width!==m||f.height!==y)&&this.setSize(m,y)}return X===!1&&Z.setRenderTarget(f),p=Z.toneMapping,Z.toneMapping=Fn,!0},this.hasRenderPass=function(){return X},this.end=function(Z,T){Z.toneMapping=p,P=!0;let m=f,y=a;for(let q=0;q<b.length;q++){let A=b[q];A.enabled!==!1&&(A.render(Z,y,m,T),A.needsSwap!==!1&&(m=y,y=y===a?u:a))}if(z!==Z.outputColorSpace||h!==Z.toneMapping){z=Z.outputColorSpace,h=Z.toneMapping,c.defines={},tt.getTransfer(z)===ct&&(c.defines.SRGB_TRANSFER="");let q=ph[h];q&&(c.defines[q]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=m.texture,Z.setRenderTarget(x),Z.render(v,l),x=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){f.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),o.dispose(),c.dispose()}}var G7=new At,k7=new _n(1,1),F7=new Oi(1),g7=new ms,D7=new xs,K7=new wr,x7=[],X7=[],b7=new Float32Array(16),y7=new Float32Array(9),O7=new Float32Array(4);function af(s,e,t){let n=s[0];if(n<=0||n>0)return s;let r=e*t,i=x7[r];if(i===void 0&&(i=new Float32Array(r),x7[r]=i),e!==0){n.toArray(i,0);for(let f=1,a=0;f!==e;++f)a+=t,s[f].toArray(i,a)}return i}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zc(s,e){let t=X7[e];t===void 0&&(t=new Int32Array(e),X7[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mh(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function Xh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function bh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function yh(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(St(t,n))return;O7.set(n),s.uniformMatrix2fv(this.addr,!1,O7),Ut(t,n)}}function Oh(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(St(t,n))return;y7.set(n),s.uniformMatrix3fv(this.addr,!1,y7),Ut(t,n)}}function Vh(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(St(t,n))return;b7.set(n),s.uniformMatrix4fv(this.addr,!1,b7),Ut(t,n)}}function Th(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Zh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Ah(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function Wh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function jh(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function Hh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function Mh(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function Pc(s){return s.version===0&&(s.compareFunction=uc,s.needsUpdate=!0),s}function Lh(s,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let i;this.type===s.SAMPLER_2D_SHADOW?i=Pc(k7):i=G7,t.setTexture2D(e||i,r)}function Nh(s,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||D7,r)}function Rh(s,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let i;this.type===s.SAMPLER_CUBE_SHADOW?i=Pc(F7):i=K7,t.setTextureCube(e||i,r)}function Sh(s,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||g7,r)}function Uh(s){switch(s){case 5126:return mh;case 35664:return xh;case 35665:return Xh;case 35666:return bh;case 35674:return yh;case 35675:return Oh;case 35676:return Vh;case 5124:case 35670:return Th;case 35667:case 35671:return Zh;case 35668:case 35672:return Ah;case 35669:case 35673:return Wh;case 5125:return jh;case 36294:return qh;case 36295:return Hh;case 36296:return Mh;case 35678:case 36198:case 36298:case 36306:case 35682:return Lh;case 35679:case 36299:case 36307:return Nh;case 35680:case 36300:case 36308:case 36293:return Rh;case 36289:case 36303:case 36311:case 36292:return Sh}}function Yh(s,e){s.uniform1fv(this.addr,e)}function wh(s,e){let t=af(e,this.size,2);s.uniform2fv(this.addr,t)}function Gh(s,e){let t=af(e,this.size,3);s.uniform3fv(this.addr,t)}function kh(s,e){let t=af(e,this.size,4);s.uniform4fv(this.addr,t)}function Fh(s,e){let t=af(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function gh(s,e){let t=af(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Dh(s,e){let t=af(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kh(s,e){s.uniform1iv(this.addr,e)}function Eh(s,e){s.uniform2iv(this.addr,e)}function Ih(s,e){s.uniform3iv(this.addr,e)}function Jh(s,e){s.uniform4iv(this.addr,e)}function Ch(s,e){s.uniform1uiv(this.addr,e)}function Qh(s,e){s.uniform2uiv(this.addr,e)}function Bh(s,e){s.uniform3uiv(this.addr,e)}function _h(s,e){s.uniform4uiv(this.addr,e)}function $h(s,e,t){let n=this.cache,r=e.length,i=zc(t,r);St(n,i)||(s.uniform1iv(this.addr,i),Ut(n,i));let f;this.type===s.SAMPLER_2D_SHADOW?f=Pc(k7):f=G7;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||f,i[a])}function em(s,e,t){let n=this.cache,r=e.length,i=zc(t,r);St(n,i)||(s.uniform1iv(this.addr,i),Ut(n,i));for(let f=0;f!==r;++f)t.setTexture3D(e[f]||D7,i[f])}function tm(s,e,t){let n=this.cache,r=e.length,i=zc(t,r);St(n,i)||(s.uniform1iv(this.addr,i),Ut(n,i));let f;this.type===s.SAMPLER_CUBE_SHADOW?f=Pc(F7):f=K7;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||f,i[a])}function nm(s,e,t){let n=this.cache,r=e.length,i=zc(t,r);St(n,i)||(s.uniform1iv(this.addr,i),Ut(n,i));for(let f=0;f!==r;++f)t.setTexture2DArray(e[f]||g7,i[f])}function rm(s){switch(s){case 5126:return Yh;case 35664:return wh;case 35665:return Gh;case 35666:return kh;case 35674:return Fh;case 35675:return gh;case 35676:return Dh;case 5124:case 35670:return Kh;case 35667:case 35671:return Eh;case 35668:case 35672:return Ih;case 35669:case 35673:return Jh;case 5125:return Ch;case 36294:return Qh;case 36295:return Bh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return $h;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return nm}}var hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uh(t.type)}},ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rm(t.type)}},xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,f=r.length;i!==f;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function V7(s,e){s.seq.push(e),s.map[e.id]=e}function sm(s,e,t){let n=s.name,r=n.length;for(Pl.lastIndex=0;;){let i=Pl.exec(n),f=Pl.lastIndex,a=i[1],u=i[2]==="]",d=i[3];if(u&&(a=a|0),d===void 0||d==="["&&f+2===r){V7(t,d===void 0?new hl(a,s,e):new ml(a,s,e));break}else{let c=t.map[a];c===void 0&&(c=new xl(a),V7(t,c)),t=c}}}var sf=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let f=0;f<n;++f){let a=e.getActiveUniform(t,f),u=e.getUniformLocation(t,a.name);sm(a,u,this)}let r=[],i=[];for(let f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(f):i.push(f);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,f=t.length;i!==f;++i){let a=t[i],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let f=e[r];f.id in t&&n.push(f)}return n}};function T7(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var im=37297,fm=0;function am(s,e){let t=s.split(`
`),n=[],r=Math.max(e-6,0),i=Math.min(e+6,t.length);for(let f=r;f<i;f++){let a=f+1;n.push(`${a===e?">":" "} ${a}: ${t[f]}`)}return n.join(`
`)}var Z7=new Ke;function um(s){tt._getMatrix(Z7,tt.workingColorSpace,s);let e=`mat3( ${Z7.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case zi:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function A7(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=(s.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let f=/ERROR: 0:(\d+)/.exec(i);if(f){let a=parseInt(f[1]);return t.toUpperCase()+`

`+i+`

`+am(s.getShaderSource(e),a)}else return i}function dm(s,e){let t=um(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var om={[Ko]:"Linear",[Eo]:"Reinhard",[Io]:"Cineon",[Jo]:"ACESFilmic",[Qo]:"AgX",[Bo]:"Neutral",[Co]:"Custom"};function cm(s,e){let t=om[e];return t===void 0?(be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new j;function vm(){tt.getLuminanceCoefficients(lc);let s=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lu).join(`
`)}function zm(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pm(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let i=s.getActiveAttrib(e,r),f=i.name,a=1;i.type===s.FLOAT_MAT2&&(a=2),i.type===s.FLOAT_MAT3&&(a=3),i.type===s.FLOAT_MAT4&&(a=4),t[f]={type:i.type,location:s.getAttribLocation(e,f),locationSize:a}}return t}function Lu(s){return s!==""}function W7(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function j7(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(s){return s.replace(pm,hm)}function hm(s,e){let t=_e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xl(t)}var mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q7(s){return s.replace(mm,xm)}function xm(s,e,t,n){let r="";for(let i=parseInt(e);i<parseInt(t);i++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return r}function H7(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Xm={[Ki]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function bm(s){return Xm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ym={[Jr]:"ENVMAP_MODE_REFRACTION"};function Om(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ym[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vm={[Ii]:"ENVMAP_BLENDING_MULTIPLY",[kv]:"ENVMAP_BLENDING_MIX",[Fv]:"ENVMAP_BLENDING_ADD"};function Tm(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Vm[s.combine]||"ENVMAP_BLENDING_NONE"}function Zm(s,e,t,n){let r=s.getContext(),i=t.defines,f=t.vertexShader,a=t.fragmentShader,u=bm(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",o=Om(t),c=Tm(t),v=lm(t),l=zm(i),z=r.createProgram(),h,P,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Lu).join(`
`),h.length>0&&(h+=`
`),P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Lu).join(`
`),P.length>0&&(P+=`
`)):(h=[H7(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lu).join(`
`),P=[H7(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?_e.tonemapping_pars_fragment:"",t.toneMapping!==Fn?cm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,dm("linearToOutputTexel",t.outputColorSpace),vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lu).join(`
`)),f=Xl(f),f=W7(f,t),f=j7(f,t),a=Xl(a),a=W7(a,t),a=j7(a,t),f=q7(f),a=q7(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,h=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,P=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);let x=p+h+f,b=p+P+a,X=T7(r,r.VERTEX_SHADER,x),Z=T7(r,r.FRAGMENT_SHADER,b);r.attachShader(z,X),r.attachShader(z,Z),t.index0AttributeName!==void 0?r.bindAttribLocation(z,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(z,0,"position"),r.linkProgram(z);function T(A){if(s.debug.checkShaderErrors){let H=r.getProgramInfoLog(z)||"",R=r.getShaderInfoLog(X)||"",g=r.getShaderInfoLog(Z)||"",M=H.trim(),U=R.trim(),F=g.trim(),k=!0,se=!0;if(r.getProgramParameter(z,r.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,z,X,Z);else{let K=A7(r,X,"vertex"),B=A7(r,Z,"fragment");Ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(z,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+M+`
`+K+`
`+B)}else M!==""?be("WebGLProgram: Program Info Log:",M):(U===""||F==="")&&(se=!1);se&&(A.diagnostics={runnable:k,programLog:M,vertexShader:{log:U,prefix:h},fragmentShader:{log:F,prefix:P}})}r.deleteShader(X),r.deleteShader(Z),m=new sf(r,z),y=Pm(r,z)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=r.getProgramParameter(z,im)),q},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(z),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fm++,this.cacheKey=e,this.usedTimes=1,this.program=z,this.vertexShader=X,this.fragmentShader=Z,this}var Am=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yl(e),t.set(e,n)),n}},yl=class{constructor(e){this.id=Am++,this.code=e,this.usedTimes=0}};function Wm(s){return s===Vr||s===nf||s===rf}function jm(s,e,t,n,r,i){let f=new Xs,a=new bl,u=new Set,d=[],o=new Map,c=n.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function l(m){return u.add(m),m===0?"uv":`uv${m}`}function z(m,y,q,A,H,R){let g=A.fog,M=H.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=e.get(m.envMap||U,F),se=v[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&be("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let B=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,te=B!==void 0?B.length:0,We=0;M.morphAttributes.position!==void 0&&(We=1),M.morphAttributes.normal!==void 0&&(We=2),M.morphAttributes.color!==void 0&&(We=3);let Ye,J,D,re;if(se){let Ve=gn[se];Ye=Ve.vertexShader,J=Ve.fragmentShader}else{Ye=m.vertexShader,J=m.fragmentShader;let Ve=a.getVertexShaderStage(m),zt=a.getFragmentShaderStage(m);a.update(m,Ve,zt),D=Ve.id,re=zt.id}let fe=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),Re=H.isInstancedMesh===!0,ft=H.isBatchedMesh===!0,we=!!m.map,Je=!!m.matcap,Ce=!!k,ee=Ce&&k.isPMREMTexture===!0,ze=!!m.aoMap,ce=!!m.lightMap,je=!!m.bumpMap&&m.wireframe===!1,ye=!!m.normalMap,Qe=!!m.displacementMap,Se=!!m.emissiveMap,nt=!!m.metalnessMap,rt=!!m.roughnessMap,ut=m.anisotropy>0,S=m.clearcoat>0,qt=m.diffuseRoughness>0,et=m.dispersion>0,pt=m.retroreflectivity>0,me=m.iridescence>0,Vt=m.sheen>0,ke=m.transmission>0,De=ut&&!!m.anisotropyMap,W=S&&!!m.clearcoatMap,O=S&&!!m.clearcoatNormalMap,w=S&&!!m.clearcoatRoughnessMap,ie=qt&&!!m.diffuseRoughnessMap,$=me&&!!m.iridescenceMap,ve=me&&!!m.iridescenceThicknessMap,xe=Vt&&!!m.sheenColorMap,C=Vt&&!!m.sheenRoughnessMap,Q=!!m.specularMap,Pe=!!m.specularColorMap,L=!!m.specularIntensityMap,_=ke&&!!m.transmissionMap,I=ke&&!!m.thicknessMap,pe=!!m.gradientMap,de=!!m.alphaMap,le=m.alphaTest>0,Ue=!!m.alphaHash,$e=!!m.extensions,ae=Fn;m.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ae=s.toneMapping);let Ge=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Be={shaderID:se,shaderType:m.type,shaderName:m.name,vertexShader:Ye,fragmentShader:J,defines:m.defines,customVertexShaderID:D,customFragmentShaderID:re,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:ft,batchingColor:ft&&H._colorsTexture!==null,instancing:Re,instancingColor:Re&&H.instanceColor!==null,instancingMorph:Re&&H.morphTexture!==null,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:Je,envMap:Ce,envMapMode:Ce&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ge.length-1:null,envMapSize:ee?Ge[0].width:null,aoMap:ze,lightMap:ce,bumpMap:je,normalMap:ye,displacementMap:Qe,emissiveMap:Se,normalMapObjectSpace:ye&&m.normalMapType===Jv,normalMapTangentSpace:ye&&m.normalMapType===rr,packedNormalMap:ye&&m.normalMapType===rr&&Wm(m.normalMap.format),metalnessMap:nt,roughnessMap:rt,anisotropy:ut,anisotropyMap:De,clearcoat:S,clearcoatMap:W,clearcoatNormalMap:O,clearcoatRoughnessMap:w,diffuseRoughness:qt,diffuseRoughnessMap:ie,dispersion:et,retroreflection:pt,iridescence:me,iridescenceMap:$,iridescenceThicknessMap:ve,sheen:Vt,sheenColorMap:xe,sheenRoughnessMap:C,specularMap:Q,specularColorMap:Pe,specularIntensityMap:L,transmission:ke,transmissionMap:_,thicknessMap:I,gradientMap:pe,opaque:m.transparent===!1&&m.blending===Rs&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:le,alphaHash:Ue,combine:m.combine,mapUv:we&&l(m.map.channel),aoMapUv:ze&&l(m.aoMap.channel),lightMapUv:ce&&l(m.lightMap.channel),bumpMapUv:je&&l(m.bumpMap.channel),normalMapUv:ye&&l(m.normalMap.channel),displacementMapUv:Qe&&l(m.displacementMap.channel),emissiveMapUv:Se&&l(m.emissiveMap.channel),metalnessMapUv:nt&&l(m.metalnessMap.channel),roughnessMapUv:rt&&l(m.roughnessMap.channel),anisotropyMapUv:De&&l(m.anisotropyMap.channel),clearcoatMapUv:W&&l(m.clearcoatMap.channel),clearcoatNormalMapUv:O&&l(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:w&&l(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&l(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&l(m.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&l(m.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&l(m.sheenColorMap.channel),sheenRoughnessMapUv:C&&l(m.sheenRoughnessMap.channel),specularMapUv:Q&&l(m.specularMap.channel),specularColorMapUv:Pe&&l(m.specularColorMap.channel),specularIntensityMapUv:L&&l(m.specularIntensityMap.channel),transmissionMapUv:_&&l(m.transmissionMap.channel),thicknessMapUv:I&&l(m.thicknessMap.channel),alphaMapUv:de&&l(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(ye||ut),vertexNormals:!!M.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!M.attributes.uv&&(we||de),fog:!!g,useFog:m.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||M.attributes.normal===void 0&&ye===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ue,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:We,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:R.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&q.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&tt.getTransfer(m.map.colorSpace)===ct,decodeVideoTextureEmissive:Se&&m.emissiveMap.isVideoTexture===!0&&tt.getTransfer(m.emissiveMap.colorSpace)===ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===kn,flipSided:m.side===gt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:$e&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&m.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=u.has(1),Be.vertexUv2s=u.has(2),Be.vertexUv3s=u.has(3),u.clear(),Be}function h(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let q in m.defines)y.push(q),y.push(m.defines[q]);return m.isRawShaderMaterial===!1&&(P(y,m),p(y,m),y.push(s.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function P(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){f.disableAll(),y.instancing&&f.enable(0),y.instancingColor&&f.enable(1),y.instancingMorph&&f.enable(2),y.matcap&&f.enable(3),y.envMap&&f.enable(4),y.normalMapObjectSpace&&f.enable(5),y.normalMapTangentSpace&&f.enable(6),y.clearcoat&&f.enable(7),y.iridescence&&f.enable(8),y.alphaTest&&f.enable(9),y.vertexColors&&f.enable(10),y.vertexAlphas&&f.enable(11),y.vertexUv1s&&f.enable(12),y.vertexUv2s&&f.enable(13),y.vertexUv3s&&f.enable(14),y.vertexTangents&&f.enable(15),y.anisotropy&&f.enable(16),y.alphaHash&&f.enable(17),y.batching&&f.enable(18),y.dispersion&&f.enable(19),y.retroreflection&&f.enable(24),y.diffuseRoughness&&f.enable(25),y.batchingColor&&f.enable(20),y.gradientMap&&f.enable(21),y.packedNormalMap&&f.enable(22),y.vertexNormals&&f.enable(23),m.push(f.mask),f.disableAll(),y.fog&&f.enable(0),y.useFog&&f.enable(1),y.flatShading&&f.enable(2),y.logarithmicDepthBuffer&&f.enable(3),y.reversedDepthBuffer&&f.enable(4),y.skinning&&f.enable(5),y.morphTargets&&f.enable(6),y.morphNormals&&f.enable(7),y.morphColors&&f.enable(8),y.premultipliedAlpha&&f.enable(9),y.shadowMapEnabled&&f.enable(10),y.doubleSided&&f.enable(11),y.flipSided&&f.enable(12),y.useDepthPacking&&f.enable(13),y.dithering&&f.enable(14),y.transmission&&f.enable(15),y.sheen&&f.enable(16),y.opaque&&f.enable(17),y.pointsUvs&&f.enable(18),y.decodeVideoTexture&&f.enable(19),y.decodeVideoTextureEmissive&&f.enable(20),y.alphaToCoverage&&f.enable(21),y.numLightProbeGrids>0&&f.enable(22),y.hasPositionAttribute&&f.enable(23),m.push(f.mask)}function x(m){let y=v[m.type],q;if(y){let A=gn[y];q=fl.clone(A.uniforms)}else q=m.uniforms;return q}function b(m,y){let q=o.get(y);return q!==void 0?++q.usedTimes:(q=new Zm(s,y,m,r),d.push(q),o.set(y,q)),q}function X(m){if(--m.usedTimes===0){let y=d.indexOf(m);d[y]=d[d.length-1],d.pop(),o.delete(m.cacheKey),m.destroy()}}function Z(m){a.remove(m)}function T(){a.dispose()}return{getParameters:z,getProgramCacheKey:h,getUniforms:x,acquireProgram:b,releaseProgram:X,releaseShaderCache:Z,programs:d,dispose:T}}function qm(){let s=new WeakMap;function e(f){return s.has(f)}function t(f){let a=s.get(f);return a===void 0&&(a={},s.set(f,a)),a}function n(f){s.delete(f)}function r(f,a,u){s.get(f)[a]=u}function i(){s=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:i}}function Hm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function M7(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function L7(){let s=[],e=0,t=[],n=[],r=[];function i(){e=0,t.length=0,n.length=0,r.length=0}function f(v){let l=0;return v.isInstancedMesh&&(l+=2),v.isSkinnedMesh&&(l+=1),l}function a(v,l,z,h,P,p){let x=s[e];return x===void 0?(x={id:v.id,object:v,geometry:l,material:z,materialVariant:f(v),groupOrder:h,renderOrder:v.renderOrder,z:P,group:p},s[e]=x):(x.id=v.id,x.object=v,x.geometry=l,x.material=z,x.materialVariant=f(v),x.groupOrder=h,x.renderOrder=v.renderOrder,x.z=P,x.group=p),e++,x}function u(v,l,z,h,P,p,x){x.reversedDepth===!0&&(P=-P);let b=a(v,l,z,h,P,p);z.transmission>0?n.push(b):z.transparent===!0?r.push(b):t.push(b)}function d(v,l,z,h,P,p){let x=a(v,l,z,h,P,p);z.transmission>0?n.unshift(x):z.transparent===!0?r.unshift(x):t.unshift(x)}function o(v,l){t.length>1&&t.sort(v||Hm),n.length>1&&n.sort(l||M7),r.length>1&&r.sort(l||M7)}function c(){for(let v=e,l=s.length;v<l;v++){let z=s[v];if(z.id===null)break;z.id=null,z.object=null,z.geometry=null,z.material=null,z.group=null}}return{opaque:t,transmissive:n,transparent:r,init:i,push:u,unshift:d,finish:c,sort:o}}function Mm(){let s=new WeakMap;function e(n,r){let i=s.get(n),f;return i===void 0?(f=new L7,s.set(n,[f])):r>=i.length?(f=new L7,i.push(f)):f=i[r],f}function t(){s=new WeakMap}return{get:e,dispose:t}}function Lm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new Te};break;case"SpotLight":t={position:new j,direction:new j,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=t,t}}}function Nm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Rm=0;function Sm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Um(s){let e=new Lm,t=Nm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new j);let r=new j,i=new ge,f=new ge;function a(d){let o=0,c=0,v=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let l=0,z=0,h=0,P=0,p=0,x=0,b=0,X=0,Z=0,T=0,m=0,y=0,q=0,A=0;d.sort(Sm);for(let R=0,g=d.length;R<g;R++){let M=d[R],U=M.color,F=M.intensity,k=M.distance,se=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Vr?se=M.shadow.map.texture:se=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)o+=U.r*F,c+=U.g*F,v+=U.b*F;else if(M.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(M.sh.coefficients[K],F);A++}else if(M.isSunLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let B=M.shadow,te=t.get(M);te.shadowIntensity=B.intensity,te.shadowBias=B.bias,te.shadowNormalBias=B.normalBias,te.shadowRadius=B.radius,te.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[z]=te,n.sunShadowMap[z]=se;let We=B.getViewportCount();for(let Ye=0;Ye<We;Ye++)n.sunShadowMatrix[h+Ye]=B.getMatrix(Ye),n.sunShadowCascade[h+Ye]=B._cascadeData[Ye];h+=We,z++}n.sun[l]=K,l++}else if(M.isDirectionalLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let B=M.shadow,te=t.get(M);te.shadowIntensity=B.intensity,te.shadowBias=B.bias,te.shadowNormalBias=B.normalBias,te.shadowRadius=B.radius,te.shadowMapSize=B.mapSize,n.directionalShadow[P]=te,n.directionalShadowMap[P]=se,n.directionalShadowMatrix[P]=M.shadow.matrix,Z++}n.directional[P]=K,P++}else if(M.isSpotLight){let K=e.get(M);K.position.setFromMatrixPosition(M.matrixWorld),K.color.copy(U).multiplyScalar(F),K.distance=k,K.coneCos=Math.cos(M.angle),K.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),K.decay=M.decay,n.spot[x]=K;let B=M.shadow;if(M.map&&(n.spotLightMap[y]=M.map,y++,B.updateMatrices(M),M.castShadow&&q++),n.spotLightMatrix[x]=B.matrix,M.castShadow){let te=t.get(M);te.shadowIntensity=B.intensity,te.shadowBias=B.bias,te.shadowNormalBias=B.normalBias,te.shadowRadius=B.radius,te.shadowMapSize=B.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=se,m++}x++}else if(M.isRectAreaLight){let K=e.get(M);K.color.copy(U).multiplyScalar(F),K.halfWidth.set(M.width*.5,0,0),K.halfHeight.set(0,M.height*.5,0),n.rectArea[b]=K,b++}else if(M.isPointLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),K.distance=M.distance,K.decay=M.decay,M.castShadow){let B=M.shadow,te=t.get(M);te.shadowIntensity=B.intensity,te.shadowBias=B.bias,te.shadowNormalBias=B.normalBias,te.shadowRadius=B.radius,te.shadowMapSize=B.mapSize,te.shadowCameraNear=B.camera.near,te.shadowCameraFar=B.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=M.shadow.matrix,T++}n.point[p]=K,p++}else if(M.isHemisphereLight){let K=e.get(M);K.skyColor.copy(M.color).multiplyScalar(F),K.groundColor.copy(M.groundColor).multiplyScalar(F),n.hemi[X]=K,X++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=v;let H=n.hash;(H.sunLength!==l||H.directionalLength!==P||H.pointLength!==p||H.spotLength!==x||H.rectAreaLength!==b||H.hemiLength!==X||H.numSunShadows!==z||H.numDirectionalShadows!==Z||H.numPointShadows!==T||H.numSpotShadows!==m||H.numSpotMaps!==y||H.numLightProbes!==A)&&(n.sun.length=l,n.directional.length=P,n.spot.length=x,n.rectArea.length=b,n.point.length=p,n.hemi.length=X,n.sunShadow.length=z,n.sunShadowMap.length=z,n.sunShadowMatrix.length=h,n.sunShadowCascade.length=h,n.directionalShadow.length=Z,n.directionalShadowMap.length=Z,n.directionalShadowMatrix.length=Z,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-q,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=q,n.numLightProbes=A,H.sunLength=l,H.directionalLength=P,H.pointLength=p,H.spotLength=x,H.rectAreaLength=b,H.hemiLength=X,H.numSunShadows=z,H.numDirectionalShadows=Z,H.numPointShadows=T,H.numSpotShadows=m,H.numSpotMaps=y,H.numLightProbes=A,n.version=Rm++)}function u(d,o){let c=0,v=0,l=0,z=0,h=0,P=0,p=o.matrixWorldInverse;for(let x=0,b=d.length;x<b;x++){let X=d[x];if(X.isSunLight){let Z=n.sun[c];Z.direction.setFromMatrixPosition(X.matrixWorld),Z.direction.transformDirection(p),c++}else if(X.isDirectionalLight){let Z=n.directional[v];Z.direction.setFromMatrixPosition(X.matrixWorld),r.setFromMatrixPosition(X.target.matrixWorld),Z.direction.sub(r),Z.direction.transformDirection(p),v++}else if(X.isSpotLight){let Z=n.spot[z];Z.position.setFromMatrixPosition(X.matrixWorld),Z.position.applyMatrix4(p),Z.direction.setFromMatrixPosition(X.matrixWorld),r.setFromMatrixPosition(X.target.matrixWorld),Z.direction.sub(r),Z.direction.transformDirection(p),z++}else if(X.isRectAreaLight){let Z=n.rectArea[h];Z.position.setFromMatrixPosition(X.matrixWorld),Z.position.applyMatrix4(p),f.identity(),i.copy(X.matrixWorld),i.premultiply(p),f.extractRotation(i),Z.halfWidth.set(X.width*.5,0,0),Z.halfHeight.set(0,X.height*.5,0),Z.halfWidth.applyMatrix4(f),Z.halfHeight.applyMatrix4(f),h++}else if(X.isPointLight){let Z=n.point[l];Z.position.setFromMatrixPosition(X.matrixWorld),Z.position.applyMatrix4(p),l++}else if(X.isHemisphereLight){let Z=n.hemi[P];Z.direction.setFromMatrixPosition(X.matrixWorld),Z.direction.transformDirection(p),P++}}}return{setup:a,setupView:u,state:n}}function N7(s){let e=new Um(s),t=[],n=[],r=[];function i(c){o.camera=c,t.length=0,n.length=0,r.length=0}function f(c){c.isLightProbeGrid?r.push(c):t.push(c)}function a(c){n.push(c)}function u(){e.setup(t),r.sort((c,v)=>c.priority-v.priority||c.id-v.id)}function d(c){e.setupView(t,c)}let o={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:o,setupLights:u,setupLightsView:d,pushLight:f,pushShadow:a}}function Ym(s){let e=new WeakMap;function t(r,i=0){let f=e.get(r),a;return f===void 0?(a=new N7(s),e.set(r,[a])):i>=f.length?(a=new N7(s),f.push(a)):a=f[i],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,km=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Fm=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],R7=new ge,Mu=new j,pl=new j;function gm(s,e,t){let n=new Bn,r=new ne,i=new ne,f=new lt,a=new Si,u=new Ui,d={},o=t.maxTextureSize,c={[Or]:gt,[gt]:Or,[kn]:kn},v=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:wm,fragmentShader:Gm}),l=v.clone();l.defines.HORIZONTAL_PASS=1;let z=new Ee;z.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Xt(z,v),P=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let p=this.type;this.render=function(T,m,y){if(P.enabled===!1||P.autoUpdate===!1&&P.needsUpdate===!1||T.length===0)return;this.type===yv&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let q=s.getRenderTarget(),A=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Er),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let g=p!==this.type;g&&m.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(U=>U.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,U=T.length;M<U;M++){let F=T[M],k=F.shadow;if(k===void 0){be("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let se=k.getFrameExtents();r.multiply(se),i.copy(k.mapSize),(r.x>o||r.y>o)&&(r.x>o&&(i.x=Math.floor(o/se.x),r.x=i.x*se.x,k.mapSize.x=i.x),r.y>o&&(i.y=Math.floor(o/se.y),r.y=i.y*se.y,k.mapSize.y=i.y));let K=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||g===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ns){if(F.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new en(r.x,r.y,{format:Vr,type:qn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new _n(r.x,r.y,$t),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=Cn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt}else F.isPointLight?(k.map=new ff(r.x),k.map.depthTexture=new Oi(r.x,On)):(k.map=new en(r.x,r.y),k.map.depthTexture=new _n(r.x,r.y,On)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=Cn,this.type===Ki?(k.map.depthTexture.compareFunction=K?ac:fc,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let B=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,y);let te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let We=0;We<B;We++){let Ye=k.getCamera(We);if(F.isPointLight){let J=k.camera,D=k.matrix,re=F.distance||J.far;re!==J.far&&(J.far=re,J.updateProjectionMatrix()),Mu.setFromMatrixPosition(F.matrixWorld),J.position.copy(Mu),pl.copy(J.position),pl.add(km[We]),J.up.copy(Fm[We]),J.lookAt(pl),J.updateMatrixWorld(),D.makeTranslation(-Mu.x,-Mu.y,-Mu.z),R7.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(R7,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,We),s.clear();else{We===0&&(s.setRenderTarget(k.map),s.clear());let J=k.getViewport(We);f.set(i.x*J.x,i.y*J.y,i.x*J.z,i.y*J.w),R.viewport(f)}n=k.getFrustum(We),X(m,y,Ye,F,te,this.type)}k.isPointLightShadow!==!0&&this.type===Ns&&x(k,y),k.needsUpdate=!1}p=this.type,P.needsUpdate=!1,s.setRenderTarget(q,A,H)};function x(T,m){let y=e.update(h);v.defines.VSM_SAMPLES!==T.blurSamples&&(v.defines.VSM_SAMPLES=T.blurSamples,l.defines.VSM_SAMPLES=T.blurSamples,v.needsUpdate=!0,l.needsUpdate=!0),T.mapPass===null?T.mapPass=new en(r.x,r.y,{format:Vr,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),v.uniforms.shadow_pass.value=T.map.depthTexture,v.uniforms.resolution.value.set(T.map.width,T.map.height),v.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(m,null,y,v,h,null),l.uniforms.shadow_pass.value=T.mapPass.texture,l.uniforms.resolution.value.set(T.map.width,T.map.height),l.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(m,null,y,l,h,null)}function b(T,m,y,q){let A=null,H=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)A=H;else if(A=y.isPointLight===!0?u:a,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=A.uuid,g=m.uuid,M=d[R];M===void 0&&(M={},d[R]=M);let U=M[g];U===void 0&&(U=A.clone(),M[g]=U,m.addEventListener("dispose",Z)),A=U}if(A.visible=m.visible,A.wireframe=m.wireframe,q===Ns?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:c[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=s.properties.get(A);R.light=y}return A}function X(T,m,y,q,A,H){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Ns)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let M=e.update(T),U=T.material;if(Array.isArray(U)){let F=M.groups;for(let k=0,se=F.length;k<se;k++){let K=F[k],B=U[K.materialIndex];if(B&&B.visible){let te=b(T,B,q,H);T.onBeforeShadow(s,T,m,y,M,te,K),s.renderBufferDirect(y,null,M,te,T,K),T.onAfterShadow(s,T,m,y,M,te,K)}}}else if(U.visible){let F=b(T,U,q,H);T.onBeforeShadow(s,T,m,y,M,F,null),s.renderBufferDirect(y,null,M,F,T,null),T.onAfterShadow(s,T,m,y,M,F,null)}}let g=T.children;for(let M=0,U=g.length;M<U;M++)X(g[M],m,y,q,A,H)}function Z(T){T.target.removeEventListener("dispose",Z);for(let y in d){let q=d[y],A=T.target.uuid;A in q&&(q[A].dispose(),delete q[A])}}}function Dm(s,e){function t(){let L=!1,_=new lt,I=null,pe=new lt(0,0,0,0);return{setMask:function(de){I!==de&&!L&&(s.colorMask(de,de,de,de),I=de)},setLocked:function(de){L=de},setClear:function(de,le,Ue,$e,ae){ae===!0&&(de*=$e,le*=$e,Ue*=$e),_.set(de,le,Ue,$e),pe.equals(_)===!1&&(s.clearColor(de,le,Ue,$e),pe.copy(_))},reset:function(){L=!1,I=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,_=!1,I=null,pe=null,de=null;return{setReversed:function(le){if(_!==le){let Ue=e.get("EXT_clip_control");le?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),_=le;let $e=de;de=null,this.setClear($e)}},getReversed:function(){return _},setTest:function(le){le?ue(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(le){I!==le&&!L&&(s.depthMask(le),I=le)},setFunc:function(le){if(_&&(le=r7[le]),pe!==le){switch(le){case Mf:s.depthFunc(s.NEVER);break;case Lf:s.depthFunc(s.ALWAYS);break;case Nf:s.depthFunc(s.LESS);break;case ps:s.depthFunc(s.LEQUAL);break;case Rf:s.depthFunc(s.EQUAL);break;case Sf:s.depthFunc(s.GEQUAL);break;case Uf:s.depthFunc(s.GREATER);break;case Yf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=le}},setLocked:function(le){L=le},setClear:function(le){de!==le&&(de=le,_&&(le=1-le),s.clearDepth(le))},reset:function(){L=!1,I=null,pe=null,de=null,_=!1}}}function r(){let L=!1,_=null,I=null,pe=null,de=null,le=null,Ue=null,$e=null,ae=null;return{setTest:function(Ge){L||(Ge?ue(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(Ge){_!==Ge&&!L&&(s.stencilMask(Ge),_=Ge)},setFunc:function(Ge,Be,Ve){(I!==Ge||pe!==Be||de!==Ve)&&(s.stencilFunc(Ge,Be,Ve),I=Ge,pe=Be,de=Ve)},setOp:function(Ge,Be,Ve){(le!==Ge||Ue!==Be||$e!==Ve)&&(s.stencilOp(Ge,Be,Ve),le=Ge,Ue=Be,$e=Ve)},setLocked:function(Ge){L=Ge},setClear:function(Ge){ae!==Ge&&(s.clearStencil(Ge),ae=Ge)},reset:function(){L=!1,_=null,I=null,pe=null,de=null,le=null,Ue=null,$e=null,ae=null}}}let i=new t,f=new n,a=new r,u={},d=new WeakMap,o={},c={},v={},l=new WeakMap,z=[],h=null,P=!1,p=null,x=null,b=null,X=null,Z=null,T=null,m=null,y=new Te(0,0,0),q=0,A=!1,H=null,R=null,g=null,M=null,U=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,se=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=se>=2);let B=null,te={},We=s.getParameter(s.SCISSOR_BOX),Ye=s.getParameter(s.VIEWPORT),J=new lt().fromArray(We),D=new lt().fromArray(Ye);function re(L,_,I,pe){let de=new Uint8Array(4),le=s.createTexture();s.bindTexture(L,le),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<I;Ue++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(_,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(_+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return le}let fe={};fe[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),fe[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),fe[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),f.setClear(1),a.setClear(0),ue(s.DEPTH_TEST),f.setFunc(ps),je(!1),ye(Go),ue(s.CULL_FACE),ze(Er);function ue(L){o[L]!==!0&&(s.enable(L),o[L]=!0)}function Re(L){o[L]!==!1&&(s.disable(L),o[L]=!1)}function ft(L,_){return v[L]!==_?(s.bindFramebuffer(L,_),v[L]=_,L===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=_),L===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=_),!0):!1}function we(L,_){let I=z,pe=!1;if(L){I=l.get(_),I===void 0&&(I=[],l.set(_,I));let de=L.textures;if(I.length!==de.length||I[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Ue=de.length;le<Ue;le++)I[le]=s.COLOR_ATTACHMENT0+le;I.length=de.length,pe=!0}}else I[0]!==s.BACK&&(I[0]=s.BACK,pe=!0);pe&&s.drawBuffers(I)}function Je(L){return h!==L?(s.useProgram(L),h=L,!0):!1}let Ce={[Ir]:s.FUNC_ADD,[Vv]:s.FUNC_SUBTRACT,[Tv]:s.FUNC_REVERSE_SUBTRACT};Ce[Zv]=s.MIN,Ce[Av]=s.MAX;let ee={[Wv]:s.ZERO,[jv]:s.ONE,[qv]:s.SRC_COLOR,[go]:s.SRC_ALPHA,[Sv]:s.SRC_ALPHA_SATURATE,[Nv]:s.DST_COLOR,[Mv]:s.DST_ALPHA,[Hv]:s.ONE_MINUS_SRC_COLOR,[Do]:s.ONE_MINUS_SRC_ALPHA,[Rv]:s.ONE_MINUS_DST_COLOR,[Lv]:s.ONE_MINUS_DST_ALPHA,[Uv]:s.CONSTANT_COLOR,[Yv]:s.ONE_MINUS_CONSTANT_COLOR,[wv]:s.CONSTANT_ALPHA,[Gv]:s.ONE_MINUS_CONSTANT_ALPHA};function ze(L,_,I,pe,de,le,Ue,$e,ae,Ge){if(L===Er){P===!0&&(Re(s.BLEND),P=!1);return}if(P===!1&&(ue(s.BLEND),P=!0),L!==Ov){if(L!==p||Ge!==A){if((x!==Ir||Z!==Ir)&&(s.blendEquation(s.FUNC_ADD),x=Ir,Z=Ir),Ge)switch(L){case Rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.ONE,s.ONE);break;case ko:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ko:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}b=null,X=null,T=null,m=null,y.set(0,0,0),q=0,p=L,A=Ge}return}de=de||_,le=le||I,Ue=Ue||pe,(_!==x||de!==Z)&&(s.blendEquationSeparate(Ce[_],Ce[de]),x=_,Z=de),(I!==b||pe!==X||le!==T||Ue!==m)&&(s.blendFuncSeparate(ee[I],ee[pe],ee[le],ee[Ue]),b=I,X=pe,T=le,m=Ue),($e.equals(y)===!1||ae!==q)&&(s.blendColor($e.r,$e.g,$e.b,ae),y.copy($e),q=ae),p=L,A=!1}function ce(L,_){L.side===kn?Re(s.CULL_FACE):ue(s.CULL_FACE);let I=L.side===gt;_&&(I=!I),je(I),L.blending===Rs&&L.transparent===!1?ze(Er):ze(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),f.setFunc(L.depthFunc),f.setTest(L.depthTest),f.setMask(L.depthWrite),i.setMask(L.colorWrite);let pe=L.stencilWrite;a.setTest(pe),pe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){H!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),H=L)}function ye(L){L!==Xv?(ue(s.CULL_FACE),L!==R&&(L===Go?s.cullFace(s.BACK):L===bv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),R=L}function Qe(L){L!==g&&(k&&s.lineWidth(L),g=L)}function Se(L,_,I){L?(ue(s.POLYGON_OFFSET_FILL),(M!==_||U!==I)&&(M=_,U=I,f.getReversed()&&(_=-_,I=-I),s.polygonOffset(_,I))):Re(s.POLYGON_OFFSET_FILL)}function nt(L){L?ue(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function rt(L){L===void 0&&(L=s.TEXTURE0+F-1),B!==L&&(s.activeTexture(L),B=L)}function ut(L,_,I){I===void 0&&(B===null?I=s.TEXTURE0+F-1:I=B);let pe=te[I];pe===void 0&&(pe={type:void 0,texture:void 0},te[I]=pe),(pe.type!==L||pe.texture!==_)&&(B!==I&&(s.activeTexture(I),B=I),s.bindTexture(L,_||fe[L]),pe.type=L,pe.texture=_)}function S(){let L=te[B];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function qt(){try{s.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function pt(){try{s.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function me(){try{s.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ke(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function De(){try{s.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function W(){try{s.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function O(){try{s.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function w(){try{s.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ie(L){return c[L]!==void 0?c[L]:s.getParameter(L)}function $(L,_){c[L]!==_&&(s.pixelStorei(L,_),c[L]=_)}function ve(L){J.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function xe(L){D.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),D.copy(L))}function C(L,_){let I=d.get(_);I===void 0&&(I=new WeakMap,d.set(_,I));let pe=I.get(L);pe===void 0&&(pe=s.getUniformBlockIndex(_,L.name),s.uniformBlockBinding(_,pe,pe),I.set(L,pe))}function Q(L,_,I){let de=d.get(_).get(L);u[de]!==I&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,I),u[de]=I)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),o={},c={},B=null,te={},v={},u={},l=new WeakMap,z=[],h=null,P=!1,p=null,x=null,b=null,X=null,Z=null,T=null,m=null,y=new Te(0,0,0),q=0,A=!1,H=null,R=null,g=null,M=null,U=null,J.set(0,0,s.canvas.width,s.canvas.height),D.set(0,0,s.canvas.width,s.canvas.height),i.reset(),f.reset(),a.reset()}return{buffers:{color:i,depth:f,stencil:a},enable:ue,disable:Re,bindFramebuffer:ft,drawBuffers:we,useProgram:Je,setBlending:ze,setMaterial:ce,setFlipSided:je,setCullFace:ye,setLineWidth:Qe,setPolygonOffset:Se,setScissorTest:nt,activeTexture:rt,bindTexture:ut,unbindTexture:S,compressedTexImage2D:qt,compressedTexImage3D:et,texImage2D:O,texImage3D:w,pixelStorei:$,getParameter:ie,updateUBOMapping:C,uniformBlockBinding:Q,texStorage2D:De,texStorage3D:W,texSubImage2D:pt,texSubImage3D:me,compressedTexSubImage2D:Vt,compressedTexSubImage3D:ke,scissor:ve,viewport:xe,reset:Pe}}function Km(s,e,t,n,r,i,f){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ne,o=new WeakMap,c=new Set,v,l=new WeakMap,z=new Set,h=new FinalizationRegistry(W=>z.delete(W)),P=!1;try{P=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(W,O){return P?new OffscreenCanvas(W,O):Pi("canvas")}function x(W,O,w){let ie=1,$=De(W);if(($.width>w||$.height>w)&&(ie=w/Math.max($.width,$.height)),ie<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let ve=Math.floor(ie*$.width),xe=Math.floor(ie*$.height);v===void 0&&(v=p(ve,xe));let C=O?p(ve,xe):v;return C.width=ve,C.height=xe,C.getContext("2d").drawImage(W,0,0,ve,xe),be("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ve+"x"+xe+")."),C}else return"data"in W&&be("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),W;return W}function b(W){return W.generateMipmaps}function X(W){s.generateMipmap(W)}function Z(W){return W.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?s.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(W,O,w,ie,$,ve=!1){if(W!==null){if(s[W]!==void 0)return s[W];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let xe;ie&&(xe=e.get("EXT_texture_norm16"),xe||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=O;if(O===s.RED&&(w===s.FLOAT&&(C=s.R32F),w===s.HALF_FLOAT&&(C=s.R16F),w===s.UNSIGNED_BYTE&&(C=s.R8),w===s.UNSIGNED_SHORT&&xe&&(C=xe.R16_EXT),w===s.SHORT&&xe&&(C=xe.R16_SNORM_EXT)),O===s.RED_INTEGER&&(w===s.UNSIGNED_BYTE&&(C=s.R8UI),w===s.UNSIGNED_SHORT&&(C=s.R16UI),w===s.UNSIGNED_INT&&(C=s.R32UI),w===s.BYTE&&(C=s.R8I),w===s.SHORT&&(C=s.R16I),w===s.INT&&(C=s.R32I)),O===s.RG&&(w===s.FLOAT&&(C=s.RG32F),w===s.HALF_FLOAT&&(C=s.RG16F),w===s.UNSIGNED_BYTE&&(C=s.RG8),w===s.UNSIGNED_SHORT&&xe&&(C=xe.RG16_EXT),w===s.SHORT&&xe&&(C=xe.RG16_SNORM_EXT)),O===s.RG_INTEGER&&(w===s.UNSIGNED_BYTE&&(C=s.RG8UI),w===s.UNSIGNED_SHORT&&(C=s.RG16UI),w===s.UNSIGNED_INT&&(C=s.RG32UI),w===s.BYTE&&(C=s.RG8I),w===s.SHORT&&(C=s.RG16I),w===s.INT&&(C=s.RG32I)),O===s.RGB_INTEGER&&(w===s.UNSIGNED_BYTE&&(C=s.RGB8UI),w===s.UNSIGNED_SHORT&&(C=s.RGB16UI),w===s.UNSIGNED_INT&&(C=s.RGB32UI),w===s.BYTE&&(C=s.RGB8I),w===s.SHORT&&(C=s.RGB16I),w===s.INT&&(C=s.RGB32I)),O===s.RGBA_INTEGER&&(w===s.UNSIGNED_BYTE&&(C=s.RGBA8UI),w===s.UNSIGNED_SHORT&&(C=s.RGBA16UI),w===s.UNSIGNED_INT&&(C=s.RGBA32UI),w===s.BYTE&&(C=s.RGBA8I),w===s.SHORT&&(C=s.RGBA16I),w===s.INT&&(C=s.RGBA32I)),O===s.RGB&&(w===s.UNSIGNED_SHORT&&xe&&(C=xe.RGB16_EXT),w===s.SHORT&&xe&&(C=xe.RGB16_SNORM_EXT),w===s.UNSIGNED_INT_5_9_9_9_REV&&(C=s.RGB9_E5),w===s.UNSIGNED_INT_10F_11F_11F_REV&&(C=s.R11F_G11F_B10F)),O===s.RGBA){let Q=ve?zi:tt.getTransfer($);w===s.FLOAT&&(C=s.RGBA32F),w===s.HALF_FLOAT&&(C=s.RGBA16F),w===s.UNSIGNED_BYTE&&(C=Q===ct?s.SRGB8_ALPHA8:s.RGBA8),w===s.UNSIGNED_SHORT&&xe&&(C=xe.RGBA16_EXT),w===s.SHORT&&xe&&(C=xe.RGBA16_SNORM_EXT),w===s.UNSIGNED_SHORT_4_4_4_4&&(C=s.RGBA4),w===s.UNSIGNED_SHORT_5_5_5_1&&(C=s.RGB5_A1)}return(C===s.R16F||C===s.R32F||C===s.RG16F||C===s.RG32F||C===s.RGBA16F||C===s.RGBA32F)&&e.get("EXT_color_buffer_float"),C}function m(W,O){let w;return W?O===null||O===On||O===Cr?w=s.DEPTH24_STENCIL8:O===$t?w=s.DEPTH32F_STENCIL8:O===Us&&(w=s.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):O===null||O===On||O===Cr?w=s.DEPTH_COMPONENT24:O===$t?w=s.DEPTH_COMPONENT32F:O===Us&&(w=s.DEPTH_COMPONENT16),w}function y(W,O){return b(W)===!0||W.isFramebufferTexture&&W.minFilter!==Zt&&W.minFilter!==bt?Math.log2(Math.max(O.width,O.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?O.mipmaps.length:1}function q(W){let O=new WeakRef(W);n.get(W).__ref=O,z.add(O),h.register(W,O,O)}function A(W){let O=n.get(W).__ref;O!==void 0&&(z.delete(O),h.unregister(O))}function H(W){g(W.target)}function R(W){M(W.target)}function g(W){W.removeEventListener("dispose",H),A(W),F(W),W.isVideoTexture&&o.delete(W),W.isHTMLTexture&&c.delete(W)}function M(W){W.removeEventListener("dispose",R),A(W),se(W)}function U(){for(let W of z){let O=W.deref();O!==void 0&&(O.isRenderTarget===!0?M(O):g(O))}z.clear(),c.clear()}function F(W){let O=n.get(W);if(O.__webglInit===void 0)return;let w=W.source,ie=l.get(w);if(ie){let $=ie[O.__cacheKey];$.usedTimes--,$.usedTimes===0&&k(W),Object.keys(ie).length===0&&l.delete(w)}n.remove(W)}function k(W){let O=n.get(W);s.deleteTexture(O.__webglTexture);let w=W.source,ie=l.get(w);delete ie[O.__cacheKey],f.memory.textures--}function se(W){let O=n.get(W);O.__depthDisposeCallback&&O.__depthDisposeCallback();let w=W.depthTexture;if(w&&w.renderTarget===W&&g(w),W.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(O.__webglFramebuffer[$]))for(let ve=0;ve<O.__webglFramebuffer[$].length;ve++)s.deleteFramebuffer(O.__webglFramebuffer[$][ve]);else s.deleteFramebuffer(O.__webglFramebuffer[$]);O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer[$])}else{if(Array.isArray(O.__webglFramebuffer))for(let $=0;$<O.__webglFramebuffer.length;$++)s.deleteFramebuffer(O.__webglFramebuffer[$]);else s.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&s.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let $=0;$<O.__webglColorRenderbuffer.length;$++)O.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(O.__webglColorRenderbuffer[$]);O.__webglDepthRenderbuffer&&s.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let ie=W.textures;for(let $=0,ve=ie.length;$<ve;$++){let xe=n.get(ie[$]);xe.__webglTexture&&(s.deleteTexture(xe.__webglTexture),f.memory.textures--),n.remove(ie[$])}n.remove(W)}let K=0;function B(){K=0}function te(){return K}function We(W){K=W}function Ye(){let W=K;return W>=r.maxTextures&&be("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,W}function J(W){let O=[];return O.push(W.wrapS),O.push(W.wrapT),O.push(W.wrapR||0),O.push(W.magFilter),O.push(W.minFilter),O.push(W.anisotropy),O.push(W.internalFormat),O.push(W.format),O.push(W.type),O.push(W.generateMipmaps),O.push(W.mipmapsAutoUpdate),O.push(W.premultiplyAlpha),O.push(W.flipY),O.push(W.unpackAlignment),O.push(W.colorSpace),O.join()}function D(W,O){let w=n.get(W);if(W.isVideoTexture&&Vt(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&w.__version!==W.version){let ie=W.image;if(ie===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(w,W,O);return}}else W.isExternalTexture&&(w.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,w.__webglTexture,s.TEXTURE0+O)}function re(W,O){let w=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&w.__version!==W.version){ce(w,W,O);return}else W.isExternalTexture&&(w.__webglTexture=W.sourceTexture?W.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,w.__webglTexture,s.TEXTURE0+O)}function fe(W,O){let w=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&w.__version!==W.version){ce(w,W,O);return}t.bindTexture(s.TEXTURE_3D,w.__webglTexture,s.TEXTURE0+O)}function ue(W,O){let w=n.get(W);if(W.version>0&&w.__version!==W.version){je(w,W,O);return}t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+O)}let Re={[Jn]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[oi]:s.MIRRORED_REPEAT},ft={[Zt]:s.NEAREST,[_o]:s.NEAREST_MIPMAP_NEAREST,[Ss]:s.NEAREST_MIPMAP_LINEAR,[bt]:s.LINEAR,[Qi]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},we={[Qv]:s.NEVER,[uc]:s.ALWAYS,[Bv]:s.LESS,[fc]:s.LEQUAL,[_v]:s.EQUAL,[ac]:s.GEQUAL,[$v]:s.GREATER,[el]:s.NOTEQUAL};function Je(W,O){if(O.type===$t&&e.has("OES_texture_float_linear")===!1&&(O.magFilter===bt||O.magFilter===Qi||O.magFilter===Ss||O.magFilter===jn||O.minFilter===bt||O.minFilter===Qi||O.minFilter===Ss||O.minFilter===jn)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(W,s.TEXTURE_WRAP_S,Re[O.wrapS]),s.texParameteri(W,s.TEXTURE_WRAP_T,Re[O.wrapT]),(W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY)&&s.texParameteri(W,s.TEXTURE_WRAP_R,Re[O.wrapR]),s.texParameteri(W,s.TEXTURE_MAG_FILTER,ft[O.magFilter]),s.texParameteri(W,s.TEXTURE_MIN_FILTER,ft[O.minFilter]),O.compareFunction&&(s.texParameteri(W,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(W,s.TEXTURE_COMPARE_FUNC,we[O.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===Zt||O.minFilter!==Ss&&O.minFilter!==jn||O.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||n.get(O).__currentAnisotropy){let w=e.get("EXT_texture_filter_anisotropic");s.texParameterf(W,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,r.getMaxAnisotropy())),n.get(O).__currentAnisotropy=O.anisotropy}}}function Ce(W,O){let w=!1;W.__webglInit===void 0&&(W.__webglInit=!0,O.addEventListener("dispose",H),q(O));let ie=O.source,$=l.get(ie);$===void 0&&($={},l.set(ie,$));let ve=J(O);if(ve!==W.__cacheKey){$[ve]===void 0&&($[ve]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,w=!0),$[ve].usedTimes++;let xe=$[W.__cacheKey];xe!==void 0&&($[W.__cacheKey].usedTimes--,xe.usedTimes===0&&k(O)),W.__cacheKey=ve,W.__webglTexture=$[ve].texture}return w}function ee(W,O,w){return Math.floor(Math.floor(W/w)/O)}function ze(W,O,w,ie){let ve=W.updateRanges;if(ve.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,O.width,O.height,w,ie,O.data);else{ve.sort((L,_)=>L.start-_.start);let xe=0;for(let L=1;L<ve.length;L++){let _=ve[xe],I=ve[L],pe=_.start+_.count,de=ee(I.start,O.width,4),le=ee(_.start,O.width,4);I.start<=pe+1&&de===le&&ee(I.start+I.count-1,O.width,4)===de?_.count=Math.max(_.count,I.start+I.count-_.start):(++xe,ve[xe]=I)}ve.length=xe+1;let C=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,O.width);for(let L=0,_=ve.length;L<_;L++){let I=ve[L],pe=Math.floor(I.start/4),de=Math.ceil(I.count/4),le=pe%O.width,Ue=Math.floor(pe/O.width),$e=de,ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,le,Ue,$e,ae,w,ie,O.data)}W.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,C),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function ce(W,O,w){let ie=s.TEXTURE_2D;(O.isDataArrayTexture||O.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),O.isData3DTexture&&(ie=s.TEXTURE_3D);let $=Ce(W,O),ve=O.source;t.bindTexture(ie,W.__webglTexture,s.TEXTURE0+w);let xe=n.get(ve);if(ve.version!==xe.__version||$===!0){if(t.activeTexture(s.TEXTURE0+w),(typeof ImageBitmap<"u"&&O.image instanceof ImageBitmap)===!1){let ae=tt.getPrimaries(tt.workingColorSpace),Ge=O.colorSpace===sr?null:tt.getPrimaries(O.colorSpace),Be=O.colorSpace===sr||ae===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,O.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,O.unpackAlignment);let Q=x(O.image,!1,r.maxTextureSize);Q=ke(O,Q);let Pe=i.convert(O.format,O.colorSpace),L=i.convert(O.type),_=T(O.internalFormat,Pe,L,O.normalized,O.colorSpace,O.isVideoTexture);Je(ie,O);let I,pe=O.mipmaps,de=O.isVideoTexture!==!0,le=xe.__version===void 0||$===!0,Ue=ve.dataReady,$e=y(O,Q);if(O.isDepthTexture)_=m(O.format===nr,O.type),le&&(de?t.texStorage2D(s.TEXTURE_2D,1,_,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,_,Q.width,Q.height,0,Pe,L,null));else if(O.isDataTexture)if(pe.length>0){de&&le&&t.texStorage2D(s.TEXTURE_2D,$e,_,pe[0].width,pe[0].height);for(let ae=0,Ge=pe.length;ae<Ge;ae++)I=pe[ae],de?Ue&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,I.width,I.height,Pe,L,I.data):t.texImage2D(s.TEXTURE_2D,ae,_,I.width,I.height,0,Pe,L,I.data);O.generateMipmaps=!1}else de?(le&&t.texStorage2D(s.TEXTURE_2D,$e,_,Q.width,Q.height),Ue&&ze(O,Q,Pe,L)):t.texImage2D(s.TEXTURE_2D,0,_,Q.width,Q.height,0,Pe,L,Q.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){de&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,_,pe[0].width,pe[0].height,Q.depth);for(let ae=0,Ge=pe.length;ae<Ge;ae++)if(I=pe[ae],O.format!==un)if(Pe!==null)if(de){if(Ue)if(O.layerUpdates.size>0){let Be=cc(I.width,I.height,O.format,O.type);for(let Ve of O.layerUpdates){let zt=I.data.subarray(Ve*Be/I.data.BYTES_PER_ELEMENT,(Ve+1)*Be/I.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,Ve,I.width,I.height,1,Pe,zt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,I.width,I.height,Q.depth,Pe,I.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,_,I.width,I.height,Q.depth,0,I.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,I.width,I.height,Q.depth,Pe,L,I.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,_,I.width,I.height,Q.depth,0,Pe,L,I.data);O.layerUpdates.size>0&&O.clearLayerUpdates()}else{de&&le&&t.texStorage2D(s.TEXTURE_2D,$e,_,pe[0].width,pe[0].height);for(let ae=0,Ge=pe.length;ae<Ge;ae++)I=pe[ae],O.format!==un?Pe!==null?de?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,I.width,I.height,Pe,I.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,_,I.width,I.height,0,I.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ue&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,I.width,I.height,Pe,L,I.data):t.texImage2D(s.TEXTURE_2D,ae,_,I.width,I.height,0,Pe,L,I.data)}else if(O.isDataArrayTexture)if(de){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,_,Q.width,Q.height,Q.depth),Ue)if(O.layerUpdates.size>0){let ae=cc(Q.width,Q.height,O.format,O.type);for(let Ge of O.layerUpdates){let Be=Q.data.subarray(Ge*ae/Q.data.BYTES_PER_ELEMENT,(Ge+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ge,Q.width,Q.height,1,Pe,L,Be)}O.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Pe,L,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,_,Q.width,Q.height,Q.depth,0,Pe,L,Q.data);else if(O.isData3DTexture)de?(le&&t.texStorage3D(s.TEXTURE_3D,$e,_,Q.width,Q.height,Q.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Pe,L,Q.data)):t.texImage3D(s.TEXTURE_3D,0,_,Q.width,Q.height,Q.depth,0,Pe,L,Q.data);else if(O.isFramebufferTexture){if(le)if(de)t.texStorage2D(s.TEXTURE_2D,$e,_,Q.width,Q.height);else{let ae=Q.width,Ge=Q.height;for(let Be=0;Be<$e;Be++)t.texImage2D(s.TEXTURE_2D,Be,_,ae,Ge,0,Pe,L,null),ae>>=1,Ge>>=1}}else if(O.isHTMLTexture){if("texElementImage2D"in s){let ae=s.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),Q.parentNode!==ae){ae.appendChild(Q),c.add(O),ae.onpaint=Ge=>{let Be=Ge.changedElements;for(let Ve of c)Be.includes(Ve.image)&&(Ve.needsUpdate=!0)},ae.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let Be=s.RGBA,Ve=s.RGBA,zt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,Ve,zt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pe.length>0){if(de&&le){let ae=De(pe[0]);t.texStorage2D(s.TEXTURE_2D,$e,_,ae.width,ae.height)}for(let ae=0,Ge=pe.length;ae<Ge;ae++)I=pe[ae],de?Ue&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Pe,L,I):t.texImage2D(s.TEXTURE_2D,ae,_,Pe,L,I);O.generateMipmaps=!1}else if(de){if(le){let ae=De(Q);t.texStorage2D(s.TEXTURE_2D,$e,_,ae.width,ae.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,L,Q)}else t.texImage2D(s.TEXTURE_2D,0,_,Pe,L,Q);b(O)&&O.mipmapsAutoUpdate===!0&&X(ie),xe.__version=ve.version,O.onUpdate&&O.onUpdate(O)}W.__version=O.version}function je(W,O,w){if(O.image.length!==6)return;let ie=Ce(W,O),$=O.source;t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w);let ve=n.get($);if($.version!==ve.__version||ie===!0){t.activeTexture(s.TEXTURE0+w);let xe=tt.getPrimaries(tt.workingColorSpace),C=O.colorSpace===sr?null:tt.getPrimaries(O.colorSpace),Q=O.colorSpace===sr||xe===C?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,O.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,O.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Pe=O.isCompressedTexture||O.image[0].isCompressedTexture,L=O.image[0]&&O.image[0].isDataTexture,_=[];for(let Ve=0;Ve<6;Ve++)!Pe&&!L?_[Ve]=x(O.image[Ve],!0,r.maxCubemapSize):_[Ve]=L?O.image[Ve].image:O.image[Ve],_[Ve]=ke(O,_[Ve]);let I=_[0],pe=i.convert(O.format,O.colorSpace),de=i.convert(O.type),le=T(O.internalFormat,pe,de,O.normalized,O.colorSpace),Ue=O.isVideoTexture!==!0,$e=ve.__version===void 0||ie===!0,ae=$.dataReady,Ge=y(O,I);Je(s.TEXTURE_CUBE_MAP,O);let Be;if(O.isDepthTexture){if(le=m(O.format===nr,O.type),$e)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,le,I.width,I.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,le,I.width,I.height,0,pe,de,null)}else if(Pe){Ue&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,le,I.width,I.height);for(let Ve=0;Ve<6;Ve++){Be=_[Ve].mipmaps;for(let zt=0;zt<Be.length;zt++){let Yt=Be[zt];O.format!==un?pe!==null?Ue?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt,0,0,Yt.width,Yt.height,pe,Yt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt,le,Yt.width,Yt.height,0,Yt.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt,0,0,Yt.width,Yt.height,pe,de,Yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt,le,Yt.width,Yt.height,0,pe,de,Yt.data)}}}else{if(Be=O.mipmaps,Ue&&$e){Be.length>0&&Ge++;let Ve=De(_[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,le,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(L){Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,_[Ve].width,_[Ve].height,pe,de,_[Ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,le,_[Ve].width,_[Ve].height,0,pe,de,_[Ve].data);for(let zt=0;zt<Be.length;zt++){let Tr=Be[zt].image[Ve].image;Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt+1,0,0,Tr.width,Tr.height,pe,de,Tr.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt+1,le,Tr.width,Tr.height,0,pe,de,Tr.data)}}else{Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,pe,de,_[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,le,pe,de,_[Ve]);for(let zt=0;zt<Be.length;zt++){let Yt=Be[zt];Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt+1,0,0,pe,de,Yt.image[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,zt+1,le,pe,de,Yt.image[Ve])}}}b(O)&&O.mipmapsAutoUpdate===!0&&X(s.TEXTURE_CUBE_MAP),ve.__version=$.version,O.onUpdate&&O.onUpdate(O)}W.__version=O.version}function ye(W,O,w,ie,$,ve){let xe=i.convert(w.format,w.colorSpace),C=i.convert(w.type),Q=T(w.internalFormat,xe,C,w.normalized,w.colorSpace),Pe=n.get(O),L=n.get(w);if(L.__renderTarget=O,!Pe.__hasExternalTextures){let _=Math.max(1,O.width>>ve),I=Math.max(1,O.height>>ve);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,ve,Q,_,I,O.depth,0,xe,C,null):t.texImage2D($,ve,Q,_,I,0,xe,C,null)}t.bindFramebuffer(s.FRAMEBUFFER,W),me(O)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,$,L.__webglTexture,0,pt(O)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,$,L.__webglTexture,ve),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(W,O,w){if(s.bindRenderbuffer(s.RENDERBUFFER,W),O.depthBuffer){let ie=O.depthTexture,$=ie&&ie.isDepthTexture?ie.type:null,ve=m(O.stencilBuffer,$),xe=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(O)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(O),ve,O.width,O.height):w?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(O),ve,O.width,O.height):s.renderbufferStorage(s.RENDERBUFFER,ve,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,W)}else{let ie=O.textures;for(let $=0;$<ie.length;$++){let ve=ie[$],xe=i.convert(ve.format,ve.colorSpace),C=i.convert(ve.type),Q=T(ve.internalFormat,xe,C,ve.normalized,ve.colorSpace);me(O)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(O),Q,O.width,O.height):w?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(O),Q,O.width,O.height):s.renderbufferStorage(s.RENDERBUFFER,Q,O.width,O.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(W,O,w){let ie=O.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,W),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(O.depthTexture);$.__renderTarget=O;let ve=ie?O.depthTexture.image[0]:O.depthTexture.image;(!$.__webglTexture||ve.width!==O.width||ve.height!==O.height)&&(ve.width=O.width,ve.height=O.height,O.depthTexture.needsUpdate=!0),ie?ue(O.depthTexture,0):D(O.depthTexture,0);let xe=$.__webglTexture,C=pt(O),Q=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+w:s.TEXTURE_2D,Pe=O.depthTexture.format===nr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(O.depthTexture.format===Cn)me(O)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,Q,xe,0,C):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,Q,xe,0);else if(O.depthTexture.format===nr)me(O)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,Q,xe,0,C):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(W){let O=n.get(W),w=W.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==W.depthTexture){let ie=W.depthTexture;if(O.__depthDisposeCallback&&O.__depthDisposeCallback(),ie){let $=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,ie.removeEventListener("dispose",$)};ie.addEventListener("dispose",$),O.__depthDisposeCallback=$}O.__boundDepthTexture=ie}if(W.depthTexture&&!O.__autoAllocateDepthBuffer)if(w)for(let ie=0;ie<6;ie++)Se(O.__webglFramebuffer[ie],W,ie);else W.texture.mipmaps.length>0?Se(O.__webglFramebuffer[0],W,0):Se(O.__webglFramebuffer,W,0);else if(w){O.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer[ie]),O.__webglDepthbuffer[ie]===void 0)O.__webglDepthbuffer[ie]=s.createRenderbuffer(),Qe(O.__webglDepthbuffer[ie],W,!1);else{let $=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=O.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ve)}}else if(W.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=s.createRenderbuffer(),Qe(O.__webglDepthbuffer,W,!1);else{let $=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=O.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(W,O,w){let ie=n.get(W);O!==void 0&&ye(ie.__webglFramebuffer,W,W.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),w!==void 0&&nt(W)}function ut(W){let O=W.texture,w=n.get(W),ie=n.get(O);W.addEventListener("dispose",R),q(W);let $=W.textures,ve=W.isWebGLCubeRenderTarget===!0,xe=$.length>1;if(xe||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=O.version,f.memory.textures++),ve){w.__webglFramebuffer=[];for(let C=0;C<6;C++)if(O.mipmaps.length>0){w.__webglFramebuffer[C]=[];for(let Q=0;Q<O.mipmaps.length;Q++)w.__webglFramebuffer[C][Q]=s.createFramebuffer()}else w.__webglFramebuffer[C]=s.createFramebuffer()}else{if(O.mipmaps.length>0){w.__webglFramebuffer=[];for(let C=0;C<O.mipmaps.length;C++)w.__webglFramebuffer[C]=s.createFramebuffer()}else w.__webglFramebuffer=s.createFramebuffer();if(xe)for(let C=0,Q=$.length;C<Q;C++){let Pe=n.get($[C]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),f.memory.textures++)}if(W.samples>0&&me(W)===!1){w.__webglMultisampledFramebuffer=s.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let C=0;C<$.length;C++){let Q=$[C];w.__webglColorRenderbuffer[C]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,w.__webglColorRenderbuffer[C]);let Pe=i.convert(Q.format,Q.colorSpace),L=i.convert(Q.type),_=T(Q.internalFormat,Pe,L,Q.normalized,Q.colorSpace,W.isXRRenderTarget===!0),I=pt(W);s.renderbufferStorageMultisample(s.RENDERBUFFER,I,_,W.width,W.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+C,s.RENDERBUFFER,w.__webglColorRenderbuffer[C])}s.bindRenderbuffer(s.RENDERBUFFER,null),W.depthBuffer&&(w.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe(w.__webglDepthRenderbuffer,W,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),Je(s.TEXTURE_CUBE_MAP,O);for(let C=0;C<6;C++)if(O.mipmaps.length>0)for(let Q=0;Q<O.mipmaps.length;Q++)ye(w.__webglFramebuffer[C][Q],W,O,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+C,Q);else ye(w.__webglFramebuffer[C],W,O,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);b(O)?X(s.TEXTURE_CUBE_MAP):O.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,O.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let C=0,Q=$.length;C<Q;C++){let Pe=$[C],L=n.get(Pe),_=s.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(_=W.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_,L.__webglTexture),Je(_,Pe),ye(w.__webglFramebuffer,W,Pe,s.COLOR_ATTACHMENT0+C,_,0),b(Pe)&&X(_)}t.unbindTexture()}else{let C=s.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(C=W.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(C,ie.__webglTexture),Je(C,O),O.mipmaps.length>0)for(let Q=0;Q<O.mipmaps.length;Q++)ye(w.__webglFramebuffer[Q],W,O,s.COLOR_ATTACHMENT0,C,Q);else ye(w.__webglFramebuffer,W,O,s.COLOR_ATTACHMENT0,C,0);b(O)?X(C):O.mipmaps.length>0&&s.texParameteri(C,s.TEXTURE_MAX_LEVEL,O.mipmaps.length-1),t.unbindTexture()}W.depthBuffer&&nt(W)}function S(W){let O=W.textures;for(let w=0,ie=O.length;w<ie;w++){let $=O[w];if(b($)&&$.mipmapsAutoUpdate===!0){let ve=Z(W),xe=n.get($).__webglTexture;t.bindTexture(ve,xe),X(ve),t.unbindTexture()}}}let qt=[];function et(W){if(W.samples>0){if(me(W)===!1){let O=W.textures,w=W.width,ie=W.height,$=s.COLOR_BUFFER_BIT,ve=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(W),C=O.length>1;if(C)for(let Pe=0;Pe<O.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Pe=0;Pe<O.length;Pe++){if(W.resolveDepthBuffer&&(W.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),C){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Pe]);let L=n.get(O[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,w,ie,0,0,w,ie,$,s.NEAREST),u===!0&&(qt.length=0,qt.push(s.COLOR_ATTACHMENT0+Pe),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&qt.push(ve),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),C)for(let Pe=0;Pe<O.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Pe]);let L=n.get(O[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,L,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&u){let O=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[O])}}}function pt(W){return Math.min(r.maxSamples,W.samples)}function me(W){let O=n.get(W);return W.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function Vt(W){let O=f.render.frame;o.get(W)!==O&&(o.set(W,O),W.update())}function ke(W,O){let w=W.colorSpace,ie=W.format,$=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||w!==li&&w!==sr&&(tt.getTransfer(w)===ct?(ie!==un||$!==on)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",w)),O}function De(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(d.width=W.naturalWidth||W.width,d.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(d.width=W.displayWidth,d.height=W.displayHeight):(d.width=W.width,d.height=W.height),d}this.allocateTextureUnit=Ye,this.resetTextureUnits=B,this.getTextureUnits=te,this.setTextureUnits=We,this.setTexture2D=D,this.setTexture2DArray=re,this.setTexture3D=fe,this.setTextureCube=ue,this.rebindTextures=rt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=me,this.dispose=U}function E7(s,e){function t(n,r=sr){let i,f=tt.getTransfer(r);if(n===on)return s.UNSIGNED_BYTE;if(n===Ca)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return s.BYTE;if(n===ec)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===Ja)return s.INT;if(n===On)return s.UNSIGNED_INT;if(n===$t)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===rc)return s.ALPHA;if(n===sc)return s.RGB;if(n===un)return s.RGBA;if(n===Cn)return s.DEPTH_COMPONENT;if(n===nr)return s.DEPTH_STENCIL;if(n===Ba)return s.RED;if(n===Bi)return s.RED_INTEGER;if(n===Vr)return s.RG;if(n===_a)return s.RG_INTEGER;if(n===$a)return s.RGBA_INTEGER;if(n===_i||n===$i||n===ef||n===tf)if(f===ct)if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(n===_i)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$i)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ef)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tf)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=e.get("WEBGL_compressed_texture_s3tc"),i!==null){if(n===_i)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$i)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ef)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tf)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eu||n===tu||n===nu||n===ru)if(i=e.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(n===eu)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tu)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nu)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ru)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===su||n===iu||n===fu||n===au||n===uu||n===nf||n===du)if(i=e.get("WEBGL_compressed_texture_etc"),i!==null){if(n===su||n===iu)return f===ct?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===fu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===au)return i.COMPRESSED_R11_EAC;if(n===uu)return i.COMPRESSED_SIGNED_R11_EAC;if(n===nf)return i.COMPRESSED_RG11_EAC;if(n===du)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ou||n===cu||n===vu||n===lu||n===zu||n===Pu||n===pu||n===hu||n===mu||n===xu||n===Xu||n===bu||n===yu||n===Ou)if(i=e.get("WEBGL_compressed_texture_astc"),i!==null){if(n===ou)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yu)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ou)return f===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vu||n===Tu||n===Zu)if(i=e.get("EXT_texture_compression_bptc"),i!==null){if(n===Vu)return f===ct?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tu)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Au||n===Wu||n===rf||n===ju)if(i=e.get("EXT_texture_compression_rgtc"),i!==null){if(n===Au)return i.COMPRESSED_RED_RGTC1_EXT;if(n===Wu)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rf)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ju)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:Em,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Xr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends pn{constructor(e,t){super();let n=this,r=null,i=1,f=null,a="local-floor",u=1,d=null,o=null,c=null,v=null,l=null,z=null,h=typeof XRWebGLBinding<"u",P=new Ol,p={},x=t.getContextAttributes(),b=null,X=null,Z=[],T=[],m=new ne,y=null,q=null,A=new jt;A.viewport=new lt;let H=new jt;H.viewport=new lt;let R=[A,H],g=new ka,M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let D=Z[J];return D===void 0&&(D=new bs,Z[J]=D),D.getTargetRaySpace()},this.getControllerGrip=function(J){let D=Z[J];return D===void 0&&(D=new bs,Z[J]=D),D.getGripSpace()},this.getHand=function(J){let D=Z[J];return D===void 0&&(D=new bs,Z[J]=D),D.getHandSpace()};function F(J){let D=T.indexOf(J.inputSource);if(D===-1)return;let re=Z[D];re!==void 0&&(re.update(J.inputSource,J.frame,d||f),re.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",se);for(let J=0;J<Z.length;J++){let D=T[J];D!==null&&(T[J]=null,Z[J].disconnect(D))}M=null,U=null,P.reset();for(let J in p)delete p[J];if(e.setRenderTarget(b),l=null,v=null,c=null,r=null,X=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),q!==null){let J=q.camera;J.fov=q.fov,J.zoom=q.zoom,J.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){i=J,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||f},this.setReferenceSpace=function(J){d=J},this.getBaseLayer=function(){return v!==null?v:l},this.getBinding=function(){return c===null&&h&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return z},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,fe=null,ue=null;x.depth&&(ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?nr:Cn,fe=x.stencil?Cr:On);let Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:i};c=this.getBinding(),v=c.createProjectionLayer(Re),r.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),X=new en(v.textureWidth,v.textureHeight,{format:un,type:on,depthTexture:new _n(v.textureWidth,v.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};l=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),X=new en(l.framebufferWidth,l.framebufferHeight,{format:un,type:on,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}X.isXRRenderTarget=!0,this.setFoveation(u),d=null,f=await r.requestReferenceSpace(a),Ye.setContext(r),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function se(J){for(let D=0;D<J.removed.length;D++){let re=J.removed[D],fe=T.indexOf(re);fe>=0&&(T[fe]=null,Z[fe].disconnect(re))}for(let D=0;D<J.added.length;D++){let re=J.added[D],fe=T.indexOf(re);if(fe===-1){for(let Re=0;Re<Z.length;Re++)if(Re>=T.length){T.push(re),fe=Re;break}else if(T[Re]===null){T[Re]=re,fe=Re;break}if(fe===-1)break}let ue=Z[fe];ue&&ue.connect(re)}}function K(J,D){D===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(D.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let D=J.near,re=J.far;P.texture!==null&&(P.depthNear>0&&(D=P.depthNear),P.depthFar>0&&(re=P.depthFar)),g.near=H.near=A.near=D,g.far=H.far=A.far=re,(M!==g.near||U!==g.far)&&(r.updateRenderState({depthNear:g.near,depthFar:g.far}),M=g.near,U=g.far),g.layers.mask=J.layers.mask|6,A.layers.mask=g.layers.mask&-5,H.layers.mask=g.layers.mask&-3;let fe=J.parent,ue=g.cameras;K(g,fe);for(let Re=0;Re<ue.length;Re++)K(ue[Re],fe);g.projectionMatrix.copy(A.projectionMatrix),g.projectionMatrixInverse.copy(A.projectionMatrixInverse),q===null&&J.isPerspectiveCamera&&(q={camera:J,fov:J.fov,zoom:J.zoom}),B(J,g,fe)};function B(J,D,re){re===null?J.matrix.copy(D.matrixWorld):(J.matrix.copy(re.matrixWorld),J.matrix.invert(),J.matrix.multiply(D.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(D.projectionMatrix),J.projectionMatrixInverse.copy(D.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(v===null&&l===null))return u},this.setFoveation=function(J){u=J,v!==null&&(v.fixedFoveation=J),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=J)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(g)},this.getCameraTexture=function(J){return p[J]};let te=null;function We(J,D){if(o=D.getViewerPose(d||f),z=D,o!==null){let re=o.views;l!==null&&(e.setRenderTargetFramebuffer(X,l.framebuffer),e.setRenderTarget(X));let fe=!1;re.length!==g.cameras.length&&(g.cameras.length=0,fe=!0);for(let we=0;we<re.length;we++){let Je=re[we],Ce=null;if(l!==null)Ce=l.getViewport(Je);else{let ze=c.getViewSubImage(v,Je);Ce=ze.viewport,we===0&&(e.setRenderTargetTextures(X,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(X))}let ee=R[we];ee===void 0&&(ee=new jt,ee.layers.enable(we),ee.viewport=new lt,R[we]=ee),ee.matrix.fromArray(Je.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Je.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),we===0&&(g.matrix.copy(ee.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),fe===!0&&g.cameras.push(ee)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){c=n.getBinding();let we=c.getDepthInformation(re[0]);we&&we.isValid&&we.texture&&P.init(we,r.renderState)}if(ue&&ue.includes("camera-access")&&h){e.state.unbindTexture(),c=n.getBinding();for(let we=0;we<re.length;we++){let Je=re[we].camera;if(Je){let Ce=p[Je];Ce||(Ce=new Vi,p[Je]=Ce);let ee=c.getCameraImage(Je);Ce.sourceTexture=ee}}}}for(let re=0;re<Z.length;re++){let fe=T[re],ue=Z[re];fe!==null&&ue!==void 0&&ue.update(fe,D,d||f)}te&&te(J,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),z=null}let Ye=new S7;Ye.setAnimationLoop(We),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Jm=new ge,I7=new Ke;I7.set(-1,0,0,0,1,0,0,0,1);function Cm(s,e){function t(P,p){P.matrixAutoUpdate===!0&&P.updateMatrix(),p.value.copy(P.matrix)}function n(P,p){p.color.getRGB(P.fogColor.value,il(s)),p.isFog?(P.fogNear.value=p.near,P.fogFar.value=p.far):p.isFogExp2&&(P.fogDensity.value=p.density)}function r(P,p,x,b,X){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?i(P,p):p.isMeshLambertMaterial?(i(P,p),p.envMap&&(P.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(i(P,p),c(P,p)):p.isMeshPhongMaterial?(i(P,p),o(P,p),p.envMap&&(P.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(i(P,p),v(P,p),p.isMeshPhysicalMaterial&&l(P,p,X)):p.isMeshMatcapMaterial?(i(P,p),z(P,p)):p.isMeshDepthMaterial?i(P,p):p.isMeshDistanceMaterial?(i(P,p),h(P,p)):p.isMeshNormalMaterial?i(P,p):p.isLineBasicMaterial?(f(P,p),p.isLineDashedMaterial&&a(P,p)):p.isPointsMaterial?u(P,p,x,b):p.isSpriteMaterial?d(P,p):p.isShadowMaterial?(P.color.value.copy(p.color),P.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(P,p){P.opacity.value=p.opacity,p.color&&P.diffuse.value.copy(p.color),p.emissive&&P.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(P.map.value=p.map,t(p.map,P.mapTransform)),p.alphaMap&&(P.alphaMap.value=p.alphaMap,t(p.alphaMap,P.alphaMapTransform)),p.bumpMap&&(P.bumpMap.value=p.bumpMap,t(p.bumpMap,P.bumpMapTransform),P.bumpScale.value=p.bumpScale,p.side===gt&&(P.bumpScale.value*=-1)),p.normalMap&&(P.normalMap.value=p.normalMap,t(p.normalMap,P.normalMapTransform),P.normalScale.value.copy(p.normalScale),p.side===gt&&P.normalScale.value.negate()),p.displacementMap&&(P.displacementMap.value=p.displacementMap,t(p.displacementMap,P.displacementMapTransform),P.displacementScale.value=p.displacementScale,P.displacementBias.value=p.displacementBias),p.emissiveMap&&(P.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,P.emissiveMapTransform)),p.specularMap&&(P.specularMap.value=p.specularMap,t(p.specularMap,P.specularMapTransform)),p.alphaTest>0&&(P.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,X=x.envMapRotation;b&&(P.envMap.value=b,P.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(X)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&P.envMapRotation.value.premultiply(I7),P.reflectivity.value=p.reflectivity,P.ior.value=p.ior,P.refractionRatio.value=p.refractionRatio),p.lightMap&&(P.lightMap.value=p.lightMap,P.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,P.lightMapTransform)),p.aoMap&&(P.aoMap.value=p.aoMap,P.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,P.aoMapTransform))}function f(P,p){P.diffuse.value.copy(p.color),P.opacity.value=p.opacity,p.map&&(P.map.value=p.map,t(p.map,P.mapTransform))}function a(P,p){P.dashSize.value=p.dashSize,P.totalSize.value=p.dashSize+p.gapSize,P.scale.value=p.scale}function u(P,p,x,b){P.diffuse.value.copy(p.color),P.opacity.value=p.opacity,P.size.value=p.size*x,P.scale.value=b*.5,p.map&&(P.map.value=p.map,t(p.map,P.uvTransform)),p.alphaMap&&(P.alphaMap.value=p.alphaMap,t(p.alphaMap,P.alphaMapTransform)),p.alphaTest>0&&(P.alphaTest.value=p.alphaTest)}function d(P,p){P.diffuse.value.copy(p.color),P.opacity.value=p.opacity,P.rotation.value=p.rotation,p.map&&(P.map.value=p.map,t(p.map,P.mapTransform)),p.alphaMap&&(P.alphaMap.value=p.alphaMap,t(p.alphaMap,P.alphaMapTransform)),p.alphaTest>0&&(P.alphaTest.value=p.alphaTest)}function o(P,p){P.specular.value.copy(p.specular),P.shininess.value=Math.max(p.shininess,1e-4)}function c(P,p){p.gradientMap&&(P.gradientMap.value=p.gradientMap)}function v(P,p){P.metalness.value=p.metalness,p.metalnessMap&&(P.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,P.metalnessMapTransform)),P.roughness.value=p.roughness,p.roughnessMap&&(P.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,P.roughnessMapTransform)),p.envMap&&(P.envMapIntensity.value=p.envMapIntensity)}function l(P,p,x){P.ior.value=p.ior,p.diffuseRoughness>0&&(P.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(P.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,P.diffuseRoughnessMapTransform))),p.sheen>0&&(P.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),P.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(P.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,P.sheenColorMapTransform)),p.sheenRoughnessMap&&(P.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,P.sheenRoughnessMapTransform))),p.clearcoat>0&&(P.clearcoat.value=p.clearcoat,P.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(P.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,P.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(P.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,P.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(P.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,P.clearcoatNormalMapTransform),P.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gt&&P.clearcoatNormalScale.value.negate())),p.dispersion>0&&(P.dispersion.value=p.dispersion),p.retroreflectivity>0&&(P.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(P.iridescence.value=p.iridescence,P.iridescenceIOR.value=p.iridescenceIOR,P.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,P.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(P.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,P.iridescenceMapTransform)),p.iridescenceThicknessMap&&(P.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,P.iridescenceThicknessMapTransform))),p.transmission>0&&(P.transmission.value=p.transmission,P.transmissionSamplerMap.value=x.texture,P.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(P.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,P.transmissionMapTransform)),P.thickness.value=p.thickness,p.thicknessMap&&(P.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,P.thicknessMapTransform)),P.attenuationDistance.value=p.attenuationDistance,P.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(P.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(P.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,P.anisotropyMapTransform))),P.specularIntensity.value=p.specularIntensity,P.specularColor.value.copy(p.specularColor),p.specularColorMap&&(P.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,P.specularColorMapTransform)),p.specularIntensityMap&&(P.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,P.specularIntensityMapTransform))}function z(P,p){p.matcap&&(P.matcap.value=p.matcap)}function h(P,p){let x=e.get(p).light;P.referencePosition.value.setFromMatrixPosition(x.matrixWorld),P.nearDistance.value=x.shadow.camera.near,P.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qm(s,e,t,n){let r={},i={};function f(x,b){let X=b.program;n.uniformBlockBinding(x,X,r[x.id])}function a(x,b){let X=r[x.id];X===void 0&&(z(x),X=u(x),r[x.id]=X,x.addEventListener("dispose",P));let Z=b.program;n.updateUBOMapping(x,Z);let T=e.render.frame;i[x.id]!==T&&(d(x),i[x.id]=T)}function u(x){let b=s.createBuffer(),X=x.__size,Z=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,X,Z),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function d(x){let b=r[x.id],X=x.uniforms,Z=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,m=X.length;T<m;T++){let y=X[T];if(Array.isArray(y))for(let q=0,A=y.length;q<A;q++)o(y[q],T,q,Z);else o(y,T,0,Z)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function o(x,b,X,Z){if(v(x,b,X,Z)===!0){let T=x.__offset,m=x.value;if(Array.isArray(m)){let y=0;for(let q=0;q<m.length;q++){let A=m[q],H=h(A,!0);c(A,x.__data,y),y+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function c(x,b,X){typeof x=="number"||typeof x=="boolean"?b[X]=x:x.isMatrix3?(b[X]=x.elements[0],b[X+1]=x.elements[1],b[X+2]=x.elements[2],b[X+3]=0,b[X+4]=x.elements[3],b[X+5]=x.elements[4],b[X+6]=x.elements[5],b[X+7]=0,b[X+8]=x.elements[6],b[X+9]=x.elements[7],b[X+10]=x.elements[8],b[X+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-X),X):x.toArray(b,X)}function v(x,b,X,Z){let T=x.value,m=b+"_"+X;if(Array.isArray(T)){Z[m]===void 0&&(Z[m]=[]);let y=Z[m],q=!1;for(let A=0;A<T.length;A++)l(T[A],y,A)===!0&&(q=!0);return q}return l(T,Z,m)}function l(x,b,X){if(b[X]===void 0)return typeof x=="number"||typeof x=="boolean"?b[X]=x:ArrayBuffer.isView(x)?b[X]=x.slice():b[X]=x.clone(),!0;{let Z=b[X];if(typeof x=="number"||typeof x=="boolean"){if(Z!==x)return b[X]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(Z.equals(x)===!1)return Z.copy(x),!0}}return!1}function z(x){let b=x.uniforms,X=0,Z=16;for(let m=0,y=b.length;m<y;m++){let q=Array.isArray(b[m])?b[m]:[b[m]];for(let A=0,H=q.length;A<H;A++){let R=q[A],g=Array.isArray(R.value)?R.value:[R.value],M=Array.isArray(b[m])||Array.isArray(R.value),U=X;for(let k=0,se=g.length;k<se;k++){let K=g[k],B=h(K,M),te=X%Z,We=te%B.boundary,Ye=te+We;X+=We,Ye!==0&&Z-Ye<B.storage&&(X+=Z-Ye),k===0&&(U=X),X+=B.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((X-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let T=X%Z;return T>0&&(X+=Z-T),x.__size=X,x.__cache={},this}function h(x,b){let X={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(X.boundary=4,X.storage=4):x.isVector2?(X.boundary=8,X.storage=8):x.isVector3||x.isColor?(X.boundary=16,X.storage=12):x.isVector4?(X.boundary=16,X.storage=16):x.isMatrix3?(X.boundary=16,X.storage=48):x.isMatrix4?(X.boundary=16,X.storage=64):x.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(X.boundary=16,X.storage=x.byteLength):be("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(X.boundary=16,X.storage=Math.ceil(X.storage/16)*16),X}function P(x){let b=x.target;b.removeEventListener("dispose",P),s.deleteBuffer(r[b.id]),delete r[b.id],delete i[b.id]}function p(){for(let x in r)s.deleteBuffer(r[x]);r={},i={}}return{bind:f,update:a,dispose:p}}var Bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ir=null;function _m(){return ir===null&&(ir=new an(Bm,16,16,Vr,qn),ir.name="DFG_LUT",ir.minFilter=bt,ir.magFilter=bt,ir.wrapS=fn,ir.wrapT=fn,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}var Ru=class{constructor(e={}){let{canvas:t=tl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:f=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:v=!1,outputBufferType:l=on}=e;this.isWebGLRenderer=!0;let z;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");z=n.getContextAttributes().alpha}else z=f;let h=l,P=new Set([$a,_a,Bi]),p=new Set([on,On,Us,Cr,Ca,Qa]),x=new Uint32Array(4),b=new Int32Array(4),X={textures:[],min:[],max:[],resolution:[]},Z=null,T=null,m=[],y=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,H=!1,R=null,g=null,M=null,U=null;this._outputColorSpace=sn;let F=0,k=0,se=null,K=-1,B=null,te=new lt,We=new lt,Ye=null,J=new Te(0),D=0,re=t.width,fe=t.height,ue=1,Re=null,ft=null,we=new lt(0,0,re,fe),Je=new lt(0,0,re,fe),Ce=!1,ee=new Bn,ze=new yi,ce=!1,je=!1,ye=new ge,Qe=new j,Se=new lt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ut(){return se===null?ue:1}let S=n;function qt(V,N){return t.getContext(V,N)}let et,pt,me,Vt,ke,De,W,O,w,ie,$,ve,xe,C,Q,Pe,L,_,I,pe,de,le,Ue;try{let V={alpha:!0,depth:r,stencil:i,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:o,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),S===null){let N="webgl2";if(S=qt(N,V),S===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(V){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Ne("WebGLRenderer: "+V.message),V}function $e(){et=new oh(S),et.init(),de=new E7(S,et),pt=new $5(S,et,e,de),me=new Dm(S,et),pt.reversedDepthBuffer&&v&&me.buffers.depth.setReversed(!0),g=S.createFramebuffer(),M=S.createFramebuffer(),U=S.createFramebuffer(),Vt=new lh(S),ke=new qm,De=new Km(S,et,me,ke,pt,de,Vt),W=new dh(A),O=new P1(S),le=new B5(S,O),w=new ch(S,O,Vt,le),ie=new Ph(S,w,O,le,Vt),_=new zh(S,pt,De),Q=new eh(ke),$=new jm(A,W,et,pt,le,Q),ve=new Cm(A,ke),xe=new Mm,C=new Ym(et),L=new Q5(A,W,me,ie,z,u),Pe=new gm(A,ie,pt),Ue=new Qm(S,Vt,pt,me),I=new _5(S,et,Vt),pe=new vh(S,et,Vt),Vt.programs=$.programs,A.capabilities=pt,A.extensions=et,A.properties=ke,A.renderLists=xe,A.shadowMap=Pe,A.state=me,A.info=Vt}h!==on&&(q=new hh(h,t.width,t.height,a,r,i));let ae=new Vl(A,S);this.xr=ae,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let V=et.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=et.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(V){V!==void 0&&(ue=V,this.setSize(re,fe,!1))},this.getSize=function(V){return V.set(re,fe)},this.setSize=function(V,N,E=!0){if(ae.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}re=V,fe=N,t.width=Math.floor(V*ue),t.height=Math.floor(N*ue),E===!0&&(t.style.width=V+"px",t.style.height=N+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,V,N)},this.getDrawingBufferSize=function(V){return V.set(re*ue,fe*ue).floor()},this.setDrawingBufferSize=function(V,N,E){re=V,fe=N,ue=E,t.width=Math.floor(V*E),t.height=Math.floor(N*E),this.setViewport(0,0,V,N)},this.setEffects=function(V){if(h===on){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let N=0;N<V.length;N++)if(V[N].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(te)},this.getViewport=function(V){return V.copy(we)},this.setViewport=function(V,N,E,Y){V.isVector4?we.set(V.x,V.y,V.z,V.w):we.set(V,N,E,Y),me.viewport(te.copy(we).multiplyScalar(ut()).round())},this.getScissor=function(V){return V.copy(Je)},this.setScissor=function(V,N,E,Y){V.isVector4?Je.set(V.x,V.y,V.z,V.w):Je.set(V,N,E,Y),me.scissor(We.copy(Je).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(V){me.setScissorTest(Ce=V)},this.setOpaqueSort=function(V){Re=V},this.setTransparentSort=function(V){ft=V},this.getClearColor=function(V){return V.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(V=!0,N=!0,E=!0){let Y=0;if(V){let G=!1;if(se!==null){let Xe=se.texture.format;G=P.has(Xe)}if(G){let Xe=se.texture.type,qe=p.has(Xe),he=L.getClearColor(),Ze=L.getClearAlpha(),Le=he.r,Ie=he.g,st=he.b;qe?(x[0]=Le,x[1]=Ie,x[2]=st,x[3]=Ze,S.clearBufferuiv(S.COLOR,0,x)):(b[0]=Le,b[1]=Ie,b[2]=st,b[3]=Ze,S.clearBufferiv(S.COLOR,0,b))}else Y|=S.COLOR_BUFFER_BIT}N&&(Y|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),E&&(Y|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&S.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),R=V},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),L.dispose(),xe.dispose(),C.dispose(),De.dispose(),ke.dispose(),W.dispose(),ie.dispose(),w.dispose(),le.dispose(),Ue.dispose(),$.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Rl),ae.removeEventListener("sessionend",Sl),es.stop()};function Ge(V){V.preventDefault(),pi("WebGLRenderer: Context Lost."),H=!0}function Be(){pi("WebGLRenderer: Context Restored."),H=!1;let V=Vt.autoReset,N=Pe.enabled,E=Pe.autoUpdate,Y=Pe.needsUpdate,G=Pe.type;$e(),Vt.autoReset=V,Pe.enabled=N,Pe.autoUpdate=E,Pe.needsUpdate=Y,Pe.type=G}function Ve(V){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function zt(V){let N=V.target;N.removeEventListener("dispose",zt),Yt(N)}function Yt(V){Tr(V),ke.remove(V)}function Tr(V){let N=ke.get(V).programs;N!==void 0&&(N.forEach(function(E){$.releaseProgram(E)}),V.isShaderMaterial&&$.releaseShaderCache(V))}this.renderBufferDirect=function(V,N,E,Y,G,Xe){N===null&&(N=nt);let qe=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=Pz(V,N,E,Y,G);me.setMaterial(Y,qe);let Ze=E.index,Le=1;if(Y.wireframe===!0){if(Ze=w.getWireframeAttribute(E),Ze===void 0)return;Le=2}let Ie=E.drawRange,st=E.attributes.position,He=Ie.start*Le,it=(Ie.start+Ie.count)*Le;Xe!==null&&(He=Math.max(He,Xe.start*Le),it=Math.min(it,(Xe.start+Xe.count)*Le)),Ze!==null?(He=Math.max(He,0),it=Math.min(it,Ze.count)):st!=null&&(He=Math.max(He,0),it=Math.min(it,st.count));let Ht=it-He;if(Ht<0||Ht===1/0)return;le.setup(G,Y,he,E,Ze);let xt,ht=I;if(Ze!==null&&(xt=O.get(Ze),ht=pe,ht.setIndex(xt)),G.isMesh)Y.wireframe===!0?(me.setLineWidth(Y.wireframeLinewidth*ut()),ht.setMode(S.LINES)):ht.setMode(S.TRIANGLES);else if(G.isLine){let It=Y.linewidth;It===void 0&&(It=1),me.setLineWidth(It*ut()),G.isLineSegments?ht.setMode(S.LINES):G.isLineLoop?ht.setMode(S.LINE_LOOP):ht.setMode(S.LINE_STRIP)}else G.isPoints?ht.setMode(S.POINTS):G.isSprite&&ht.setMode(S.TRIANGLES);if(G.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let It=G._multiDrawStarts,Me=G._multiDrawCounts,nn=G._multiDrawCount,ot=Ze?O.get(Ze).bytesPerElement:1,ts=ke.get(Y).currentProgram.getUniforms();for(let Jt=0;Jt<nn;Jt++)ts.setValue(S,"_gl_DrawID",Jt),ht.render(It[Jt]/ot,Me[Jt])}else if(G.isInstancedMesh)ht.renderInstances(He,Ht,G.count);else if(E.isInstancedBufferGeometry){let It=E._maxInstanceCount!==void 0?E._maxInstanceCount:1/0,Me=Math.min(E.instanceCount,It);ht.renderInstances(He,Ht,Me)}else ht.render(He,Ht)};function Nl(V,N,E,Y){R!==null&&V.isNodeMaterial&&R.setObject(Y,V),ce===!0&&Q.setState(V,E,!1),V.transparent===!0&&V.side===kn&&V.forceSinglePass===!1?(V.side=gt,V.needsUpdate=!0,lf(V,N,Y),V.side=Or,V.needsUpdate=!0,lf(V,N,Y),V.side=kn):lf(V,N,Y)}this.compile=function(V,N,E=null){E===null&&(E=V),R!==null&&R.renderStart(V,N,E),T=C.get(E),T.init(N),y.push(T),E.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),V!==E&&V.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),je=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,je),ce===!0&&Q.setGlobalState(this.clippingPlanes,N),R!==null&&Pe.render(T.state.shadowsArray,E,N);let Y=new Set;return V.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Xe=G.material;if(Xe)if(Array.isArray(Xe))for(let qe=0;qe<Xe.length;qe++){let he=Xe[qe];Nl(he,E,N,G),Y.add(he)}else Nl(Xe,E,N,G),Y.add(Xe)}),T=y.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(V,N,E=null){let Y=this.compile(V,N,E);return new Promise(G=>{function Xe(){if(Y.forEach(function(qe){let Ze=ke.get(qe).currentProgram;(Ze===void 0||Ze.isReady())&&Y.delete(qe)}),Y.size===0){G(V);return}setTimeout(Xe,10)}et.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let yc=null;function lz(V){yc&&yc(V)}function Rl(){es.stop()}function Sl(){es.start()}let es=new S7;es.setAnimationLoop(lz),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(V){yc=V,ae.setAnimationLoop(V),V===null?es.stop():es.start()},ae.addEventListener("sessionstart",Rl),ae.addEventListener("sessionend",Sl),this.render=function(V,N){if(N!==void 0&&N.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;R!==null&&R.renderStart(V,N);let E=ae.enabled===!0&&ae.isPresenting===!0,Y=q!==null&&(se===null||E)&&q.begin(A,se);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),V.isScene===!0&&V.onBeforeRender(A,V,N,se),T=C.get(V,y.length),T.init(N),T.state.textureUnits=De.getTextureUnits(),y.push(T),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ze.setFromArrayCamera(N):ee.setFromProjectionMatrix(ye,Pn,N.reversedDepth),je=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,je),Z=xe.get(V,m.length),Z.init(),m.push(Z),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let qe=A.xr.getDepthSensingMesh();qe!==null&&Oc(qe,N,-1/0,A.sortObjects)}Oc(V,N,0,A.sortObjects),Z.finish(),R!==null&&R.updateLights(T.state.lightsArray),A.sortObjects===!0&&Z.sort(Re,ft),rt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,rt&&L.addToRenderList(Z,V),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Q.beginShadows();let G=T.state.shadowsArray;if(Pe.render(G,V,N),ce===!0&&Q.endShadows(),(Y&&q.hasRenderPass())===!1){let qe=Z.opaque,he=Z.transmissive;if(T.setupLights(),N.isArrayCamera){let Ze=N.cameras;if(he.length>0)for(let Le=0,Ie=Ze.length;Le<Ie;Le++){let st=Ze[Le];Yl(qe,he,V,st)}rt&&L.render(V);for(let Le=0,Ie=Ze.length;Le<Ie;Le++){let st=Ze[Le];Ul(Z,V,st,st.viewport)}}else he.length>0&&Yl(qe,he,V,N),rt&&L.render(V),Ul(Z,V,N)}se!==null&&k===0&&(De.updateMultisampleRenderTarget(se),De.updateRenderTargetMipmap(se)),Y&&q.end(A),V.isScene===!0&&V.onAfterRender(A,V,N),le.resetDefaultState(),K=-1,B=null,y.pop(),y.length>0?(T=y[y.length-1],De.setTextureUnits(T.state.textureUnits),ce===!0&&Q.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?Z=m[m.length-1]:Z=null,R!==null&&R.renderEnd()};function Oc(V,N,E,Y){if(V.visible===!1)return;if(V.layers.test(N.layers)){if(V.isGroup)E=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(N);else if(V.isLight)T.pushLight(V),V.castShadow&&T.pushShadow(V);else if(V.isSprite){let qe=N.isArrayCamera?ze:ee;if(!V.frustumCulled||V.intersectsFrustum(qe)){Y&&Se.setFromMatrixPosition(V.matrixWorld).applyMatrix4(ye);let he=ie.update(V),Ze=V.material;Ze.visible&&Z.push(V,he,Ze,E,Se.z,null,N)}}else if(V.isMesh||V.isLine||V.isPoints){let qe=N.isArrayCamera?ze:ee;if(!V.frustumCulled||V.intersectsFrustum(qe)){let he=ie.update(V),Ze=V.material;if(Y&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),Se.copy(V.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Se.copy(he.boundingSphere.center)),Se.applyMatrix4(V.matrixWorld).applyMatrix4(ye)),Array.isArray(Ze)){let Le=he.groups;for(let Ie=0,st=Le.length;Ie<st;Ie++){let He=Le[Ie],it=Ze[He.materialIndex];it&&it.visible&&Z.push(V,he,it,E,Se.z,He,N)}}else Ze.visible&&Z.push(V,he,Ze,E,Se.z,null,N)}}}let Xe=V.children;for(let qe=0,he=Xe.length;qe<he;qe++)Oc(Xe[qe],N,E,Y)}function Ul(V,N,E,Y){let{opaque:G,transmissive:Xe,transparent:qe}=V;T.setupLightsView(E),ce===!0&&Q.setGlobalState(A.clippingPlanes,E),Y&&me.viewport(te.copy(Y)),G.length>0&&wu(G,N,E),Xe.length>0&&wu(Xe,N,E),qe.length>0&&wu(qe,N,E),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Yl(V,N,E,Y){if((E.isScene===!0?E.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let He=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new en(1,1,{generateMipmaps:!0,type:He?qn:on,minFilter:jn,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let Xe=T.state.transmissionRenderTarget[Y.id],qe=Y.viewport||te;Xe.setSize(qe.z*A.transmissionResolutionScale,qe.w*A.transmissionResolutionScale);let he=A.getRenderTarget(),Ze=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(Xe),A.getClearColor(J),D=A.getClearAlpha(),D<1&&A.setClearColor(16777215,.5),A.clear(),rt&&L.render(E);let Ie=A.toneMapping;A.toneMapping=Fn;let st=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),ce===!0&&Q.setGlobalState(A.clippingPlanes,Y),wu(V,E,Y),De.updateMultisampleRenderTarget(Xe),De.updateRenderTargetMipmap(Xe),et.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let it=0,Ht=N.length;it<Ht;it++){let xt=N[it],{object:ht,geometry:It,material:Me,group:nn}=xt;if(Me.side===kn&&ht.layers.test(Y.layers)){let ot=Me.side;Me.side=gt,Me.needsUpdate=!0,wl(ht,E,Y,It,Me,nn),Me.side=ot,Me.needsUpdate=!0,He=!0}}He===!0&&(De.updateMultisampleRenderTarget(Xe),De.updateRenderTargetMipmap(Xe))}A.setRenderTarget(he,Ze,Le),A.setClearColor(J,D),st!==void 0&&(Y.viewport=st),A.toneMapping=Ie}function wu(V,N,E){let Y=N.isScene===!0?N.overrideMaterial:null;for(let G=0,Xe=V.length;G<Xe;G++){let qe=V[G],{object:he,geometry:Ze,group:Le}=qe,Ie=qe.material;Ie.allowOverride===!0&&Y!==null&&(Ie=Y),he.layers.test(E.layers)&&wl(he,N,E,Ze,Ie,Le)}}function wl(V,N,E,Y,G,Xe){R!==null&&G.isNodeMaterial&&R.setObject(V,G),V.onBeforeRender(A,N,E,Y,G,Xe),V.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),G.onBeforeRender(A,N,E,Y,V,Xe),G.transparent===!0&&G.side===kn&&G.forceSinglePass===!1?(G.side=gt,G.needsUpdate=!0,A.renderBufferDirect(E,N,Y,G,V,Xe),G.side=Or,G.needsUpdate=!0,A.renderBufferDirect(E,N,Y,G,V,Xe),G.side=kn):A.renderBufferDirect(E,N,Y,G,V,Xe),V.onAfterRender(A,N,E,Y,G,Xe)}function Gl(V){let N=0;for(let E of V)E.texture!==null&&N++;return N}function lf(V,N,E){N.isScene!==!0&&(N=nt);let Y=ke.get(V),G=T.state.lights,Xe=T.state.shadowsArray,qe=G.state.version,he=$.getParameters(V,G.state,Xe,N,E,T.state.lightProbeGridArray),Ze=$.getProgramCacheKey(he),Le=Y.programs;Y.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Y.fog=N.fog;let Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;Y.envMap=W.get(V.envMap||Y.environment,Ie),Y.envMapRotation=Y.environment!==null&&V.envMap===null?N.environmentRotation:V.envMapRotation,Le===void 0&&(V.addEventListener("dispose",zt),Le=new Map,Y.programs=Le,Y.programVariants=new Map);let st=Le.get(Ze);if(st!==void 0){if(Y.currentProgram===st&&Y.lightsStateVersion===qe)return Fl(V,he),st}else he.uniforms=$.getUniforms(V),R!==null&&V.isNodeMaterial&&R.build(V,E,he),V.onBeforeCompile(he,A),st=$.acquireProgram(he,Ze),Le.set(Ze,st),Y.uniforms=he.uniforms;let He=Y.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(He.clippingPlanes=Q.uniform),Fl(V,he),Y.needsLights=hz(V),Y.lightsStateVersion=qe,Y.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.lightProbe.value=G.state.probe,He.sunLights.value=G.state.sun,He.sunLightShadows.value=G.state.sunShadow,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.sunShadowMatrix.value=G.state.sunShadowMatrix,He.sunShadowCascade.value=G.state.sunShadowCascade,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.numLightProbeGrids=Gl(T.state.lightProbeGridArray),Y.currentProgram=st,Y.uniformsList=null,st}function zz(V,N,E,Y,G){let Xe=ke.get(V),qe=Xe.currentProgram.id+","+Y+","+G,he=Xe.programVariants.get(qe);return he===void 0?(he=lf(V,N,E),Xe.programVariants.set(qe,he)):(Xe.currentProgram=he,Xe.uniformsList=null,Xe.outputColorSpace=Y,Xe.toneMapping=G),he}function kl(V){if(V.uniformsList===null){let N=V.currentProgram.getUniforms();V.uniformsList=sf.seqWithValue(N.seq,V.uniforms)}return V.uniformsList}function Fl(V,N){let E=ke.get(V);E.outputColorSpace=N.outputColorSpace,E.batching=N.batching,E.batchingColor=N.batchingColor,E.instancing=N.instancing,E.instancingColor=N.instancingColor,E.instancingMorph=N.instancingMorph,E.skinning=N.skinning,E.morphTargets=N.morphTargets,E.morphNormals=N.morphNormals,E.morphColors=N.morphColors,E.morphTargetsCount=N.morphTargetsCount,E.numClippingPlanes=N.numClippingPlanes,E.numIntersection=N.numClipIntersection,E.vertexAlphas=N.vertexAlphas,E.vertexTangents=N.vertexTangents,E.toneMapping=N.toneMapping}function Pz(V,N,E,Y,G){N.isScene!==!0&&(N=nt),De.resetTextureUnits();let Xe=N.fog,qe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?N.environment:null,he=se===null?A.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:tt.workingColorSpace,Ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Le=W.get(Y.envMap||qe,Ze),Ie=Y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,st=!!E.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),He=!!E.morphAttributes.position,it=!!E.morphAttributes.normal,Ht=!!E.morphAttributes.color,xt=Fn;Y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(xt=A.toneMapping);let ht=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,It=ht!==void 0?ht.length:0,Me=ke.get(Y),nn=T.state.lights;if(ce===!0&&(je===!0||V!==B)){let yt=V===B&&Y.id===K;Q.setState(Y,V,yt)}let ot=!1,ts=!1;Y.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==nn.state.version||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Le||Y.fog===!0&&Me.fog!==Xe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Q.numPlanes||Me.numIntersection!==Q.numIntersection)||Me.vertexAlphas!==Ie||Me.vertexTangents!==st||Me.morphTargets!==He||Me.morphNormals!==it||Me.morphColors!==Ht||Me.morphTargetsCount!==It||Me.numLightProbeGrids!==Gl(T.state.lightProbeGridArray)?ot=!0:(Me.outputColorSpace!==he||Me.toneMapping!==xt)&&(ts=!0):(ot=!0,Me.__version=Y.version);let Jt=Me.currentProgram;(ot===!0||ts===!0)&&(Jt=ts===!0?zz(Y,N,G,he,xt):lf(Y,N,G),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Jt,Me));let Gu=!1,Zr=!1,ns=!1,at=Jt.getUniforms(),Dt=Me.uniforms;if(me.useProgram(Jt.program)&&(Gu=!0,Zr=!0,ns=!0),Y.id!==K&&(K=Y.id,Zr=!0),Gu||B!==V){me.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),at.setValue(S,"projectionMatrix",V.projectionMatrix),at.setValue(S,"viewMatrix",V.matrixWorldInverse);let wt=at.map.cameraPosition;wt!==void 0&&wt.setValue(S,Qe.setFromMatrixPosition(V.matrixWorld)),pt.logarithmicDepthBuffer&&at.setValue(S,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&at.setValue(S,"isOrthographic",V.isOrthographicCamera===!0),B!==V&&(B=V,Zr=!0,ns=!0)}if(Me.needsLights&&(nn.state.sunShadowMap.length>0&&at.setValue(S,"sunShadowMap",nn.state.sunShadowMap,De),nn.state.directionalShadowMap.length>0&&at.setValue(S,"directionalShadowMap",nn.state.directionalShadowMap,De),nn.state.spotShadowMap.length>0&&at.setValue(S,"spotShadowMap",nn.state.spotShadowMap,De),nn.state.pointShadowMap.length>0&&at.setValue(S,"pointShadowMap",nn.state.pointShadowMap,De)),G.isSkinnedMesh){at.setOptional(S,G,"bindMatrix"),at.setOptional(S,G,"bindMatrixInverse");let yt=G.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),at.setValue(S,"boneTexture",yt.boneTexture,De))}G.isBatchedMesh&&(at.setOptional(S,G,"batchingTexture"),at.setValue(S,"batchingTexture",G._matricesTexture,De),at.setOptional(S,G,"batchingIdTexture"),at.setValue(S,"batchingIdTexture",G._indirectTexture,De),at.setOptional(S,G,"batchingColorTexture"),G._colorsTexture!==null&&at.setValue(S,"batchingColorTexture",G._colorsTexture,De));let Mn=E.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&_.update(G,E,Jt),(Zr||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,at.setValue(S,"receiveShadow",G.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&N.environment!==null&&(Dt.envMapIntensity.value=N.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=_m()),Zr){if(at.setValue(S,"toneMappingExposure",A.toneMappingExposure),Me.needsLights&&pz(Dt,ns),Xe&&Y.fog===!0&&ve.refreshFogUniforms(Dt,Xe),ve.refreshMaterialUniforms(Dt,Y,ue,fe,T.state.transmissionRenderTarget[V.id]),Me.needsLights&&Me.numLightProbeGrids>0){let yt=X,wt=0;for(let ar of T.state.lightProbeGridArray)ar.texture!==null&&(yt.textures[wt]=ar.texture,yt.min[wt]=ar.boundingBox.min,yt.max[wt]=ar.boundingBox.max,yt.resolution[wt]=ar.resolution,wt++);for(let ar in yt)yt[ar].length=wt;Dt.probesSH.value=yt.textures,Dt.probesMin.value=yt.min,Dt.probesMax.value=yt.max,Dt.probesResolution.value=yt.resolution}sf.upload(S,kl(Me),Dt,De)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sf.upload(S,kl(Me),Dt,De),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&at.setValue(S,"center",G.center),at.setValue(S,"modelViewMatrix",G.modelViewMatrix),at.setValue(S,"normalMatrix",G.normalMatrix),at.setValue(S,"modelMatrix",G.matrixWorld),Y.uniformsGroups!==void 0){let yt=Y.uniformsGroups;for(let wt=0,ar=yt.length;wt<ar;wt++){let Dl=yt[wt];Ue.update(Dl,Jt),Ue.bind(Dl,Jt)}}return Jt}function pz(V,N){V.ambientLightColor.needsUpdate=N,V.lightProbe.needsUpdate=N,V.sunLights.needsUpdate=N,V.sunLightShadows.needsUpdate=N,V.directionalLights.needsUpdate=N,V.directionalLightShadows.needsUpdate=N,V.pointLights.needsUpdate=N,V.pointLightShadows.needsUpdate=N,V.spotLights.needsUpdate=N,V.spotLightShadows.needsUpdate=N,V.rectAreaLights.needsUpdate=N,V.hemisphereLights.needsUpdate=N}function hz(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(V,N,E){let Y=ke.get(V);Y.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ke.get(V.texture).__webglTexture=N,ke.get(V.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:E,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,N){let E=ke.get(V);E.__webglFramebuffer=N,E.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(V,N=0,E=0){se=V,F=N,k=E;let Y=null,G=!1,Xe=!1;if(V){let he=ke.get(V);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(S.FRAMEBUFFER,he.__webglFramebuffer),te.copy(V.viewport),We.copy(V.scissor),Ye=V.scissorTest,me.viewport(te),me.scissor(We),me.setScissorTest(Ye),K=-1;return}else if(he.__webglFramebuffer===void 0)De.setupRenderTarget(V);else if(he.__hasExternalTextures)De.rebindTextures(V,ke.get(V.texture).__webglTexture,ke.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Ie=V.depthTexture;if(he.__boundDepthTexture!==Ie){if(Ie!==null&&ke.has(Ie)&&(V.width!==Ie.image.width||V.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(V)}}let Ze=V.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Xe=!0);let Le=ke.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?Y=Le[N][E]:Y=Le[N],G=!0):V.samples>0&&De.useMultisampledRTT(V)===!1?Y=ke.get(V).__webglMultisampledFramebuffer:Array.isArray(Le)?Y=Le[E]:Y=Le,te.copy(V.viewport),We.copy(V.scissor),Ye=V.scissorTest}else te.copy(we).multiplyScalar(ue).floor(),We.copy(Je).multiplyScalar(ue).floor(),Ye=Ce;if(E!==0&&(Y=g),me.bindFramebuffer(S.FRAMEBUFFER,Y)&&me.drawBuffers(V,Y),me.viewport(te),me.scissor(We),me.setScissorTest(Ye),G){let he=ke.get(V.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+N,he.__webglTexture,E)}else if(Xe){let he=N;for(let Ze=0;Ze<V.textures.length;Ze++){let Le=ke.get(V.textures[Ze]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Ze,Le.__webglTexture,E,he)}}else if(V!==null&&E!==0){let he=ke.get(V.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,he.__webglTexture,E)}K=-1};function gl(V){let N=ke.get(V);return(N.__readFormat!==V.format||N.__readType!==V.type)&&(N.__readFormat=V.format,N.__readType=V.type,N.__formatReadable=pt.textureFormatReadable(V.format),N.__typeReadable=pt.textureTypeReadable(V.type)),N}this.readRenderTargetPixels=function(V,N,E,Y,G,Xe,qe,he=0){if(!(V&&V.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=ke.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){me.bindFramebuffer(S.FRAMEBUFFER,Ze);try{let Le=V.textures[he],Ie=Le.format,st=Le.type;V.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+he);let He=gl(Le);if(He.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=V.width-Y&&E>=0&&E<=V.height-G&&S.readPixels(N,E,Y,G,de.convert(Ie),de.convert(st),Xe)}finally{let Le=se!==null?ke.get(se).__webglFramebuffer:null;me.bindFramebuffer(S.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(V,N,E,Y,G,Xe,qe,he=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=ke.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(N>=0&&N<=V.width-Y&&E>=0&&E<=V.height-G){me.bindFramebuffer(S.FRAMEBUFFER,Ze);let Le=V.textures[he],Ie=Le.format,st=Le.type;V.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+he);let He=gl(Le);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,it),S.bufferData(S.PIXEL_PACK_BUFFER,Xe.byteLength,S.STREAM_READ),S.readPixels(N,E,Y,G,de.convert(Ie),de.convert(st),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null);let Ht=se!==null?ke.get(se).__webglFramebuffer:null;me.bindFramebuffer(S.FRAMEBUFFER,Ht);let xt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await n7(S,xt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,it),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Xe),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(it),S.deleteSync(xt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,N=null,E=0){let Y=Math.pow(2,-E),G=Math.floor(V.image.width*Y),Xe=Math.floor(V.image.height*Y),qe=N!==null?N.x:0,he=N!==null?N.y:0;De.setTexture2D(V,0),S.copyTexSubImage2D(S.TEXTURE_2D,E,0,0,qe,he,G,Xe),me.unbindTexture()},this.copyTextureToTexture=function(V,N,E=null,Y=null,G=0,Xe=0){let qe,he,Ze,Le,Ie,st,He,it,Ht,xt=V.isCompressedTexture?V.mipmaps[Xe]:V.image;if(E!==null)qe=E.max.x-E.min.x,he=E.max.y-E.min.y,Ze=E.isBox3?E.max.z-E.min.z:1,Le=E.min.x,Ie=E.min.y,st=E.isBox3?E.min.z:0;else{let at=Math.pow(2,-G);qe=Math.floor(xt.width*at),he=Math.floor(xt.height*at),V.isDataArrayTexture?Ze=xt.depth:V.isData3DTexture?Ze=Math.floor(xt.depth*at):Ze=1,Le=0,Ie=0,st=0}Y!==null?(He=Y.x,it=Y.y,Ht=Y.z):(He=0,it=0,Ht=0);let ht=de.convert(N.format),It=de.convert(N.type),Me;N.isData3DTexture?(De.setTexture3D(N,0),Me=S.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(De.setTexture2DArray(N,0),Me=S.TEXTURE_2D_ARRAY):(De.setTexture2D(N,0),Me=S.TEXTURE_2D),me.activeTexture(S.TEXTURE0),me.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(S.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=me.getParameter(S.UNPACK_ROW_LENGTH),ot=me.getParameter(S.UNPACK_IMAGE_HEIGHT),ts=me.getParameter(S.UNPACK_SKIP_PIXELS),Jt=me.getParameter(S.UNPACK_SKIP_ROWS),Gu=me.getParameter(S.UNPACK_SKIP_IMAGES);me.pixelStorei(S.UNPACK_ROW_LENGTH,xt.width),me.pixelStorei(S.UNPACK_IMAGE_HEIGHT,xt.height),me.pixelStorei(S.UNPACK_SKIP_PIXELS,Le),me.pixelStorei(S.UNPACK_SKIP_ROWS,Ie),me.pixelStorei(S.UNPACK_SKIP_IMAGES,st);let Zr=V.isDataArrayTexture||V.isData3DTexture,ns=N.isDataArrayTexture||N.isData3DTexture;if(V.isDepthTexture){let at=ke.get(V),Dt=ke.get(N),Mn=ke.get(at.__renderTarget),yt=ke.get(Dt.__renderTarget);me.bindFramebuffer(S.READ_FRAMEBUFFER,Mn.__webglFramebuffer),me.bindFramebuffer(S.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let wt=0;wt<Ze;wt++)Zr&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ke.get(V).__webglTexture,G,st+wt),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ke.get(N).__webglTexture,Xe,Ht+wt)),S.blitFramebuffer(Le,Ie,Le+qe,Ie+he,He,it,He+qe,it+he,S.DEPTH_BUFFER_BIT,S.NEAREST);me.bindFramebuffer(S.READ_FRAMEBUFFER,null),me.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(G!==0||V.isRenderTargetTexture||ke.has(V)){let at=ke.get(V),Dt=ke.get(N);me.bindFramebuffer(S.READ_FRAMEBUFFER,M),me.bindFramebuffer(S.DRAW_FRAMEBUFFER,U);for(let Mn=0;Mn<Ze;Mn++)Zr?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,at.__webglTexture,G,st+Mn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,at.__webglTexture,G),ns?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Dt.__webglTexture,Xe,Ht+Mn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Dt.__webglTexture,Xe),G!==0?S.blitFramebuffer(Le,Ie,Le+qe,Ie+he,He,it,He+qe,it+he,S.COLOR_BUFFER_BIT,S.NEAREST):ns?S.copyTexSubImage3D(Me,Xe,He,it,Ht+Mn,Le,Ie,qe,he):S.copyTexSubImage2D(Me,Xe,He,it,Le,Ie,qe,he);me.bindFramebuffer(S.READ_FRAMEBUFFER,null),me.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else ns?V.isDataTexture||V.isData3DTexture?S.texSubImage3D(Me,Xe,He,it,Ht,qe,he,Ze,ht,It,xt.data):N.isCompressedArrayTexture?S.compressedTexSubImage3D(Me,Xe,He,it,Ht,qe,he,Ze,ht,xt.data):S.texSubImage3D(Me,Xe,He,it,Ht,qe,he,Ze,ht,It,xt):V.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,Xe,He,it,qe,he,ht,It,xt.data):V.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,Xe,He,it,xt.width,xt.height,ht,xt.data):S.texSubImage2D(S.TEXTURE_2D,Xe,He,it,qe,he,ht,It,xt);me.pixelStorei(S.UNPACK_ROW_LENGTH,nn),me.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ot),me.pixelStorei(S.UNPACK_SKIP_PIXELS,ts),me.pixelStorei(S.UNPACK_SKIP_ROWS,Jt),me.pixelStorei(S.UNPACK_SKIP_IMAGES,Gu),Xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&S.generateMipmap(Me),me.unbindTexture()},this.initRenderTarget=function(V){ke.get(V).__webglFramebuffer===void 0&&De.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?De.setTextureCube(V,0):V.isData3DTexture?De.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?De.setTexture2DArray(V,0):De.setTexture2D(V,0),me.unbindTexture()},this.resetState=function(){F=0,k=0,se=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var pc={albedo:"./assets/native-efa2f6e591ae22e4b05b.webp",height:"./assets/native-b48c4b8dbd551f77de1f.png",sky:"./assets/native-c36a8698a9495725b7bc.webp"};var oe=s=>document.querySelector(s),cn=s=>[...document.querySelectorAll(s)],ws=s=>Math.min(1,Math.max(0,s)),mt=(s,e,t)=>s+(e-s)*t;function vn(s,e,t){let n=ws((t-s)/(e-s));return n*n*(3-2*n)}function J7(s,e){let t=0;for(;t<e.length-2&&s>e[t+1][0];)t++;let n=e[t],r=e[t+1],i=vn(n[0],r[0],s);return n.slice(1).map((f,a)=>mt(f,r[a+1],i))}function C7(){let s=oe("[data-menu]"),e=oe("header nav");function t(n){s.setAttribute("aria-expanded",n?"true":"false"),e.classList.toggle("open",n)}s.onclick=()=>t(!e.classList.contains("open")),document.addEventListener("click",n=>{s.contains(n.target)||t(!1)}),document.addEventListener("keydown",n=>{n.key==="Escape"&&e.classList.contains("open")&&(t(!1),s.focus())});for(let n of cn("dialog")){n.addEventListener("click",r=>{r.target===n&&n.close()});for(let r of n.querySelectorAll("[data-close]"))r.onclick=()=>n.close()}for(let n of cn("[data-show]"))n.onclick=()=>document.getElementById(n.dataset.show).showModal()}function hc(s,e,t={}){let n=oe("#film"),r=matchMedia("(prefers-reduced-motion: reduce)"),i=document.documentElement,f={w:0,h:0,t:0,dt:0,aspect:1,x:0,y:0,s:0,reduced:r.matches},a=oe("[data-motion]"),u,d,o,c=0,v=0,l=!0,z=!0,h=0,P=0,p=0,x=1,b=0,X=0,Z=t.fps||60,T={dim:f,invalidate:()=>y(),T:Uu};function m(){i.classList.toggle("still",f.reduced),a&&(a.setAttribute("aria-pressed",String(f.reduced)),a.title=a.ariaLabel=f.reduced?"Animationen starten":"Animationen anhalten"),y()}a&&(a.onclick=()=>{f.reduced=!f.reduced,m()}),r.addEventListener("change",()=>{f.reduced=r.matches,m()});function y(){l=!0,!c&&!document.hidden&&(c=requestAnimationFrame(A))}function q(){if(f.w=n.clientWidth||innerWidth,f.h=n.clientHeight||innerHeight,f.aspect=f.w/f.h,u){let R=Math.min(devicePixelRatio||1,t.dpr||1.7,Math.sqrt((t.maxPixels||235e4)/(f.w*f.h)))*x;u.setPixelRatio(Math.max(.68,R)),u.setSize(f.w,f.h,!1),o.aspect=f.aspect,o.updateProjectionMatrix()}z=!1}function A(R){if(c=0,document.hidden)return;if(!l&&R-v<1e3/Z-1.6){c=requestAnimationFrame(A);return}z&&q();let g=v?(R-v)*.001:.016;if(v=R,l=!1,f.dt=Math.min(.06,g),f.s=window.scrollY,!f.reduced){f.t+=f.dt;let F=1-Math.exp(-f.dt*4);f.x=mt(f.x,h,F),f.y=mt(f.y,P,F)}let M=e(T),U=i.classList.contains("still-image");if(U){let F=oe(".fallback"),se=f.aspect<=.8||f.w<=680&&f.aspect<=1?f.aspect<.61?"m":"t":f.aspect<1.292?"s":f.aspect<1.94?"d":"w",K=(t.stillPrefix||se)+t.still();F.dataset.still!==K&&(F.dataset.still=K,F.style.backgroundImage='url("assets/still-'+K+'.jpg")')}else u&&M!==!1&&!window.cfTimeline?.visible&&u.render(d,o);!f.reduced&&M!==!1&&u&&!U&&!T.idle&&(g<.13&&p++>25&&(b+=g,X++,X===55&&(b>2.65&&x>.7&&(x*=.83,z=!0),X=b=0)),c=requestAnimationFrame(A))}function H(){z=!0,y()}addEventListener("scope-change",H),addEventListener("resize",H),addEventListener("scroll",y,{passive:!0}),addEventListener("pointermove",R=>{R.pointerType==="mouse"&&(h=R.clientX/innerWidth-.5,P=R.clientY/innerHeight-.5)},{passive:!0}),document.addEventListener("visibilitychange",()=>{v=0,document.hidden||y()}),document.fonts.ready.then(H),addEventListener("load",H),n.addEventListener("webglcontextlost",R=>{R.preventDefault(),i.classList.add("still-image"),H()}),n.addEventListener("webglcontextrestored",()=>{i.classList.remove("still-image"),H()}),d=new ys,o=new jt(t.fov||39,1,.02,180),Object.assign(T,{scene:d,cam:o});try{let R=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!R)throw new Error("WebGL2 unavailable");u=new Ru({canvas:n,context:R,antialias:!0,alpha:!0}),T.renderer=u}catch{i.classList.add("still-image")}return q(),s(T),m(),T}function mc(s,e){let t=new Kr().load(s,e);return t.wrapS=Jn,t.anisotropy=4,t}function Q7(s=109){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function B7(...s){let e=s.map(t=>oe(t));return()=>{let t=e.map(r=>r.getBoundingClientRect().top),n=0;for(;n<t.length-2&&t[n+1]<0;)n++;return n+ws(-t[n]/Math.max(1,t[n+1]-t[n]))}}var xc=[["021278","Erduntergang","Als Orion hinter dem Mond verschwindet, versinkt die Erdsichel am Horizont. Diese Perspektive l\xE4sst sich vom Boden der Erde aus nie sehen."],["012216","\xDCber die Grenze","Am \xDCbergang zwischen Vorder- und R\xFCckseite treffen dunkle Lavaebenen auf helles Hochland. Im Bild liegt auch die Region Reiner Gamma."],["012090","Die Ringe von Orientale","Die konzentrischen W\xE4lle markieren ein gro\xDFes Einschlagbecken. Im Modell blickst du senkrecht auf das Mare Orientale.",8],["010327","Vavilov","Am oberen Bildrand steht die Sonne tief. Die Schatten dort zeigen, wie steil die Kraterw\xE4nde aufragen.",9],["024520","Aristarchus-Plateau","Dunkle vulkanische Ablagerungen umgeben das Plateau. Im Atlas orientierst du dich am hellen Krater Aristarchus.",10]];function _7(){let s=oe("#flyby"),e=oe("#locate"),t=oe("#photo"),n=0;function r(a){n=(a+xc.length)%xc.length;let[u,d,o,c]=xc[n];t.src="assets/art002e"+u+".jpg",t.alt="Artemis II \xB7 "+d,oe("#caption").textContent=d,oe("#captionText").textContent=o,oe("#number").textContent="0"+(n+1)+" / 05",oe("#file").textContent="NASA \xB7 art002e"+u,e.hidden=!c,oe("#returnPhoto").hidden=!!c}function i(){r(n),s.showModal()}oe("#shots").onclick=i,oe("#returnPhoto").onclick=()=>s.close(),oe("#dismiss").onclick=()=>s.close(),oe("#back").onclick=()=>r(n-1),oe("#next").onclick=()=>r(n+1),s.onkeydown=a=>{a.key==="ArrowRight"&&r(n+1),a.key==="ArrowLeft"&&r(n-1)};let f;t.ontouchstart=a=>f=a.touches[0].clientX,t.ontouchend=a=>{let u=a.changedTouches[0].clientX-f;Math.abs(u)>40&&r(n-Math.sign(u))},e.onclick=()=>{s.close();let a=oe('[data-target="'+xc[n][3]+'"]');a.click(),a.focus({preventScroll:!0}),oe(".plate").scrollIntoView({block:"start",behavior:"instant"})},location.hash==="#artemis"&&i()}var Tl=[["Vorderseite",0,0,1,31,"Die dunklen Fl\xE4chen hei\xDFen Meere. Folge ihren Umrissen, bevor du zu den einzelnen Kratern fliegst."],["Tycho",-43.3,-11.22,5.6,58,"Rund 85 km Durchmesser. Zoome heraus und folge den hellen Strahlen, die vom Krater aus \xFCber die Oberfl\xE4che laufen."],["Copernicus",9.62,-20.08,5.6,69,"Rund 96 km Durchmesser. Wechsle die Lichtseite und schau auf die Stufen am inneren Kraterrand."],["Mare Crisium",16.18,59.1,2.7,-47,"Rund 556 km Durchmesser. Der dunkle Boden der Ebene ist von einem unregelm\xE4\xDFigen Wall umgeben."],["Tsiolkovskiy",-20.38,128.97,4.7,55,"Rund 184 km Durchmesser. Auf der R\xFCckseite hebt sich im dunklen Kraterboden ein heller Zentralberg ab."],["R\xFCckseite",0,180,1,-17,"Eine halbe Umdrehung von der Erde entfernt. Dreh den Mond zum Rand, um die \xDCberg\xE4nge zu den dunklen Ebenen zu sehen."],["Nordpol",90,0,1.22,57,"Blick von Norden auf den Mond. Alle L\xE4ngengrade treffen sich im Fadenkreuz."],["S\xFCdpol",-90,0,1.22,-57,"Blick von S\xFCden. Die Polargebiete beruhen zum Teil auf Messungen des Laserh\xF6henmessers LOLA."],["Mare Orientale",-19.87,-94.67,2.4,-32,"Vom dunklen Zentrum aus kannst du den gestaffelten Gebirgsringen folgen. Sieh dir auch Foto 03 an."],["Vavilov",-.87,-138.77,5.4,61,"Auf der R\xFCckseite. Schau dir die Krater in der Nachbarschaft und das Streiflicht in Foto 04 an."],["Aristarchus",23.73,-47.49,4.4,-50,"Der helle Krater liegt am Rand eines vulkanischen Plateaus. In Foto 05 ist das Gel\xE4nde aus Orion zu sehen."]],Qr=Math.PI/180,uf=5,fr=1.1,$7=fr/Math.sqrt(uf*uf-fr*fr),Br=(s,e=-90,t=90)=>Math.min(t,Math.max(e,s)),_r=s=>((s+180)%360+360)%360-180,ez=(s,e,t)=>Math.abs(s).toFixed(2).replace(".",",")+"\xB0 "+(Math.abs(s)<.005?"":s<0?e:t);function Al(s,e){let t=s.x*$7/e,n=s.y*$7/e,r=t*t+n*n,i=fr*fr-(uf*uf-fr*fr)*r;if(i<0)return null;let f=(uf-Math.sqrt(i))/(1+r);return[f*t/fr,f*n/fr,(uf-f)/fr]}function Zl(s,e,t,n){let r=Al(s,e);if(!r)return null;let[i,f,a]=r,u=Math.sin(t*Qr),d=Math.cos(t*Qr);return{y:f*d+a*u,lon:n+Math.atan2(i,a*d-f*u)/Qr,point:s}}function tz(s,e,t,n,r){let i=Al(e,t);if(!s||!i)return null;let[f,a,u]=i,d=Math.asin(Br(s.y/Math.hypot(a,u),-1,1)),o=Math.atan2(a,u),c=_r((d-o)/Qr),v=_r((Math.PI-d-o)/Qr),l=Br(Math.abs(c-n)<=Math.abs(v-n)?c:v),z=Math.atan2(f,u*Math.cos(l*Qr)-a*Math.sin(l*Qr))/Qr,h=_r(s.lon-z-r);return[l,r+Br(h,-25,25)]}function nz(s,e){let t=oe(".viewport"),n=oe("#zoom"),r=oe("#incidence"),i=oe("#tour"),f=oe("#expand"),a=document.documentElement,u=()=>a.classList.contains("still-image"),d=new Map,o=cn("[data-target]"),c=0,v=0,l=0,z=1,h=31,P=0,p=0,x=1,b=31,X=0,Z=0,T=!1,m=null,y=null,q=!1,A=!1,H="",R=-2,g=D=>Br(D,1,6),M=(D,re)=>{let fe=t.getBoundingClientRect(),ue=.42*Math.min(fe.width,fe.height);return{x:(D-fe.left-fe.width/2)/ue,y:(fe.top+fe.height/2-re)/ue}};function U(){T&&(T=!1,i.textContent="360\xB0 starten",i.setAttribute("aria-pressed","false"))}function F(){let D=z.toFixed(1).replace(".",",")+" \xD7";n.value=z,r.value=h,oe("#zoomVal").textContent=D,oe("#factor").textContent=D,oe("#incVal").textContent=h+"\xB0",oe("#less").disabled=z<1.002,oe("#more").disabled=z>5.998;let re=T?-2:c;re!==R&&(R=re,o.forEach((fe,ue)=>fe.setAttribute("aria-pressed",String(ue===c))),oe("#legend h2").textContent=Tl[c]?.[0]||(T?"Rundflug":"Freier Blick"),oe("#legend p").textContent=Tl[c]?.[5]||(T?"Eine komplette Drehung in 32 Sekunden. Halte an einer interessanten Stelle an und vergr\xF6\xDFere das Gel\xE4nde.":"Das Fadenkreuz markiert die angezeigten Koordinaten. Mit \u201EVorderseite\u201C kommst du zur\xFCck zur \xDCbersicht.")),K.invalidate()}function k(){d.clear(),y=null,m=null,A=!1}function se(D){U(),k(),c=D,[,v,l,z,h]=Tl[D],F()}let K=hc(s,D=>{let{dim:re}=D;if(T){X+=re.dt;let Ce=Br((X-1.2)/32,0,1);l=p=Z+360*Ce,Ce>=1?(U(),F()):re.reduced&&D.invalidate()}let fe=re.reduced||u(),ue=y?.moving,Re=Math.min(.035,re.dt),ft=fe||ue?1:1-Math.exp(-Re*(A?16:6.7)),we=x*Math.pow(z/x,ft);if(x=Math.abs(we-z)<25e-5?z:we,m&&!y){let Ce=tz(m,m.point,x,P,p);Ce&&([v,l]=Ce,P=v,p=l),x===z&&(m=null)}P=mt(P,v,ft),p+=_r(l-p)*ft,b=mt(b,h,ft),D.idle=!T&&Math.abs(P-v)+Math.abs(_r(l-p))+Math.abs(z-x)+Math.abs(b-h)<1e-4,D.idle&&(P=v,p=_r(l),x=z,b=h);let Je=ez(P,"S","N")+" \xB7 "+ez(_r(p),"W","O");H!==Je&&(oe("#coords").textContent=Je,H=Je),e(D,P,p,x,b)},{fov:31,stillPrefix:"atlas-",still:()=>Math.max(0,c),maxPixels:23e5,fps:120});oe("#film").addEventListener("webglcontextlost",()=>{q&&te(),k(),U(),se(c<0?0:c)}),o.forEach((D,re)=>D.onclick=()=>se(re)),i.onclick=()=>{if(T){U(),F();return}k(),v=0,z=1,h=21,Z=p,l=p,c=-1,X=0,T=!0,i.textContent="Anhalten",i.setAttribute("aria-pressed","true"),F()},document.addEventListener("visibilitychange",()=>{document.hidden&&(U(),k(),F())});function B(D,re=null){u()||(U(),A=!0,re?(m=Zl(re,x,P,p),m&&(v=P,l=p,c=-1)):m=null,z=g(D),F())}n.oninput=()=>B(+n.value),r.oninput=()=>{U(),h=+r.value,A=!0,F()},oe("#more").onclick=()=>B(z*Math.SQRT2),oe("#less").onclick=()=>B(z/Math.SQRT2),oe("#factor").onclick=()=>B(1),oe("#origin").onclick=()=>se(0);function te(){!q&&u()||(k(),q=!q,a.classList.toggle("atlas-focus",q),f.setAttribute("aria-pressed",String(q)),f.title=f.ariaLabel=q?"Gro\xDFansicht schlie\xDFen":"Gro\xDFansicht \xF6ffnen",oe("#atlas-main section").inert=q,oe("footer").inert=q,oe("header").inert=q,requestAnimationFrame(()=>{window.dispatchEvent(new Event("resize")),(q?t:u()?o[Math.max(0,c)]:f).focus({preventScroll:!0})}))}f.onclick=te,document.addEventListener("keydown",D=>{q&&D.key==="Escape"&&te()}),new ResizeObserver(()=>window.dispatchEvent(new Event("resize"))).observe(t),t.addEventListener("wheel",D=>{if(u()||!D.deltaY||d.size)return;let re=M(D.clientX,D.clientY);if(!Al(re,x)&&!q)return;let fe=D.deltaY*(D.deltaMode===1?17:D.deltaMode===2?t.clientHeight:1);!q&&!D.ctrlKey&&(fe>0&&z<=1||fe<0&&z>=6)||(D.preventDefault(),B(z*Math.exp(-Br(fe*(D.ctrlKey?.009:.002),-.33,.33)),re))},{passive:!1}),t.ondblclick=D=>{u()||B(z>4?1:Math.min(6,z*2.35),M(D.clientX,D.clientY))};function We(){let[D,re]=d.values(),fe=re?(D.x+re.x)*.5:D.x,ue=re?(D.y+re.y)*.5:D.y;return{x:fe,y:ue,p:M(fe,ue),span:re?Math.max(8,Math.hypot(re.x-D.x,re.y-D.y)):1}}function Ye(){if(m=null,!d.size){y=null;return}let D=We();y={...D,mag:x,rx:P,ry:p,moving:!1,previous:D.p,scale:x,lock:Zl(D.p,x,P,p)}}t.onpointerdown=D=>{D.button||!K.renderer||u()||d.size>=2||(t.setPointerCapture(D.pointerId),d.set(D.pointerId,{x:D.clientX,y:D.clientY}),Ye(),t.focus({preventScroll:!0}))},t.onpointermove=D=>{if(!d.has(D.pointerId)||!y)return;d.set(D.pointerId,{x:D.clientX,y:D.clientY});let re=We(),fe=y;if(!fe.moving&&Math.hypot(fe.x-re.x,fe.y-re.y,fe.span-re.span)<2)return;U(),fe.moving=!0,A=!0,c=-1,z=g(fe.mag*re.span/fe.span);let ue=Math.hypot(re.p.x,re.p.y)<.94*z,Re=ue&&Math.abs(fe.rx)<77&&tz(fe.lock,re.p,z,fe.rx,fe.ry);if(Re)[v,l]=Re;else{let ft=108/(z+fe.scale);v=Br(fe.rx+(fe.previous.y-re.p.y)*ft),l=fe.ry+(fe.previous.x-re.p.x)*ft,fe.lock=ue&&Math.abs(v)<77?Zl(re.p,z,v,l):null}fe.previous=re.p,fe.rx=v,fe.ry=l,fe.scale=z,F()};function J(D){d.delete(D.pointerId)&&(y?.moving&&(P=v,p=l,x=z),Ye(),K.invalidate())}t.onlostpointercapture=t.onpointercancel=t.onpointerup=J,t.onkeydown=D=>{if(D.ctrlKey||D.metaKey||D.altKey||u())return;let re={ArrowUp:[0,5],ArrowDown:[0,-5],ArrowRight:[5,0],ArrowLeft:[-5,0]}[D.key];if(re)U(),m=null,A=!0,l=_r(l+re[0]/z),v=Br(v+re[1]/z),c=-1,F();else if(["+","=","-"].includes(D.key))B(z*(D.key==="-"?.8:1.25));else if(["0","Home"].includes(D.key))se(0);else return;D.preventDefault()};for(let D of[oe("#shots"),oe("#sources")])D.addEventListener("click",()=>{T&&(U(),F())});oe("#sources").onclick=()=>oe("#credits").showModal(),oe("[data-close]").onclick=()=>oe("#credits").close(),F(),_7(),location.hash==="#poles"&&se(6)}var Wl=[[0,"Erster Kontakt","Der Mond schiebt sich vor die Sonne. An ihrem Rand fehlt zun\xE4chst nur eine kleine Ecke."],[.11,"Die Sichel","Der sichtbare Teil der Sonne wird schmaler. Gleich verschwindet auch der letzte helle Bogen."],[.31,"Der Diamantring","Nur ein Lichtpunkt bleibt am Rand des Mondes. Daneben wird die feine Struktur der Korona sichtbar."],[.365,"Die Totalit\xE4t","Die helle Scheibe ist ganz bedeckt. Silberne Strahlen zeichnen die \xE4u\xDFere Atmosph\xE4re der Sonne nach."],[.63,"Der erste Strahl","Am anderen Rand dringt wieder Licht durch. Die Korona verblasst hinter dem hellen Saum."],[.73,"Das Wiedersehen","Die Sonne kommt zur\xFCck. Die Silhouette des Mondes zieht langsam aus dem Bild."]];function rz(s){let e=oe("#finsternis");if(!e)return;let t={time:{value:0},center:{value:new ne},ar:{value:1},rad:{value:1},travel:{value:0},fade:{value:0}},n=new Xt(new Xr(2,2),new Kt({uniforms:t,transparent:!0,depthWrite:!1,blending:Ei,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.998,1.);}",fragmentShader:`varying vec2 v;uniform vec2 center;uniform float ar,rad,time,travel,fade;
  float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
  float haze(vec2 pos){return .50*n(pos)+.27*n(pos*2.1)+.15*n(pos*4.3)+.08*n(pos*9.);}
  void main(){
   vec2 p=(v-center)*vec2(ar,1.)/rad;
   float r=length(p),a=atan(p.y,p.x),delta=max(.0,r-1.),d=abs(travel);
   vec2 dir=normalize(p+vec2(.0001));
   float rot=.12*log(max(1.,r))*(sin(a*5.)+.6*sin(8.*a+.5));
   vec2 ray=vec2(cos(a+rot),sin(a+rot));
   float halo=haze(ray*15.+.2*delta-time*.025);
   float thread=haze(103.*ray+delta*.64-time*.05);
   float hair=haze(288.*ray+.1*r);
   float pole=.55+.65*abs(ray.x)+.28*sin(a*7.+.9)*sin(a*3.);
   float shroud=(.22+1.25*halo)*(.55+.97*thread)*(.64+hair*.63);
   float decay=exp(-delta*(4.4-1.6*halo)/max(.37,pole));
   vec3 crown=vec3(.70,.834,.99)*shroud*decay;
   crown+=vec3(.47,.67,1.)*(.22+.61*hair)*exp(-delta*1.98)*pow(halo,2.);
   float arc=haze(dir*77.+.09*time);
   crown+=vec3(1.,.294,.134)*2.65*exp(-abs(r-1.055)*68.)*smoothstep(.41,.70,arc);
   float visibility=1.-smoothstep(.04,.55,d);
   vec3 color=mix(vec3(.58,.235,.051)*exp(-delta*4.8),crown,visibility);
   color+=vec3(1.,.61,.24)*exp(-delta*23.)*.68;
   float granules=haze(p*110.-time*.02);
   float phot=1.-smoothstep(.998,1.005,r);
   float z=sqrt(max(.0,1.-dot(p,p)));
   vec3 surface=vec3(1.34,.66,.23)*(.8+.24*granules)+z*vec3(.26,.39,.45);
   color=mix(color,surface,phot);
   float peak=exp(-pow(abs(d-.078)/.044,2.));
   vec2 f=p+sign(travel)*vec2(.956,.269);
   color+=peak*vec3(1.,.85,.56)*(1.2*exp(-length(f)*4.)+4.*exp(-abs(f.y)*81.-abs(f.x)*2.9)+1.2*exp(-abs(f.x+.1*f.y)*74.-abs(f.y)*4.4));
   color*=1.-smoothstep(2.7,4.7,r);
   gl_FragColor=vec4(color,fade);
  }`}));n.renderOrder=2,n.frustumCulled=!1,s.add(n);let r=oe("#eclipseIndex"),i=oe("#stageName"),f=oe("#eclipseText"),a=-1,u=-1,d=null;for(let o of cn("[data-contact]"))o.onclick=()=>{let c=e.getBoundingClientRect();scrollTo({top:scrollY+c.top+(c.height-innerHeight)*Number(o.dataset.contact),behavior:document.documentElement.classList.contains("still")?"instant":"smooth"})};return(o,c,v,l,z)=>{let h=e.getBoundingClientRect(),P=o.aspect,p=ws(-h.top/(h.height-o.h)),x=d=d===null||o.reduced||document.documentElement.classList.contains("still-image")||Math.abs(d-p)>.28||Math.abs(d-p)<1e-4?p:mt(d,p,1-Math.exp(-o.dt*15)),b=vn(.83,.035,h.top/o.h),X=1-vn(.03,.93,1-h.bottom/o.h),Z=b*X;if(n.visible=Z>.001,c.material.uniforms.eclipse.value=Z,v.material.opacity=.8*(1-.89*Z),!n.visible)return;let T=2*x-1,m=Math.sign(-T)*(1.91*Math.pow(Math.abs(T),3.45)+.138*Math.abs(T))+.002,y=1-vn(.28,.65,Math.abs(T)),q=(z?Math.min(.174,.29*P):Math.min(.217,.171*P))*(1+.115*y),A=z?.5:.704,H=z?.304:.525,R=t;R.center.value.set(A,1-H),R.ar.value=P,R.rad.value=q,R.time.value=o.t,R.travel.value=m,R.fade.value=Z;let g=q*2*l*1.051,M=g/Math.sqrt(1+(g/5)**2);if(c.scale.setScalar(mt(c.scale.x,M,Z)),c.position.x=mt(c.position.x,2*l*((A-.5)*P+q*m*.961)*(1-M*M/25),Z),c.position.y=mt(c.position.y,2*l*(.5-H+q*m*.276)*(1-M*M/25),Z),u===x)return;u=x,r.style.setProperty("--pos",x*100+"%");let U=Wl.filter(F=>x>=F[0]).length-1;U!==a&&(i.textContent=Wl[U][1],f.textContent=Wl[U][2],a=U,cn("[data-contact]").forEach((F,k)=>F.setAttribute("aria-pressed",String((U<3?0:U===3?1:2)===k))))}}function sz(){let s=oe("#finsternis").getBoundingClientRect();return"sun"+[.12,.297,.38,.57,.694,.876].filter(e=>-s.top/(s.height-innerHeight)>e).length}var iz=[["Vorderseite","Die dunklen Ebenen aus erstarrter Lava pr\xE4gen das Gesicht, das wir von der Erde aus kennen."],["Ostrand","Das Mare Crisium gleitet aus dem Licht. Dahinter liegt Tsiolkovskiy mit seinem dunklen Boden."],["R\xFCckseite","Hier siehst du vor allem helles Hochland. Die gro\xDFen dunklen Ebenen der Vorderseite fehlen fast ganz."],["Westrand","Achte s\xFCdlich des \xC4quators auf die Ringe von Orientale. Die Besatzung von Artemis II hat sie aus der Orion-Kapsel fotografiert."],["Wieder da","Einmal um den Mond. Im Atlas kannst du auch \xFCber beide Pole fliegen und die Aufnahmen der Crew \xF6ffnen."]],fz=-1,az=-1,Gs=null,Dn=null;function jl(s){let e=s*4,t=Math.floor(e);return(t+mt(e-t,vn(.09,.91,e-t),.74))/4}function $m(s){let e=0,t=1;for(let n=0;n<16;n++){let r=(e+t)*.5;jl(r)<s?e=r:t=r}return(e+t)*.5}var Xc=()=>oe("#umrundung");function ql(){let s=Xc().getBoundingClientRect();return ws(-s.top/(s.height-innerHeight))}function uz(){return"turn"+Math.round(ql()*12)}function dz(){let s=oe("#dragOrbit");s.onpointerdown=e=>{if(e.button||!e.isPrimary||Dn)return;let t=Xc().getBoundingClientRect();t.top>3||t.bottom<innerHeight-3||(s.setPointerCapture(e.pointerId),Dn={id:e.pointerId,x:e.clientX,from:jl(Gs??ql()),top:t.top+scrollY,span:t.height-innerHeight,width:s.clientWidth})},s.onpointermove=e=>{if(Dn?.id!==e.pointerId)return;let t=ws(Dn.from+(Dn.x-e.clientX)/Dn.width*.56),n=$m(t);scrollTo({top:Dn.top+n*Dn.span,behavior:"instant"})},s.onpointercancel=s.onlostpointercapture=s.onpointerup=e=>{e.pointerId===Dn?.id&&(Dn=null)},cn("[data-turn]").forEach((e,t)=>e.onclick=()=>{let n=Xc().getBoundingClientRect();scrollTo({top:scrollY+n.top+t*.25*(n.height-innerHeight),behavior:document.documentElement.classList.contains("still")?"instant":"smooth"})})}function oz(s,e,t,n,r){let i=Xc().getBoundingClientRect(),f=t.aspect,a=vn(.87,.03,i.top/t.h)*vn(.04,1,i.bottom/t.h);if(!a){Gs=null;return}let u=ql(),d=Gs=Gs===null||Dn||t.reduced||document.documentElement.classList.contains("still-image")||Math.abs(Gs-u)>.28||Math.abs(Gs-u)<8e-5?u:mt(Gs,u,1-Math.exp(-t.dt*14)),o=d*4,c=jl(d),v=c*2*Math.PI,l=2*n*(r?Math.min(.178,.32*f):Math.min(.351,.185*f)),z=l/Math.sqrt(1+(l/5)**2),h=r?0:f*n*.445*(1-z*z/25);s.position.x=mt(s.position.x,h,a),s.position.y=mt(s.position.y,r?n*.395:-n*.04,a),s.scale.setScalar(mt(s.scale.x,z,a)),s.rotation.x*=1-a,s.rotation.z*=1-a,s.rotation.y=mt(s.rotation.y,-Math.PI/2-(c>.5?v-Math.PI*2:v),a);let P=.55-Math.atan(h/5);if(e.set(mt(e.x,Math.sin(P),a),mt(e.y,.13,a),mt(e.z,Math.cos(P),a)).normalize(),c===az)return;az=c,oe("#long").textContent=String(Math.round(360*c)).padStart(3,"0")+"\xB0",oe("#arc").style.setProperty("--pos",c*100+"%");let p=Math.round(o);p!==fz&&(fz=p,oe("#side").textContent=iz[p][0],oe("#faces").textContent=iz[p][1],cn("[data-turn]").forEach((x,b)=>x.setAttribute("aria-pressed",String(p===b))))}var Ll,vz,mn,cf,$r,Yu,df=90,of=36,Hl=90,Ml=36,vf=Math.PI,bc=new j,e2=new Te;function cz(s){let{scene:e,cam:t,invalidate:n}=s;Yu=s;let r=mc(pc.height,n),i=mc(pc.albedo,n),f=mc(pc.sky,n);t.position.z=5,$r=new Xt(new br(65,60,48),new Kt({uniforms:{milky:{value:f}},side:gt,depthWrite:!1,vertexShader:"varying vec2 coords; void main(){coords=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 coords;uniform sampler2D milky;
  void main(){vec3 c=texture2D(milky,coords).rgb;
  vec3 bg=vec3(.014,.025,.052)+pow(max(c,vec3(0.)),vec3(.91))*vec3(.38,.47,.68);
  gl_FragColor=vec4(bg,1.);}`})),$r.rotation.order="ZYX",$r.rotation.z=-.49,$r.rotation.y=-.84,$r.renderOrder=-2,e.add($r);let a=Q7(712),u=[],d=[];for(let v=0;v<3200;v++){u.push((a()-.5)*68,(a()-.5)*37,-11-a()*17);let l=.12+a()**8*.83;d.push(l,l*(.8+.2*a()),l*(.65+.35*a()))}let o=new Ee;o.setAttribute("position",new Ae(u,3)),o.setAttribute("color",new Ae(d,3)),cf=new Vs(o,new Yr({vertexColors:!0,size:1.55,transparent:!0,opacity:.8,depthWrite:!1,sizeAttenuation:!1})),e.add(cf);let c=new Kt({uniforms:{eclipse:{value:0},atlasView:{value:document.body.id==="atlas"},topo:{value:r},tint:{value:i},sun:{value:bc}},vertexShader:`varying vec2 tex;varying vec3 vN; varying vec3 vT;varying vec3 toCam;
 uniform sampler2D topo;
 void main(){
   tex=uv;float h=texture2D(topo,uv).r;
   vN=normalMatrix*normal;vT=normalMatrix*normalize(vec3(normal.z,0.,-normal.x)+vec3(1.e-6,0.,0.));
   vec4 ray=modelViewMatrix*vec4(position*(1.+(h-.305)*.038),1.);
   toCam=-ray.xyz;gl_Position=projectionMatrix*ray;
 }`,fragmentShader:`uniform float eclipse;uniform bool atlasView;uniform sampler2D topo;uniform sampler2D tint;uniform vec3 sun;
 varying vec2 tex;varying vec3 vN;varying vec3 vT;varying vec3 toCam;
 void main(){
  vec3 N=normalize(vN),T=normalize(vT),V=normalize(toCam),B=normalize(cross(N,T));
  vec2 e=vec2(1./4096.,1./2048.);
  float east=texture2D(topo,tex+vec2(e.x,0)).r-texture2D(topo,tex-vec2(e.x,0)).r;
  float north=texture2D(topo,tex+vec2(0,e.y)).r-texture2D(topo,tex-vec2(0,e.y)).r;
  vec3 fine=normalize(N-10.*(T*east+B*north));
  vec3 c=texture2D(tint,tex).rgb*.805;
  float h=texture2D(topo,tex).r;
  float mu=dot(N,sun),nv=max(.012,dot(N,V)),nl=max(0.,dot(fine,sun));
  vec2 direction=vec2(dot(T,sun),dot(B,sun));
  float occ=0.;
  for(int j=1;j<=6;j++){
    float s=float(j*j)*.68;
    float q=texture2D(topo,tex+direction*e*s).r;
    occ=max(occ,(q-h)*16.-mu*s);
  }
  float direct=nl/(nl+nv+.18)*1.6;
  direct*=smoothstep(-.105,.056,mu)*exp(-2.8*occ);
  vec3 silver=pow(max(c,vec3(0.)),vec3(1.38))*vec3(1.77,1.78,1.84);
  vec3 earthshine=mix(vec3(.032,.054,.092),vec3(.094,.127,.164),nv);
  vec3 rgb=earthshine*(.4+silver*.39)+silver*pow(direct,.68)*vec3(.955,.93,.87);
  if(atlasView||max(rgb.r,max(rgb.g,rgb.b))>.55){
    vec3 excess=max(rgb-.55,vec3(0.));
    rgb=min(rgb,vec3(.55))+.45*(1.-exp(-excess*1.93));
  }
  gl_FragColor=vec4(mix(rgb,vec3(.005,.008,.016)+silver*.009,eclipse),1.);
 }`});mn=new Xt(new br(1,384,224),c),e.add(mn),vz=rz(e)}function t2({dim:s,cam:e,renderer:t}){let{t:n,aspect:r,x:i,y:f,dt:a,reduced:u}=s,d=Ll(),o=d<2?d:d>=5?d-2:2+(d-2)/3,c=o<.24?0:Math.floor(o)+vn(.22,.86,o%1),v=r<=.8||s.w<=680&&r<=1,l=Math.tan(e.fov*vf/360)*5,[z,h,P,p]=J7(c,v?[[0,.511,.313,.2,0],[.57,.79,.15,.41,.13],[1,.41,.243,.284,.31],[1.55,.29,.15,.224,.42],[2,.52,.245,.178,.08],[3,.83,-.35,.2,.17],[4,1.41,.2,.47,.3],[5,1.22,.84,.42,.6]]:[[0,.74,.5,.38,0],[.5,.802,.315,.68,.14],[1,.115,.48,.67,.4],[1.53,.39,.07,.29,.29],[2,.728,.48,.312,.13],[2.65,.91,-.44,.34,0],[3,.8,-.5,.36,.15],[4,1.103,.417,.44,.28],[5,1.03,.82,.59,.44]]),x=v?Math.min(1,r/.43):Math.min(1,r/1.53),b=P*x,X=2*b*l,Z=X/Math.sqrt(1+(X/5)**2);mn.scale.setScalar(Z),mn.position.set((z-.5)*r*2*l*(1-Z*Z/25),(.5-h)*2*l,0),mn.rotation.order="YXZ",mn.rotation.y=-vf/2+p+.029*i+(u?0:.013*Math.sin(n*.14)),mn.rotation.x=.066+.067*Math.sin(c*1.72)-.03*f,mn.rotation.z=-.17+c*.092,$r.rotation.z=-.49-c*.12-.012*i,cf.rotation.z=c*-.025,cf.position.y=c*1.62+.1*f;let T=u?1:1-Math.exp(-a*7);Hl=mt(Hl,df,T),Ml=mt(Ml,of,T);let m=(180-Hl)*vf/180,y=mt(.76,1.95-.016*Ml,vn(.17,.95,c)),q=mt(mt(y,m,vn(1.25,1.9,c)),1.24,vn(2.28,3.8,c))-Math.atan(mn.position.x/5);bc.set(Math.sin(q),.28*(1-vn(1.25,1.86,c)),Math.cos(q)).normalize(),oz(mn,bc,s,l,v),vz(s,mn,cf,l,v),t&&t.setClearColor(e2.setRGB(.001,.002,.006),1)}if(document.body.id==="atlas"){nz(cz,({cam:t,dim:n},r,i,f,a)=>{let u=vf/180,d=Math.min(1,n.aspect),o=1.1/(Math.sqrt(25-1.1*1.1)*.84*f*d);t.fov=Math.atan(o)*2/u,t.updateProjectionMatrix(),mn.scale.setScalar(1.1),mn.rotation.set(r*u,-vf/2-i*u,0,"XYZ"),bc.set(Math.sin(a*u),.06,Math.cos(a*u)).normalize(),cf.rotation.z=r*.001,$r.rotation.y=-.84+i*.005});let s=oe("#hd"),e=mn.material.uniforms.tint;(!Yu.renderer||Yu.renderer.capabilities.maxTextureSize<8192)&&(s.hidden=!0),s.onclick=()=>{s.disabled=!0,s.textContent="8K l\xE4dt \u2026";let t=document.createElement("script");t.src="assets/lunar-hd.js",t.onerror=()=>{s.disabled=!1,s.textContent="8K erneut laden"},t.onload=()=>{new Kr().load(window.moonHD,n=>{n.wrapS=Jn,n.anisotropy=4,e.value.dispose(),e.value=n,s.textContent="8K aktiv",Yu.invalidate()},void 0,t.onerror),delete window.moonHD},document.head.append(t)}}else{let s=function(){df=Number(oe("#orbit").value),of=Number(oe("#sun").value);let f=["Neumond","Zunehmende Sichel","Zunehmender Halbmond","Zunehmender Mond","Vollmond","Abnehmender Mond","Abnehmender Halbmond","Abnehmende Sichel"][Math.round(df/45)%8],a=Math.round((1-Math.cos(df*vf/180))*50)+" %";oe("#phaseName").textContent=f,oe("#light").textContent=a,oe("#orbit").setAttribute("aria-valuetext",f+", "+a+" beleuchtet"),oe("#angle").textContent=of<40?"Flach":of<73?"Mittelhoch":"Hoch",cn("[data-orbit]").forEach(u=>u.setAttribute("aria-pressed",String(+u.dataset.orbit===df))),Yu?.invalidate()},r=function(){oe("#sum").textContent=Number(oe("#people").value)*e+" \u20AC gesamt"};C7(),dz(),Ll=B7("#start","#relief","#phase","#umrundung","#finsternis","#programm","#besuch","footer");for(let i of cn("input"))i.oninput=s;cn("[data-orbit]").forEach(i=>i.onclick=()=>{oe("#orbit").value=i.dataset.orbit,s()});let e=0,t=!1,n=oe("#ticket");oe("#people").onchange=r,cn("[data-event]").forEach((i,f)=>{let a=i.closest("article");i.setAttribute("aria-label",a.querySelector("h3").textContent+" ausw\xE4hlen, "+i.innerText.split("\u20AC")[0]+" Euro"),i.onclick=()=>{t=!1,e=[18,22,34][f],oe("#people").value="1",oe("#options").hidden=!1,oe("#name").textContent=a.querySelector("h3").textContent,oe("#date").textContent=a.querySelector("time").innerText.replace(/\s*\n\s*/g," \xB7 ")+" \xB7 2027",oe("#note").textContent="Lokale Vorschau ohne Buchung und Zahlung.",oe("#make").textContent="Musterkarte erstellen",r(),n.showModal()}}),oe("#make").onclick=()=>{if(t){n.close();return}t=!0,oe("#options").hidden=!0,oe("#note").textContent="Muster f\xFCr "+oe("#people").value+" "+(oe("#people").value==="1"?"Person":"Personen")+" \xB7 Kein Eintrittsnachweis.",oe("#make").textContent="Zur\xFCck zum Programm"},s(),hc(cz,t2,{fov:31,maxPixels:218e4,still:()=>{let i=Ll();if(i>=2.68&&i<3.92)return uz();if(i>=3.92&&i<4.96)return sz();let f=Math.round(i);return f===1?"1-"+(of<40?0:of<73?1:2):f===2?"2-"+Math.round(df/30)%12:f>2?4:0}})}})();
