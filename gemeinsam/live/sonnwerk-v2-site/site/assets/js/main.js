(()=>{var cv=Object.defineProperty;var hv=(s,t,e)=>t in s?cv(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Me=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var uv=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Ft=(s,t,e)=>hv(s,typeof t!="symbol"?t+"":t,e);function _s(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function cm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var oi,Sa,Tf,En,ke,Ci,Ae,_f,fv,dv,hm,pv,mv,fn,Ke,vs,_c,es,ri,Ef,oc,um,Nn,gv,_v,em,Af,wr,hf,Cf,xv,vv,We,ji,xf,Rf,pi,hc,fm,dm,xc,Ma,pm,ba,yv,ac,Sv,Pf,Ws,vf,mm,ii,uf,nm,lc,If,Lf,Xs,Df,Xn,Qe,Ge,Tr,Mv,uc,Nf,gm,_m,xm,mi,bv,so,im,fc,xa,wv,vm,vc,qs,Sr,Tv,yf,Ev,sm,ro,dc,yc,Sc,ym,ts,Sm,Mm,Av,pc,Cv,Rv,oo,rm,Pv,Ai,va,Ys,Aa,An,Iv,Sf,bm,Lv,Ri,Mf,wm,Tm,bf,Em,Am,Dv,Nv,Uv,Cm,Fv,Ov,lo,Rm,Bv,om,di,ga,io,Pm,Im,Ie,_a,ff,Lm,Dm,am,xs,zv,Uf,wa,si,ao,me,kv,Hv,Vv,Gv,Wv,Xv,Mr,Er,Nm,df,pf,Ff,Ta,Dn,qv,Of,Yv,Bf,Gs,wf,zf,Zv,$v,Jv,ya,mc,Um,tn,kf,Fm,Kv,Qv,Mc,Om,jv,Hf,Vf,ty,ey,ny,Gf,qn,br,cc,iy,lm,sy,mf,Ea,Bm,ry,gc,oy,ay,gf,Un,ly,cy,hy,uy,fy,dy,py,my,gy,_y,xy,vy,yy,Sy,My,by,wy,Ty,Wf=Me(()=>{oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Sa={duration:.5,overwrite:!1,delay:0},Ci=1e8,Ae=1/Ci,_f=Math.PI*2,fv=_f/4,dv=0,hm=Math.sqrt,pv=Math.cos,mv=Math.sin,fn=function(t){return typeof t=="string"},Ke=function(t){return typeof t=="function"},vs=function(t){return typeof t=="number"},_c=function(t){return typeof t>"u"},es=function(t){return typeof t=="object"},ri=function(t){return t!==!1},Ef=function(){return typeof window<"u"},oc=function(t){return Ke(t)||fn(t)},um=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,gv=/random\([^)]+\)/g,_v=/,\s*/g,em=/(?:-?\.?\d|\.)+/gi,Af=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,wr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cf=/[+-]=-?[.\d]+/,xv=/[^,'"\[\]\s]+/gi,vv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,pi={},hc={},dm=function(t){return(hc=so(t,pi))&&Un},xc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ma=function(t,e){return!e&&console.warn(t)},pm=function(t,e){return t&&(pi[t]=e)&&hc&&(hc[t]=e)||pi},ba=function(){return 0},yv={suppressEvents:!0,isStart:!0,kill:!1},ac={suppressEvents:!0,kill:!1},Sv={suppressEvents:!0},Pf={},Ws=[],vf={},ii={},uf={},nm=30,lc=[],If="",Lf=function(t){var e=t[0],n,i;if(es(e)||Ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=lc.length;i--&&!lc[i].targetTest(e););n=lc[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Ff(t[i],n)))||t.splice(i,1);return t},Xs=function(t){return t._gsap||Lf(Ri(t))[0]._gsap},Df=function(t,e,n){return(n=t[e])&&Ke(n)?t[e]():_c(n)&&t.getAttribute&&t.getAttribute(e)||n},Xn=function(t,e){return(t=t.split(",")).forEach(e)||t},Qe=function(t){return Math.round(t*1e5)/1e5||0},Ge=function(t){return Math.round(t*1e7)/1e7||0},Tr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Mv=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},uc=function(){var t=Ws.length,e=Ws.slice(0),n,i;for(vf={},Ws.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Nf=function(t){return!!(t._initted||t._startAt||t.add)},gm=function(t,e,n,i){Ws.length&&!En&&uc(),t.render(e,n,i||!!(En&&e<0&&Nf(t))),Ws.length&&!En&&uc()},_m=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(xv).length<2?e:fn(t)?t.trim():t},xm=function(t){return t},mi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},bv=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},so=function(t,e){for(var n in e)t[n]=e[n];return t},im=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=es(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},fc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},xa=function(t){var e=t.parent||We,n=t.keyframes?bv(Nn(t.keyframes)):mi;if(ri(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},wv=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},vm=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},vc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},qs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Sr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Tv=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},yf=function(t,e,n,i){return t._startAt&&(En?t._startAt.revert(ac):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Ev=function s(t){return!t||t._ts&&s(t.parent)},sm=function(t){return t._repeat?ro(t._tTime,t=t.duration()+t._rDelay)*t:0},ro=function(t,e){var n=Math.floor(t=Ge(t/e));return t&&n===t?n-1:n},dc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},yc=function(t){return t._end=Ge(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ae)||0))},Sc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ge(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),yc(t),n._dirty||Sr(n,t)),t},ym=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=dc(t.rawTime(),e),(!e._dur||Aa(0,e.totalDuration(),n)-e._tTime>Ae)&&e.render(n,!0)),Sr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ae}},ts=function(t,e,n,i){return e.parent&&qs(e),e._start=Ge((vs(n)?n:!n&&pc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==We?Ai(t,n,e):t._time)+e._delay),e._end=Ge(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),vm(t,e,"_first","_last",t._sort?"_start":0),pc(e)||(t._recent=e),i||ym(t,e),t._ts<0&&Sc(t,t._tTime),t},Sm=function(t,e){return(pi.ScrollTrigger||xc("scrollTrigger",e))&&pi.ScrollTrigger.create(e,t)},Mm=function(t,e,n,i,r){if(zf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!En&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&mm!==si.frame)return Ws.push(t),t._lazy=[r,i],1},Av=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},pc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Cv=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&Av(t)&&!(!t._initted&&pc(t))||(t._ts<0||t._dp._ts<0)&&!pc(t))?0:1,a=t._rDelay,c=0,l,h,d;if(a&&t._repeat&&(c=Aa(0,t._tDur,e),h=ro(c,a),t._yoyo&&h&1&&(o=1-o),h!==ro(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||En||i||t._zTime===Ae||!e&&t._zTime){if(!t._initted&&Mm(t,e,i,n,c))return;for(d=t._zTime,t._zTime=e||(n?Ae:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=c,l=t._pt;l;)l.r(o,l.d),l=l._next;e<0&&yf(t,e,n,!0),t._onUpdate&&!n&&di(t,"onUpdate"),c&&t._repeat&&!n&&t.parent&&di(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&qs(t,1),!n&&!En&&(di(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Rv=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},oo=function(t,e,n,i){var r=t._repeat,o=Ge(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Ge(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Sc(t,t._tTime=t._tDur*a),t.parent&&yc(t),n||Sr(t.parent,t),t},rm=function(t){return t instanceof Dn?Sr(t):oo(t,t._dur)},Pv={_start:0,endTime:ba,totalDuration:ba},Ai=function s(t,e,n){var i=t.labels,r=t._recent||Pv,o=t.duration()>=Ci?r.endTime(!1):t._dur,a,c,l;return fn(e)&&(isNaN(e)||e in i)?(c=e.charAt(0),l=e.substr(-1)==="%",a=e.indexOf("="),c==="<"||c===">"?(a>=0&&(e=e.replace(/=/,"")),(c==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(l?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(c=parseFloat(e.charAt(a-1)+e.substr(a+1)),l&&n&&(c=c/100*(Nn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+c:o+c)):e==null?o:+e},va=function(t,e,n){var i=vs(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,c;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,c=n;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=ri(c.vars.inherit)&&c.parent;o.immediateRender=ri(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new tn(e[0],o,e[r+1])},Ys=function(t,e){return t||t===0?e(t):e},Aa=function(t,e,n){return n<t?t:n>e?e:n},An=function(t,e){return!fn(t)||!(e=vv.exec(t))?"":e[1]},Iv=function(t,e,n){return Ys(n,function(i){return Aa(t,e,i)})},Sf=[].slice,bm=function(t,e){return t&&es(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&es(t[0]))&&!t.nodeType&&t!==ji},Lv=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return fn(i)&&!e||bm(i,1)?(r=n).push.apply(r,Ri(i)):n.push(i)})||n},Ri=function(t,e,n){return ke&&!e&&ke.selector?ke.selector(t):fn(t)&&!n&&(xf||!ao())?Sf.call((e||Rf).querySelectorAll(t),0):Nn(t)?Lv(t,n):bm(t)?Sf.call(t,0):t?[t]:[]},Mf=function(t){return t=Ri(t)[0]||Ma("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ri(e,n.querySelectorAll?n:n===t?Ma("Invalid scope")||Rf.createElement("div"):t)}},wm=function(t){return t.sort(function(){return .5-Math.random()})},Tm=function(t){if(Ke(t))return t;var e=es(t)?t:{each:t},n=Mr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,c=isNaN(i)||a,l=e.axis,h=i,d=i;return fn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!a&&c&&(h=i[0],d=i[1]),function(f,u,p){var _=(p||e).length,m=o[_],g,y,b,v,T,E,x,S,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,Ci])[1],!P){for(x=-Ci;x<(x=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=o[_]=[],g=c?Math.min(P,_)*h-.5:i%P,y=P===Ci?0:c?_*d/P-.5:i/P|0,x=0,S=Ci,E=0;E<_;E++)b=E%P-g,v=y-(E/P|0),m[E]=T=l?Math.abs(l==="y"?v:b):hm(b*b+v*v),T>x&&(x=T),T<S&&(S=T);i==="random"&&wm(m),m.max=x-S,m.min=S,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(P>_?_-1:l?l==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=An(e.amount||e.each)||0,n=n&&_<0?Xv(n):n}return _=(m[f]-m.min)/m.max||0,Ge(m.b+(n?n(_):_)*m.v)+m.u}},bf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ge(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(vs(n)?0:An(n))}},Em=function(t,e){var n=Nn(t),i,r;return!n&&es(t)&&(i=n=t.radius||Ci,t.values?(t=Ri(t.values),(r=!vs(t[0]))&&(i*=i)):t=bf(t.increment)),Ys(e,n?Ke(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),c=parseFloat(r?o.y:0),l=Ci,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-a,u=t[d].y-c,f=f*f+u*u):f=Math.abs(t[d]-a),f<l&&(l=f,h=d);return h=!i||l<=i?t[h]:o,r||h===o||vs(o)?h:h+An(o)}:bf(t))},Am=function(t,e,n,i){return Ys(Nn(t)?!e:n===!0?!!(n=0):!i,function(){return Nn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Dv=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},Nv=function(t,e){return function(n){return t(parseFloat(n))+(e||An(n))}},Uv=function(t,e,n){return Rm(t,e,0,1,n)},Cm=function(t,e,n){return Ys(n,function(i){return t[~~e(i)]})},Fv=function s(t,e,n){var i=e-t;return Nn(t)?Cm(t,s(0,t.length),e):Ys(n,function(r){return(i+(r-t)%i)%i+t})},Ov=function s(t,e,n){var i=e-t,r=i*2;return Nn(t)?Cm(t,s(0,t.length-1),e):Ys(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},lo=function(t){return t.replace(gv,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(_v);return Am(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Rm=function(t,e,n,i,r){var o=e-t,a=i-n;return Ys(r,function(c){return n+((c-t)/o*a||0)})},Bv=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=fn(t),a={},c,l,h,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Nn(t)&&!Nn(e)){for(h=[],d=t.length,f=d-2,l=1;l<d;l++)h.push(s(t[l-1],t[l]));d--,r=function(p){p*=d;var _=Math.min(f,~~p);return h[_](p-_)},n=e}else i||(t=so(Nn(t)?[]:{},t));if(!h){for(c in e)Of.call(a,t,c,"get",e[c]);r=function(p){return Vf(p,a)||(o?t.p:t)}}}return Ys(n,r)},om=function(t,e,n){var i=t.labels,r=Ci,o,a,c;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(c=o,r=a);return c},di=function(t,e,n){var i=t.vars,r=i[e],o=ke,a=t._ctx,c,l,h;if(r)return c=i[e+"Params"],l=i.callbackScope||t,n&&Ws.length&&uc(),a&&(ke=a),h=c?r.apply(l,c):r.call(l),ke=o,h},ga=function(t){return qs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!En),t.progress()<1&&di(t,"onInterrupt"),t},Pm=[],Im=function(t){if(t)if(t=!t.name&&t.default||t,Ef()||t.headless){var e=t.name,n=Ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:ba,render:Vf,add:Of,kill:ey,modifier:ty,rawVars:0},o={targetTest:0,get:0,getSetter:Mc,aliases:{},register:0};if(ao(),t!==i){if(ii[e])return;mi(i,mi(fc(t,r),o)),so(i.prototype,so(r,fc(t,o))),ii[i.prop=e]=i,t.targetTest&&(lc.push(i),Pf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}pm(e,i),t.register&&t.register(Un,i,qn)}else Pm.push(t)},Ie=255,_a={aqua:[0,Ie,Ie],lime:[0,Ie,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ie],navy:[0,0,128],white:[Ie,Ie,Ie],olive:[128,128,0],yellow:[Ie,Ie,0],orange:[Ie,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ie,0,0],pink:[Ie,192,203],cyan:[0,Ie,Ie],transparent:[Ie,Ie,Ie,0]},ff=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ie+.5|0},Lm=function(t,e,n){var i=t?vs(t)?[t>>16,t>>8&Ie,t&Ie]:0:_a.black,r,o,a,c,l,h,d,f,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),_a[t])i=_a[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ie,i&Ie,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ie,t&Ie]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(em),!e)c=+i[0]%360/360,l=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(l+1):h+l-h*l,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=ff(c+1/3,r,o),i[1]=ff(c,r,o),i[2]=ff(c-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Af),n&&i.length<4&&(i[3]=1),i}else i=t.match(em)||_a.transparent;i=i.map(Number)}return e&&!p&&(r=i[0]/Ie,o=i[1]/Ie,a=i[2]/Ie,d=Math.max(r,o,a),f=Math.min(r,o,a),h=(d+f)/2,d===f?c=l=0:(u=d-f,l=h>.5?u/(2-d-f):u/(d+f),c=d===r?(o-a)/u+(o<a?6:0):d===o?(a-r)/u+2:(r-o)/u+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Dm=function(t){var e=[],n=[],i=-1;return t.split(xs).forEach(function(r){var o=r.match(wr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},am=function(t,e,n){var i="",r=(t+i).match(xs),o=e?"hsla(":"rgba(",a=0,c,l,h,d;if(!r)return t;if(r=r.map(function(f){return(f=Lm(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=Dm(t),c=n.c,c.join(i)!==h.c.join(i)))for(l=t.replace(xs,"1").split(wr),d=l.length-1;a<d;a++)i+=l[a]+(~c.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!l)for(l=t.split(xs),d=l.length-1;a<d;a++)i+=l[a]+r[a];return i+l[d]},xs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in _a)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),zv=/hsl[a]?\(/,Uf=function(t){var e=t.join(" "),n;if(xs.lastIndex=0,xs.test(e))return n=zv.test(e),t[1]=am(t[1],n),t[0]=am(t[0],n,Dm(t[1])),!0},si=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],c,l,h,d,f,u,p=function _(m){var g=s()-i,y=m===!0,b,v,T,E;if((g>t||g<0)&&(n+=g-e),i+=g,T=i-n,b=T-o,(b>0||y)&&(E=++d.frame,f=T-d.time*1e3,d.time=T=T/1e3,o+=b+(b>=r?0:r-b),v=1),y||(c=l(_)),v)for(u=0;u<a.length;u++)a[u](T,f,E,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){fm&&(!xf&&Ef()&&(ji=xf=window,Rf=ji.document||{},pi.gsap=Un,(ji.gsapVersions||(ji.gsapVersions=[])).push(Un.version),dm(hc||ji.GreenSockGlobals||!ji.gsap&&ji||{}),Pm.forEach(Im)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&d.sleep(),l=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},wa=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(c),wa=0,l=ba},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,g,y){var b=g?function(v,T,E,x){m(v,T,E,x),d.remove(b)}:m;return d.remove(m),a[y?"unshift":"push"](b),ao(),b},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&u>=g&&u--},_listeners:a},d})(),ao=function(){return!wa&&si.wake()},me={},kv=/^[\d.\-M][\d.\-,\s]/,Hv=/["']/g,Vv=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,c,l;r<o;r++)c=n[r],a=r!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),e[i]=isNaN(l)?l.replace(Hv,"").trim():+l,i=c.substr(a+1).trim();return e},Gv=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Wv=function(t){var e=(t+"").split("("),n=me[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Vv(e[1])]:Gv(t).split(",").map(_m)):me._CE&&kv.test(t)?me._CE("",t):n},Xv=function(t){return function(e){return 1-t(1-e)}},Mr=function(t,e){return t&&(Ke(t)?t:me[t]||Wv(t))||e},Er=function(t,e,n,i){n===void 0&&(n=function(c){return 1-e(1-c)}),i===void 0&&(i=function(c){return c<.5?e(c*2)/2:1-e((1-c)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Xn(t,function(a){me[a]=pi[a]=r,me[o=a.toLowerCase()]=n;for(var c in r)me[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=me[a+"."+c]=r[c]}),r},Nm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},df=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/_f*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*mv((h-o)*r)+1},c=t==="out"?a:t==="in"?function(l){return 1-a(1-l)}:Nm(a);return r=_f/r,c.config=function(l,h){return s(t,l,h)},c},pf=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:Nm(n);return i.config=function(r){return s(t,r)},i};Xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Er(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});me.Linear.easeNone=me.none=me.Linear.easeIn;Er("Elastic",df("in"),df("out"),df());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Er("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Er("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Er("Circ",function(s){return-(hm(1-s*s)-1)});Er("Sine",function(s){return s===1?1:-pv(s*fv)+1});Er("Back",pf("in"),pf("out"),pf());me.SteppedEase=me.steps=pi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Ae;return function(a){return((i*Aa(0,o,a)|0)+r)*n}}};Sa.ease=me["quad.out"];Xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return If+=s+","+s+"Params,"});Ff=function(t,e){this.id=dv++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Df,this.set=e?e.getSetter:Mc},Ta=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,oo(this,+e.duration,1,1),this.data=e.data,ke&&(this._ctx=ke,ke.data.push(this)),wa||si.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,oo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ao(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Sc(this,n),!r._dp||r.parent||ym(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ts(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ae||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),gm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+sm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+sm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?ro(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ae?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?dc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ae?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Aa(-Math.abs(this._delay),a,r),i!==!1),yc(this),Tv(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ao(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ae,o;if(r)for(this._tTime-=Ae,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ae){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ge(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ts(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?dc(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Sv);var i=En;return En=n,Nf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),En=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,rm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,rm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ai(this,n),ri(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Ae),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ae:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ae,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Ae)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Ke(n)?n:xm,c=function(){var h=i.then;i.then=null,r&&r(),Ke(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?c():i._prom=c})},t.kill=function(){ga(this)},s})();mi(Ta.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ae,_prom:0,_ps:!1,_rts:1});Dn=(function(s){cm(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=ri(n.sortChildren),We&&ts(n.parent||We,_s(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Sm(_s(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return va(0,arguments,this),this},e.from=function(i,r,o){return va(1,arguments,this),this},e.fromTo=function(i,r,o,a){return va(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,xa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new tn(i,r,Ai(this,o),1),this},e.call=function(i,r,o){return ts(this,tn.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,c,l,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=h,o.parent=this,new tn(i,o,Ai(this,c)),this},e.staggerFrom=function(i,r,o,a,c,l,h){return o.runBackwards=1,xa(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,r,o,a,c,l,h)},e.staggerFromTo=function(i,r,o,a,c,l,h,d){return a.startAt=o,xa(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,r,a,c,l,h,d)},e.render=function(i,r,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,h=i<=0?0:Ge(i),d=this._zTime<0!=i<0&&(this._initted||!l),f,u,p,_,m,g,y,b,v,T,E,x;if(this!==We&&h>c&&i>=0&&(h=c),h!==this._tTime||o||d){if(a!==this._time&&l&&(h+=this._time-a,i+=this._time-a),f=h,v=this._start,b=this._ts,g=!b,d&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(f=Ge(h%m),h===c?(_=this._repeat,f=l):(T=Ge(h/m),_=~~T,_&&_===T&&(f=l,_--),f>l&&(f=l)),T=ro(this._tTime,m),!a&&this._tTime&&T!==_&&this._tTime-T*m-this._dur<=0&&(T=_),E&&_&1&&(f=l-f,x=1),_!==T&&!this._lock){var S=E&&T&1,P=S===(E&&_&1);if(_<T&&(S=!S),a=S?0:h%l?l:h,this._lock=1,this.render(a||(x?0:Ge(_*m)),r,!l)._lock=0,this._tTime=h,!r&&this.parent&&di(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,P&&(this._lock=2,a=S?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Rv(this,Ge(a),Ge(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&l&&!r&&!T&&(di(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||f>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,o),f!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=-Ae);break}}u=p}else{u=this._last;for(var A=i<0?i:f;u;){if(p=u._prev,(u._act||A<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(A-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(A-u._start)*u._ts,r,o||En&&Nf(u)),f!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=A?-Ae:Ae);break}}u=p}}if(y&&!r&&(this.pause(),y.render(f>=a?0:-Ae)._zTime=f>=a?1:-1,this._ts))return this._start=v,yc(this),this.render(i,r,o);this._onUpdate&&!r&&di(this,"onUpdate",!0),(h===c&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(h===c&&this._ts>0||!h&&this._ts<0)&&qs(this,1),!r&&!(i<0&&!a)&&(h||a||!c)&&(di(this,h===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(vs(r)||(r=Ai(this,r,i)),!(i instanceof Ta)){if(Nn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(fn(i))return this.addLabel(i,r);if(Ke(i))i=tn.delayedCall(0,i);else return this}return this!==i?ts(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof tn?r&&c.push(l):(o&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,r,o)))),l=l._next;return c},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return fn(i)?this.removeLabel(i):Ke(i)?this.killTweensOf(i):(i.parent===this&&vc(this,i),i===this._recent&&(this._recent=this._last),Sr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ge(si.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Ai(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=tn.delayedCall(0,r||ba,o);return a.data="isPause",this._hasPause=1,ts(this,a,Ai(this,i))},e.removePause=function(i){var r=this._first;for(i=Ai(this,i);r;)r._start===i&&r.data==="isPause"&&qs(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),c=a.length;c--;)Gs!==a[c]&&a[c].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Ri(i),c=this._first,l=vs(r),h;c;)c instanceof tn?Mv(c._targets,a)&&(l?(!Gs||c._initted&&c._ts)&&c.globalTime(0)<=r&&c.globalTime(c.totalDuration())>r:!r||c.isActive())&&o.push(c):(h=c.getTweensOf(a,r)).length&&o.push.apply(o,h),c=c._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Ai(o,i),c=r,l=c.startAt,h=c.onStart,d=c.onStartParams,f=c.immediateRender,u,p=tn.to(o,mi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||Ae,onStart:function(){if(o.pause(),!u){var m=r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());p._dur!==m&&oo(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,d||[])}},r));return f?p.render(0):p},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,mi({startAt:{time:Ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),om(this,Ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),om(this,Ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ae)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,c=this.labels,l;for(i=Ge(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in c)c[l]>=o&&(c[l]+=i);return Sr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Sr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,c=Ci,l,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,ts(o,a,h-a._delay,1)._lock=0):c=h,h<0&&a._ts&&(r-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Ge(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),c=0),a._end>r&&a._ts&&(r=a._end),a=l;oo(o,o===We&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(We._ts&&(gm(We,dc(i,We)),mm=si.frame),si.frame>=nm){nm+=oi.autoSleep||120;var r=We._first;if((!r||!r._ts)&&oi.autoSleep&&si._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||si.sleep()}}},t})(Ta);mi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});qv=function(t,e,n,i,r,o,a){var c=new qn(this._pt,t,e,0,1,Hf,null,r),l=0,h=0,d,f,u,p,_,m,g,y;for(c.b=n,c.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=lo(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),f=n.match(hf)||[];d=hf.exec(i);)p=d[0],_=i.substring(l,d.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,c._pt={_next:c._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Tr(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},l=hf.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=a,(Cf.test(i)||g)&&(c.e=0),this._pt=c,c},Of=function(t,e,n,i,r,o,a,c,l,h){Ke(i)&&(i=i(r||0,t,o));var d=t[e],f=n!=="get"?n:Ke(d)?l?t[e.indexOf("set")||!Ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():d,u=Ke(d)?l?Kv:Fm:kf,p;if(fn(i)&&(~i.indexOf("random(")&&(i=lo(i)),i.charAt(1)==="="&&(p=Tr(f,i)+(An(f)||0),(p||p===0)&&(i=p))),!h||f!==i||wf)return!isNaN(f*i)&&i!==""?(p=new qn(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?jv:Om,0,u),l&&(p.fp=l),a&&p.modifier(a,this,t),this._pt=p):(!d&&!(e in t)&&xc(e,i),qv.call(this,t,e,f,i,u,c||oi.stringFilter,l))},Yv=function(t,e,n,i,r){if(Ke(t)&&(t=ya(t,r,e,n,i)),!es(t)||t.style&&t.nodeType||Nn(t)||um(t))return fn(t)?ya(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=ya(t[a],r,e,n,i);return o},Bf=function(t,e,n,i,r,o){var a,c,l,h;if(ii[t]&&(a=new ii[t]).init(r,a.rawVars?e[t]:Yv(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=c=new qn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==io))for(l=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)l[a._props[h]]=c;return a},zf=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,c=i.lazy,l=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,y=g&&g.data==="nested"?g.vars.targets:m,b=t._overwrite==="auto"&&!Tf,v=t.timeline,T=i.easeReverse||d,E,x,S,P,A,U,L,D,I,z,H,B,J;if(v&&(!f||!r)&&(r="none"),t._ease=Mr(r,Sa.ease),t._rEase=T&&(Mr(T)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(D=m[0]?Xs(m[0]).harness:0,B=D&&i[D.prop],E=fc(i,Pf),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&p?ac:yv),_._lazy=0),o){if(qs(t._startAt=tn.set(m,mi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&ri(c),startAt:null,delay:0,onUpdate:l&&function(){return di(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En||!a&&!u)&&t._startAt.revert(ac),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),S=mi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ri(c),immediateRender:a,stagger:0,parent:g},E),B&&(S[D.prop]=B),qs(t._startAt=tn.set(m,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En?t._startAt.revert(ac):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Ae,Ae);else if(!e)return}for(t._pt=t._ptCache=0,c=p&&ri(c)||c&&!p,x=0;x<m.length;x++){if(A=m[x],L=A._gsap||Lf(m)[x]._gsap,t._ptLookup[x]=z={},vf[L.id]&&Ws.length&&uc(),H=y===m?x:y.indexOf(A),D&&(I=new D).init(A,B||E,t,H,y)!==!1&&(t._pt=P=new qn(t._pt,A,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(W){z[W]=P}),I.priority&&(U=1)),!D||B)for(S in E)ii[S]&&(I=Bf(S,E,t,H,A,y))?I.priority&&(U=1):z[S]=P=Of.call(t,A,S,"get",E[S],H,y,0,i.stringFilter);t._op&&t._op[x]&&t.kill(A,t._op[x]),b&&t._pt&&(Gs=t,We.killTweensOf(A,z,t.globalTime(e)),J=!t.parent,Gs=0),t._pt&&c&&(vf[L.id]=1)}U&&Gf(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!J,f&&e<=0&&v.render(Ci,!0,!0)},Zv=function(t,e,n,i,r,o,a,c){var l=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!l)for(l=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return wf=1,t.vars[e]="+=0",zf(t,a),wf=0,c?Ma(e+" not eligible for reset. Try splitting into individual properties"):1;l.push(h)}for(u=l.length;u--;)d=l[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,d.e&&(d.e=Qe(n)+An(d.e)),d.b&&(d.b=h.s+An(d.b))},$v=function(t,e){var n=t[0]?Xs(t[0]).harness:0,i=n&&n.aliases,r,o,a,c;if(!i)return e;r=so({},e);for(o in i)if(o in r)for(c=i[o].split(","),a=c.length;a--;)r[c[a]]=r[o];return r},Jv=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Nn(e))a=n[t]||(n[t]=[]),e.forEach(function(c,l){return a.push({t:l/(e.length-1)*100,v:c,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},ya=function(t,e,n,i,r){return Ke(t)?t.call(e,n,i,r):fn(t)&&~t.indexOf("random(")?lo(t):t},mc=If+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Um={};Xn(mc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Um[s]=1});mc=mc.split(",");tn=(function(s){cm(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:xa(i))||this;var c=a.vars,l=c.duration,h=c.delay,d=c.immediateRender,f=c.stagger,u=c.overwrite,p=c.keyframes,_=c.defaults,m=c.scrollTrigger,g=i.parent||We,y=(Nn(n)||um(n)?vs(n[0]):"length"in i)?[n]:Ri(n),b,v,T,E,x,S,P,A;if(a._targets=y.length?Lf(y):Ma("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||f||oc(l)||oc(h)){i=a.vars;var U=i.easeReverse||i.yoyoEase;if(b=a.timeline=new Dn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),b.kill(),b.parent=b._dp=_s(a),b._start=0,f||oc(l)||oc(h)){if(E=y.length,P=f&&Tm(f),es(f))for(x in f)~mc.indexOf(x)&&(A||(A={}),A[x]=f[x]);for(v=0;v<E;v++)T=fc(i,Um),T.stagger=0,U&&(T.easeReverse=U),A&&so(T,A),S=y[v],T.duration=+ya(l,_s(a),v,S,y),T.delay=(+ya(h,_s(a),v,S,y)||0)-a._delay,!f&&E===1&&T.delay&&(a._delay=h=T.delay,a._start+=h,T.delay=0),b.to(S,T,P?P(v,S,y):0),b._ease=me.none;b.duration()?l=h=0:a.timeline=0}else if(p){xa(mi(b.vars.defaults,{ease:"none"})),b._ease=Mr(p.ease||i.ease||"none");var L=0,D,I,z;if(Nn(p))p.forEach(function(H){return b.to(y,H,">")}),b.duration();else{T={};for(x in p)x==="ease"||x==="easeEach"||Jv(x,p[x],T,p.easeEach);for(x in T)for(D=T[x].sort(function(H,B){return H.t-B.t}),L=0,v=0;v<D.length;v++)I=D[v],z={ease:I.e,duration:(I.t-(v?D[v-1].t:0))/100*l},z[x]=I.v,b.to(y,z,L),L+=z.duration;b.duration()<l&&b.to({},{duration:l-b.duration()})}}l||a.duration(l=b.duration())}else a.timeline=0;return u===!0&&!Tf&&(Gs=_s(a),We.killTweensOf(y),Gs=0),ts(g,_s(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!l&&!p&&a._start===Ge(g._time)&&ri(d)&&Ev(_s(a))&&g.data!=="nested")&&(a._tTime=-Ae,a.render(Math.max(0,-h)||0)),m&&Sm(_s(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,c=this._tDur,l=this._dur,h=i<0,d=i>c-Ae&&!h?c:i<Ae?0:i,f,u,p,_,m,g,y,b;if(!l)Cv(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,b=this.timeline,this._repeat){if(_=l+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,o);if(f=Ge(d%_),d===c?(p=this._repeat,f=l):(m=Ge(d/_),p=~~m,p&&p===m?(f=l,p--):f>l&&(f=l)),g=this._yoyo&&p&1,g&&(f=l-f),m=ro(this._tTime,_),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(Ge(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Mm(this,h?i:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(l!==this._dur)return this.render(i,r,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var T=v?a:l-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(v?-1:1)/T:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/l);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(di(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;b&&b.render(i<0?i:b._dur*b._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&yf(this,i,r,o),di(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&di(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&yf(this,i,!0,!0),(i||!l)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&qs(this,1),!r&&!(h&&!a)&&(d||a||g)&&(di(this,d===c?"onComplete":"onReverseComplete",!0),this._prom&&!(d<c&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,c){wa||si.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||zf(this,l),h=this._ease(l/this._dur),Zv(this,i,r,o,a,h,l,c)?this.resetTo(i,r,o,a,1):(Sc(this,0),this.parent||vm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ga(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Gs&&Gs.vars.overwrite!==!0)._first||ga(this),this.parent&&o!==this.timeline.totalDuration()&&oo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=i?Ri(i):a,l=this._ptLookup,h=this._pt,d,f,u,p,_,m,g;if((!r||r==="all")&&wv(a,c))return r==="all"&&(this._pt=0),ga(this);for(d=this._op=this._op||[],r!=="all"&&(fn(r)&&(_={},Xn(r,function(y){return _[y]=1}),r=_),r=$v(a,r)),g=a.length;g--;)if(~c.indexOf(a[g])){f=l[g],r==="all"?(d[g]=r,p=f,u={}):(u=d[g]=d[g]||{},p=r);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&vc(this,m,"_pt"),delete f[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&ga(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return va(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return va(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return We.killTweensOf(i,r,o)},t})(Ta);mi(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Xn("staggerTo,staggerFrom,staggerFromTo",function(s){tn[s]=function(){var t=new Dn,e=Sf.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});kf=function(t,e,n){return t[e]=n},Fm=function(t,e,n){return t[e](n)},Kv=function(t,e,n,i){return t[e](i.fp,n)},Qv=function(t,e,n){return t.setAttribute(e,n)},Mc=function(t,e){return Ke(t[e])?Fm:_c(t[e])&&t.setAttribute?Qv:kf},Om=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},jv=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Hf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Vf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},ty=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},ey=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?vc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},ny=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Gf=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},qn=(function(){function s(e,n,i,r,o,a,c,l,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Om,this.d=c||this,this.set=l||kf,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=ny,this.m=n,this.mt=r,this.tween=i},s})();Xn(If+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Pf[s]=1});pi.TweenMax=pi.TweenLite=tn;pi.TimelineLite=pi.TimelineMax=Dn;We=new Dn({sortChildren:!1,defaults:Sa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=Uf;br=[],cc={},iy=[],lm=0,sy=0,mf=function(t){return(cc[t]||iy).map(function(e){return e()})},Ea=function(){var t=Date.now(),e=[];t-lm>2&&(mf("matchMediaInit"),br.forEach(function(n){var i=n.queries,r=n.conditions,o,a,c,l;for(a in i)o=ji.matchMedia(i[a]).matches,o&&(c=1),o!==r[a]&&(r[a]=o,l=1);l&&(n.revert(),c&&e.push(n))}),mf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),lm=t,mf("matchMedia"))},Bm=(function(){function s(e,n){this.selector=n&&Mf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=sy++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ke(n)&&(r=i,i=n,n=Ke);var o=this,a=function(){var l=ke,h=o.selector,d;return l&&l!==o&&l.data.push(o),r&&(o.selector=Mf(r)),ke=o,d=i.apply(o,arguments),Ke(d)&&o._r.push(d),ke=l,o.selector=h,o.isReverted=!1,d};return o.last=a,n===Ke?a(o,function(c){return o.add(null,c)}):n?o[n]=a:a},t.ignore=function(n){var i=ke;ke=null,n(this),ke=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),c=r.data.length,l;c--;)l=r.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),c=r.data.length;c--;)l=r.data[c],l instanceof Dn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof tn)&&l.revert&&l.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=br.length;o--;)br[o].id===this.id&&br.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ea):a.removeEventListener("change",Ea)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),ry=(function(){function s(e){this.contexts=[],this.scope=e,ke&&ke.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){es(n)||(n={matches:n});var o=new Bm(0,r||this.scope),a=o.conditions={},c,l,h;ke&&!o.selector&&(o.selector=ke.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?h=1:(c=ji.matchMedia(n[l]),c&&(br.indexOf(o)<0&&br.push(o),(a[l]=c.matches)&&(h=1),c.addListener?c.addListener(Ea):c.addEventListener("change",Ea),(o._mqs||(o._mqs=[])).push(c)));return h&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),gc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Im(i)})},timeline:function(t){return new Dn(t)},getTweensOf:function(t,e){return We.getTweensOf(t,e)},getProperty:function(t,e,n,i){fn(t)&&(t=Ri(t)[0]);var r=Xs(t||{}).get,o=n?xm:_m;return n==="native"&&(n=""),t&&(e?o((ii[e]&&ii[e].get||r)(t,e,n,i)):function(a,c,l){return o((ii[a]&&ii[a].get||r)(t,a,c,l))})},quickSetter:function(t,e,n){if(t=Ri(t),t.length>1){var i=t.map(function(h){return Un.quickSetter(h,e,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}t=t[0]||{};var o=ii[e],a=Xs(t),c=a.harness&&(a.harness.aliases||{})[e]||e,l=o?function(h){var d=new o;io._pt=0,d.init(t,n?h+n:h,io,0,[t]),d.render(1,d),io._pt&&Vf(1,io)}:a.set(t,c);return o?l:function(h){return l(t,c,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=Un.to(t,mi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(c,l,h){return r.resetTo(e,c,l,h)};return o.tween=r,o},isTweening:function(t){return We.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Mr(t.ease,Sa.ease)),im(Sa,t||{})},config:function(t){return im(oi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!pi[a]&&Ma(e+" effect requires "+a+" plugin.")}),uf[e]=function(a,c,l){return n(Ri(a),mi(c||{},r),l)},o&&(Dn.prototype[e]=function(a,c,l){return this.add(uf[e](a,es(c)?c:(l=c)&&{},this),l)})},registerEase:function(t,e){me[t]=Mr(e)},parseEase:function(t,e){return arguments.length?Mr(t,e):me},getById:function(t){return We.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Dn(t),i,r;for(n.smoothChildTiming=ri(t.smoothChildTiming),We.remove(n),n._dp=0,n._time=n._tTime=We._time,i=We._first;i;)r=i._next,(e||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&ts(n,i,i._start-i._delay),i=r;return ts(We,n,0),n},context:function(t,e){return t?new Bm(t,e):ke},matchMedia:function(t){return new ry(t)},matchMediaRefresh:function(){return br.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ea()},addEventListener:function(t,e){var n=cc[t]||(cc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=cc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Fv,wrapYoyo:Ov,distribute:Tm,random:Am,snap:Em,normalize:Uv,getUnit:An,clamp:Iv,splitColor:Lm,toArray:Ri,selector:Mf,mapRange:Rm,pipe:Dv,unitize:Nv,interpolate:Bv,shuffle:wm},install:dm,effects:uf,ticker:si,updateRoot:Dn.updateRoot,plugins:ii,globalTimeline:We,core:{PropTween:qn,globals:pm,Tween:tn,Timeline:Dn,Animation:Ta,getCache:Xs,_removeLinkedListItem:vc,reverting:function(){return En},context:function(t){return t&&ke&&(ke.data.push(t),t._ctx=ke),ke},suppressOverwrites:function(t){return Tf=t}}};Xn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return gc[s]=tn[s]});si.add(Dn.updateRoot);io=gc.to({},{duration:0});oy=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},ay=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=oy(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},gf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var c,l;if(fn(r)&&(c={},Xn(r,function(h){return c[h]=1}),r=c),e){c={};for(l in r)c[l]=e(r[l]);r=c}ay(a,r)}}}},Un=gc.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,c;this.tween=n;for(o in e)c=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(c||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)En?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},gf("roundProps",bf),gf("modifiers"),gf("snap",Em))||gc;tn.version=Dn.version=Un.version="3.15.1";fm=1;Ef()&&ao();ly=me.Power0,cy=me.Power1,hy=me.Power2,uy=me.Power3,fy=me.Power4,dy=me.Linear,py=me.Quad,my=me.Cubic,gy=me.Quart,_y=me.Quint,xy=me.Strong,vy=me.Elastic,yy=me.Back,Sy=me.SteppedEase,My=me.Bounce,by=me.Sine,wy=me.Expo,Ty=me.Circ});var zm,Zs,ho,Jf,Pr,Ey,km,Kf,Ay,Ss,Rr,uo,co,Hm,Qf,Cy,Ry,ns,qf,Py,Iy,Ly,Dy,$m,Jm,Ny,Uy,Fy,Oy,By,zy,Xe,ai,ky,Km,Hy,Qm,jm,Yf,gi,Vm,fo,Zf,Gm,Wm,tg,eg,Js,$s,Xm,Vy,Ks,ys,Gy,qm,Wy,Xy,bc,Ra,ng,ig,Ym,jf,$f,Pa,wc,Xf,qy,Ar,Ca,Cr,sg,Yy,Zy,Zm,$y,td,rg=Me(()=>{Wf();Ay=function(){return typeof window<"u"},Ss={},Rr=180/Math.PI,uo=Math.PI/180,co=Math.atan2,Hm=1e8,Qf=/([A-Z])/g,Cy=/(left|right|width|margin|padding|x)/i,Ry=/[\s,\(]\S/,ns={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Py=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Iy=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Ly=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Dy=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},$m=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Jm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Ny=function(t,e,n){return t.style[e]=n},Uy=function(t,e,n){return t.style.setProperty(e,n)},Fy=function(t,e,n){return t._gsap[e]=n},Oy=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},By=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},zy=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Xe="transform",ai=Xe+"Origin",ky=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in Ss&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ns[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=ys(i,a)}):this.tfm[t]=o.x?o[t]:ys(i,t),t===ai&&(this.tfm.zOrigin=o.zOrigin);else return ns.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Xe)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,e,"")),t=Xe}(r||e)&&this.props.push(t,e,r[t])},Km=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Hy=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Qf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Kf(),(!r||!r.isStart)&&!n[Xe]&&(Km(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Qm=function(t,e){var n={target:t,props:[],revert:Hy,save:ky};return t._gsap||Un.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Yf=function(t,e){var n=Zs.createElementNS?Zs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Zs.createElement(t);return n&&n.style?n:Zs.createElement(t)},gi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Qf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,fo(e)||e,1)||""},Vm="O,Moz,ms,Ms,Webkit".split(","),fo=function(t,e,n){var i=e||Pr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Vm[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Vm[o]:"")+t},Zf=function(){Ay()&&window.document&&(zm=window,Zs=zm.document,ho=Zs.documentElement,Pr=Yf("div")||{style:{}},Ey=Yf("div"),Xe=fo(Xe),ai=Xe+"Origin",Pr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",jm=!!fo("perspective"),Kf=Un.core.reverting,Jf=1)},Gm=function(t){var e=t.ownerSVGElement,n=Yf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),ho.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),ho.removeChild(n),r},Wm=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},tg=function(t){var e,n;try{e=t.getBBox()}catch{e=Gm(t),n=1}return e&&(e.width||e.height)||n||(e=Gm(t)),e&&!e.width&&!e.x&&!e.y?{x:+Wm(t,["x","cx","x1"])||0,y:+Wm(t,["y","cy","y1"])||0,width:0,height:0}:e},eg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&tg(t))},Js=function(t,e){if(e){var n=t.style,i;e in Ss&&e!==ai&&(e=Xe),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Qf,"-$1").toLowerCase())):n.removeAttribute(e)}},$s=function(t,e,n,i,r,o){var a=new qn(t._pt,e,n,0,1,o?Jm:$m);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},Xm={deg:1,rad:1,turn:1},Vy={grid:1,flex:1},Ks=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Pr.style,c=Cy.test(e),l=t.tagName.toLowerCase()==="svg",h=(l?"client":"offset")+(c?"Width":"Height"),d=100,f=i==="px",u=i==="%",p,_,m,g;if(i===o||!r||Xm[i]||Xm[o])return r;if(o!=="px"&&!f&&(r=s(t,e,n,"px")),g=t.getCTM&&eg(t),(u||o==="%")&&(Ss[e]||~e.indexOf("adius")))return p=g?t.getBBox()[c?"width":"height"]:t[h],Qe(u?r/p*d:r/100*p);if(a[c?"width":"height"]=d+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!l?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Zs||!_.appendChild)&&(_=Zs.body),m=_._gsap,m&&u&&m.width&&c&&m.time===si.time&&!m.uncache)return Qe(r/m.width*d);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,p=t[h],y?t.style[e]=y:Js(t,e)}else(u||o==="%")&&!Vy[gi(_,"display")]&&(a.position=gi(t,"position")),_===t&&(a.position="static"),_.appendChild(Pr),p=Pr[h],_.removeChild(Pr),a.position="absolute";return c&&u&&(m=Xs(_),m.time=si.time,m.width=_[h]),Qe(f?p*r/d:p&&r?d/p*r:0)},ys=function(t,e,n,i){var r;return Jf||Zf(),e in ns&&e!=="transform"&&(e=ns[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ss[e]&&e!=="transform"?(r=Pa(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:wc(gi(t,ai))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=bc[e]&&bc[e](t,e,n)||gi(t,e)||Df(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ks(t,e,r,n)+n:r},Gy=function(t,e,n,i){if(!n||n==="none"){var r=fo(e,t,1),o=r&&gi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=gi(t,"borderTopColor"))}var a=new qn(this._pt,t.style,e,0,1,Hf),c=0,l=0,h,d,f,u,p,_,m,g,y,b,v,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=gi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=gi(t,e)||i,_?t.style[e]=_:Js(t,e)),h=[n,i],Uf(h),n=h[0],i=h[1],f=n.match(wr)||[],T=i.match(wr)||[],T.length){for(;d=wr.exec(i);)m=d[0],y=i.substring(c,d.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(_=f[l++]||"")&&(u=parseFloat(_)||0,v=_.substr((u+"").length),m.charAt(1)==="="&&(m=Tr(u,m)+v),g=parseFloat(m),b=m.substr((g+"").length),c=wr.lastIndex-b.length,b||(b=b||oi.units[e]||v,c===i.length&&(i+=b,a.e+=b)),v!==b&&(u=Ks(t,e,_,b)||0),a._pt={_next:a._pt,p:y||l===1?y:",",s:u,c:g-u,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=c<i.length?i.substring(c,i.length):""}else a.r=e==="display"&&i==="none"?Jm:$m;return Cf.test(i)&&(a.e=0),this._pt=a,a},qm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Wy=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=qm[n]||n,e[1]=qm[i]||i,e.join(" ")},Xy=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,c,l;if(r==="all"||r===!0)i.cssText="",c=1;else for(r=r.split(","),l=r.length;--l>-1;)a=r[l],Ss[a]&&(c=1,a=a==="transformOrigin"?ai:Xe),Js(n,a);c&&(Js(n,Xe),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Pa(n,1),o.uncache=1,Km(i)))}},bc={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new qn(t._pt,e,n,0,0,Xy);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Ra=[1,0,0,1,0,0],ng={},ig=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Ym=function(t){var e=gi(t,Xe);return ig(e)?Ra:e.substr(7).match(Af).map(Qe)},jf=function(t,e){var n=t._gsap||Xs(t),i=t.style,r=Ym(t),o,a,c,l;return n.svg&&t.getAttribute("transform")?(c=t.transform.baseVal.consolidate().matrix,r=[c.a,c.b,c.c,c.d,c.e,c.f],r.join(",")==="1,0,0,1,0,0"?Ra:r):(r===Ra&&!t.offsetParent&&t!==ho&&!n.svg&&(c=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(l=1,a=t.nextElementSibling,ho.appendChild(t)),r=Ym(t),c?i.display=c:Js(t,"display"),l&&(a?o.insertBefore(t,a):o?o.appendChild(t):ho.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},$f=function(t,e,n,i,r,o){var a=t._gsap,c=r||jf(t,!0),l=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=c[0],p=c[1],_=c[2],m=c[3],g=c[4],y=c[5],b=e.split(" "),v=parseFloat(b[0])||0,T=parseFloat(b[1])||0,E,x,S,P;n?c!==Ra&&(x=u*m-p*_)&&(S=v*(m/x)+T*(-_/x)+(_*y-m*g)/x,P=v*(-p/x)+T*(u/x)-(u*y-p*g)/x,v=S,T=P):(E=tg(t),v=E.x+(~b[0].indexOf("%")?v/100*E.width:v),T=E.y+(~(b[1]||b[0]).indexOf("%")?T/100*E.height:T)),i||i!==!1&&a.smooth?(g=v-l,y=T-h,a.xOffset=d+(g*u+y*_)-g,a.yOffset=f+(g*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=T,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ai]="0px 0px",o&&($s(o,a,"xOrigin",l,v),$s(o,a,"yOrigin",h,T),$s(o,a,"xOffset",d,a.xOffset),$s(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+T)},Pa=function(t,e){var n=t._gsap||new Ff(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",c=getComputedStyle(t),l=gi(t,ai)||"0",h,d,f,u,p,_,m,g,y,b,v,T,E,x,S,P,A,U,L,D,I,z,H,B,J,W,R,j,bt,ft,X,at;return h=d=f=_=m=g=y=b=v=0,u=p=1,n.svg=!!(t.getCTM&&eg(t)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(i[Xe]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[Xe]!=="none"?c[Xe]:"")),i.scale=i.rotate=i.translate="none"),x=jf(t,n.svg),n.svg&&(n.uncache?(J=t.getBBox(),l=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",B=""):B=!e&&t.getAttribute("data-svg-origin"),$f(t,B||l,!!B||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,E=n.yOrigin||0,x!==Ra&&(U=x[0],L=x[1],D=x[2],I=x[3],h=z=x[4],d=H=x[5],x.length===6?(u=Math.sqrt(U*U+L*L),p=Math.sqrt(I*I+D*D),_=U||L?co(L,U)*Rr:0,y=D||I?co(D,I)*Rr+_:0,y&&(p*=Math.abs(Math.cos(y*uo))),n.svg&&(h-=T-(T*U+E*D),d-=E-(T*L+E*I))):(at=x[6],ft=x[7],R=x[8],j=x[9],bt=x[10],X=x[11],h=x[12],d=x[13],f=x[14],S=co(at,bt),m=S*Rr,S&&(P=Math.cos(-S),A=Math.sin(-S),B=z*P+R*A,J=H*P+j*A,W=at*P+bt*A,R=z*-A+R*P,j=H*-A+j*P,bt=at*-A+bt*P,X=ft*-A+X*P,z=B,H=J,at=W),S=co(-D,bt),g=S*Rr,S&&(P=Math.cos(-S),A=Math.sin(-S),B=U*P-R*A,J=L*P-j*A,W=D*P-bt*A,X=I*A+X*P,U=B,L=J,D=W),S=co(L,U),_=S*Rr,S&&(P=Math.cos(S),A=Math.sin(S),B=U*P+L*A,J=z*P+H*A,L=L*P-U*A,H=H*P-z*A,U=B,z=J),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),u=Qe(Math.sqrt(U*U+L*L+D*D)),p=Qe(Math.sqrt(H*H+at*at)),S=co(z,H),y=Math.abs(S)>2e-4?S*Rr:0,v=X?1/(X<0?-X:X):0),n.svg&&(B=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!ig(gi(t,Xe)),B&&t.setAttribute("transform",B))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(u*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Qe(u),n.scaleY=Qe(p),n.rotation=Qe(_)+a,n.rotationX=Qe(m)+a,n.rotationY=Qe(g)+a,n.skewX=y+a,n.skewY=b+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ai]=wc(l)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?Yy:jm?sg:qy,n.uncache=0,n},wc=function(t){return(t=t.split(" "))[0]+" "+t[1]},Xf=function(t,e,n){var i=An(e);return Qe(parseFloat(e)+parseFloat(Ks(t,"x",n+"px",i)))+i},qy=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,sg(t,e)},Ar="0deg",Ca="0px",Cr=") ",sg=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.z,l=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,y=n.target,b=n.zOrigin,v="",T=g==="auto"&&t&&t!==1||g===!0;if(b&&(d!==Ar||h!==Ar)){var E=parseFloat(h)*uo,x=Math.sin(E),S=Math.cos(E),P;E=parseFloat(d)*uo,P=Math.cos(E),o=Xf(y,o,x*P*-b),a=Xf(y,a,-Math.sin(E)*-b),c=Xf(y,c,S*P*-b+b)}m!==Ca&&(v+="perspective("+m+Cr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(T||o!==Ca||a!==Ca||c!==Ca)&&(v+=c!==Ca||T?"translate3d("+o+", "+a+", "+c+") ":"translate("+o+", "+a+Cr),l!==Ar&&(v+="rotate("+l+Cr),h!==Ar&&(v+="rotateY("+h+Cr),d!==Ar&&(v+="rotateX("+d+Cr),(f!==Ar||u!==Ar)&&(v+="skew("+f+", "+u+Cr),(p!==1||_!==1)&&(v+="scale("+p+", "+_+Cr),y.style[Xe]=v||"translate(0, 0)"},Yy=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.rotation,l=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,y=n.forceCSS,b=parseFloat(o),v=parseFloat(a),T,E,x,S,P;c=parseFloat(c),l=parseFloat(l),h=parseFloat(h),h&&(h=parseFloat(h),l+=h,c+=h),c||l?(c*=uo,l*=uo,T=Math.cos(c)*d,E=Math.sin(c)*d,x=Math.sin(c-l)*-f,S=Math.cos(c-l)*f,l&&(h*=uo,P=Math.tan(l-h),P=Math.sqrt(1+P*P),x*=P,S*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),T*=P,E*=P)),T=Qe(T),E=Qe(E),x=Qe(x),S=Qe(S)):(T=d,S=f,E=x=0),(b&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(b=Ks(u,"x",o,"px"),v=Ks(u,"y",a,"px")),(p||_||m||g)&&(b=Qe(b+p-(p*T+_*x)+m),v=Qe(v+_-(p*E+_*S)+g)),(i||r)&&(P=u.getBBox(),b=Qe(b+i/100*P.width),v=Qe(v+r/100*P.height)),P="matrix("+T+","+E+","+x+","+S+","+b+","+v+")",u.setAttribute("transform",P),y&&(u.style[Xe]=P)},Zy=function(t,e,n,i,r){var o=360,a=fn(r),c=parseFloat(r)*(a&&~r.indexOf("rad")?Rr:1),l=c-i,h=i+l+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),d==="cw"&&l<0?l=(l+o*Hm)%o-~~(l/o)*o:d==="ccw"&&l>0&&(l=(l-o*Hm)%o-~~(l/o)*o)),t._pt=f=new qn(t._pt,e,n,i,l,Py),f.e=h,f.u="deg",t._props.push(n),f},Zm=function(t,e){for(var n in e)t[n]=e[n];return t},$y=function(t,e,n){var i=Zm({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,c,l,h,d,f,u,p;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Xe]=e,a=Pa(n,1),Js(n,Xe),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Xe],o[Xe]=e,a=Pa(n,1),o[Xe]=l);for(c in Ss)l=i[c],h=a[c],l!==h&&r.indexOf(c)<0&&(u=An(l),p=An(h),d=u!==p?Ks(n,c,l,p):parseFloat(l),f=parseFloat(h),t._pt=new qn(t._pt,a,c,d,f-d,qf),t._pt.u=p||0,t._props.push(c));Zm(a,i)};Xn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});bc[t>1?"border"+s:s]=function(a,c,l,h,d){var f,u;if(arguments.length<4)return f=o.map(function(p){return ys(a,p,l)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(p,_){return u[p]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(c,u,d)}});td={name:"css",register:Zf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,c=n.vars.startAt,l,h,d,f,u,p,_,m,g,y,b,v,T,E,x,S,P;Jf||Zf(),this.styles=this.styles||Qm(t),S=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ii[_]&&Bf(_,e,n,i,t,r)))){if(u=typeof h,p=bc[_],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=lo(h)),p)p(this,t,_,h,n)&&(x=1);else if(_.substr(0,2)==="--")l=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",xs.lastIndex=0,xs.test(l)||(m=An(l),g=An(h),g?m!==g&&(l=Ks(t,_,l,g)+g):m&&(h+=m)),this.add(a,"setProperty",l,h,i,r,0,0,_),o.push(_),S.push(_,0,a[_]);else if(u!=="undefined"){if(c&&_ in c?(l=typeof c[_]=="function"?c[_].call(n,i,t,r):c[_],fn(l)&&~l.indexOf("random(")&&(l=lo(l)),An(l+"")||l==="auto"||(l+=oi.units[_]||An(ys(t,_))||""),(l+"").charAt(1)==="="&&(l=ys(t,_))):l=ys(t,_),f=parseFloat(l),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),_ in ns&&(_==="autoAlpha"&&(f===1&&ys(t,"visibility")==="hidden"&&d&&(f=0),S.push("visibility",0,a.visibility),$s(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=ns[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in Ss,b){if(this.styles.save(_),P=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=gi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=gi(t,"perspective"),A?t.style.perspective=A:Js(t,"perspective")}d=parseFloat(h)}if(v||(T=t._gsap,T.renderTransform&&!e.parseTransform||Pa(t,e.parseTransform),E=e.smoothOrigin!==!1&&T.smooth,v=this._pt=new qn(this._pt,a,Xe,0,1,T.renderTransform,T,0,-1),v.dep=1),_==="scale")this._pt=new qn(this._pt,T,"scaleY",T.scaleY,(y?Tr(T.scaleY,y+d):d)-T.scaleY||0,qf),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(ai,0,a[ai]),h=Wy(h),T.svg?$f(t,h,0,E,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==T.zOrigin&&$s(this,T,"zOrigin",T.zOrigin,g),$s(this,a,_,wc(l),wc(h)));continue}else if(_==="svgOrigin"){$f(t,h,1,E,0,this);continue}else if(_ in ng){Zy(this,T,_,f,y?Tr(f,y+h):h);continue}else if(_==="smoothOrigin"){$s(this,T,"smooth",T.smooth,h);continue}else if(_==="force3D"){T[_]=h;continue}else if(_==="transform"){$y(this,h,t);continue}}else _ in a||(_=fo(_)||_);if(b||(d||d===0)&&(f||f===0)&&!Ry.test(h)&&_ in a)m=(l+"").substr((f+"").length),d||(d=0),g=An(h)||(_ in oi.units?oi.units[_]:m),m!==g&&(f=Ks(t,_,l,g)),this._pt=new qn(this._pt,b?T:a,_,f,(y?Tr(f,y+d):d)-f,!b&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?Dy:qf),this._pt.u=g||0,b&&P!==h?(this._pt.b=l,this._pt.e=P,this._pt.r=Ly):m!==g&&g!=="%"&&(this._pt.b=l,this._pt.r=Iy);else if(_ in a)Gy.call(this,t,_,l,y?y+h:h);else if(_ in t)this.add(t,_,l||t[_],y?y+h:h,i,r);else if(_!=="parseTransform"){xc(_,h);continue}b||(_ in a?S.push(_,0,a[_]):typeof t[_]=="function"?S.push(_,2,t[_]()):S.push(_,1,l||t[_])),o.push(_)}}x&&Gf(this)},render:function(t,e){if(e.tween._time||!Kf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:ys,aliases:ns,getSetter:function(t,e,n){var i=ns[e];return i&&i.indexOf(",")<0&&(e=i),e in Ss&&e!==ai&&(t._gsap.x||ys(t,"x"))?n&&km===n?e==="scale"?Oy:Fy:(km=n||{})&&(e==="scale"?By:zy):t.style&&!_c(t.style[e])?Ny:~e.indexOf("-")?Uy:Mc(t,e)},core:{_removeProperty:Js,_getMatrix:jf}};Un.utils.checkPrefix=fo;Un.core.getStyleSaver=Qm;(function(s,t,e,n){var i=Xn(s+","+t+","+e,function(r){Ss[r]=1});Xn(t,function(r){oi.units[r]="deg",ng[r]=1}),ns[i[13]]=s+","+t,Xn(n,function(r){var o=r.split(":");ns[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){oi.units[s]="px"});Un.registerPlugin(td)});var qe,lA,og=Me(()=>{Wf();rg();qe=Un.registerPlugin(td)||Un,lA=qe.core.Tween});function ag(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Jy(s,t,e){return t&&ag(s.prototype,t),e&&ag(s,e),s}var Cn,Ac,Ky,li,Qs,js,mo,cg,Ir,go,hg,Ms,Hi,ug,fg,dg,po,ie,Vi,La,ed,Qy,ws,Da,Zn,Yn,Tc,Ec,nd,Cc,Fn,rn,$n,jy,bs,Rc,Ia,lg,pg,mg,je,gg=Me(()=>{fg=function(){return Cn||typeof window<"u"&&(Cn=window.gsap)&&Cn.registerPlugin&&Cn},dg=1,po=[],ie=[],Vi=[],La=Date.now,ed=function(t,e){return e},Qy=function(){var t=go.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ie),i.push.apply(i,Vi),ie=n,Vi=i,ed=function(o,a){return e[o](a)}},ws=function(t,e){return~Vi.indexOf(t)&&Vi[Vi.indexOf(t)+1][e]},Da=function(t){return!!~hg.indexOf(t)},Zn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},Yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Tc="scrollLeft",Ec="scrollTop",nd=function(){return Ms&&Ms.isPressed||ie.cache++},Cc=function(t,e){var n=function i(r){if(r||r===0){dg&&li.history.scrollRestoration!=="manual"&&(li.history.scrollRestoration="manual");var o=Ms&&Ms.isPressed;r=i.v=Math.round(r)||(Ms&&Ms.iOS?1:0),t(r),i.cacheID=ie.cache,o&&ed("ss",r)}else(e||ie.cache!==i.cacheID||ed("ref"))&&(i.cacheID=ie.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Fn={s:Tc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Cc(function(s){return arguments.length?li.scrollTo(s,rn.sc()):li.pageXOffset||Qs[Tc]||js[Tc]||mo[Tc]||0})},rn={s:Ec,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Fn,sc:Cc(function(s){return arguments.length?li.scrollTo(Fn.sc(),s):li.pageYOffset||Qs[Ec]||js[Ec]||mo[Ec]||0})},$n=function(t,e){return(e&&e._ctx&&e._ctx.selector||Cn.utils.toArray)(t)[0]||(typeof t=="string"&&Cn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},jy=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},bs=function(t,e){var n=e.s,i=e.sc;Da(t)&&(t=Qs.scrollingElement||js);var r=ie.indexOf(t),o=i===rn.sc?1:2;!~r&&(r=ie.push(t)-1),ie[r+o]||Zn(t,"scroll",nd);var a=ie[r+o],c=a||(ie[r+o]=Cc(ws(t,n),!0)||(Da(t)?i:Cc(function(l){return arguments.length?t[n]=l:t[n]})));return c.target=t,a||(c.smooth=Cn.getProperty(t,"scrollBehavior")==="smooth"),c},Rc=function(t,e,n){var i=t,r=t,o=La(),a=o,c=e||50,l=Math.max(500,c*3),h=function(p,_){var m=La();_||m-o>c?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},f=function(p){var _=a,m=r,g=La();return(p||p===0)&&p!==i&&h(p),o===a||g-a>l?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:h,reset:d,getVelocity:f}},Ia=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},lg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},pg=function(){go=Cn.core.globals().ScrollTrigger,go&&go.core&&Qy()},mg=function(t){return Cn=t||fg(),!Ac&&Cn&&typeof document<"u"&&document.body&&(li=window,Qs=document,js=Qs.documentElement,mo=Qs.body,hg=[li,Qs,js,mo],Ky=Cn.utils.clamp,ug=Cn.core.context||function(){},Ir="onpointerenter"in mo?"pointer":"mouse",cg=je.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Hi=je.eventTypes=("ontouchstart"in js?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in js?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return dg=0},500),Ac=1),go||pg(),Ac};Fn.op=rn;ie.cache=0;je=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Ac||mg(Cn)||console.warn("Please gsap.registerPlugin(Observer)"),go||pg();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,c=n.lineHeight,l=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,y=n.onDrag,b=n.onPress,v=n.onRelease,T=n.onRight,E=n.onLeft,x=n.onUp,S=n.onDown,P=n.onChangeX,A=n.onChangeY,U=n.onChange,L=n.onToggleX,D=n.onToggleY,I=n.onHover,z=n.onHoverEnd,H=n.onMove,B=n.ignoreCheck,J=n.isNormalizer,W=n.onGestureStart,R=n.onGestureEnd,j=n.onWheel,bt=n.onEnable,ft=n.onDisable,X=n.onClick,at=n.scrollSpeed,mt=n.capture,St=n.allowClicks,ht=n.lockAxis,Nt=n.onLockAxis;this.target=a=$n(a)||js,this.vars=n,u&&(u=Cn.utils.toArray(u)),i=i||1e-9,r=r||0,p=p||1,at=at||1,o=o||"wheel,touch,pointer",l=l!==!1,c||(c=parseFloat(li.getComputedStyle(mo).lineHeight)||22);var re,Rt,Yt,Ot,Vt,fe,ne,$=this,oe=0,De=0,lt=n.passive||!h&&n.passive!==!1,rt=bs(a,Fn),Ct=bs(a,rn),gt=rt(),F=Ct(),Zt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Hi[0]==="pointerdown",Bt=Da(a),zt=a.ownerDocument||Qs,ot=[0,0,0],qt=[0,0,0],At=0,Ut=function(){return At=La()},C=function(yt,st){return($.event=yt)&&u&&jy(yt.target,u)||st&&Zt&&yt.pointerType!=="touch"||B&&B(yt,st)},M=function(){$._vx.reset(),$._vy.reset(),Rt.pause(),d&&d($)},V=function(){var yt=$.deltaX=lg(ot),st=$.deltaY=lg(qt),nt=Math.abs(yt)>=i,wt=Math.abs(st)>=i;U&&(nt||wt)&&U($,yt,st,ot,qt),nt&&(T&&$.deltaX>0&&T($),E&&$.deltaX<0&&E($),P&&P($),L&&$.deltaX<0!=oe<0&&L($),oe=$.deltaX,ot[0]=ot[1]=ot[2]=0),wt&&(S&&$.deltaY>0&&S($),x&&$.deltaY<0&&x($),A&&A($),D&&$.deltaY<0!=De<0&&D($),De=$.deltaY,qt[0]=qt[1]=qt[2]=0),(Ot||Yt)&&(H&&H($),Yt&&(m&&Yt===1&&m($),y&&y($),Yt=0),Ot=!1),fe&&!(fe=!1)&&Nt&&Nt($),Vt&&(j($),Vt=!1),re=0},ct=function(yt,st,nt){ot[nt]+=yt,qt[nt]+=st,$._vx.update(yt),$._vy.update(st),l?re||(re=requestAnimationFrame(V)):V()},et=function(yt,st){ht&&!ne&&($.axis=ne=Math.abs(yt)>Math.abs(st)?"x":"y",fe=!0),ne!=="y"&&(ot[2]+=yt,$._vx.update(yt,!0)),ne!=="x"&&(qt[2]+=st,$._vy.update(st,!0)),l?re||(re=requestAnimationFrame(V)):V()},pt=function(yt){if(!C(yt,1)){yt=Ia(yt,h);var st=yt.clientX,nt=yt.clientY,wt=st-$.x,it=nt-$.y,It=$.isDragging;$.x=st,$.y=nt,(It||(wt||it)&&(Math.abs($.startX-st)>=r||Math.abs($.startY-nt)>=r))&&(Yt||(Yt=It?2:1),It||($.isDragging=!0),et(wt,it))}},Mt=$.onPress=function(ut){C(ut,1)||ut&&ut.button||($.axis=ne=null,Rt.pause(),$.isPressed=!0,ut=Ia(ut),oe=De=0,$.startX=$.x=ut.clientX,$.startY=$.y=ut.clientY,$._vx.reset(),$._vy.reset(),Zn(J?a:zt,Hi[1],pt,lt,!0),$.deltaX=$.deltaY=0,b&&b($))},q=$.onRelease=function(ut){if(!C(ut,1)){Yn(J?a:zt,Hi[1],pt,!0);var yt=!isNaN($.y-$.startY),st=$.isDragging,nt=st&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),wt=Ia(ut);!nt&&yt&&($._vx.reset(),$._vy.reset(),h&&St&&Cn.delayedCall(.08,function(){if(La()-At>300&&!ut.defaultPrevented){if(ut.target.click)ut.target.click();else if(zt.createEvent){var it=zt.createEvent("MouseEvents");it.initMouseEvent("click",!0,!0,li,1,wt.screenX,wt.screenY,wt.clientX,wt.clientY,!1,!1,!1,!1,0,null),ut.target.dispatchEvent(it)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,d&&st&&!J&&Rt.restart(!0),Yt&&V(),g&&st&&g($),v&&v($,nt)}},tt=function(yt){return yt.touches&&yt.touches.length>1&&($.isGesturing=!0)&&W(yt,$.isDragging)},_t=function(){return($.isGesturing=!1)||R($)},N=function(yt){if(!C(yt)){var st=rt(),nt=Ct();ct((st-gt)*at,(nt-F)*at,1),gt=st,F=nt,d&&Rt.restart(!0)}},Q=function(yt){if(!C(yt)){yt=Ia(yt,h),j&&(Vt=!0);var st=(yt.deltaMode===1?c:yt.deltaMode===2?li.innerHeight:1)*p;ct(yt.deltaX*st,yt.deltaY*st,0),d&&!J&&Rt.restart(!0)}},K=function(yt){if(!C(yt)){var st=yt.clientX,nt=yt.clientY,wt=st-$.x,it=nt-$.y;$.x=st,$.y=nt,Ot=!0,d&&Rt.restart(!0),(wt||it)&&et(wt,it)}},xt=function(yt){$.event=yt,I($)},dt=function(yt){$.event=yt,z($)},vt=function(yt){return C(yt)||Ia(yt,h)&&X($)};Rt=$._dc=Cn.delayedCall(f||.25,M).pause(),$.deltaX=$.deltaY=0,$._vx=Rc(0,50,!0),$._vy=Rc(0,50,!0),$.scrollX=rt,$.scrollY=Ct,$.isDragging=$.isGesturing=$.isPressed=!1,ug(this),$.enable=function(ut){return $.isEnabled||(Zn(Bt?zt:a,"scroll",nd),o.indexOf("scroll")>=0&&Zn(Bt?zt:a,"scroll",N,lt,mt),o.indexOf("wheel")>=0&&Zn(a,"wheel",Q,lt,mt),(o.indexOf("touch")>=0&&cg||o.indexOf("pointer")>=0)&&(Zn(a,Hi[0],Mt,lt,mt),Zn(zt,Hi[2],q),Zn(zt,Hi[3],q),St&&Zn(a,"click",Ut,!0,!0),X&&Zn(a,"click",vt),W&&Zn(zt,"gesturestart",tt),R&&Zn(zt,"gestureend",_t),I&&Zn(a,Ir+"enter",xt),z&&Zn(a,Ir+"leave",dt),H&&Zn(a,Ir+"move",K)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=Ot=Yt=!1,$._vx.reset(),$._vy.reset(),gt=rt(),F=Ct(),ut&&ut.type&&Mt(ut),bt&&bt($)),$},$.disable=function(){$.isEnabled&&(po.filter(function(ut){return ut!==$&&Da(ut.target)}).length||Yn(Bt?zt:a,"scroll",nd),$.isPressed&&($._vx.reset(),$._vy.reset(),Yn(J?a:zt,Hi[1],pt,!0)),Yn(Bt?zt:a,"scroll",N,mt),Yn(a,"wheel",Q,mt),Yn(a,Hi[0],Mt,mt),Yn(zt,Hi[2],q),Yn(zt,Hi[3],q),Yn(a,"click",Ut,!0),Yn(a,"click",vt),Yn(zt,"gesturestart",tt),Yn(zt,"gestureend",_t),Yn(a,Ir+"enter",xt),Yn(a,Ir+"leave",dt),Yn(a,Ir+"move",K),$.isEnabled=$.isPressed=$.isDragging=!1,ft&&ft($))},$.kill=$.revert=function(){$.disable();var ut=po.indexOf($);ut>=0&&po.splice(ut,1),Ms===$&&(Ms=0)},po.push($),J&&Da(a)&&(Ms=$),$.enable(_)},Jy(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();je.version="3.15.1";je.create=function(s){return new je(s)};je.register=mg;je.getAll=function(){return po.slice()};je.getById=function(s){return po.filter(function(t){return t.vars.id===s})[0]};fg()&&Cn.registerPlugin(je)});var kt,yo,le,Ee,vi,be,gd,Xc,qa,ka,Ua,Pc,On,Zc,cd,Kn,_g,xg,So,Ng,id,Ug,Jn,hd,Fg,Og,tr,ud,_d,Mo,xd,er,fd,sd,Ic,Bn,rd,Li,Fa,vg,yg,tS,Sg,Mg,is,Oa,Bg,zg,Or,kg,Hg,eS,nS,ss,Lc,xi,zn,Ba,Lr,Na,_o,xo,Vg,Gg,vd,yd,Nr,Ur,Ha,Va,Ga,Wa,on,Pi,wo,Sd,dn,Ii,iS,bg,Ts,qc,Wg,sS,Md,rS,Dc,Mn,Sn,Nc,wg,Uc,Yc,kc,Fc,Hc,ae,dd,Ya,Tg,vo,od,za,Br,oS,Xg,zr,_i,qg,Yg,bd,Zg,Qn,Fr,Eg,aS,$g,Ag,Dr,pd,Vc,Xa,Es,md,Gc,lS,ad,cS,bo,Oc,hS,Wc,Cg,uS,Rg,Jg,Bc,Pg,Kt,Ig,ld,zc,fS,Kg,dS,Lg,Dg,pS,Qg=Me(()=>{gg();Ic=1,Bn=Date.now,rd=Bn(),Li=0,Fa=0,vg=function(t,e,n){var i=xi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},yg=function(t,e){return e&&(!xi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},tS=function s(){return Fa&&requestAnimationFrame(s)},Sg=function(){return Zc=1},Mg=function(){return Zc=0},is=function(t){return t},Oa=function(t){return Math.round(t*1e5)/1e5||0},Bg=function(){return typeof window<"u"},zg=function(){return kt||Bg()&&(kt=window.gsap)&&kt.registerPlugin&&kt},Or=function(t){return!!~gd.indexOf(t)},kg=function(t){return(t==="Height"?xd:le["inner"+t])||vi["client"+t]||be["client"+t]},Hg=function(t){return ws(t,"getBoundingClientRect")||(Or(t)?function(){return Wc.width=le.innerWidth,Wc.height=xd,Wc}:function(){return Ts(t)})},eS=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=ws(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?kg(r):t["client"+r])||0}},nS=function(t,e){return!e||~Vi.indexOf(t)?Hg(t):function(){return Wc}},ss=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=ws(t,n))?o()-Hg(t)()[r]:Or(t)?(vi[n]||be[n])-kg(i):t[n]-t["offset"+i])},Lc=function(t,e){for(var n=0;n<So.length;n+=3)(!e||~e.indexOf(So[n+1]))&&t(So[n],So[n+1],So[n+2])},xi=function(t){return typeof t=="string"},zn=function(t){return typeof t=="function"},Ba=function(t){return typeof t=="number"},Lr=function(t){return typeof t=="object"},Na=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},_o=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},xo=Math.abs,Vg="left",Gg="top",vd="right",yd="bottom",Nr="width",Ur="height",Ha="Right",Va="Left",Ga="Top",Wa="Bottom",on="padding",Pi="margin",wo="Width",Sd="Height",dn="px",Ii=function(t){return le.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},iS=function(t){var e=Ii(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},bg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ts=function(t,e){var n=e&&Ii(t)[cd]!=="matrix(1, 0, 0, 1, 0, 0)"&&kt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},qc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Wg=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},sS=function(t){return function(e){return kt.utils.snap(Wg(t),e)}},Md=function(t){var e=kt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},rS=function(t){return function(e,n){return Md(Wg(t))(e,n.direction)}},Dc=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},Mn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},Sn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Nc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},wg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Uc={toggleActions:"play",anticipatePin:0},Yc={top:0,left:0,center:.5,bottom:1,right:1},kc=function(t,e){if(xi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Yc?Yc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Fc=function(t,e,n,i,r,o,a,c){var l=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,p=Ee.createElement("div"),_=Or(n)||ws(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=_?be:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,b=y?l:h,v="border-color:"+b+";font-size:"+d+";color:"+b+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||c)&&_?"fixed;":"absolute;"),(m||c||!_)&&(v+=(i===rn?vd:yd)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=v,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],Hc(p,0,i,y),p},Hc=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+wo]=1,r["border"+a+wo]=0,r[n.p]=e+"px",kt.set(t,r)},ae=[],dd={},Tg=function(){return Bn()-Li>34&&(Ya||(Ya=requestAnimationFrame(Es)))},vo=function(){(!Jn||!Jn.isPressed||Jn.startX>be.clientWidth)&&(ie.cache++,Jn?Ya||(Ya=requestAnimationFrame(Es)):Es(),Li||zr("scrollStart"),Li=Bn())},od=function(){Og=le.innerWidth,Fg=le.innerHeight},za=function(t){ie.cache++,(t===!0||!On&&!Ug&&!Ee.fullscreenElement&&!Ee.webkitFullscreenElement&&(!hd||Og!==le.innerWidth||Math.abs(le.innerHeight-Fg)>le.innerHeight*.25))&&Xc.restart(!0)},Br={},oS=[],Xg=function s(){return Sn(Kt,"scrollEnd",s)||Dr(!0)},zr=function(t){return Br[t]&&Br[t].map(function(e){return e()})||oS},_i=[],qg=function(t){for(var e=0;e<_i.length;e+=5)(!t||_i[e+4]&&_i[e+4].query===t)&&(_i[e].style.cssText=_i[e+1],_i[e].getBBox&&_i[e].setAttribute("transform",_i[e+2]||""),_i[e+3].uncache=1)},Yg=function(){ie.cache++,ie.forEach(function(t){return zn(t)&&(t.rec=t())})},bd=function(t,e){var n;for(Kn=0;Kn<ae.length;Kn++)n=ae[Kn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));er=!0,e&&qg(e),e||zr("revert")},Zg=function(t,e){ie.cache++,(e||!Qn)&&ie.forEach(function(n){return zn(n)&&n.cacheID++&&(n.rec=0)}),xi(t)&&(_d=t,le.history.scrollRestoration!==t&&(le.history.scrollRestoration=t))},Fr=0,aS=function(){if(Eg!==Fr){var t=Eg=Fr;requestAnimationFrame(function(){return t===Fr&&Dr(!0)})}},$g=function(){be.appendChild(Mo),xd=!Jn&&Mo.offsetHeight||le.innerHeight,be.removeChild(Mo)},Ag=function(t){return qa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Dr=function(t,e){if(vi=Ee.documentElement,be=Ee.body,gd=[le,Ee,vi,be],Li&&!t&&!er){Mn(Kt,"scrollEnd",Xg);return}$g(),Qn=Kt.isRefreshing=!0,er||Yg();var n=zr("refreshInit");Ng&&Kt.sort(),e||bd(),ie.forEach(function(i){zn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ae.slice(0).forEach(function(i){return i.refresh()}),er=!1,ae.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),fd=1,Ag(!0),ae.forEach(function(i){var r=ss(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Ag(!1),fd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ie.forEach(function(i){zn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Zg(_d,1),Xc.pause(),Fr++,Qn=2,Es(2),ae.forEach(function(i){return zn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Qn=Kt.isRefreshing=!1,zr("refresh")},pd=0,Vc=1,Es=function(t){if(t===2||!Qn&&!er){Kt.isUpdating=!0,Xa&&Xa.update(0);var e=ae.length,n=Bn(),i=n-rd>=50,r=e&&ae[0].scroll();if(Vc=pd>r?-1:1,Qn||(pd=r),i&&(Li&&!Zc&&n-Li>200&&(Li=0,zr("scrollEnd")),Ua=rd,rd=n),Vc<0){for(Kn=e;Kn-- >0;)ae[Kn]&&ae[Kn].update(0,i);Vc=1}else for(Kn=0;Kn<e;Kn++)ae[Kn]&&ae[Kn].update(0,i);Kt.isUpdating=!1}Ya=0},md=[Vg,Gg,yd,vd,Pi+Wa,Pi+Ha,Pi+Ga,Pi+Va,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Gc=md.concat([Nr,Ur,"boxSizing","max"+wo,"max"+Sd,"position",Pi,on,on+Ga,on+Ha,on+Wa,on+Va]),lS=function(t,e,n){bo(n);var i=t._gsap;if(i.spacerIsNative)bo(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},ad=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=md.length,o=e.style,a=t.style,c;r--;)c=md[r],o[c]=n[c];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[yd]=a[vd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Nr]=qc(t,Fn)+dn,o[Ur]=qc(t,rn)+dn,o[on]=a[Pi]=a[Gg]=a[Vg]="0",bo(i),a[Nr]=a["max"+wo]=n[Nr],a[Ur]=a["max"+Sd]=n[Ur],a[on]=n[on],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},cS=/([A-Z])/g,bo=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||kt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(cS,"-$1").toLowerCase())}},Oc=function(t){for(var e=Gc.length,n=t.style,i=[],r=0;r<e;r++)i.push(Gc[r],n[Gc[r]]);return i.t=t,i},hS=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Wc={left:0,top:0},Cg=function(t,e,n,i,r,o,a,c,l,h,d,f,u,p){zn(t)&&(t=t(c)),xi(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?kc("0"+t.substr(3),n):0));var _=u?u.time():0,m,g,y;if(u&&u.seek(0),isNaN(t)||(t=+t),Ba(t))u&&(t=kt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),a&&Hc(a,n,i,!0);else{zn(e)&&(e=e(c));var b=(t||"0").split(" "),v,T,E,x;y=$n(e,c)||be,v=Ts(y)||{},(!v||!v.left&&!v.top)&&Ii(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Ts(y),x?y.style.display=x:y.style.removeProperty("display")),T=kc(b[0],v[i.d]),E=kc(b[1]||"0",n),t=v[i.p]-l[i.p]-h+T+r-E,a&&Hc(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(p&&(c[p]=t||-.001,t<0&&(t=0)),o){var S=t+n,P=o._isStart;m="scroll"+i.d2,Hc(o,S,i,P&&S>20||!P&&(d?Math.max(be[m],vi[m]):o.parentNode[m])<=S+1),d&&(l=Ts(a),d&&(o.style[i.op.p]=l[i.op.p]-i.op.m-o._offset+dn))}return u&&y&&(m=Ts(y),u.seek(f),g=Ts(y),u._caScrollDist=m[i.p]-g[i.p],t=t/u._caScrollDist*f),u&&u.seek(_),u?t:Math.round(t)},uS=/(webkit|moz|length|cssText|inset)/i,Rg=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===be){t._stOrig=r.cssText,a=Ii(t);for(o in a)!+o&&!uS.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;kt.core.getCache(t).uncache=1,e.appendChild(t)}},Jg=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},Bc=function(t,e,n){var i={};i[e.p]="+="+n,kt.set(t,i)},Pg=function(t,e){var n=bs(t,e),i="_scroll"+e.p2,r=function o(a,c,l,h,d){var f=o.tween,u=c.onComplete,p={};l=l||n();var _=Jg(n,l,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-l,f&&f.kill(),c[i]=a,c.inherit=!1,c.modifiers=p,p[i]=function(){return _(l+h*f.ratio+d*f.ratio*f.ratio)},c.onUpdate=function(){ie.cache++,o.tween&&Es()},c.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=kt.to(t,c),f};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Mn(t,"wheel",n.wheelHandler),Kt.isTouch&&Mn(t,"touchmove",n.wheelHandler),r},Kt=(function(){function s(e,n){yo||s.register(kt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ud(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Fa){this.update=this.refresh=this.kill=is;return}n=bg(xi(n)||Ba(n)||n.nodeType?{trigger:n}:n,Uc);var r=n,o=r.onUpdate,a=r.toggleClass,c=r.id,l=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,y=r.onSnapComplete,b=r.once,v=r.snap,T=r.pinReparent,E=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,P=r.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Fn:rn,U=!d&&d!==0,L=$n(n.scroller||le),D=kt.core.getCache(L),I=Or(L),z=("pinType"in n?n.pinType:ws(L,"pinType")||I&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],B=U&&n.toggleActions.split(" "),J="markers"in n?n.markers:Uc.markers,W=I?0:parseFloat(Ii(L)["border"+A.p2+wo])||0,R=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(R)},bt=eS(L,I,A),ft=nS(L,I),X=0,at=0,mt=0,St=bs(L,A),ht,Nt,re,Rt,Yt,Ot,Vt,fe,ne,$,oe,De,lt,rt,Ct,gt,F,Zt,Bt,zt,ot,qt,At,Ut,C,M,V,ct,et,pt,Mt,q,tt,_t,N,Q,K,xt,dt;if(R._startClamp=R._endClamp=!1,R._dir=A,m*=45,R.scroller=L,R.scroll=x?x.time.bind(x):St,Rt=St(),er&&St.rec==null&&(St.rec=Rt),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(Ng=1,n.refreshPriority===-9999&&(Xa=R)),D.tweenScroll=D.tweenScroll||{top:Pg(L,rn),left:Pg(L,Fn)},R.tweenTo=ht=D.tweenScroll[A.p],R.scrubDuration=function(nt){tt=Ba(nt)&&nt,tt?q?q.duration(nt):q=kt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:tt,paused:!0,onComplete:function(){return g&&g(R)}}):(q&&q.progress(1).kill(),q=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(d),pt=0,c||(c=i.vars.id)),v&&((!Lr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in be.style&&kt.set(I?[be,vi]:L,{scrollBehavior:"auto"}),ie.forEach(function(nt){return zn(nt)&&nt.target===(I?Ee.scrollingElement||vi:L)&&(nt.smooth=!1)}),re=zn(v.snapTo)?v.snapTo:v.snapTo==="labels"?sS(i):v.snapTo==="labelsDirectional"?rS(i):v.directional!==!1?function(nt,wt){return Md(v.snapTo)(nt,Bn()-at<500?0:wt.direction)}:kt.utils.snap(v.snapTo),_t=v.duration||{min:.1,max:2},_t=Lr(_t)?ka(_t.min,_t.max):ka(_t,_t),N=kt.delayedCall(v.delay||tt/2||.1,function(){var nt=St(),wt=Bn()-at<500,it=ht.tween;if((wt||Math.abs(R.getVelocity())<10)&&!it&&!Zc&&X!==nt){var It=(nt-Ot)/rt,ue=i&&!U?i.totalProgress():It,te=wt?0:(ue-Mt)/(Bn()-Ua)*1e3||0,Be=kt.utils.clamp(-It,1-It,xo(te/2)*te/.185),en=It+(v.inertia===!1?0:Be),ze,Ce,Se=v,cn=Se.onStart,Re=Se.onInterrupt,Pn=Se.onComplete;if(ze=re(en,R),Ba(ze)||(ze=en),Ce=Math.max(0,Math.round(Ot+ze*rt)),nt<=Vt&&nt>=Ot&&Ce!==nt){if(it&&!it._initted&&it.data<=xo(Ce-nt))return;v.inertia===!1&&(Be=ze-It),ht(Ce,{duration:_t(xo(Math.max(xo(en-ue),xo(ze-ue))*.185/te/.05||0)),ease:v.ease||"power3",data:xo(Ce-nt),onInterrupt:function(){return N.restart(!0)&&Re&&_o(R,Re)},onComplete:function(){R.update(),X=St(),i&&!U&&(q?q.resetTo("totalProgress",ze,i._tTime/i._tDur):i.progress(ze)),pt=Mt=i&&!U?i.totalProgress():R.progress,y&&y(R),Pn&&_o(R,Pn)}},nt,Be*rt,Ce-nt-Be*rt),cn&&_o(R,cn,ht.tween)}}else R.isActive&&X!==nt&&N.restart(!0)}).pause()),c&&(dd[c]=R),f=R.trigger=$n(f||u!==!0&&u),dt=f&&f._gsap&&f._gsap.stRevert,dt&&(dt=dt(R)),u=u===!0?f:$n(u),xi(a)&&(a={targets:f,className:a}),u&&(p===!1||p===Pi||(p=!p&&u.parentNode&&u.parentNode.style&&Ii(u.parentNode).display==="flex"?!1:on),R.pin=u,Nt=kt.core.getCache(u),Nt.spacer?Ct=Nt.pinState:(E&&(E=$n(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Nt.spacerIsNative=!!E,E&&(Nt.spacerState=Oc(E))),Nt.spacer=Zt=E||Ee.createElement("div"),Zt.classList.add("pin-spacer"),c&&Zt.classList.add("pin-spacer-"+c),Nt.pinState=Ct=Oc(u)),n.force3D!==!1&&kt.set(u,{force3D:!0}),R.spacer=Zt=Nt.spacer,et=Ii(u),Ut=et[p+A.os2],zt=kt.getProperty(u),ot=kt.quickSetter(u,A.a,dn),ad(u,Zt,et),F=Oc(u)),J){De=Lr(J)?bg(J,wg):wg,$=Fc("scroller-start",c,L,A,De,0),oe=Fc("scroller-end",c,L,A,De,0,$),Bt=$["offset"+A.op.d2];var vt=$n(ws(L,"content")||L);fe=this.markerStart=Fc("start",c,vt,A,De,Bt,0,x),ne=this.markerEnd=Fc("end",c,vt,A,De,Bt,0,x),x&&(xt=kt.quickSetter([fe,ne],A.a,dn)),!z&&!(Vi.length&&ws(L,"fixedMarkers")===!0)&&(iS(I?be:L),kt.set([$,oe],{force3D:!0}),M=kt.quickSetter($,A.a,dn),ct=kt.quickSetter(oe,A.a,dn))}if(x){var ut=x.vars.onUpdate,yt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){R.update(0,0,1),ut&&ut.apply(x,yt||[])})}if(R.previous=function(){return ae[ae.indexOf(R)-1]},R.next=function(){return ae[ae.indexOf(R)+1]},R.revert=function(nt,wt){if(!wt)return R.kill(!0);var it=nt!==!1||!R.enabled,It=On;it!==R.isReverted&&(it&&(Q=Math.max(St(),R.scroll.rec||0),mt=R.progress,K=i&&i.progress()),fe&&[fe,ne,$,oe].forEach(function(ue){return ue.style.display=it?"none":"block"}),it&&(On=R,R.update(it)),u&&(!T||!R.isActive)&&(it?lS(u,Zt,Ct):ad(u,Zt,Ii(u),C)),it||R.update(it),On=It,R.isReverted=it)},R.refresh=function(nt,wt,it,It){if(!((On||!R.enabled)&&!wt)){if(u&&nt&&Li){Mn(s,"scrollEnd",Xg);return}!Qn&&j&&j(R),On=R,ht.tween&&!it&&(ht.tween.kill(),ht.tween=0),q&&q.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var ue=bt(),te=ft(),Be=x?x.duration():ss(L,A),en=rt<=.01||!rt,ze=0,Ce=It||0,Se=Lr(it)?it.end:n.end,cn=n.endTrigger||f,Re=Lr(it)?it.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),Pn=R.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,R),ui=f&&Math.max(0,ae.indexOf(R))||0,$e=ui,nn,hn,fi,no,un,Je,Ei,ma,sc,Hs,w,O,Z;for(J&&Lr(it)&&(O=kt.getProperty($,A.p),Z=kt.getProperty(oe,A.p));$e-- >0;)Je=ae[$e],Je.end||Je.refresh(0,1)||(On=R),Ei=Je.pin,Ei&&(Ei===f||Ei===u||Ei===Pn)&&!Je.isReverted&&(Hs||(Hs=[]),Hs.unshift(Je),Je.revert(!0,!0)),Je!==ae[$e]&&(ui--,$e--);for(zn(Re)&&(Re=Re(R)),Re=vg(Re,"start",R),Ot=Cg(Re,f,ue,A,St(),fe,$,R,te,W,z,Be,x,R._startClamp&&"_startClamp")||(u?-.001:0),zn(Se)&&(Se=Se(R)),xi(Se)&&!Se.indexOf("+=")&&(~Se.indexOf(" ")?Se=(xi(Re)?Re.split(" ")[0]:"")+Se:(ze=kc(Se.substr(2),ue),Se=xi(Re)?Re:(x?kt.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ot):Ot)+ze,cn=f)),Se=vg(Se,"end",R),Vt=Math.max(Ot,Cg(Se||(cn?"100% 0":Be),cn,ue,A,St()+ze,ne,oe,R,te,W,z,Be,x,R._endClamp&&"_endClamp"))||-.001,ze=0,$e=ui;$e--;)Je=ae[$e]||{},Ei=Je.pin,Ei&&Je.start-Je._pinPush<=Ot&&!x&&Je.end>0&&(nn=Je.end-(R._startClamp?Math.max(0,Je.start):Je.start),(Ei===f&&Je.start-Je._pinPush<Ot||Ei===Pn)&&isNaN(Re)&&(ze+=nn*(1-Je.progress)),Ei===u&&(Ce+=nn));if(Ot+=ze,Vt+=ze,R._startClamp&&(R._startClamp+=ze),R._endClamp&&!Qn&&(R._endClamp=Vt||-.001,Vt=Math.min(Vt,ss(L,A))),rt=Vt-Ot||(Ot-=.01)&&.001,en&&(mt=kt.utils.clamp(0,1,kt.utils.normalize(Ot,Vt,Q))),R._pinPush=Ce,fe&&ze&&(nn={},nn[A.a]="+="+ze,Pn&&(nn[A.p]="-="+St()),kt.set([fe,ne],nn)),u&&!(fd&&R.end>=ss(L,A)))nn=Ii(u),no=A===rn,fi=St(),qt=parseFloat(zt(A.a))+Ce,!Be&&Vt>1&&(w=(I?Ee.scrollingElement||vi:L).style,w={style:w,value:w["overflow"+A.a.toUpperCase()]},I&&Ii(be)["overflow"+A.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+A.a.toUpperCase()]="scroll")),ad(u,Zt,nn),F=Oc(u),hn=Ts(u,!0),ma=z&&bs(L,no?Fn:rn)(),p?(C=[p+A.os2,rt+Ce+dn],C.t=Zt,$e=p===on?qc(u,A)+rt+Ce:0,$e&&(C.push(A.d,$e+dn),Zt.style.flexBasis!=="auto"&&(Zt.style.flexBasis=$e+dn)),bo(C),Pn&&ae.forEach(function(G){G.pin===Pn&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),z&&St(Q)):($e=qc(u,A),$e&&Zt.style.flexBasis!=="auto"&&(Zt.style.flexBasis=$e+dn)),z&&(un={top:hn.top+(no?fi-Ot:ma)+dn,left:hn.left+(no?ma:fi-Ot)+dn,boxSizing:"border-box",position:"fixed"},un[Nr]=un["max"+wo]=Math.ceil(hn.width)+dn,un[Ur]=un["max"+Sd]=Math.ceil(hn.height)+dn,un[Pi]=un[Pi+Ga]=un[Pi+Ha]=un[Pi+Wa]=un[Pi+Va]="0",un[on]=nn[on],un[on+Ga]=nn[on+Ga],un[on+Ha]=nn[on+Ha],un[on+Wa]=nn[on+Wa],un[on+Va]=nn[on+Va],gt=hS(Ct,un,T),Qn&&St(0)),i?(sc=i._initted,id(1),i.render(i.duration(),!0,!0),At=zt(A.a)-qt+rt+Ce,V=Math.abs(rt-At)>1,z&&V&&gt.splice(gt.length-2,2),i.render(0,!0,!0),sc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),id(0)):At=rt,w&&(w.value?w.style["overflow"+A.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+A.a));else if(f&&St()&&!x)for(hn=f.parentNode;hn&&hn!==be;)hn._pinOffset&&(Ot-=hn._pinOffset,Vt-=hn._pinOffset),hn=hn.parentNode;Hs&&Hs.forEach(function(G){return G.revert(!1,!0)}),R.start=Ot,R.end=Vt,Rt=Yt=Qn?Q:St(),!x&&!Qn&&!er&&(Rt<Q&&St(Q),R.scroll.rec=0),R.revert(!1,!0),at=Bn(),N&&(X=-1,N.restart(!0)),On=0,i&&U&&(i._initted||K)&&i.progress()!==K&&i.progress(K||0,!0).render(i.time(),!0,!0),(en||mt!==R.progress||x||_||i&&!i._initted)&&(i&&!U&&(i._initted||mt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ot<-.001&&!mt?kt.utils.normalize(Ot,Vt,0):mt,!0),R.progress=en||(Rt-Ot)/rt===mt?0:mt),u&&p&&(Zt._pinOffset=Math.round(R.progress*At)),q&&q.invalidate(),isNaN(O)||(O-=kt.getProperty($,A.p),Z-=kt.getProperty(oe,A.p),Bc($,A,O),Bc(fe,A,O-(It||0)),Bc(oe,A,Z),Bc(ne,A,Z-(It||0))),en&&!Qn&&R.update(),h&&!Qn&&!lt&&(lt=!0,h(R),lt=!1)}},R.getVelocity=function(){return(St()-Yt)/(Bn()-Ua)*1e3||0},R.endAnimation=function(){Na(R.callbackAnimation),i&&(q?q.progress(1):i.paused()?U||Na(i,R.direction<0,1):Na(i,i.reversed()))},R.labelToScroll=function(nt){return i&&i.labels&&(Ot||R.refresh()||Ot)+i.labels[nt]/i.duration()*rt||0},R.getTrailing=function(nt){var wt=ae.indexOf(R),it=R.direction>0?ae.slice(0,wt).reverse():ae.slice(wt+1);return(xi(nt)?it.filter(function(It){return It.vars.preventOverlaps===nt}):it).filter(function(It){return R.direction>0?It.end<=Ot:It.start>=Vt})},R.update=function(nt,wt,it){if(!(x&&!it&&!nt)){var It=Qn===!0?Q:R.scroll(),ue=nt?0:(It-Ot)/rt,te=ue<0?0:ue>1?1:ue||0,Be=R.progress,en,ze,Ce,Se,cn,Re,Pn,ui;if(wt&&(Yt=Rt,Rt=x?St():It,v&&(Mt=pt,pt=i&&!U?i.totalProgress():te)),m&&u&&!On&&!Ic&&Li&&(!te&&Ot<It+(It-Yt)/(Bn()-Ua)*m?te=1e-4:te===1&&Vt>It+(It-Yt)/(Bn()-Ua)*m&&(te=.9999)),te!==Be&&R.enabled){if(en=R.isActive=!!te&&te<1,ze=!!Be&&Be<1,Re=en!==ze,cn=Re||!!te!=!!Be,R.direction=te>Be?1:-1,R.progress=te,cn&&!On&&(Ce=te&&!Be?0:te===1?1:Be===1?2:3,U&&(Se=!Re&&B[Ce+1]!=="none"&&B[Ce+1]||B[Ce],ui=i&&(Se==="complete"||Se==="reset"||Se in i))),P&&(Re||ui)&&(ui||d||!i)&&(zn(P)?P(R):R.getTrailing(P).forEach(function(fi){return fi.endAnimation()})),U||(q&&!On&&!Ic?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",te,i._tTime/i._tDur):(q.vars.totalProgress=te,q.invalidate().restart())):i&&i.totalProgress(te,!!(On&&(at||nt)))),u){if(nt&&p&&(Zt.style[p+A.os2]=Ut),!z)ot(Oa(qt+At*te));else if(cn){if(Pn=!nt&&te>Be&&Vt+1>It&&It+1>=ss(L,A),T)if(!nt&&(en||Pn)){var $e=Ts(u,!0),nn=It-Ot;Rg(u,be,$e.top+(A===rn?nn:0)+dn,$e.left+(A===rn?0:nn)+dn)}else Rg(u,Zt);bo(en||Pn?gt:F),V&&te<1&&en||ot(qt+(te===1&&!Pn?At:0))}}v&&!ht.tween&&!On&&!Ic&&N.restart(!0),a&&(Re||b&&te&&(te<1||!sd))&&qa(a.targets).forEach(function(fi){return fi.classList[en||b?"add":"remove"](a.className)}),o&&!U&&!nt&&o(R),cn&&!On?(U&&(ui&&(Se==="complete"?i.pause().totalProgress(1):Se==="reset"?i.restart(!0).pause():Se==="restart"?i.restart(!0):i[Se]()),o&&o(R)),(Re||!sd)&&(l&&Re&&_o(R,l),H[Ce]&&_o(R,H[Ce]),b&&(te===1?R.kill(!1,1):H[Ce]=0),Re||(Ce=te===1?1:3,H[Ce]&&_o(R,H[Ce]))),S&&!en&&Math.abs(R.getVelocity())>(Ba(S)?S:2500)&&(Na(R.callbackAnimation),q?q.progress(1):Na(i,Se==="reverse"?1:!te,1))):U&&o&&!On&&o(R)}if(ct){var hn=x?It/x.duration()*(x._caScrollDist||0):It;M(hn+($._isFlipped?1:0)),ct(hn)}xt&&xt(-It/x.duration()*(x._caScrollDist||0))}},R.enable=function(nt,wt){R.enabled||(R.enabled=!0,Mn(L,"resize",za),I||Mn(L,"scroll",vo),j&&Mn(s,"refreshInit",j),nt!==!1&&(R.progress=mt=0,Rt=Yt=X=St()),wt!==!1&&R.refresh())},R.getTween=function(nt){return nt&&ht?ht.tween:q},R.setPositions=function(nt,wt,it,It){if(x){var ue=x.scrollTrigger,te=x.duration(),Be=ue.end-ue.start;nt=ue.start+Be*nt/te,wt=ue.start+Be*wt/te}R.refresh(!1,!1,{start:yg(nt,it&&!!R._startClamp),end:yg(wt,it&&!!R._endClamp)},It),R.update()},R.adjustPinSpacing=function(nt){if(C&&nt){var wt=C.indexOf(A.d)+1;C[wt]=parseFloat(C[wt])+nt+dn,C[1]=parseFloat(C[1])+nt+dn,bo(C)}},R.disable=function(nt,wt){if(nt!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,wt||q&&q.pause(),Q=0,Nt&&(Nt.uncache=1),j&&Sn(s,"refreshInit",j),N&&(N.pause(),ht.tween&&ht.tween.kill()&&(ht.tween=0)),!I)){for(var it=ae.length;it--;)if(ae[it].scroller===L&&ae[it]!==R)return;Sn(L,"resize",za),I||Sn(L,"scroll",vo)}},R.kill=function(nt,wt){R.disable(nt,wt),q&&!wt&&q.kill(),c&&delete dd[c];var it=ae.indexOf(R);it>=0&&ae.splice(it,1),it===Kn&&Vc>0&&Kn--,it=0,ae.forEach(function(It){return It.scroller===R.scroller&&(it=1)}),it||Qn||er||(R.scroll.rec=0),i&&(i.scrollTrigger=null,nt&&i.revert({kill:!1}),wt||i.kill()),fe&&[fe,ne,$,oe].forEach(function(It){return It.parentNode&&It.parentNode.removeChild(It)}),Xa===R&&(Xa=0),u&&(Nt&&(Nt.uncache=1),it=0,ae.forEach(function(It){return It.pin===u&&it++}),it||(Nt.spacer=0)),n.onKill&&n.onKill(R)},ae.push(R),R.enable(!1,!1),dt&&dt(R),i&&i.add&&!rt){var st=R.update;R.update=function(){R.update=st,ie.cache++,Ot||Vt||R.refresh()},kt.delayedCall(.01,R.update),rt=.01,Ot=Vt=0}else R.refresh();u&&aS()},s.register=function(n){return yo||(kt=n||zg(),Bg()&&window.document&&s.enable(),yo=Fa),yo},s.defaults=function(n){if(n)for(var i in n)Uc[i]=n[i];return Uc},s.disable=function(n,i){Fa=0,ae.forEach(function(o){return o[i?"kill":"disable"](n)}),Sn(le,"wheel",vo),Sn(Ee,"scroll",vo),clearInterval(Pc),Sn(Ee,"touchcancel",is),Sn(be,"touchstart",is),Dc(Sn,Ee,"pointerdown,touchstart,mousedown",Sg),Dc(Sn,Ee,"pointerup,touchend,mouseup",Mg),Xc.kill(),Lc(Sn);for(var r=0;r<ie.length;r+=3)Nc(Sn,ie[r],ie[r+1]),Nc(Sn,ie[r],ie[r+2])},s.enable=function(){if(le=window,Ee=document,vi=Ee.documentElement,be=Ee.body,kt){if(qa=kt.utils.toArray,ka=kt.utils.clamp,ud=kt.core.context||is,id=kt.core.suppressOverwrites||is,_d=le.history.scrollRestoration||"auto",pd=le.pageYOffset||0,kt.core.globals("ScrollTrigger",s),be){Fa=1,Mo=document.createElement("div"),Mo.style.height="100vh",Mo.style.position="absolute",$g(),tS(),je.register(kt),s.isTouch=je.isTouch,tr=je.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),hd=je.isTouch===1,Mn(le,"wheel",vo),gd=[le,Ee,vi,be],kt.matchMedia?(s.matchMedia=function(h){var d=kt.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},kt.addEventListener("matchMediaInit",function(){Yg(),bd()}),kt.addEventListener("matchMediaRevert",function(){return qg()}),kt.addEventListener("matchMedia",function(){Dr(0,1),zr("matchMedia")}),kt.matchMedia().add("(orientation: portrait)",function(){return od(),od})):console.warn("Requires GSAP 3.11.0 or later"),od(),Mn(Ee,"scroll",vo);var n=be.hasAttribute("style"),i=be.style,r=i.borderTopStyle,o=kt.core.Animation.prototype,a,c;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ts(be),rn.m=Math.round(a.top+rn.sc())||0,Fn.m=Math.round(a.left+Fn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(be.setAttribute("style",""),be.removeAttribute("style")),Pc=setInterval(Tg,250),kt.delayedCall(.5,function(){return Ic=0}),Mn(Ee,"touchcancel",is),Mn(be,"touchstart",is),Dc(Mn,Ee,"pointerdown,touchstart,mousedown",Sg),Dc(Mn,Ee,"pointerup,touchend,mouseup",Mg),cd=kt.utils.checkPrefix("transform"),Gc.push(cd),yo=Bn(),Xc=kt.delayedCall(.2,Dr).pause(),So=[Ee,"visibilitychange",function(){var h=le.innerWidth,d=le.innerHeight;Ee.hidden?(_g=h,xg=d):(_g!==h||xg!==d)&&za()},Ee,"DOMContentLoaded",Dr,le,"load",Dr,le,"resize",za],Lc(Mn),ae.forEach(function(h){return h.enable(0,1)}),c=0;c<ie.length;c+=3)Nc(Sn,ie[c],ie[c+1]),Nc(Sn,ie[c],ie[c+2])}else if(Ee){var l=function h(){s.enable(),Ee.removeEventListener("DOMContentLoaded",h)};Ee.addEventListener("DOMContentLoaded",l)}}},s.config=function(n){"limitCallbacks"in n&&(sd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Pc)||(Pc=i)&&setInterval(Tg,i),"ignoreMobileResize"in n&&(hd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Lc(Sn)||Lc(Mn,n.autoRefreshEvents||"none"),Ug=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=$n(n),o=ie.indexOf(r),a=Or(r);~o&&ie.splice(o,a?6:2),i&&(a?Vi.unshift(le,i,be,i,vi,i):Vi.unshift(r,i))},s.clearMatchMedia=function(n){ae.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(xi(n)?$n(n):n).getBoundingClientRect(),a=o[r?Nr:Ur]*i||0;return r?o.right-a>0&&o.left+a<le.innerWidth:o.bottom-a>0&&o.top+a<le.innerHeight},s.positionInViewport=function(n,i,r){xi(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[r?Nr:Ur],c=i==null?a/2:i in Yc?Yc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+c)/le.innerWidth:(o.top+c)/le.innerHeight},s.killAll=function(n){if(ae.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Br.killAll||[];Br={},i.forEach(function(r){return r()})}},s})();Kt.version="3.15.1";Kt.saveStyles=function(s){return s?qa(s).forEach(function(t){if(t&&t.style){var e=_i.indexOf(t);e>=0&&_i.splice(e,5),_i.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),kt.core.getCache(t),ud())}}):_i};Kt.revert=function(s,t){return bd(!s,t)};Kt.create=function(s,t){return new Kt(s,t)};Kt.refresh=function(s){return s?za(!0):(yo||Kt.register())&&Dr(!0)};Kt.update=function(s){return++ie.cache&&Es(s===!0?2:0)};Kt.clearScrollMemory=Zg;Kt.maxScroll=function(s,t){return ss(s,t?Fn:rn)};Kt.getScrollFunc=function(s,t){return bs($n(s),t?Fn:rn)};Kt.getById=function(s){return dd[s]};Kt.getAll=function(){return ae.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Kt.isScrolling=function(){return!!Li};Kt.snapDirectional=Md;Kt.addEventListener=function(s,t){var e=Br[s]||(Br[s]=[]);~e.indexOf(t)||e.push(t)};Kt.removeEventListener=function(s,t){var e=Br[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Kt.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(l,h){var d=[],f=[],u=kt.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(p){d.length||u.restart(!0),d.push(p.trigger),f.push(p),r<=d.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&zn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return zn(r)&&(r=r(),Mn(Kt,"refresh",function(){return r=t.batchMax()})),qa(s).forEach(function(c){var l={};for(a in n)l[a]=n[a];l.trigger=c,e.push(Kt.create(l))}),e};Ig=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},ld=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(je.isTouch?" pinch-zoom":""):"none",t===vi&&s(be,e)},zc={auto:1,scroll:1},fS=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||kt.core.getCache(r),a=Bn(),c;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==be&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(zc[(c=Ii(r)).overflowY]||zc[c.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Or(r)&&(zc[(c=Ii(r)).overflowY]||zc[c.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Kg=function(t,e,n,i){return je.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&fS,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Mn(Ee,je.eventTypes[0],Dg,!1,!0)},onDisable:function(){return Sn(Ee,je.eventTypes[0],Dg,!0)}})},dS=/(input|label|select|textarea)/i,Dg=function(t){var e=dS.test(t.target.tagName);(e||Lg)&&(t._gsapAllow=!0,Lg=e)},pS=function(t){Lr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,c,l=$n(t.target)||vi,h=kt.core.globals().ScrollSmoother,d=h&&h.get(),f=tr&&(t.content&&$n(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=bs(l,rn),p=bs(l,Fn),_=1,m=(je.isTouch&&le.visualViewport?le.visualViewport.scale*le.visualViewport.width:le.outerWidth)/le.innerWidth,g=0,y=zn(i)?function(){return i(a)}:function(){return i||2.8},b,v,T=Kg(l,t.type,!0,r),E=function(){return v=!1},x=is,S=is,P=function(){c=ss(l,rn),S=ka(tr?1:0,c),n&&(x=ka(0,ss(l,Fn))),b=Fr},A=function(){f._gsap.y=Oa(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},U=function(){if(v){requestAnimationFrame(E);var J=Oa(a.deltaY/2),W=S(u.v-J);if(f&&W!==u.v+u.offset){u.offset=W-u.v;var R=Oa((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",f._gsap.y=R+"px",u.cacheID=ie.cache,Es()}return!0}u.offset&&A(),v=!0},L,D,I,z,H=function(){P(),L.isActive()&&L.vars.scrollY>c&&(u()>c?L.progress(1)&&u(c):L.resetTo("scrollY",c))};return f&&kt.set(f,{y:"+=0"}),t.ignoreCheck=function(B){return tr&&B.type==="touchmove"&&U(B)||_>1.05&&B.type!=="touchstart"||a.isGesturing||B.touches&&B.touches.length>1},t.onPress=function(){v=!1;var B=_;_=Oa((le.visualViewport&&le.visualViewport.scale||1)/m),L.pause(),B!==_&&ld(l,_>1.01?!0:n?!1:"x"),D=p(),I=u(),P(),b=Fr},t.onRelease=t.onGestureStart=function(B,J){if(u.offset&&A(),!J)z.restart(!0);else{ie.cache++;var W=y(),R,j;n&&(R=p(),j=R+W*.05*-B.velocityX/.227,W*=Ig(p,R,j,ss(l,Fn)),L.vars.scrollX=x(j)),R=u(),j=R+W*.05*-B.velocityY/.227,W*=Ig(u,R,j,ss(l,rn)),L.vars.scrollY=S(j),L.invalidate().duration(W).play(.01),(tr&&L.vars.scrollY>=c||R>=c-1)&&kt.to({},{onUpdate:H,duration:W})}o&&o(B)},t.onWheel=function(){L._ts&&L.pause(),Bn()-g>1e3&&(b=0,g=Bn())},t.onChange=function(B,J,W,R,j){if(Fr!==b&&P(),J&&n&&p(x(R[2]===J?D+(B.startX-B.x):p()+J-R[1])),W){u.offset&&A();var bt=j[2]===W,ft=bt?I+B.startY-B.y:u()+W-j[1],X=S(ft);bt&&ft!==X&&(I+=X-ft),u(X)}(W||J)&&Es()},t.onEnable=function(){ld(l,n?!1:"x"),Kt.addEventListener("refresh",H),Mn(le,"resize",H),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),T.enable()},t.onDisable=function(){ld(l,!0),Sn(le,"resize",H),Kt.removeEventListener("refresh",H),T.kill()},t.lockAxis=t.lockAxis!==!1,a=new je(t),a.iOS=tr,tr&&!u()&&u(1),tr&&kt.ticker.add(is),z=a._dc,L=kt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Jg(u,u(),function(){return L.pause()})},onUpdate:Es,onComplete:z.vars.onComplete}),a};Kt.sort=function(s){if(zn(s))return ae.sort(s);var t=le.pageYOffset||0;return Kt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+le.innerHeight}),ae.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Kt.observe=function(s){return new je(s)};Kt.normalizeScroll=function(s){if(typeof s>"u")return Jn;if(s===!0&&Jn)return Jn.enable();if(s===!1){Jn&&Jn.kill(),Jn=s;return}var t=s instanceof je?s:pS(s);return Jn&&Jn.target===t.target&&Jn.kill(),Or(t.target)&&(Jn=t),t};Kt.core={_getVelocityProp:Rc,_inputObserver:Kg,_scrollers:ie,_proxies:Vi,bridge:{ss:function(){Li||zr("scrollStart"),Li=Bn()},ref:function(){return On}}};zg()&&kt.registerPlugin(Kt)});function n0(s,t,e){return Math.max(s,Math.min(t,e))}function mS(s,t,e){return(1-e)*s+e*t}function gS(s,t,e,n){return mS(s,t,1-Math.exp(-e*n))}function _S(s,t){return(s%t+t)%t}function yS(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}function t0(s,t){return s===1?MS:s===2?t:1}var jg,xS,vS,SS,i0,MS,nr,bS,e0,Za,s0,o0=Me(()=>{jg="1.3.30";xS=.05,vS=class{constructor(){Ft(this,"isRunning",!1);Ft(this,"value",0);Ft(this,"from",0);Ft(this,"to",0);Ft(this,"currentTime",0);Ft(this,"lerp");Ft(this,"duration");Ft(this,"easing");Ft(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=n0(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=gS(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<xS&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};SS=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Ft(this,"wrapper");Ft(this,"content");Ft(this,"width",0);Ft(this,"height",0);Ft(this,"scrollHeight",0);Ft(this,"scrollWidth",0);Ft(this,"debouncedResize");Ft(this,"wrapperResizeObserver");Ft(this,"contentResizeObserver");Ft(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ft(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ft(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=yS(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},i0=class{constructor(){Ft(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},MS=100/6,nr={passive:!1};bS=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Ft(this,"element");Ft(this,"options");Ft(this,"touchStart",{x:0,y:0});Ft(this,"lastDelta",{x:0,y:0});Ft(this,"window",{width:0,height:0});Ft(this,"emitter",new i0);Ft(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Ft(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Ft(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Ft(this,"onWheel",s=>{let{deltaX:t,deltaY:e,deltaMode:n}=s,i=t0(n,this.window.width),r=t0(n,this.window.height);t*=i,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:s})});Ft(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,nr),this.element.addEventListener("touchstart",this.onTouchStart,nr),this.element.addEventListener("touchmove",this.onTouchMove,nr),this.element.addEventListener("touchend",this.onTouchEnd,nr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,nr),this.element.removeEventListener("touchstart",this.onTouchStart,nr),this.element.removeEventListener("touchmove",this.onTouchMove,nr),this.element.removeEventListener("touchend",this.onTouchEnd,nr)}},e0=s=>Math.min(1,1.001-2**(-10*s)),Za=new WeakMap,s0=class r0{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:c,easing:l,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:g,virtualScroll:y,overscroll:b=!0,autoRaf:v=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:S=!1,naiveDimensions:P=S,stopInertiaOnNavigate:A=!1,respectReducedMotion:U=!0}={}){Ft(this,"_isScrolling",!1);Ft(this,"_isStopped",!1);Ft(this,"_isLocked",!1);Ft(this,"_isManuallyLocked",!1);Ft(this,"_preventNextNativeScrollEvent",!1);Ft(this,"_resetVelocityTimeout",null);Ft(this,"_rafId",null);Ft(this,"_isDraggingSelection",!1);Ft(this,"nestedInstances",new Set);Ft(this,"_nestedSweepFrame",0);Ft(this,"_adopter",null);Ft(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ft(this,"isTouching");Ft(this,"isIos");Ft(this,"time",0);Ft(this,"userData",{});Ft(this,"lastVelocity",0);Ft(this,"velocity",0);Ft(this,"direction",0);Ft(this,"options");Ft(this,"targetScroll");Ft(this,"animatedScroll");Ft(this,"animate",new vS);Ft(this,"emitter",new i0);Ft(this,"dimensions");Ft(this,"virtualScroll");Ft(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Ft(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ft(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Ft(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Ft(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Ft(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let c=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,l=this.options.allowNestedScroll==="smooth";if(a||c&&!l)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=i.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=v=>typeof f=="function"&&f?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||r&&v.hasAttribute?.("data-lenis-prevent-touch")||o&&v.hasAttribute?.("data-lenis-prevent-wheel"),p=d.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:e,deltaY:n})));if(p){l&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(c)return;let _=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!_&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!m){i.cancelable&&i.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=r&&this.options.syncTouch,b=r&&i.type==="touchend";b&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ft(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ft(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=jg,window.lenis||(window.lenis={}),window.lenis.version=jg,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof c=="number"&&typeof l!="function"?l=e0:typeof l=="function"&&typeof c!="number"&&(c=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:c,easing:l,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:p,wheelMultiplier:_,autoResize:m,prevent:g,virtualScroll:y,overscroll:b,autoRaf:v,anchors:T,autoToggle:E,allowNestedScroll:x,naiveDimensions:P,stopInertiaOnNavigate:A,respectReducedMotion:U},this.dimensions=new SS(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new bS(n,{touchMultiplier:p,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Za.set(this.rootElement,this)}static get(t){return Za.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Za.get(this.rootElement)===this&&Za.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,c=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,l=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return c||l}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:c=r?this.options.easing:void 0,onStart:l,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=t,p=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let _=null;if(typeof u=="string"?(_=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),_||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(_=u),_){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?T.left:T.top}let m=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),b=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(b.scrollPaddingLeft):Number.parseFloat(b.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=u-this.animatedScroll;_>this.limit/2?u-=this.limit:_<-this.limit/2&&(u+=this.limit)}}else u=n0(0,u,this.limit);if(u===this.targetScroll){l?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof c!="function"?c=e0:typeof c=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Za.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,c=new r0({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(c),e.event.type.includes("touch")&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,c,l,h,d,f,u,p,_;if(i-(r.time??0)>2e3){r.time=Date.now();let x=window.getComputedStyle(t);if(r.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),d=["auto"].includes(x.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,p=t.clientWidth,_=t.clientHeight,c=f>p,l=u>_,r.isScrollableX=c,r.isScrollableY=l,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=p,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else c=r.isScrollableX,l=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,p=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&c||a&&l))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,y,b,v,T,E;if(m==="horizontal")g=Math.round(t.scrollLeft),y=f-p,b=e,v=o,T=c,E=h;else if(m==="vertical")g=Math.round(t.scrollTop),y=u-_,b=n,v=a,T=l,E=d;else return!1;return!E&&(g>=y||g<=0)?!0:(b>0?g<y:g>0)&&v&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?_S(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}}});function a0(s){if(!s?.isMeshStandardMaterial||s.transparent||s.flatShading||s.transmission>0||s.wireframe||s.userData.fineSurface||Object.hasOwn(s,"onBeforeCompile")||Object.hasOwn(s,"customProgramCacheKey"))return;s.userData.fineSurface=!0;let t=(s.metalness>.57,"satin"),e=!1;s.customProgramCacheKey=()=>t+"14.0",s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSurfacePoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurfacePoint=`+(e?"vec3(uv*1.35,.17)":"position")+";");let i=t==="satin"?`float polish=.43*field+.36*detail+.21*band*sin(2.6*(pMat.y+pMat.z)+field);
   roughnessFactor=clamp(roughnessFactor+.038*polish,.035,1.);
   diffuseColor.rgb*=1.+.037*polish;`:"diffuseColor.rgb*=1.+pulp*0.061;roughnessFactor=clamp(roughnessFactor+.048*pulp,.035,1.);";n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+wS).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{`+TS+i+`}
`)}}function ES(s){return s.traverse(t=>{!t.isMesh||t.isSkinnedMesh||(Array.isArray(t.material)?t.material.forEach(a0):a0(t.material))}),s}function l0(s){let t=s.onBeforeRender;return s.onBeforeRender=function(...e){s.onBeforeRender=t,ES(s),t.apply(this,e)},s}var wS,TS,c0=Me(()=>{wS=`
varying vec3 vSurfacePoint;
float gritHash(vec3 v){
 v = fract(v * vec3(.1031,.1030,.0973));
 v += dot(v,v.yzx + 33.33);
 return fract((v.x+v.y)*v.z);
}
float grain(vec3 p){
 vec3 l=floor(p),u=fract(p);
 u=u*u*(3.-2.*u);
 vec3 a=vec3(1.,0.,0.);
 vec4 front=vec4(gritHash(l),gritHash(l+a),gritHash(l+a.yxz),gritHash(l+a+a.yxz));
 l.z+=1.;
 vec4 back=vec4(gritHash(l),gritHash(l+a),gritHash(l+a.yxz),gritHash(l+a+a.yxz));
 vec4 c=mix(front,back,u.z);
 return 2.*mix(mix(c.x,c.y,u.x),mix(c.z,c.w,u.x),u.y)-1.;
}`,TS=`
vec3 pMat=vSurfacePoint * 14.0;
float footprint=length(fwidth(pMat));
float band=1.-smoothstep(.29,.91,footprint);
float soft=1.-smoothstep(.71,2.1,footprint);
float field=grain(pMat*.32)*soft;
float detail=grain(pMat)*band;
float pulp=.56*detail+.44*field;
`});function AS(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function CS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function w_(){let s=hl("canvas");return s.style.display="block",s}function vp(...s){let t="THREE."+s.shift();Vo?Vo("log",t,...s):console.log(t,...s)}function T_(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=T_(s);let t="THREE."+s.shift();if(Vo)Vo("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=T_(s);let t="THREE."+s.shift();if(Vo)Vo("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function nl(...s){let t=s.join(" ");t in h0||(h0[t]=!0,$t(...s))}function E_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ra(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function yp(s,t){return(s%t+t)%t}function RS(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function PS(s,t,e){return s!==t?(e-s)/(t-s):0}function sl(s,t,e){return(1-e)*s+e*t}function IS(s,t,e,n){return sl(s,t,1-Math.exp(-e*n))}function LS(s,t=1){return t-Math.abs(yp(s,t*2)-t)}function DS(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function NS(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function US(s,t){return s+Math.floor(Math.random()*(t-s+1))}function FS(s,t){return s+Math.random()*(t-s)}function OS(s){return s*(.5-Math.random())}function BS(s){s!==void 0&&(u0=s);let t=u0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zS(s){return s*il}function kS(s){return s*Go}function HS(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function VS(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function GS(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*u,a*h,a*l);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mp(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function C_(s,t){if(t.constructor===Float32Array)return s;let e=Mp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function R_(s,t){if(t.constructor===Float32Array)return s;let e=Mp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function WS(){let s={enabled:!0,workingColorSpace:ll,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(i.r=zo(i.r),i.g=zo(i.g),i.b=zo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bs?cl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ll]:{primaries:t,whitePoint:n,transfer:cl,toXYZ:d0,fromXYZ:p0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:d0,fromXYZ:p0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),s}function Ls(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ed(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}function Rd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Od(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hr.fromArray(s,r);let a=i.x*Math.abs(Hr.x)+i.y*Math.abs(Hr.y)+i.z*Math.abs(Hr.z),c=t.dot(Hr),l=e.dot(Hr),h=n.dot(Hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function oM(s,t,e,n,i,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===mr,a),c===null)return null;ch.copy(a),ch.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ch);return l<e.near||l>e.far?null:{distance:l,point:ch.clone(),object:s}}function hh(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,rh),s.getVertexPosition(c,oh),s.getVertexPosition(l,ah);let h=oM(s,t,e,n,rh,oh,ah,T0);if(h){let d=new k;lr.getBarycoord(T0,rh,oh,ah,d),i&&(h.uv=lr.getInterpolatedAttribute(i,a,c,l,d,new Dt)),r&&(h.uv1=lr.getInterpolatedAttribute(r,a,c,l,d,new Dt)),o&&(h.normal=lr.getInterpolatedAttribute(o,a,c,l,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};lr.getNormal(rh,oh,ah,f.normal),h.face=f,h.barycoord=d}return h}function ph(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Oh.fromBufferAttribute(a,i),Bh.fromBufferAttribute(a,r),e.distanceSqToSegment(Oh,Bh,Gd,P0)>n)return;Gd.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Gd);if(!(l<t.near||l>t.far))return{distance:l,point:P0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function N0(s,t,e,n,i,r,o){let a=Qd.distanceSqToPoint(s);if(a<e){let c=new k;Qd.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function bp(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}function O0(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function cM(s,t){let e=1-s;return e*e*t}function hM(s,t){return 2*(1-s)*s*t}function uM(s,t){return s*s*t}function rl(s,t,e,n){return cM(s,t)+hM(s,e)+uM(s,n)}function fM(s,t){let e=1-s;return e*e*e*t}function dM(s,t){let e=1-s;return 3*e*e*s*t}function pM(s,t){return 3*(1-s)*s*s*t}function mM(s,t){return s*s*s*t}function ol(s,t,e,n,i){return fM(s,t)+dM(s,e)+pM(s,n)+mM(s,i)}function Kr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(B0(i))i.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(B0(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Gn(s){let t={};for(let e=0;e<s.length;e++){let n=Kr(s[e]);for(let i in n)t[i]=n[i]}return t}function B0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _M(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}function Fo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _h(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function I_(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function yM(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function SM(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=I_(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=yM(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function z0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function k0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}function MM(){this._document.hidden===!1&&this.reset()}function Ap(s,t,e,n){let i=IM(n);switch(e){case dp:return s*t;case mu:return s*t/i.components*i.byteLength;case gu:return s*t/i.components*i.byteLength;case gr:return s*t*2/i.components*i.byteLength;case _u:return s*t*2/i.components*i.byteLength;case pp:return s*t*3/i.components*i.byteLength;case Ki:return s*t*4/i.components*i.byteLength;case xu:return s*t*4/i.components*i.byteLength;case Vl:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wl:case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yu:case Mu:return Math.max(s,16)*Math.max(t,8)/4;case vu:case Su:return Math.max(s,8)*Math.max(t,8)/2;case bu:case wu:case Eu:case Au:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tu:case ql:case Cu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ru:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zu:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vu:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Gu:case Wu:case Xu:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qu:case Yu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yl:case Zu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function IM(s){switch(s){case hi:case cp:return{byteLength:1,components:1};case sa:case hp:case Rn:return{byteLength:2,components:1};case du:case pu:return{byteLength:2,components:4};case Ji:case fu:case Oi:return{byteLength:4,components:1};case up:case fp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var X0,ip,q0,Nl,Y0,ea,mr,mn,bi,Us,na,$i,sp,rp,Z0,Yr,$0,J0,K0,Q0,j0,t_,e_,n_,op,ap,i_,s_,r_,o_,a_,l_,c_,h_,u_,Mh,bh,wh,ko,Th,Eh,Ah,Ch,lu,f_,d_,ds,Ul,Fl,Ol,Zr,Bl,zl,kl,lp,$r,ia,cu,hu,Rh,os,Ph,wn,p_,Hl,ti,uu,Fs,hi,cp,hp,sa,fu,Ji,Oi,Rn,du,pu,Jr,up,fp,dp,pp,Ki,Ds,Os,mu,gu,gr,_u,xu,Vl,Gl,Wl,Xl,vu,yu,Su,Mu,bu,wu,Tu,Eu,Au,ql,Cu,Ru,Pu,Iu,Lu,Du,Nu,Uu,Fu,Ou,Bu,zu,ku,Hu,Vu,Gu,Wu,Xu,qu,Yu,Yl,Zu,al,Ih,yh,Zd,$d,Jd,Kd,m_,Zl,g_,Bs,jn,ll,cl,_e,Sh,__,x_,v_,y_,mp,S_,M_,gp,_p,b_,xp,Ni,Ho,h0,Vo,A_,as,kn,u0,il,Go,Bi,Cp,Dt,ls,Rp,k,wd,f0,Pp,jt,Td,d0,p0,ce,To,Lh,XS,Wo,qS,Ad,ci,Ip,He,Dh,pn,ul,Nh,au,we,Eo,Gi,YS,ZS,ir,$c,yi,m0,g0,cs,fl,$S,_0,Ao,As,Jc,$a,JS,KS,x0,v0,y0,S0,QS,Co,Cd,ln,Ui,jS,Xo,P_,sr,Kc,Jt,Hn,dl,Wr,Wi,Cs,Pd,Rs,Ro,Po,M0,Id,Ld,Dd,Nd,Ud,Fd,lr,hs,Ps,Xi,Qc,Io,Lo,Do,rr,or,kr,Ja,jc,th,Hr,an,eh,tM,Ye,pl,ml,Te,eM,Ka,Bd,us,nM,Di,zd,No,Si,Qa,bn,Ze,kd,iM,sM,qi,rM,Yi,Is,Hd,nh,ih,qo,Yo,b0,Vr,sh,w0,rh,oh,ah,Vd,lh,T0,ch,ye,gl,Zo,Uo,E0,uh,A0,aM,ja,tl,_l,Gr,lM,fh,cr,C0,Uh,Fh,Oh,Bh,R0,el,dh,Gd,P0,zh,I0,L0,xl,kh,D0,Qd,mh,gh,$o,vl,Ns,yl,Sl,Zi,Jo,Ml,Fi,bl,Hh,U0,F0,Wd,Xd,qd,hr,Vh,Gh,Wh,Xh,qh,wl,Yh,gM,ur,Tl,Ko,El,zs,xM,vM,Le,Qo,fs,Al,Zh,$h,fr,Jh,Kh,Qh,jh,Mi,dr,tu,eu,nu,Cl,pr,iu,su,L_,ru,jo,Rl,Yd,H0,V0,Pl,xh,vh,rs,Il,ar,G0,W0,Vn,jd,Xr,qr,tp,Ll,Oo,Bo,ta,ou,Dl,Tp,bM,Ep,wM,TM,EM,AM,CM,RM,PM,ep,Ue,yA,Lp,np,Dp=Me(()=>{X0=0,ip=1,q0=2,Nl=1,Y0=2,ea=3,mr=0,mn=1,bi=2,Us=0,na=1,$i=2,sp=3,rp=4,Z0=5,Yr=100,$0=101,J0=102,K0=103,Q0=104,j0=200,t_=201,e_=202,n_=203,op=204,ap=205,i_=206,s_=207,r_=208,o_=209,a_=210,l_=211,c_=212,h_=213,u_=214,Mh=0,bh=1,wh=2,ko=3,Th=4,Eh=5,Ah=6,Ch=7,lu=0,f_=1,d_=2,ds=0,Ul=1,Fl=2,Ol=3,Zr=4,Bl=5,zl=6,kl=7,lp=300,$r=301,ia=302,cu=303,hu=304,Rh=1e3,os=1001,Ph=1002,wn=1003,p_=1004,Hl=1005,ti=1006,uu=1007,Fs=1008,hi=1009,cp=1010,hp=1011,sa=1012,fu=1013,Ji=1014,Oi=1015,Rn=1016,du=1017,pu=1018,Jr=1020,up=35902,fp=35899,dp=1021,pp=1022,Ki=1023,Ds=1026,Os=1027,mu=1028,gu=1029,gr=1030,_u=1031,xu=1033,Vl=33776,Gl=33777,Wl=33778,Xl=33779,vu=35840,yu=35841,Su=35842,Mu=35843,bu=36196,wu=37492,Tu=37496,Eu=37488,Au=37489,ql=37490,Cu=37491,Ru=37808,Pu=37809,Iu=37810,Lu=37811,Du=37812,Nu=37813,Uu=37814,Fu=37815,Ou=37816,Bu=37817,zu=37818,ku=37819,Hu=37820,Vu=37821,Gu=36492,Wu=36494,Xu=36495,qu=36283,Yu=36284,Yl=36285,Zu=36286,al=2300,Ih=2301,yh=2302,Zd=2303,$d=2400,Jd=2401,Kd=2402,m_=3200,Zl=0,g_=1,Bs="",jn="srgb",ll="srgb-linear",cl="linear",_e="srgb",Sh=7680,__=519,x_=512,v_=513,y_=514,mp=515,S_=516,M_=517,gp=518,_p=519,b_=35044,xp="300 es",Ni=2e3,Ho=2001;h0={},Vo=null;A_={[Mh]:Mh,[wh]:Ah,[Th]:Th,[ko]:Eh,[bh]:bh,[Ah]:wh,[Ch]:Ch,[Eh]:ko},as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u0=1234567,il=Math.PI/180,Go=180/Math.PI;Bi={DEG2RAD:il,RAD2DEG:Go,generateUUID:ra,clamp:he,euclideanModulo:yp,mapLinear:RS,inverseLerp:PS,lerp:sl,damp:IS,pingpong:LS,smoothstep:DS,smootherstep:NS,randInt:US,randFloat:FS,randFloatSpread:OS,seededRandom:BS,degToRad:zS,radToDeg:kS,isPowerOfTwo:HS,ceilPowerOfTwo:VS,floorPowerOfTwo:Sp,setQuaternionFromProperEuler:GS,normalize:R_,denormalize:C_},Cp=class Cp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;Dt=Cp,ls=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||c!==f||l!==u||h!==p){let m=c*f+l*u+h*p+d*_;m<0&&(f=-f,u=-u,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,a=Math.sin(a*y)/b,c=c*g+f*a,l=l*g+u*a,h=h*g+p*a,d=d*g+_*a}else{c=c*g+f*a,l=l*g+u*a,h=h*g+p*a,d=d*g+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*u-l*f,t[e+1]=c*p+h*f+l*d-a*u,t[e+2]=l*p+h*u+a*f-c*d,t[e+3]=h*p-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),f=c(n/2),u=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rp=class Rp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(f0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(f0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wd.copy(this).projectOnVector(t),this.sub(wd)}reflect(t){return this.sub(wd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rp.prototype.isVector3=!0;k=Rp,wd=new k,f0=new ls,Pp=class Pp{constructor(t,e,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],_=i[0],m=i[3],g=i[6],y=i[1],b=i[4],v=i[7],T=i[2],E=i[5],x=i[8];return r[0]=o*_+a*y+c*T,r[3]=o*m+a*b+c*E,r[6]=o*g+a*v+c*x,r[1]=l*_+h*y+d*T,r[4]=l*m+h*b+d*E,r[7]=l*g+h*v+d*x,r[2]=f*_+u*y+p*T,r[5]=f*m+u*b+p*E,r[8]=f*g+u*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return nl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Td.makeScale(t,e)),this}rotate(t){return nl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Td.makeRotation(-t)),this}translate(t,e){return nl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Td.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;jt=Pp,Td=new jt,d0=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p0=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce=WS();Lh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{To===void 0&&(To=hl("canvas")),To.width=t.width,To.height=t.height;let i=To.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=To}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ls(e[n]/255)*255):e[n]=Ls(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},XS=0,Wo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XS++}),this.uuid=ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ed(i[o].image)):r.push(Ed(i[o]))}else r=Ed(i);n.url=r}return e||(t.images[this.uuid]=n),n}};qS=0,Ad=new k,ci=class s extends as{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=os,i=os,r=ti,o=Fs,a=Ki,c=hi,l=s.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=ra(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rh:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rh:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=lp;ci.DEFAULT_ANISOTROPY=1;Ip=class Ip{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(u+1)/2,T=(g+1)/2,E=(h+f)/4,x=(d+_)/4,S=(p+m)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=x/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=S/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ip.prototype.isVector4=!0;He=Ip,Dh=class extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ci({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Wo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Dh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ul=class extends ci{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Nh=class extends ci{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},au=class au{constructor(t,e,n,i,r,o,a,c,l,h,d,f,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,f,u,p,_,m)}set(t,e,n,i,r,o,a,c,l,h,d,f,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Eo.setFromMatrixColumn(t,0).length(),r=1/Eo.setFromMatrixColumn(t,1).length(),o=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+p*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,p=l*h,_=l*d;e[0]=f+_*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,p=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=p*l-u,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+p,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(YS,t,ZS)}lookAt(t,e,n){let i=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),ir.crossVectors(n,yi),ir.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),ir.crossVectors(n,yi)),ir.normalize(),$c.crossVectors(yi,ir),i[0]=ir.x,i[4]=$c.x,i[8]=yi.x,i[1]=ir.y,i[5]=$c.y,i[9]=yi.y,i[2]=ir.z,i[6]=$c.z,i[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],b=n[7],v=n[11],T=n[15],E=i[0],x=i[4],S=i[8],P=i[12],A=i[1],U=i[5],L=i[9],D=i[13],I=i[2],z=i[6],H=i[10],B=i[14],J=i[3],W=i[7],R=i[11],j=i[15];return r[0]=o*E+a*A+c*I+l*J,r[4]=o*x+a*U+c*z+l*W,r[8]=o*S+a*L+c*H+l*R,r[12]=o*P+a*D+c*B+l*j,r[1]=h*E+d*A+f*I+u*J,r[5]=h*x+d*U+f*z+u*W,r[9]=h*S+d*L+f*H+u*R,r[13]=h*P+d*D+f*B+u*j,r[2]=p*E+_*A+m*I+g*J,r[6]=p*x+_*U+m*z+g*W,r[10]=p*S+_*L+m*H+g*R,r[14]=p*P+_*D+m*B+g*j,r[3]=y*E+b*A+v*I+T*J,r[7]=y*x+b*U+v*z+T*W,r[11]=y*S+b*L+v*H+T*R,r[15]=y*P+b*D+v*B+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=c*u-l*f,b=a*u-l*d,v=a*f-c*d,T=o*u-l*h,E=o*f-c*h,x=o*d-a*h;return e*(_*y-m*b+g*v)-n*(p*y-m*T+g*E)+i*(p*b-_*T+g*x)-r*(p*v-_*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*a-n*o,b=e*c-i*o,v=e*l-r*o,T=n*c-i*a,E=n*l-r*a,x=i*l-r*c,S=h*_-d*p,P=h*m-f*p,A=h*g-u*p,U=d*m-f*_,L=d*g-u*_,D=f*g-u*m,I=y*D-b*L+v*U+T*A-E*P+x*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*D-c*L+l*U)*z,t[1]=(i*L-n*D-r*U)*z,t[2]=(_*x-m*E+g*T)*z,t[3]=(f*E-d*x-u*T)*z,t[4]=(c*A-o*D-l*P)*z,t[5]=(e*D-i*A+r*P)*z,t[6]=(m*v-p*x-g*b)*z,t[7]=(h*x-f*v+u*b)*z,t[8]=(o*L-a*A+l*S)*z,t[9]=(n*A-e*L-r*S)*z,t[10]=(p*E-_*v+g*y)*z,t[11]=(d*v-h*E-u*y)*z,t[12]=(a*P-o*U-c*S)*z,t[13]=(e*U-n*P+i*S)*z,t[14]=(_*b-p*T-m*y)*z,t[15]=(h*T-d*b+f*y)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,p=r*d,_=o*h,m=o*d,g=a*d,y=c*l,b=c*h,v=c*d,T=n.x,E=n.y,x=n.z;return i[0]=(1-(_+g))*T,i[1]=(u+v)*T,i[2]=(p-b)*T,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(f+g))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(p+b)*x,i[9]=(m-y)*x,i[10]=(1-(f+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Eo.set(i[0],i[1],i[2]).length(),a=Eo.set(i[4],i[5],i[6]).length(),c=Eo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Gi.copy(this);let l=1/o,h=1/a,d=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,e.setFromRotationMatrix(Gi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=Ni,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Ni)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ho)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ni,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Ni)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ho)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};au.prototype.isMatrix4=!0;we=au,Eo=new k,Gi=new we,YS=new k(0,0,0),ZS=new k(1,1,1),ir=new k,$c=new k,yi=new k,m0=new we,g0=new ls,cs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return m0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(m0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return g0.setFromEuler(this),this.setFromQuaternion(g0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";fl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$S=0,_0=new k,Ao=new ls,As=new we,Jc=new k,$a=new k,JS=new k,KS=new ls,x0=new k(1,0,0),v0=new k(0,1,0),y0=new k(0,0,1),S0={type:"added"},QS={type:"removed"},Co={type:"childadded",child:null},Cd={type:"childremoved",child:null},ln=class s extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new cs,n=new ls,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis(x0,t)}rotateY(t){return this.rotateOnAxis(v0,t)}rotateZ(t){return this.rotateOnAxis(y0,t)}translateOnAxis(t,e){return _0.copy(t).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(x0,t)}translateY(t){return this.translateOnAxis(v0,t)}translateZ(t){return this.translateOnAxis(y0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jc.copy(t):Jc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt($a,Jc,this.up):As.lookAt(Jc,$a,this.up),this.quaternion.setFromRotationMatrix(As),i&&(As.extractRotation(i.matrixWorld),Ao.setFromRotationMatrix(As),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(S0),Co.child=t,this.dispatchEvent(Co),Co.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(QS),Cd.child=t,this.dispatchEvent(Cd),Cd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),As.multiply(t.parent.matrixWorld)),t.applyMatrix4(As),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(S0),Co.child=t,this.dispatchEvent(Co),Co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,t,JS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,KS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new k(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ui=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},jS={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&f>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jS)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Kc={h:0,s:0,l:0};Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=yp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Rd(o,r,t+1/3),this.g=Rd(o,r,t),this.b=Rd(o,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=jn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jn){let n=P_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jn){return ce.workingToColorSpace(Hn.copy(this),t),Math.round(he(Hn.r*255,0,255))*65536+Math.round(he(Hn.g*255,0,255))*256+Math.round(he(Hn.b*255,0,255))}getHexString(t=jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Hn.copy(this),e);let n=Hn.r,i=Hn.g,r=Hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=jn){ce.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,i=Hn.b;return t!==jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(Kc);let n=sl(sr.h,Kc.h,e),i=sl(sr.s,Kc.s,e),r=sl(sr.l,Kc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Jt;Jt.NAMES=P_;dl=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Wr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new k,Cs=new k,Pd=new k,Rs=new k,Ro=new k,Po=new k,M0=new k,Id=new k,Ld=new k,Dd=new k,Nd=new He,Ud=new He,Fd=new He,lr=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wi.subVectors(t,e),i.cross(Wi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Wi.subVectors(i,e),Cs.subVectors(n,e),Pd.subVectors(t,e);let o=Wi.dot(Wi),a=Wi.dot(Cs),c=Wi.dot(Pd),l=Cs.dot(Cs),h=Cs.dot(Pd),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rs.x),c.addScaledVector(o,Rs.y),c.addScaledVector(a,Rs.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Nd.setScalar(0),Ud.setScalar(0),Fd.setScalar(0),Nd.fromBufferAttribute(t,e),Ud.fromBufferAttribute(t,n),Fd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Nd,r.x),o.addScaledVector(Ud,r.y),o.addScaledVector(Fd,r.z),o}static isFrontFacing(t,e,n,i){return Wi.subVectors(n,e),Cs.subVectors(t,e),Wi.cross(Cs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Wi.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ro.subVectors(i,n),Po.subVectors(r,n),Id.subVectors(t,n);let c=Ro.dot(Id),l=Po.dot(Id);if(c<=0&&l<=0)return e.copy(n);Ld.subVectors(t,i);let h=Ro.dot(Ld),d=Po.dot(Ld);if(h>=0&&d<=h)return e.copy(i);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Ro,o);Dd.subVectors(t,r);let u=Ro.dot(Dd),p=Po.dot(Dd);if(p>=0&&u<=p)return e.copy(r);let _=u*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Po,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return M0.subVectors(r,i),a=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(M0,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(Ro,o).addScaledVector(Po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qc.copy(n.boundingBox)),Qc.applyMatrix4(t.matrixWorld),this.union(Qc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ja),jc.subVectors(this.max,Ja),Io.subVectors(t.a,Ja),Lo.subVectors(t.b,Ja),Do.subVectors(t.c,Ja),rr.subVectors(Lo,Io),or.subVectors(Do,Lo),kr.subVectors(Io,Do);let e=[0,-rr.z,rr.y,0,-or.z,or.y,0,-kr.z,kr.y,rr.z,0,-rr.x,or.z,0,-or.x,kr.z,0,-kr.x,-rr.y,rr.x,0,-or.y,or.x,0,-kr.y,kr.x,0];return!Od(e,Io,Lo,Do,jc)||(e=[1,0,0,0,1,0,0,0,1],!Od(e,Io,Lo,Do,jc))?!1:(th.crossVectors(rr,or),e=[th.x,th.y,th.z],Od(e,Io,Lo,Do,jc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ps=[new k,new k,new k,new k,new k,new k,new k,new k],Xi=new k,Qc=new hs,Io=new k,Lo=new k,Do=new k,rr=new k,or=new k,kr=new k,Ja=new k,jc=new k,th=new k,Hr=new k;an=new k,eh=new Dt,tM=0,Ye=class extends as{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=b_,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?Mp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eh.fromBufferAttribute(this,e),eh.applyMatrix3(t),this.setXY(e,eh.x,eh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):C_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):R_(t,this.array)}},pl=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ml=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Te=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},eM=new hs,Ka=new k,Bd=new k,us=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):eM.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ka.subVectors(t,this.center);let e=Ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ka,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ka.copy(t.center).add(Bd)),this.expandByPoint(Ka.copy(t.center).sub(Bd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nM=0,Di=new we,zd=new ln,No=new k,Si=new hs,Qa=new hs,bn=new k,Ze=class s extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(AS(t)?ml:pl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return zd.lookAt(t),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Si.min,Qa.min),Si.expandByPoint(bn),bn.addVectors(Si.max,Qa.max),Si.expandByPoint(bn)):(Si.expandByPoint(Qa.min),Si.expandByPoint(Qa.max))}Si.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)bn.fromBufferAttribute(a,l),c&&(No.fromBufferAttribute(t,l),bn.add(No)),i=Math.max(i,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new k,c[P]=new k;let h=new k,d=new k,f=new k,u=new Dt,p=new Dt,_=new Dt,m=new k,g=new k;function y(P,A,U){l[P]=l[A]=l[U]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,U),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,U),d.sub(h),f.sub(h),p.sub(u),_.sub(u);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(L),a[P].add(m),a[A].add(m),a[U].add(m),c[P].add(g),c[A].add(g),c[U].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,A=b.length;P<A;++P){let U=b[P],L=U.start,D=U.count;for(let I=L,z=L+D;I<z;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new k,T=new k,E=new k,x=new k;function S(P){E.fromBufferAttribute(i,P),x.copy(E);let A=a[P];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(x,A);let L=T.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,A=n.count;P<A;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[u++]}return new Ye(f,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new k,iM=new k,sM=new jt,qi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=kd.subVectors(n,e).cross(iM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(kd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sM.getNormalMatrix(t),i=this.coplanarPoint(kd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rM=0,Yi=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=na,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=op,this.blendDst=ap,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=__,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sh,this.stencilZFail=Sh,this.stencilZPass=Sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Is=new k,Hd=new k,nh=new k,ih=new k,qo=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Hd.copy(t).add(e).multiplyScalar(.5),nh.copy(e).sub(t).normalize(),ih.copy(this.origin).sub(Hd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nh),a=ih.dot(this.direction),c=-ih.dot(nh),l=ih.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*c-a,f=o*a-c,p=r*h,d>=0)if(f>=-p)if(f<=p){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Hd).addScaledVector(nh,f),u}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let n=Is.dot(this.direction),i=Is.dot(Is)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,b=n.z-o.z,v=Math.abs(c),T=Math.abs(l),E=Math.abs(h),x,S,P,A,U,L,D,I,z,H,B,J;if(v>=T&&v>=E?(P=c,L=d,z=p,J=g,c>=0?(x=l,S=h,A=f,U=u,D=_,I=m,H=y,B=b):(x=h,S=l,A=u,U=f,D=m,I=_,H=b,B=y)):T>=E?(P=l,L=f,z=_,J=y,l>=0?(x=h,S=c,A=u,U=d,D=m,I=p,H=b,B=g):(x=c,S=h,A=d,U=u,D=p,I=m,H=g,B=b)):(P=h,L=u,z=m,J=b,h>=0?(x=c,S=l,A=d,U=f,D=p,I=_,H=g,B=y):(x=l,S=c,A=f,U=d,D=_,I=p,H=y,B=g)),P===0)return null;let W=x/P,R=S/P,j=1/P,bt=A-W*L,ft=U-R*L,X=D-W*z,at=I-R*z,mt=H-W*J,St=B-R*J,ht=mt*at-St*X,Nt=bt*St-ft*mt,re=X*ft-at*bt;if(i){if(ht<0||Nt<0||re<0)return null}else if((ht<0||Nt<0||re<0)&&(ht>0||Nt>0||re>0))return null;let Rt=ht+Nt+re;if(Rt===0)return null;let Yt=j*(ht*L+Nt*z+re*J);return(Rt>0?Yt<0:Yt>0)?null:this.at(Yt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yo=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},b0=new we,Vr=new qo,sh=new us,w0=new k,rh=new k,oh=new k,ah=new k,Vd=new k,lh=new k,T0=new k,ch=new k,ye=class extends ln{constructor(t=new Ze,e=new Yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){lh.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Vd.fromBufferAttribute(d,t),o?lh.addScaledVector(Vd,h):lh.addScaledVector(Vd.sub(e),h))}e.add(lh)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sh.copy(n.boundingSphere),sh.applyMatrix4(r),Vr.copy(t.ray).recast(t.near),!(sh.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(sh,w0)===null||Vr.origin.distanceToSquared(w0)>(t.far-t.near)**2))&&(b0.copy(r).invert(),Vr.copy(t.ray).applyMatrix4(b0),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=b;v<T;v+=3){let E=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);i=hh(this,g,t,n,l,h,d,E,x,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=hh(this,o,t,n,l,h,d,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=b;v<T;v+=3){let E=v,x=v+1,S=v+2;i=hh(this,g,t,n,l,h,d,E,x,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let y=m,b=m+1,v=m+2;i=hh(this,o,t,n,l,h,d,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};gl=class extends ci{constructor(t=null,e=1,n=1,i,r,o,a,c,l=wn,h=wn,d,f){super(null,o,a,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zo=class extends Ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new we,E0=new we,uh=[],A0=new hs,aM=new we,ja=new ye,tl=new us,_l=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,aM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),A0.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(A0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),tl.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(tl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(n),t.ray.intersectsSphere(tl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Uo),E0.multiplyMatrices(n,Uo),ja.matrixWorld=E0,ja.raycast(t,uh);for(let o=0,a=uh.length;o<a;o++){let c=uh[o];c.instanceId=r,c.object=this,e.push(c)}uh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gl(new Float32Array(i*this.count),i,this.count,mu,Oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new us,lM=new Dt(.5,.5),fh=new k,cr=class{constructor(t=new qi,e=new qi,n=new qi,i=new qi,r=new qi,o=new qi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],b=r[13],v=r[14],T=r[15];if(i[0].setComponents(l-o,u-h,g-p,T-y).normalize(),i[1].setComponents(l+o,u+h,g+p,T+y).normalize(),i[2].setComponents(l+a,u+d,g+_,T+b).normalize(),i[3].setComponents(l-a,u-d,g-_,T-b).normalize(),n)i[4].setComponents(c,f,m,v).normalize(),i[5].setComponents(l-c,u-f,g-m,T-v).normalize();else if(i[4].setComponents(l-c,u-f,g-m,T-v).normalize(),e===Ni)i[5].setComponents(l+c,u+f,g+m,T+v).normalize();else if(e===Ho)i[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(t){Gr.center.set(0,0,0);let e=lM.distanceTo(t.center);return Gr.radius=.7071067811865476+e,Gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(fh.x=i.normal.x>0?t.max.x:t.min.x,fh.y=i.normal.y>0?t.max.y:t.min.y,fh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},C0=new we,Uh=class s{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];C0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new cr),n[i].setFromProjectionMatrix(C0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new cr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}},Fh=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oh=new k,Bh=new k,R0=new we,el=new qo,dh=new us,Gd=new k,P0=new k,zh=class extends ln{constructor(t=new Ze,e=new Fh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Oh.fromBufferAttribute(e,i-1),Bh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oh.distanceTo(Bh);t.setAttribute("lineDistance",new Te(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dh.copy(n.boundingSphere),dh.applyMatrix4(i),dh.radius+=r,t.ray.intersectsSphere(dh)===!1)return;R0.copy(i).invert(),el.copy(t.ray).applyMatrix4(R0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,m=p-1;_<m;_+=l){let g=h.getX(_),y=h.getX(_+1),b=ph(this,t,el,c,g,y,_);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(u),g=ph(this,t,el,c,_,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=u,m=p-1;_<m;_+=l){let g=ph(this,t,el,c,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=ph(this,t,el,c,p-1,u,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};I0=new k,L0=new k,xl=class extends zh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)I0.fromBufferAttribute(e,i),L0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+I0.distanceTo(L0);t.setAttribute("lineDistance",new Te(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kh=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},D0=new we,Qd=new qo,mh=new us,gh=new k,$o=class extends ln{constructor(t=new Ze,e=new kh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mh.copy(n.boundingSphere),mh.applyMatrix4(i),mh.radius+=r,t.ray.intersectsSphere(mh)===!1)return;D0.copy(i).invert(),Qd.copy(t.ray).applyMatrix4(D0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=f,_=u;p<_;p++){let m=l.getX(p);gh.fromBufferAttribute(d,m),N0(gh,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,_=u;p<_;p++)gh.fromBufferAttribute(d,p),N0(gh,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};vl=class extends ci{constructor(t=[],e=$r,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ns=class extends ci{constructor(t,e,n=Ji,i,r,o,a=wn,c=wn,l,h=Ds,d=1){if(h!==Ds&&h!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yl=class extends Ns{constructor(t,e=Ji,n=$r,i,r,o=wn,a=wn,c,l=Ds){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sl=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class s extends Ze{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function p(_,m,g,y,b,v,T,E,x,S,P){let A=v/x,U=T/S,L=v/2,D=T/2,I=E/2,z=x+1,H=S+1,B=0,J=0,W=new k;for(let R=0;R<H;R++){let j=R*U-D;for(let bt=0;bt<z;bt++){let ft=bt*A-L;W[_]=ft*y,W[m]=j*b,W[g]=I,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=E>0?1:-1,h.push(W.x,W.y,W.z),d.push(bt/x),d.push(1-R/S),B+=1}}for(let R=0;R<S;R++)for(let j=0;j<x;j++){let bt=f+j+z*R,ft=f+j+z*(R+1),X=f+(j+1)+z*(R+1),at=f+(j+1)+z*R;c.push(bt,ft,at),c.push(ft,X,at),J+=6}a.addGroup(u,J,P),u+=J,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jo=class s extends Ze{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(u,2));function y(){let v=new k,T=new k,E=0,x=(e-t)/n;for(let S=0;S<=r;S++){let P=[],A=S/r,U=A*(e-t)+t;for(let L=0;L<=i;L++){let D=L/i,I=D*c+a,z=Math.sin(I),H=Math.cos(I);T.x=U*z,T.y=-A*n+m,T.z=U*H,d.push(T.x,T.y,T.z),v.set(z,x,H).normalize(),f.push(v.x,v.y,v.z),u.push(D,1-A),P.push(p++)}_.push(P)}for(let S=0;S<i;S++)for(let P=0;P<r;P++){let A=_[P][S],U=_[P+1][S],L=_[P+1][S+1],D=_[P][S+1];(t>0||P!==0)&&(h.push(A,U,D),E+=3),(e>0||P!==r-1)&&(h.push(U,L,D),E+=3)}l.addGroup(g,E,0),g+=E}function b(v){let T=p,E=new Dt,x=new k,S=0,P=v===!0?t:e,A=v===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),p++;let U=p;for(let L=0;L<=i;L++){let I=L/i*c+a,z=Math.cos(I),H=Math.sin(I);x.x=P*H,x.y=m*A,x.z=P*z,d.push(x.x,x.y,x.z),f.push(0,A,0),E.x=z*.5+.5,E.y=H*.5*A+.5,u.push(E.x,E.y),p++}for(let L=0;L<i;L++){let D=T+L,I=U+L;v===!0?h.push(I,I+1,D):h.push(I+1,I,D),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ml=class s extends Jo{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Dt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],r=[],o=[],a=new k,c=new we;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bl=class extends Fi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hh=class extends bl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};U0=new k,F0=new k,Wd=new bp,Xd=new bp,qd=new bp,hr=class extends Fi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(F0.subVectors(i[0],i[1]).add(i[0]),l=F0);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(U0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=U0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Wd.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,p,_,m),Xd.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,p,_,m),qd.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Xd.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),qd.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Wd.calc(c),Xd.calc(c),qd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Vh=class extends Fi{constructor(t=new Dt,e=new Dt,n=new Dt,i=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Dt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ol(t,i.x,r.x,o.x,a.x),ol(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gh=class extends Fi{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ol(t,i.x,r.x,o.x,a.x),ol(t,i.y,r.y,o.y,a.y),ol(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wh=class extends Fi{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends Fi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qh=class extends Fi{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rl(t,i.x,r.x,o.x),rl(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Fi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(rl(t,i.x,r.x,o.x),rl(t,i.y,r.y,o.y),rl(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yh=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(O0(a,c.x,l.x,h.x,d.x),O0(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Dt().fromArray(i))}return this}},gM=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:hr,CubicBezierCurve:Vh,CubicBezierCurve3:Gh,EllipseCurve:bl,LineCurve:Wh,LineCurve3:Xh,QuadraticBezierCurve:qh,QuadraticBezierCurve3:wl,SplineCurve:Yh}),ur=class s extends Ze{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,f=e/c,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let b=0;b<l;b++){let v=b*d-r;p.push(v,-y,0),_.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let b=y+l*g,v=y+l*(g+1),T=y+1+l*(g+1),E=y+1+l*g;u.push(b,v,E),u.push(v,T,E)}this.setIndex(u),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Tl=class s extends Ze{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new k,f=new k,u=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],b=g/n,v=o+b*a,T=t*Math.cos(v),E=Math.sqrt(t*t-T*T),x=0;g===0&&o===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=i+P*r;d.x=-E*Math.cos(A),d.y=T,d.z=E*Math.sin(A),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(P+x,1-b),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let b=h[g][y+1],v=h[g][y],T=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&u.push(b,v,E),(g!==n-1||c<Math.PI)&&u.push(v,T,E)}this.setIndex(u),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ko=class s extends Ze{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],f=new k,u=new k,p=new k;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=i;g++){let y=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),l.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let g=(i+1)*_+m-1,y=(i+1)*(_-1)+m-1,b=(i+1)*(_-1)+m,v=(i+1)*_+m;c.push(g,y,v),c.push(y,b,v)}this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},El=class s extends Ze{constructor(t=new wl(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Dt,h=new k,d=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(u,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),g()}function m(b){h=t.getPointAt(b/e,h);let v=o.normals[b],T=o.binormals[b];for(let E=0;E<=i;E++){let x=E/i*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);c.x=P*v.x+S*T.x,c.y=P*v.y+S*T.y,c.z=P*v.z+S*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let v=1;v<=i;v++){let T=(i+1)*(b-1)+(v-1),E=(i+1)*b+(v-1),x=(i+1)*b+v,S=(i+1)*(b-1)+v;p.push(T,E,S),p.push(E,x,S)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=i;v++)l.x=b/e,l.y=v/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new gM[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};zs={clone:Kr,merge:Gn},xM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xM,this.fragmentShader=vM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=_M(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new He().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fs=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Al=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zh=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$h=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};fr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jh=class extends fr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$d,endingEnd:$d}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jd:r=t,a=2*e-n;break;case Kd:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jd:o=t,c=2*n-e;break;case Kd:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-u)*m+(1.5+u)*_+.5*p,v=u*m-u*_;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[l+T]+b*o[c+T]+v*o[d+T];return r}},Kh=class extends fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},Qh=class extends fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},jh=class extends fr{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=u*f+p*2,y=d[g],b=d[g+1],v=t*f+p*2,T=h[v],E=h[v+1],x=SM(n,e,y,T,i);r[p]=I_(x,_,b,E,m)}return r}};Mi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),_h(t.settings)&&(n.settings={inTangents:Fo(t.settings.inTangents,Array),outTangents:Fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case al:e=this.InterpolantFactoryMethodDiscrete;break;case Ih:e=this.InterpolantFactoryMethodLinear;break;case yh:e=this.InterpolantFactoryMethodSmooth;break;case Zd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return al;case this.InterpolantFactoryMethodLinear:return Ih;case this.InterpolantFactoryMethodSmooth:return yh;case this.InterpolantFactoryMethodBezier:return Zd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;_h(this.settings)&&(z0(this.settings.inTangents,t),z0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;_h(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&CS(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[f+p]||_!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,_h(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Ih;dr=class extends Mi{constructor(t,e,n){super(t,e,n)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=al;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;tu=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}};tu.prototype.ValueTypeName="color";eu=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}};eu.prototype.ValueTypeName="number";nu=class extends fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)ls.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cl=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}};Cl.prototype.ValueTypeName="quaternion";Cl.prototype.InterpolantFactoryMethodSmooth=void 0;pr=class extends Mi{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=al;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;iu=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}};iu.prototype.ValueTypeName="vector";su=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],p=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},L_=new su,ru=class{constructor(t){this.manager=t!==void 0?t:L_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ru.DEFAULT_MATERIAL_NAME="__DEFAULT";jo=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rl=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yd=new we,H0=new k,V0=new k,Pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;H0.setFromMatrixPosition(t.matrixWorld),e.position.copy(H0),V0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(V0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===Ho||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Yd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xh=new k,vh=new ls,rs=new k,Il=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xh,vh,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xh,vh,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xh,vh,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xh,vh,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ar=new k,G0=new Dt,W0=new Dt,Vn=class extends Il{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ar.x,ar.y).multiplyScalar(-t/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-t/ar.z)}getViewSize(t,e){return this.getViewBounds(t,G0,W0),e.subVectors(W0,G0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(il*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jd=class extends Pl{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},Xr=class extends jo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qr=class extends Il{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tp=class extends Pl{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ll=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Oo=-90,Bo=1,ta=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vn(Oo,Bo,t,e);i.layers=this.layers,this.add(i);let r=new Vn(Oo,Bo,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Oo,Bo,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Oo,Bo,t,e);a.layers=this.layers,this.add(a);let c=new Vn(Oo,Bo,t,e);c.layers=this.layers,this.add(c);let l=new Vn(Oo,Bo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ou=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=MM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Tp="\\[\\]\\.:\\/",bM=new RegExp("["+Tp+"]","g"),Ep="[^"+Tp+"]",wM="[^"+Tp.replace("\\.","")+"]",TM=/((?:WC+[\/:])*)/.source.replace("WC",Ep),EM=/(WCOD+)?/.source.replace("WCOD",wM),AM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ep),CM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ep),RM=new RegExp("^"+TM+EM+AM+CM+"$"),PM=["material","materials","bones","map"],ep=class{constructor(t,e,n){let i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bM,"")}static parseTrackName(t){let e=RM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);PM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=ep;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];yA=new Float32Array(1),Lp=class Lp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Lp.prototype.isMatrix2=!0;np=Lp;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function tx(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function BM(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],_=d[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let _=d[u];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}function vw(s,t,e,n,i,r){let o=new Jt(0),a=i===!0?0:1,c,l,h=null,d=0,f=null;function u(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(y){let b=!1,v=u(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,b){let v=u(b);v&&v.isCubeTexture?(l===void 0&&(l=new ye(new Zi(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Kr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xw.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ex),l.material.toneMapped=ce.getTransfer(v.colorSpace)!==_e,(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ye(new ur(2,2),new Le({name:"BackgroundMaterial",uniforms:Kr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,b){y.getRGB($u,wp(s)),e.buffers.color.setClear($u.r,$u.g,$u.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function yw(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(U,L,D,I,z){let H=!1,B=d(U,I,D,L);r!==B&&(r=B,l(r.object)),H=u(U,I,D,z),H&&p(U,I,D,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(U,L,D,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function d(U,L,D,I){let z=I.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let B=U.isInstancedMesh===!0?U.id:0,J=H[B];J===void 0&&(J={},H[B]=J);let W=J[D.id];W===void 0&&(W={},J[D.id]=W);let R=W[z];return R===void 0&&(R=f(c()),W[z]=R),R}function f(U){let L=[],D=[],I=[];for(let z=0;z<e;z++)L[z]=0,D[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:I,object:U,attributes:{},index:null}}function u(U,L,D,I){let z=r.attributes,H=L.attributes,B=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let j=z[W],bt=H[W];if(bt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),j===void 0||j.attribute!==bt||bt&&j.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function p(U,L,D,I){let z={},H=L.attributes,B=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let j=H[W];j===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));let bt={};bt.attribute=j,j&&j.data&&(bt.data=j.data),z[W]=bt,B++}r.attributes=z,r.attributesNum=B,r.index=I}function _(){let U=r.newAttributes;for(let L=0,D=U.length;L<D;L++)U[L]=0}function m(U){g(U,0)}function g(U,L){let D=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;D[U]=1,I[U]===0&&(s.enableVertexAttribArray(U),I[U]=1),z[U]!==L&&(s.vertexAttribDivisor(U,L),z[U]=L)}function y(){let U=r.newAttributes,L=r.enabledAttributes;for(let D=0,I=L.length;D<I;D++)L[D]!==U[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function b(U,L,D,I,z,H,B){B===!0?s.vertexAttribIPointer(U,L,D,z,H):s.vertexAttribPointer(U,L,D,I,z,H)}function v(U,L,D,I){_();let z=I.attributes,H=D.getAttributes(),B=L.defaultAttributeValues;for(let J in H){let W=H[J];if(W.location>=0){let R=z[J];if(R===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(R=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(R=U.instanceColor)),R!==void 0){let j=R.normalized,bt=R.itemSize,ft=t.get(R);if(ft===void 0)continue;let X=ft.buffer,at=ft.type,mt=ft.bytesPerElement,St=at===s.INT||at===s.UNSIGNED_INT||R.gpuType===fu;if(R.isInterleavedBufferAttribute){let ht=R.data,Nt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,re=R.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt,ht.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Rt=0;Rt<W.locationSize;Rt++)b(W.location+Rt,bt/W.locationSize,at,j,Nt*mt,(re+bt/W.locationSize*Rt)*mt,St)}else{if(R.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)g(W.location+ht,R.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ht=0;ht<W.locationSize;ht++)b(W.location+ht,bt/W.locationSize,at,j,bt*mt,bt/W.locationSize*ht*mt,St)}}else if(B!==void 0){let j=B[J];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(W.location,j);break;case 3:s.vertexAttrib3fv(W.location,j);break;case 4:s.vertexAttrib4fv(W.location,j);break;default:s.vertexAttrib1fv(W.location,j)}}}}y()}function T(){P();for(let U in n){let L=n[U];for(let D in L){let I=L[D];for(let z in I){let H=I[z];for(let B in H)h(H[B].object),delete H[B];delete I[z]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let L=n[U.id];for(let D in L){let I=L[D];for(let z in I){let H=I[z];for(let B in H)h(H[B].object),delete H[B];delete I[z]}}delete n[U.id]}function x(U){for(let L in n){let D=n[L];for(let I in D){let z=D[I];if(z[U.id]===void 0)continue;let H=z[U.id];for(let B in H)h(H[B].object),delete H[B];delete z[U.id]}}}function S(U){for(let L in n){let D=n[L],I=U.isInstancedMesh===!0?U.id:0,z=D[I];if(z!==void 0){for(let H in z){let B=z[H];for(let J in B)h(B[J].object),delete B[J];delete z[H]}delete D[I],Object.keys(D).length===0&&delete n[L]}}}function P(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Sw(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Mw(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Ki&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hi&&x!==Oi&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:E}}function bw(s){let t=this,e=null,n=0,i=!1,r=!1,o=new qi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,b=y*4,v=g.clippingState||null;c.value=v,v=h(p,f,b,u);for(let T=0;T!==b;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=u+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=u;b!==_;++b,v+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function N_(s,t,e){return new Kl(s,{minFilter:Fs,generateMipmaps:t,type:Rn,colorSpace:ll,depthBuffer:e})}function Ql(s,t,e){return new Le({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:mn,blending:Us,depthTest:!1,depthWrite:!1})}function Rw(){return Ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nx}u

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
	`)}function Pw(){return Ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ix}},`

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
	`)}function Iw(){return Ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tw}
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
	`)}function U_(){return Ql("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function F_(){return Ql("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lw(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===cu||u===hu)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Kl(p.height);return _.fromEquirectangularTexture(s,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===cu||u===hu,_=u===$r||u===ia;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new aa(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new aa(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===cu?f.mapping=$r:u===hu&&(f.mapping=ia),f}function c(f){let u=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&u++;return u===p}function l(f){let u=f.target;u.removeEventListener("dispose",l);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Dw(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&nl("WebGLRenderer: "+n+" extension not supported."),i}}}function Nw(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?ml:pl,v=new b(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,P=0;S<y;S+=3){let A=x[S+0],U=x[S+1],L=x[S+2];T[P++]=A,T[P++]=U,T[P++]=U,T[P++]=L,T[P++]=L,T[P++]=A}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let P=x+0,A=x+1,U=x+2;T[S++]=P,T[S++]=A,T[S++]=A,T[S++]=U,T[S++]=U,T[S++]=P}}v.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let _=i[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function Uw(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fw(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ow(s,t,e){let n=new WeakMap,i=new He;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*d),x=new ul(E,v,T,d);x.type=Oi,x.needsUpdate=!0;let S=b*4;for(let A=0;A<d;A++){let U=m[A],L=g[A],D=y[A],I=v*T*4*A;for(let z=0;z<U.count;z++){let H=z*S;u===!0&&(i.fromBufferAttribute(U,z),E[I+H+0]=i.x,E[I+H+1]=i.y,E[I+H+2]=i.z,E[I+H+3]=0),p===!0&&(i.fromBufferAttribute(L,z),E[I+H+4]=i.x,E[I+H+5]=i.y,E[I+H+6]=i.z,E[I+H+7]=0),_===!0&&(i.fromBufferAttribute(D,z),E[I+H+8]=i.x,E[I+H+9]=i.y,E[I+H+10]=i.z,E[I+H+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:x,size:new Dt(v,T)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Bw(s,t,e,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function kw(s,t,e,n,i,r){let o=new pn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ze;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,d),u=new qr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,b=[],v=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),c!==null&&c.setSize(T,E);for(let x=0;x<b.length;x++){let S=b[x];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){b=T,v=b.length>0&&b[0].isRenderPass===!0;let E=o.width,x=o.height;b.length>0&&a===null&&(a=new pn(E,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(E,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Ns(E,x),r===!0&&(l.format=Os,l.type=Jr)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let A=b[P];A.setSize&&A.setSize(E,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,E){if(m||T.toneMapping===ds&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,S=E.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=ds,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=g,m=!0;let x=o,S=a;for(let P=0;P<b.length;P++){let A=b[P];A.enabled!==!1&&(A.render(T,S,x,E),A.needsSwap!==!1&&(x=S,S=S===a?c:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},ce.getTransfer(p)===_e&&(d.defines.SRGB_TRANSFER="");let P=zw[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function la(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=O_[i];if(r===void 0&&(r=new Float32Array(i),O_[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function gn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function _n(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qu(s,t){let e=B_[t];e===void 0&&(e=new Int32Array(t),B_[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Vw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2fv(this.addr,t),_n(e,t)}}function Gw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;s.uniform3fv(this.addr,t),_n(e,t)}}function Ww(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4fv(this.addr,t),_n(e,t)}}function Xw(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;H_.set(n),s.uniformMatrix2fv(this.addr,!1,H_),_n(e,n)}}function qw(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;k_.set(n),s.uniformMatrix3fv(this.addr,!1,k_),_n(e,n)}}function Yw(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;z_.set(n),s.uniformMatrix4fv(this.addr,!1,z_),_n(e,n)}}function Zw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $w(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2iv(this.addr,t),_n(e,t)}}function Jw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3iv(this.addr,t),_n(e,t)}}function Kw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4iv(this.addr,t),_n(e,t)}}function Qw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function jw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2uiv(this.addr,t),_n(e,t)}}function tT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3uiv(this.addr,t),_n(e,t)}}function eT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4uiv(this.addr,t),_n(e,t)}}function ju(s){return s.version===0&&(s.compareFunction=_p,s.needsUpdate=!0),s}function nT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ju(rx):r=sx,e.setTexture2D(t||r,i)}function iT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lx,i)}function sT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ju(ox):r=cx,e.setTextureCube(t||r,i)}function rT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ax,i)}function oT(s){switch(s){case 5126:return Hw;case 35664:return Vw;case 35665:return Gw;case 35666:return Ww;case 35674:return Xw;case 35675:return qw;case 35676:return Yw;case 5124:case 35670:return Zw;case 35667:case 35671:return $w;case 35668:case 35672:return Jw;case 35669:case 35673:return Kw;case 5125:return Qw;case 36294:return jw;case 36295:return tT;case 36296:return eT;case 35678:case 36198:case 36298:case 36306:case 35682:return nT;case 35679:case 36299:case 36307:return iT;case 35680:case 36300:case 36308:case 36293:return sT;case 36289:case 36303:case 36311:case 36292:return rT}}function aT(s,t){s.uniform1fv(this.addr,t)}function lT(s,t){let e=la(t,this.size,2);s.uniform2fv(this.addr,e)}function cT(s,t){let e=la(t,this.size,3);s.uniform3fv(this.addr,e)}function hT(s,t){let e=la(t,this.size,4);s.uniform4fv(this.addr,e)}function uT(s,t){let e=la(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fT(s,t){let e=la(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function dT(s,t){let e=la(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pT(s,t){s.uniform1iv(this.addr,t)}function mT(s,t){s.uniform2iv(this.addr,t)}function gT(s,t){s.uniform3iv(this.addr,t)}function _T(s,t){s.uniform4iv(this.addr,t)}function xT(s,t){s.uniform1uiv(this.addr,t)}function vT(s,t){s.uniform2uiv(this.addr,t)}function yT(s,t){s.uniform3uiv(this.addr,t)}function ST(s,t){s.uniform4uiv(this.addr,t)}function MT(s,t,e){let n=this.cache,i=t.length,r=Qu(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ju(rx):o=sx;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function bT(s,t,e){let n=this.cache,i=t.length,r=Qu(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||lx,r[o])}function wT(s,t,e){let n=this.cache,i=t.length,r=Qu(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ju(ox):o=cx;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function TT(s,t,e){let n=this.cache,i=t.length,r=Qu(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ax,r[o])}function ET(s){switch(s){case 5126:return aT;case 35664:return lT;case 35665:return cT;case 35666:return hT;case 35674:return uT;case 35675:return fT;case 35676:return dT;case 5124:case 35670:return pT;case 35667:case 35671:return mT;case 35668:case 35672:return gT;case 35669:case 35673:return _T;case 5125:return xT;case 36294:return vT;case 36295:return yT;case 36296:return ST;case 35678:case 36198:case 36298:case 36306:case 35682:return MT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return wT;case 36289:case 36303:case 36311:case 36292:return TT}}function V_(s,t){s.seq.push(t),s.map[t.id]=t}function AT(s,t,e){let n=s.name,i=n.length;for(Np.lastIndex=0;;){let r=Np.exec(n),o=Np.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){V_(e,l===void 0?new Fp(a,s,t):new Op(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Bp(a),V_(e,d)),e=d}}}function G_(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function PT(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function IT(s){ce._getMatrix(W_,ce.workingColorSpace,s);let t=`mat3( ${W_.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case cl:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function X_(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+PT(s.getShaderSource(t),a)}else return r}function LT(s,t){let e=IT(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function NT(s,t){let e=DT[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function UT(){ce.getLuminanceCoefficients(Ju);let s=Ju.x.toFixed(4),t=Ju.y.toFixed(4),e=Ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jl).join(`
`)}function OT(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function BT(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Jl(s){return s!==""}function q_(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Y_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function zp(s){return s.replace(zT,kT)}function kT(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zp(e)}function Z_(s){return s.replace(HT,VT)}function VT(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $_(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function WT(s){return GT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function qT(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":XT[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ZT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":YT[s.combine]||"ENVMAP_BLENDING_NONE"}function $T(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=WT(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qT(e),d=ZT(e),f=FT(e),u=OT(r),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jl).join(`
`),m.length>0&&(m+=`
`)):(_=[$_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jl).join(`
`),m=[$_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?se.tonemapping_pars_fragment:"",e.toneMapping!==ds?NT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,LT("linearToOutputTexel",e.outputColorSpace),UT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jl).join(`
`)),o=zp(o),o=q_(o,e),o=Y_(o,e),a=zp(a),a=q_(a,e),a=Y_(a,e),o=Z_(o),a=Z_(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,b=g+m+a,v=G_(i,i.VERTEX_SHADER,y),T=G_(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(v)||"",D=i.getShaderInfoLog(T)||"",I=U.trim(),z=L.trim(),H=D.trim(),B=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,T);else{let W=X_(i,v,"vertex"),R=X_(i,T,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+W+`
`+R)}else I!==""?$t("WebGLProgram: Program Info Log:",I):(z===""||H==="")&&(J=!1);J&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:H,prefix:m}})}i.deleteShader(v),i.deleteShader(T),x=new oa(i,p),S=BT(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,CT)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=RT++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}function KT(s){return s===gr||s===ql||s===Yl}function QT(s,t,e,n,i,r){let o=new fl,a=new kp,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,A,U,L){let D=A.fog,I=U.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||z,H),J=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let R=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=R!==void 0?R.length:0,bt=0;I.morphAttributes.position!==void 0&&(bt=1),I.morphAttributes.normal!==void 0&&(bt=2),I.morphAttributes.color!==void 0&&(bt=3);let ft,X,at,mt;if(J){let it=ms[J];ft=it.vertexShader,X=it.fragmentShader}else{ft=x.vertexShader,X=x.fragmentShader;let it=a.getVertexShaderStage(x),It=a.getFragmentShaderStage(x);a.update(x,it,It),at=it.id,mt=It.id}let St=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Nt=U.isInstancedMesh===!0,re=U.isBatchedMesh===!0,Rt=!!x.map,Yt=!!x.matcap,Ot=!!B,Vt=Ot&&B.isPMREMTexture===!0,fe=!!x.aoMap,ne=!!x.lightMap,$=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,De=!!x.displacementMap,lt=!!x.emissiveMap,rt=!!x.metalnessMap,Ct=!!x.roughnessMap,gt=x.anisotropy>0,F=x.clearcoat>0,Zt=x.diffuseRoughness>0,Bt=x.dispersion>0,zt=x.retroreflectivity>0,ot=x.iridescence>0,qt=x.sheen>0,At=x.transmission>0,Ut=gt&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,ct=Zt&&!!x.diffuseRoughnessMap,et=ot&&!!x.iridescenceMap,pt=ot&&!!x.iridescenceThicknessMap,Mt=qt&&!!x.sheenColorMap,q=qt&&!!x.sheenRoughnessMap,tt=!!x.specularMap,_t=!!x.specularColorMap,N=!!x.specularIntensityMap,Q=At&&!!x.transmissionMap,K=At&&!!x.thicknessMap,xt=!!x.gradientMap,dt=!!x.alphaMap,vt=x.alphaTest>0,ut=!!x.alphaHash,yt=!!x.extensions,st=ds;x.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(st=s.toneMapping);let nt=Vt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,wt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:X,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:re,batchingColor:re&&U._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&U.instanceColor!==null,instancingMorph:Nt&&U.morphTexture!==null,outputColorSpace:St===null?s.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Yt,envMap:Ot,envMapMode:Ot&&B.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?nt.length-1:null,envMapSize:Vt?nt[0].width:null,aoMap:fe,lightMap:ne,bumpMap:$,normalMap:oe,displacementMap:De,emissiveMap:lt,normalMapObjectSpace:oe&&x.normalMapType===g_,normalMapTangentSpace:oe&&x.normalMapType===Zl,packedNormalMap:oe&&x.normalMapType===Zl&&KT(x.normalMap.format),metalnessMap:rt,roughnessMap:Ct,anisotropy:gt,anisotropyMap:Ut,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:Zt,diffuseRoughnessMap:ct,dispersion:Bt,retroreflection:zt,iridescence:ot,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:qt,sheenColorMap:Mt,sheenRoughnessMap:q,specularMap:tt,specularColorMap:_t,specularIntensityMap:N,transmission:At,transmissionMap:Q,thicknessMap:K,gradientMap:xt,opaque:x.transparent===!1&&x.blending===na&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:vt,alphaHash:ut,combine:x.combine,mapUv:Rt&&u(x.map.channel),aoMapUv:fe&&u(x.aoMap.channel),lightMapUv:ne&&u(x.lightMap.channel),bumpMapUv:$&&u(x.bumpMap.channel),normalMapUv:oe&&u(x.normalMap.channel),displacementMapUv:De&&u(x.displacementMap.channel),emissiveMapUv:lt&&u(x.emissiveMap.channel),metalnessMapUv:rt&&u(x.metalnessMap.channel),roughnessMapUv:Ct&&u(x.roughnessMap.channel),anisotropyMapUv:Ut&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&u(x.sheenRoughnessMap.channel),specularMapUv:tt&&u(x.specularMap.channel),specularColorMapUv:_t&&u(x.specularColorMap.channel),specularIntensityMapUv:N&&u(x.specularIntensityMap.channel),transmissionMapUv:Q&&u(x.transmissionMap.channel),thicknessMapUv:K&&u(x.thicknessMap.channel),alphaMapUv:dt&&u(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(oe||gt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Rt||dt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(it=>it.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:lt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bi,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=f[x.type],P;if(S){let A=ms[S];P=zs.clone(A.uniforms)}else P=x.uniforms;return P}function b(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new $T(s,S,x,i),l.push(P),h.set(S,P)),P}function v(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:E}}function jT(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function tE(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function J_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function K_(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,_,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function c(f,u,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let b=a(f,u,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function l(f,u,p,_,m,g){let y=a(f,u,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||tE),n.length>1&&n.sort(u||J_),i.length>1&&i.sort(u||J_)}function d(){for(let f=t,u=s.length;f<u;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:h}}function eE(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new K_,s.set(n,[o])):i>=r.length?(o=new K_,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function nE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Jt};break;case"SpotLight":e={position:new k,direction:new k,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function iE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function rE(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function oE(s){let t=new nE,e=iE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,r=new we,o=new we;function a(l){let h=0,d=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,y=0,b=0,v=0,T=0,E=0,x=0,S=0,P=0,A=0;l.sort(rE);for(let L=0,D=l.length;L<D;L++){let I=l[L],z=I.color,H=I.intensity,B=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gr?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*H,d+=z.g*H,f+=z.b*H;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],H);A++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let R=I.shadow,j=e.get(I);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=J;let bt=R.getViewportCount();for(let ft=0;ft<bt;ft++)n.sunShadowMatrix[_+ft]=R.getMatrix(ft),n.sunShadowCascade[_+ft]=R._cascadeData[ft];_+=bt,p++}n.sun[u]=W,u++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let R=I.shadow,j=e.get(I);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize=R.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(z).multiplyScalar(H),W.distance=B,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[y]=W;let R=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,R.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=R.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize=R.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=J,x++}y++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(z).multiplyScalar(H),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=W,b++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let R=I.shadow,j=e.get(I);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize=R.mapSize,j.shadowCameraNear=R.camera.near,j.shadowCameraFar=R.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(H),W.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[v]=W,v++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.sunLength!==u||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==b||U.hemiLength!==v||U.numSunShadows!==p||U.numDirectionalShadows!==T||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==S||U.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,U.sunLength=u,U.directionalLength=m,U.pointLength=g,U.spotLength=y,U.rectAreaLength=b,U.hemiLength=v,U.numSunShadows=p,U.numDirectionalShadows=T,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=S,U.numLightProbes=A,n.version=sE++)}function c(l,h){let d=0,f=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let v=l[y];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Q_(s){let t=new oE(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function aE(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Q_(s),t.set(i,[a])):r>=o.length?(a=new Q_(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function fE(s,t,e){let n=new cr,i=new Dt,r=new Dt,o=new He,a=new Zh,c=new $h,l={},h=e.maxTextureSize,d={[mr]:mn,[mn]:mr,[bi]:bi},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:lE,fragmentShader:cE}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ze;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let g=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Y0&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nl);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Us),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=E.length;I<z;I++){let H=E[I],B=H.shadow;if(B===void 0){$t("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let J=B.getFrameExtents();i.multiply(J),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,B.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ea){if(H.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new pn(i.x,i.y,{format:gr,type:Rn,minFilter:ti,magFilter:ti,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Ns(i.x,i.y,Oi),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Ds,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wn,B.map.depthTexture.magFilter=wn}else H.isPointLight?(B.map=new Kl(i.x),B.map.depthTexture=new yl(i.x,Ji)):(B.map=new pn(i.x,i.y),B.map.depthTexture=new Ns(i.x,i.y,Ji)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Ds,this.type===Nl?(B.map.depthTexture.compareFunction=W?gp:mp,B.map.depthTexture.minFilter=ti,B.map.depthTexture.magFilter=ti):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wn,B.map.depthTexture.magFilter=wn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let R=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,S);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let bt=0;bt<R;bt++){let ft=B.getCamera(bt);if(H.isPointLight){let X=B.camera,at=B.matrix,mt=H.distance||X.far;mt!==X.far&&(X.far=mt,X.updateProjectionMatrix()),$l.setFromMatrixPosition(H.matrixWorld),X.position.copy($l),Up.copy(X.position),Up.add(hE[bt]),X.up.copy(uE[bt]),X.lookAt(Up),X.updateMatrixWorld(),at.makeTranslation(-$l.x,-$l.y,-$l.z),j_.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(j_,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(B.map),s.clear());let X=B.getViewport(bt);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(o)}n=B.getFrustum(bt),v(x,S,ft,H,j,this.type)}B.isPointLightShadow!==!0&&this.type===ea&&y(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,A,U)};function y(E,x){let S=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new pn(i.x,i.y,{format:gr,type:Rn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,S,f,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,S,u,_,null)}function b(E,x,S,P){let A=null,U=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)A=U;else if(A=S.isPointLight===!0?c:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,D=x.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let z=I[D];z===void 0&&(z=A.clone(),I[D]=z,x.addEventListener("dispose",T)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,P===ea?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=s.properties.get(A);L.light=S}return A}function v(E,x,S,P,A,U){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===ea)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let I=t.update(E),z=E.material;if(Array.isArray(z)){let H=I.groups;for(let B=0,J=H.length;B<J;B++){let W=H[B],R=z[W.materialIndex];if(R&&R.visible){let j=b(E,R,P,U);E.onBeforeShadow(s,E,x,S,I,j,W),s.renderBufferDirect(S,null,I,j,E,W),E.onAfterShadow(s,E,x,S,I,j,W)}}}else if(z.visible){let H=b(E,z,P,U);E.onBeforeShadow(s,E,x,S,I,H,null),s.renderBufferDirect(S,null,I,H,E,null),E.onAfterShadow(s,E,x,S,I,H,null)}}let D=E.children;for(let I=0,z=D.length;I<z;I++)v(D[I],x,S,P,A,U)}function T(E){E.target.removeEventListener("dispose",T);for(let S in l){let P=l[S],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function dE(s,t){function e(){let N=!1,Q=new He,K=null,xt=new He(0,0,0,0);return{setMask:function(dt){K!==dt&&!N&&(s.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){N=dt},setClear:function(dt,vt,ut,yt,st){st===!0&&(dt*=yt,vt*=yt,ut*=yt),Q.set(dt,vt,ut,yt),xt.equals(Q)===!1&&(s.clearColor(dt,vt,ut,yt),xt.copy(Q))},reset:function(){N=!1,K=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,K=null,xt=null,dt=null;return{setReversed:function(vt){if(Q!==vt){let ut=t.get("EXT_clip_control");vt?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),Q=vt;let yt=dt;dt=null,this.setClear(yt)}},getReversed:function(){return Q},setTest:function(vt){vt?ht(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(vt){K!==vt&&!N&&(s.depthMask(vt),K=vt)},setFunc:function(vt){if(Q&&(vt=A_[vt]),xt!==vt){switch(vt){case Mh:s.depthFunc(s.NEVER);break;case bh:s.depthFunc(s.ALWAYS);break;case wh:s.depthFunc(s.LESS);break;case ko:s.depthFunc(s.LEQUAL);break;case Th:s.depthFunc(s.EQUAL);break;case Eh:s.depthFunc(s.GEQUAL);break;case Ah:s.depthFunc(s.GREATER);break;case Ch:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=vt}},setLocked:function(vt){N=vt},setClear:function(vt){dt!==vt&&(dt=vt,Q&&(vt=1-vt),s.clearDepth(vt))},reset:function(){N=!1,K=null,xt=null,dt=null,Q=!1}}}function i(){let N=!1,Q=null,K=null,xt=null,dt=null,vt=null,ut=null,yt=null,st=null;return{setTest:function(nt){N||(nt?ht(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(nt){Q!==nt&&!N&&(s.stencilMask(nt),Q=nt)},setFunc:function(nt,wt,it){(K!==nt||xt!==wt||dt!==it)&&(s.stencilFunc(nt,wt,it),K=nt,xt=wt,dt=it)},setOp:function(nt,wt,it){(vt!==nt||ut!==wt||yt!==it)&&(s.stencilOp(nt,wt,it),vt=nt,ut=wt,yt=it)},setLocked:function(nt){N=nt},setClear:function(nt){st!==nt&&(s.clearStencil(nt),st=nt)},reset:function(){N=!1,Q=null,K=null,xt=null,dt=null,vt=null,ut=null,yt=null,st=null}}}let r=new e,o=new n,a=new i,c={},l=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],_=null,m=!1,g=null,y=null,b=null,v=null,T=null,E=null,x=null,S=new Jt(0,0,0),P=0,A=!1,U=null,L=null,D=null,I=null,z=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let R=null,j={},bt=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),X=new He().fromArray(bt),at=new He().fromArray(ft);function mt(N,Q,K,xt){let dt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(N,vt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<K;ut++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(Q+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return vt}let St={};St[s.TEXTURE_2D]=mt(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(ko),$(!1),oe(ip),ht(s.CULL_FACE),fe(Us);function ht(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function re(N,Q){return f[N]!==Q?(s.bindFramebuffer(N,Q),f[N]=Q,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Rt(N,Q){let K=p,xt=!1;if(N){K=u.get(Q),K===void 0&&(K=[],u.set(Q,K));let dt=N.textures;if(K.length!==dt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,ut=dt.length;vt<ut;vt++)K[vt]=s.COLOR_ATTACHMENT0+vt;K.length=dt.length,xt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,xt=!0);xt&&s.drawBuffers(K)}function Yt(N){return _!==N?(s.useProgram(N),_=N,!0):!1}let Ot={[Yr]:s.FUNC_ADD,[$0]:s.FUNC_SUBTRACT,[J0]:s.FUNC_REVERSE_SUBTRACT};Ot[K0]=s.MIN,Ot[Q0]=s.MAX;let Vt={[j0]:s.ZERO,[t_]:s.ONE,[e_]:s.SRC_COLOR,[op]:s.SRC_ALPHA,[a_]:s.SRC_ALPHA_SATURATE,[r_]:s.DST_COLOR,[i_]:s.DST_ALPHA,[n_]:s.ONE_MINUS_SRC_COLOR,[ap]:s.ONE_MINUS_SRC_ALPHA,[o_]:s.ONE_MINUS_DST_COLOR,[s_]:s.ONE_MINUS_DST_ALPHA,[l_]:s.CONSTANT_COLOR,[c_]:s.ONE_MINUS_CONSTANT_COLOR,[h_]:s.CONSTANT_ALPHA,[u_]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(N,Q,K,xt,dt,vt,ut,yt,st,nt){if(N===Us){m===!0&&(Nt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),N!==Z0){if(N!==g||nt!==A){if((y!==Yr||T!==Yr)&&(s.blendEquation(s.FUNC_ADD),y=Yr,T=Yr),nt)switch(N){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFunc(s.ONE,s.ONE);break;case sp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",N);break}else switch(N){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sp:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",N);break}b=null,v=null,E=null,x=null,S.set(0,0,0),P=0,g=N,A=nt}return}dt=dt||Q,vt=vt||K,ut=ut||xt,(Q!==y||dt!==T)&&(s.blendEquationSeparate(Ot[Q],Ot[dt]),y=Q,T=dt),(K!==b||xt!==v||vt!==E||ut!==x)&&(s.blendFuncSeparate(Vt[K],Vt[xt],Vt[vt],Vt[ut]),b=K,v=xt,E=vt,x=ut),(yt.equals(S)===!1||st!==P)&&(s.blendColor(yt.r,yt.g,yt.b,st),S.copy(yt),P=st),g=N,A=!1}function ne(N,Q){N.side===bi?Nt(s.CULL_FACE):ht(s.CULL_FACE);let K=N.side===mn;Q&&(K=!K),$(K),N.blending===na&&N.transparent===!1?fe(Us):fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;a.setTest(xt),xt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){U!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),U=N)}function oe(N){N!==X0?(ht(s.CULL_FACE),N!==L&&(N===ip?s.cullFace(s.BACK):N===q0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),L=N}function De(N){N!==D&&(B&&s.lineWidth(N),D=N)}function lt(N,Q,K){N?(ht(s.POLYGON_OFFSET_FILL),(I!==Q||z!==K)&&(I=Q,z=K,o.getReversed()&&(Q=-Q,K=-K),s.polygonOffset(Q,K))):Nt(s.POLYGON_OFFSET_FILL)}function rt(N){N?ht(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=s.TEXTURE0+H-1),R!==N&&(s.activeTexture(N),R=N)}function gt(N,Q,K){K===void 0&&(R===null?K=s.TEXTURE0+H-1:K=R);let xt=j[K];xt===void 0&&(xt={type:void 0,texture:void 0},j[K]=xt),(xt.type!==N||xt.texture!==Q)&&(R!==K&&(s.activeTexture(K),R=K),s.bindTexture(N,Q||St[N]),xt.type=N,xt.texture=Q)}function F(){let N=j[R];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Zt(){try{s.compressedTexImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Bt(){try{s.compressedTexImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function zt(){try{s.texSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function ot(){try{s.texSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function qt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function At(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Ut(){try{s.texStorage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function C(){try{s.texStorage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function M(){try{s.texImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function V(){try{s.texImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function ct(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function et(N,Q){d[N]!==Q&&(s.pixelStorei(N,Q),d[N]=Q)}function pt(N){X.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function Mt(N){at.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function q(N,Q){let K=l.get(Q);K===void 0&&(K=new WeakMap,l.set(Q,K));let xt=K.get(N);xt===void 0&&(xt=s.getUniformBlockIndex(Q,N.name),s.uniformBlockBinding(Q,xt,xt),K.set(N,xt))}function tt(N,Q,K){let dt=l.get(Q).get(N);c[dt]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,K),c[dt]=K)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},R=null,j={},f={},c={},u=new WeakMap,p=[],_=null,m=!1,g=null,y=null,b=null,v=null,T=null,E=null,x=null,S=new Jt(0,0,0),P=0,A=!1,U=null,L=null,D=null,I=null,z=null,X.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Nt,bindFramebuffer:re,drawBuffers:Rt,useProgram:Yt,setBlending:fe,setMaterial:ne,setFlipSided:$,setCullFace:oe,setLineWidth:De,setPolygonOffset:lt,setScissorTest:rt,activeTexture:Ct,bindTexture:gt,unbindTexture:F,compressedTexImage2D:Zt,compressedTexImage3D:Bt,texImage2D:M,texImage3D:V,pixelStorei:et,getParameter:ct,updateUBOMapping:q,uniformBlockBinding:tt,texStorage2D:Ut,texStorage3D:C,texSubImage2D:zt,texSubImage3D:ot,compressedTexSubImage2D:qt,compressedTexSubImage3D:At,scissor:pt,viewport:Mt,reset:_t}}function pE(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return m?new OffscreenCanvas(C,M):hl("canvas")}function y(C,M,V){let ct=1,et=Ut(C);if((et.width>V||et.height>V)&&(ct=V/Math.max(et.width,et.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(ct*et.width),Mt=Math.floor(ct*et.height);f===void 0&&(f=g(pt,Mt));let q=M?g(pt,Mt):f;return q.width=pt,q.height=Mt,q.getContext("2d").drawImage(C,0,0,pt,Mt),$t("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+Mt+")."),q}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function b(C){return C.generateMipmaps}function v(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(C,M,V,ct,et,pt=!1){if(C!==null){if(s[C]!==void 0)return s[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=M;if(M===s.RED&&(V===s.FLOAT&&(q=s.R32F),V===s.HALF_FLOAT&&(q=s.R16F),V===s.UNSIGNED_BYTE&&(q=s.R8),V===s.UNSIGNED_SHORT&&Mt&&(q=Mt.R16_EXT),V===s.SHORT&&Mt&&(q=Mt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.R8UI),V===s.UNSIGNED_SHORT&&(q=s.R16UI),V===s.UNSIGNED_INT&&(q=s.R32UI),V===s.BYTE&&(q=s.R8I),V===s.SHORT&&(q=s.R16I),V===s.INT&&(q=s.R32I)),M===s.RG&&(V===s.FLOAT&&(q=s.RG32F),V===s.HALF_FLOAT&&(q=s.RG16F),V===s.UNSIGNED_BYTE&&(q=s.RG8),V===s.UNSIGNED_SHORT&&Mt&&(q=Mt.RG16_EXT),V===s.SHORT&&Mt&&(q=Mt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RG8UI),V===s.UNSIGNED_SHORT&&(q=s.RG16UI),V===s.UNSIGNED_INT&&(q=s.RG32UI),V===s.BYTE&&(q=s.RG8I),V===s.SHORT&&(q=s.RG16I),V===s.INT&&(q=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(q=s.RGB16UI),V===s.UNSIGNED_INT&&(q=s.RGB32UI),V===s.BYTE&&(q=s.RGB8I),V===s.SHORT&&(q=s.RGB16I),V===s.INT&&(q=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),V===s.UNSIGNED_INT&&(q=s.RGBA32UI),V===s.BYTE&&(q=s.RGBA8I),V===s.SHORT&&(q=s.RGBA16I),V===s.INT&&(q=s.RGBA32I)),M===s.RGB&&(V===s.UNSIGNED_SHORT&&Mt&&(q=Mt.RGB16_EXT),V===s.SHORT&&Mt&&(q=Mt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),M===s.RGBA){let tt=pt?cl:ce.getTransfer(et);V===s.FLOAT&&(q=s.RGBA32F),V===s.HALF_FLOAT&&(q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(q=tt===_e?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&Mt&&(q=Mt.RGBA16_EXT),V===s.SHORT&&Mt&&(q=Mt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(C,M){let V;return C?M===null||M===Ji||M===Jr?V=s.DEPTH24_STENCIL8:M===Oi?V=s.DEPTH32F_STENCIL8:M===sa&&(V=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ji||M===Jr?V=s.DEPTH_COMPONENT24:M===Oi?V=s.DEPTH_COMPONENT32F:M===sa&&(V=s.DEPTH_COMPONENT16),V}function S(C,M){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==wn&&C.minFilter!==ti?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function P(C){let M=new WeakRef(C);n.get(C).__ref=M,p.add(M),_.register(C,M,M)}function A(C){let M=n.get(C).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function U(C){D(C.target)}function L(C){I(C.target)}function D(C){C.removeEventListener("dispose",U),A(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",L),A(C),J(C)}function z(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):D(M))}p.clear(),d.clear()}function H(C){let M=n.get(C);if(M.__webglInit===void 0)return;let V=C.source,ct=u.get(V);if(ct){let et=ct[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(C),Object.keys(ct).length===0&&u.delete(V)}n.remove(C)}function B(C){let M=n.get(C);s.deleteTexture(M.__webglTexture);let V=C.source,ct=u.get(V);delete ct[M.__cacheKey],o.memory.textures--}function J(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let pt=0;pt<M.__webglFramebuffer[et].length;pt++)s.deleteFramebuffer(M.__webglFramebuffer[et][pt]);else s.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)s.deleteFramebuffer(M.__webglFramebuffer[et]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ct=C.textures;for(let et=0,pt=ct.length;et<pt;et++){let Mt=n.get(ct[et]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(ct[et])}n.remove(C)}let W=0;function R(){W=0}function j(){return W}function bt(C){W=C}function ft(){let C=W;return C>=i.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,C}function X(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function at(C,M){let V=n.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ct=C.image;if(ct===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function mt(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ne(V,C,M);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function St(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ne(V,C,M);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function ht(C,M){let V=n.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let Nt={[Rh]:s.REPEAT,[os]:s.CLAMP_TO_EDGE,[Ph]:s.MIRRORED_REPEAT},re={[wn]:s.NEAREST,[p_]:s.NEAREST_MIPMAP_NEAREST,[Hl]:s.NEAREST_MIPMAP_LINEAR,[ti]:s.LINEAR,[uu]:s.LINEAR_MIPMAP_NEAREST,[Fs]:s.LINEAR_MIPMAP_LINEAR},Rt={[x_]:s.NEVER,[_p]:s.ALWAYS,[v_]:s.LESS,[mp]:s.LEQUAL,[y_]:s.EQUAL,[gp]:s.GEQUAL,[S_]:s.GREATER,[M_]:s.NOTEQUAL};function Yt(C,M){if(M.type===Oi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ti||M.magFilter===uu||M.magFilter===Hl||M.magFilter===Fs||M.minFilter===ti||M.minFilter===uu||M.minFilter===Hl||M.minFilter===Fs)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Nt[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Nt[M.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Nt[M.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,re[M.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wn||M.minFilter!==Hl&&M.minFilter!==Fs||M.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ot(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",U),P(M));let ct=M.source,et=u.get(ct);et===void 0&&(et={},u.set(ct,et));let pt=X(M);if(pt!==C.__cacheKey){et[pt]===void 0&&(et[pt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[pt].usedTimes++;let Mt=et[C.__cacheKey];Mt!==void 0&&(et[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&B(M)),C.__cacheKey=pt,C.__webglTexture=et[pt].texture}return V}function Vt(C,M,V){return Math.floor(Math.floor(C/V)/M)}function fe(C,M,V,ct){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,V,ct,M.data);else{pt.sort((N,Q)=>N.start-Q.start);let Mt=0;for(let N=1;N<pt.length;N++){let Q=pt[Mt],K=pt[N],xt=Q.start+Q.count,dt=Vt(K.start,M.width,4),vt=Vt(Q.start,M.width,4);K.start<=xt+1&&dt===vt&&Vt(K.start+K.count-1,M.width,4)===dt?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++Mt,pt[Mt]=K)}pt.length=Mt+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let N=0,Q=pt.length;N<Q;N++){let K=pt[N],xt=Math.floor(K.start/4),dt=Math.ceil(K.count/4),vt=xt%M.width,ut=Math.floor(xt/M.width),yt=dt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(s.TEXTURE_2D,0,vt,ut,yt,st,V,ct,M.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function ne(C,M,V){let ct=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=s.TEXTURE_3D);let et=Ot(C,M),pt=M.source;e.bindTexture(ct,C.__webglTexture,s.TEXTURE0+V);let Mt=n.get(pt);if(pt.version!==Mt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=ce.getPrimaries(ce.workingColorSpace),nt=M.colorSpace===Bs?null:ce.getPrimaries(M.colorSpace),wt=M.colorSpace===Bs||st===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=y(M.image,!1,i.maxTextureSize);tt=At(M,tt);let _t=r.convert(M.format,M.colorSpace),N=r.convert(M.type),Q=E(M.internalFormat,_t,N,M.normalized,M.colorSpace,M.isVideoTexture);Yt(ct,M);let K,xt=M.mipmaps,dt=M.isVideoTexture!==!0,vt=Mt.__version===void 0||et===!0,ut=pt.dataReady,yt=S(M,tt);if(M.isDepthTexture)Q=x(M.format===Os,M.type),vt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,Q,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Q,tt.width,tt.height,0,_t,N,null));else if(M.isDataTexture)if(xt.length>0){dt&&vt&&e.texStorage2D(s.TEXTURE_2D,yt,Q,xt[0].width,xt[0].height);for(let st=0,nt=xt.length;st<nt;st++)K=xt[st],dt?ut&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,K.width,K.height,_t,N,K.data):e.texImage2D(s.TEXTURE_2D,st,Q,K.width,K.height,0,_t,N,K.data);M.generateMipmaps=!1}else dt?(vt&&e.texStorage2D(s.TEXTURE_2D,yt,Q,tt.width,tt.height),ut&&fe(M,tt,_t,N)):e.texImage2D(s.TEXTURE_2D,0,Q,tt.width,tt.height,0,_t,N,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Q,xt[0].width,xt[0].height,tt.depth);for(let st=0,nt=xt.length;st<nt;st++)if(K=xt[st],M.format!==Ki)if(_t!==null)if(dt){if(ut)if(M.layerUpdates.size>0){let wt=Ap(K.width,K.height,M.format,M.type);for(let it of M.layerUpdates){let It=K.data.subarray(it*wt/K.data.BYTES_PER_ELEMENT,(it+1)*wt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,it,K.width,K.height,1,_t,It)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,tt.depth,_t,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Q,K.width,K.height,tt.depth,0,K.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,tt.depth,_t,N,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Q,K.width,K.height,tt.depth,0,_t,N,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{dt&&vt&&e.texStorage2D(s.TEXTURE_2D,yt,Q,xt[0].width,xt[0].height);for(let st=0,nt=xt.length;st<nt;st++)K=xt[st],M.format!==Ki?_t!==null?dt?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,K.width,K.height,_t,K.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Q,K.width,K.height,0,K.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?ut&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,K.width,K.height,_t,N,K.data):e.texImage2D(s.TEXTURE_2D,st,Q,K.width,K.height,0,_t,N,K.data)}else if(M.isDataArrayTexture)if(dt){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Q,tt.width,tt.height,tt.depth),ut)if(M.layerUpdates.size>0){let st=Ap(tt.width,tt.height,M.format,M.type);for(let nt of M.layerUpdates){let wt=tt.data.subarray(nt*st/tt.data.BYTES_PER_ELEMENT,(nt+1)*st/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,tt.width,tt.height,1,_t,N,wt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,_t,N,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,tt.width,tt.height,tt.depth,0,_t,N,tt.data);else if(M.isData3DTexture)dt?(vt&&e.texStorage3D(s.TEXTURE_3D,yt,Q,tt.width,tt.height,tt.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,_t,N,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Q,tt.width,tt.height,tt.depth,0,_t,N,tt.data);else if(M.isFramebufferTexture){if(vt)if(dt)e.texStorage2D(s.TEXTURE_2D,yt,Q,tt.width,tt.height);else{let st=tt.width,nt=tt.height;for(let wt=0;wt<yt;wt++)e.texImage2D(s.TEXTURE_2D,wt,Q,st,nt,0,_t,N,null),st>>=1,nt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),tt.parentNode!==st){st.appendChild(tt),d.add(M),st.onpaint=nt=>{let wt=nt.changedElements;for(let it of d)wt.includes(it.image)&&(it.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let wt=s.RGBA,it=s.RGBA,It=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,wt,it,It,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xt.length>0){if(dt&&vt){let st=Ut(xt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Q,st.width,st.height)}for(let st=0,nt=xt.length;st<nt;st++)K=xt[st],dt?ut&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,_t,N,K):e.texImage2D(s.TEXTURE_2D,st,Q,_t,N,K);M.generateMipmaps=!1}else if(dt){if(vt){let st=Ut(tt);e.texStorage2D(s.TEXTURE_2D,yt,Q,st.width,st.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,N,tt)}else e.texImage2D(s.TEXTURE_2D,0,Q,_t,N,tt);b(M)&&M.mipmapsAutoUpdate===!0&&v(ct),Mt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function $(C,M,V){if(M.image.length!==6)return;let ct=Ot(C,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);let pt=n.get(et);if(et.version!==pt.__version||ct===!0){e.activeTexture(s.TEXTURE0+V);let Mt=ce.getPrimaries(ce.workingColorSpace),q=M.colorSpace===Bs?null:ce.getPrimaries(M.colorSpace),tt=M.colorSpace===Bs||Mt===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _t=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let it=0;it<6;it++)!_t&&!N?Q[it]=y(M.image[it],!0,i.maxCubemapSize):Q[it]=N?M.image[it].image:M.image[it],Q[it]=At(M,Q[it]);let K=Q[0],xt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),vt=E(M.internalFormat,xt,dt,M.normalized,M.colorSpace),ut=M.isVideoTexture!==!0,yt=pt.__version===void 0||ct===!0,st=et.dataReady,nt=S(M,K);Yt(s.TEXTURE_CUBE_MAP,M);let wt;if(M.isDepthTexture){if(vt=x(M.format===Os,M.type),yt)if(ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,vt,K.width,K.height);else for(let it=0;it<6;it++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,vt,K.width,K.height,0,xt,dt,null)}else if(_t){ut&&yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,vt,K.width,K.height);for(let it=0;it<6;it++){wt=Q[it].mipmaps;for(let It=0;It<wt.length;It++){let ue=wt[It];M.format!==Ki?xt!==null?ut?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,ue.width,ue.height,xt,ue.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,vt,ue.width,ue.height,0,ue.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,ue.width,ue.height,xt,dt,ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,vt,ue.width,ue.height,0,xt,dt,ue.data)}}}else{if(wt=M.mipmaps,ut&&yt){wt.length>0&&nt++;let it=Ut(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,vt,it.width,it.height)}for(let it=0;it<6;it++)if(N){ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Q[it].width,Q[it].height,xt,dt,Q[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,vt,Q[it].width,Q[it].height,0,xt,dt,Q[it].data);for(let It=0;It<wt.length;It++){let te=wt[It].image[it].image;ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,te.width,te.height,xt,dt,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,vt,te.width,te.height,0,xt,dt,te.data)}}else{ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,xt,dt,Q[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,vt,xt,dt,Q[it]);for(let It=0;It<wt.length;It++){let ue=wt[It];ut?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,xt,dt,ue.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,vt,xt,dt,ue.image[it])}}}b(M)&&M.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),pt.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oe(C,M,V,ct,et,pt){let Mt=r.convert(V.format,V.colorSpace),q=r.convert(V.type),tt=E(V.internalFormat,Mt,q,V.normalized,V.colorSpace),_t=n.get(M),N=n.get(V);if(N.__renderTarget=M,!_t.__hasExternalTextures){let Q=Math.max(1,M.width>>pt),K=Math.max(1,M.height>>pt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,tt,Q,K,M.depth,0,Mt,q,null):e.texImage2D(et,pt,tt,Q,K,0,Mt,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ot(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,et,N.__webglTexture,0,zt(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,et,N.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function De(C,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer){let ct=M.depthTexture,et=ct&&ct.isDepthTexture?ct.type:null,pt=x(M.stencilBuffer,et),Mt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt(M),pt,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt(M),pt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,pt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,C)}else{let ct=M.textures;for(let et=0;et<ct.length;et++){let pt=ct[et],Mt=r.convert(pt.format,pt.colorSpace),q=r.convert(pt.type),tt=E(pt.internalFormat,Mt,q,pt.normalized,pt.colorSpace);ot(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt(M),tt,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt(M),tt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,tt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(C,M,V){let ct=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);et.__renderTarget=M;let pt=ct?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||pt.width!==M.width||pt.height!==M.height)&&(pt.width=M.width,pt.height=M.height,M.depthTexture.needsUpdate=!0),ct?ht(M.depthTexture,0):at(M.depthTexture,0);let Mt=et.__webglTexture,q=zt(M),tt=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,_t=M.depthTexture.format===Os?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ds)ot(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,tt,Mt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,_t,tt,Mt,0);else if(M.depthTexture.format===Os)ot(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,tt,Mt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,_t,tt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let M=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ct){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ct.removeEventListener("dispose",et)};ct.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=ct}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ct=0;ct<6;ct++)lt(M.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?lt(M.__webglFramebuffer[0],C,0):lt(M.__webglFramebuffer,C,0);else if(V){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]===void 0)M.__webglDepthbuffer[ct]=s.createRenderbuffer(),De(M.__webglDepthbuffer[ct],C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),De(M.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(C,M,V){let ct=n.get(C);M!==void 0&&oe(ct.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&rt(C)}function gt(C){let M=C.texture,V=n.get(C),ct=n.get(M);C.addEventListener("dispose",L),P(C);let et=C.textures,pt=C.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=M.version,o.memory.textures++),pt){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(M.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let tt=0;tt<M.mipmaps.length;tt++)V.__webglFramebuffer[q][tt]=s.createFramebuffer()}else V.__webglFramebuffer[q]=s.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<M.mipmaps.length;q++)V.__webglFramebuffer[q]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let q=0,tt=et.length;q<tt;q++){let _t=n.get(et[q]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){let tt=et[q];V.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let _t=r.convert(tt.format,tt.colorSpace),N=r.convert(tt.type),Q=E(tt.internalFormat,_t,N,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),K=zt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,Q,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,V.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),De(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,M);for(let q=0;q<6;q++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)oe(V.__webglFramebuffer[q][tt],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt);else oe(V.__webglFramebuffer[q],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);b(M)?v(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let q=0,tt=et.length;q<tt;q++){let _t=et[q],N=n.get(_t),Q=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,N.__webglTexture),Yt(Q,_t),oe(V.__webglFramebuffer,C,_t,s.COLOR_ATTACHMENT0+q,Q,0),b(_t)&&v(Q)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,ct.__webglTexture),Yt(q,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)oe(V.__webglFramebuffer[tt],C,M,s.COLOR_ATTACHMENT0,q,tt);else oe(V.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,q,0);b(M)?v(q):M.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&rt(C)}function F(C){let M=C.textures;for(let V=0,ct=M.length;V<ct;V++){let et=M[V];if(b(et)&&et.mipmapsAutoUpdate===!0){let pt=T(C),Mt=n.get(et).__webglTexture;e.bindTexture(pt,Mt),v(pt),e.unbindTexture()}}}let Zt=[];function Bt(C){if(C.samples>0){if(ot(C)===!1){let M=C.textures,V=C.width,ct=C.height,et=s.COLOR_BUFFER_BIT,pt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(C),q=M.length>1;if(q)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let N=n.get(M[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,V,ct,0,0,V,ct,et,s.NEAREST),c===!0&&(Zt.length=0,Zt.push(s.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Zt.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let N=n.get(M[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function zt(C){return Math.min(i.maxSamples,C.samples)}function ot(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qt(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function At(C,M){let V=C.colorSpace,ct=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==ll&&V!==Bs&&(ce.getTransfer(V)===_e?(ct!==Ki||et!==hi)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",V)),M}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ft,this.resetTextureUnits=R,this.getTextureUnits=j,this.setTextureUnits=bt,this.setTexture2D=at,this.setTexture2DArray=mt,this.setTexture3D=St,this.setTextureCube=ht,this.rebindTextures=Ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ot,this.dispose=z}function mE(s,t){function e(n,i=Bs){let r,o=ce.getTransfer(i);if(n===hi)return s.UNSIGNED_BYTE;if(n===du)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===up)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cp)return s.BYTE;if(n===hp)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===fu)return s.INT;if(n===Ji)return s.UNSIGNED_INT;if(n===Oi)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===dp)return s.ALPHA;if(n===pp)return s.RGB;if(n===Ki)return s.RGBA;if(n===Ds)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===mu)return s.RED;if(n===gu)return s.RED_INTEGER;if(n===gr)return s.RG;if(n===_u)return s.RG_INTEGER;if(n===xu)return s.RGBA_INTEGER;if(n===Vl||n===Gl||n===Wl||n===Xl)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===yu||n===Su||n===Mu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bu||n===wu||n===Tu||n===Eu||n===Au||n===ql||n===Cu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bu||n===wu)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eu)return r.COMPRESSED_R11_EAC;if(n===Au)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ql)return r.COMPRESSED_RG11_EAC;if(n===Cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ru||n===Pu||n===Iu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Vu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ru)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Iu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Du)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ku)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gu||n===Wu||n===Xu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gu)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Yu||n===Yl||n===Zu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function vE(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(xE.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yE(s,t,e,n){let i={},r={};function o(y,b){let v=b.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,b){let v=i[y.id];v===void 0&&(p(y),v=c(y),i[y.id]=v,y.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let b=s.createBuffer(),v=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,v,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function l(y){let b=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,x=v.length;E<x;E++){let S=v[E];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],E,P,T);else h(S,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,v,T){if(f(y,b,v,T)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let A=x[P],U=_(A,!0);d(A,y.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function d(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function f(y,b,v,T){let E=y.value,x=b+"_"+v;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let S=T[x],P=!1;for(let A=0;A<E.length;A++)u(E[A],S,A)===!0&&(P=!0);return P}return u(E,T,x)}function u(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let T=b[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,T=16;for(let x=0,S=b.length;x<S;x++){let P=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,U=P.length;A<U;A++){let L=P[A],D=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(b[x])||Array.isArray(L.value),z=v;for(let B=0,J=D.length;B<J;B++){let W=D[B],R=_(W,I),j=v%T,bt=j%R.boundary,ft=j+bt;v+=bt,ft!==0&&T-ft<R.storage&&(v+=T-ft),B===0&&(z=v),v+=R.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((v-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let E=v%T;return E>0&&(v+=T-E),y.__size=v,y.__cache={},this}function _(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}function ME(){return ps===null&&(ps=new gl(SE,16,16,gr,Rn),ps.name="DFG_LUT",ps.minFilter=ti,ps.magFilter=ti,ps.wrapS=os,ps.wrapT=os,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var zM,kM,HM,VM,GM,WM,XM,qM,YM,ZM,$M,JM,KM,QM,jM,tb,eb,nb,ib,sb,rb,ob,ab,lb,cb,hb,ub,fb,db,pb,mb,gb,_b,xb,vb,yb,Sb,Mb,bb,wb,Tb,Eb,Ab,Cb,Rb,Pb,Ib,Lb,Db,Nb,Ub,Fb,Ob,Bb,zb,kb,Hb,Vb,Gb,Wb,Xb,qb,Yb,Zb,$b,Jb,Kb,Qb,jb,t1,e1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,_1,x1,v1,y1,S1,M1,b1,w1,T1,E1,A1,C1,R1,P1,I1,L1,D1,N1,U1,F1,O1,B1,z1,k1,H1,V1,G1,W1,X1,q1,Y1,Z1,$1,J1,K1,Q1,j1,tw,ew,nw,iw,sw,rw,ow,aw,lw,cw,hw,uw,fw,dw,pw,mw,gw,_w,se,Pt,ms,$u,xw,ex,Kl,D_,ww,Tw,nx,ix,Ew,Aw,Cw,aa,zw,sx,rx,ox,ax,lx,cx,O_,B_,z_,k_,H_,Fp,Op,Bp,Np,oa,CT,RT,W_,DT,Ju,zT,HT,GT,XT,YT,JT,kp,Hp,sE,lE,cE,hE,uE,j_,$l,Up,gE,_E,Vp,Gp,xE,hx,SE,ps,Ku,Qi=Me(()=>{Dp();Dp();zM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kM=`#ifdef USE_ALPHAHASH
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
#endif`,HM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XM=`#ifdef USE_AOMAP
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
#endif`,qM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YM=`#ifdef USE_BATCHING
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
#endif`,ZM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$M=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QM=`#ifdef USE_IRIDESCENCE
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
#endif`,jM=`#ifdef USE_BUMPMAP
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
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lb=`#define PI 3.141592653589793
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
} // validated`,cb=`vec3 transformedNormal = objectNormal;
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
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,db=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pb="gl_FragColor = linearToOutputTexel( gl_FragColor );",mb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tb=`#ifdef USE_GRADIENTMAP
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
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ab=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ub=`PhysicalMaterial material;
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
#endif`,Fb=`uniform sampler2D dfgLUT;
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
}`,Ob=`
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
#endif`,Bb=`#if defined( RE_IndirectDiffuse )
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
#endif`,zb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zb=`#if defined( USE_POINTS_UV )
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
#endif`,$b=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qb=`#if defined( USE_MORPHCOLORS )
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
#endif`,jb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform float backgroundBlurriness;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,tw=`#define LAMBERT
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
}`,ew=`#define LAMBERT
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
}`,nw=`#define MATCAP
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
}`,iw=`#define MATCAP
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
}`,sw=`#define NORMAL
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
}`,rw=`#define NORMAL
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
}`,ow=`#define PHONG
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
}`,aw=`#define PHONG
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
}`,lw=`#define STANDARD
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
}`,cw=`#define STANDARD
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
}`,hw=`#define TOON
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
}`,uw=`#define TOON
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
}`,fw=`uniform float size;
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
}`,dw=`uniform vec3 diffuse;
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
}`,pw=`#include <common>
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
}`,mw=`uniform vec3 color;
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
}`,gw=`uniform float rotation;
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
}`,_w=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:zM,alphahash_pars_fragment:kM,alphamap_fragment:HM,alphamap_pars_fragment:VM,alphatest_fragment:GM,alphatest_pars_fragment:WM,aomap_fragment:XM,aomap_pars_fragment:qM,batching_pars_vertex:YM,batching_vertex:ZM,begin_vertex:$M,beginnormal_vertex:JM,bsdfs:KM,iridescence_fragment:QM,bumpmap_pars_fragment:jM,clipping_planes_fragment:tb,clipping_planes_pars_fragment:eb,clipping_planes_pars_vertex:nb,clipping_planes_vertex:ib,color_fragment:sb,color_pars_fragment:rb,color_pars_vertex:ob,color_vertex:ab,common:lb,defaultnormal_vertex:cb,displacementmap_pars_vertex:hb,displacementmap_vertex:ub,emissivemap_fragment:fb,emissivemap_pars_fragment:db,colorspace_fragment:pb,colorspace_pars_fragment:mb,envmap_fragment:gb,envmap_common_pars_fragment:_b,envmap_pars_fragment:xb,envmap_pars_vertex:vb,envmap_physical_pars_fragment:Pb,envmap_vertex:yb,fog_vertex:Sb,fog_pars_vertex:Mb,fog_fragment:bb,fog_pars_fragment:wb,gradientmap_pars_fragment:Tb,lightmap_pars_fragment:Eb,lights_lambert_fragment:Ab,lights_lambert_pars_fragment:Cb,lights_pars_begin:Rb,lights_toon_fragment:Ib,lights_toon_pars_fragment:Lb,lights_phong_fragment:Db,lights_phong_pars_fragment:Nb,lights_physical_fragment:Ub,lights_physical_pars_fragment:Fb,lights_fragment_begin:Ob,lights_fragment_maps:Bb,lights_fragment_end:zb,lightprobes_pars_fragment:kb,logdepthbuf_fragment:Hb,logdepthbuf_pars_fragment:Vb,logdepthbuf_pars_vertex:Gb,logdepthbuf_vertex:Wb,map_fragment:Xb,map_pars_fragment:qb,map_particle_fragment:Yb,map_particle_pars_fragment:Zb,metalnessmap_fragment:$b,metalnessmap_pars_fragment:Jb,morphinstance_vertex:Kb,morphcolor_vertex:Qb,morphnormal_vertex:jb,morphtarget_pars_vertex:t1,morphtarget_vertex:e1,normal_fragment_begin:n1,normal_fragment_maps:i1,normal_pars_fragment:s1,normal_pars_vertex:r1,normal_vertex:o1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:u1,opaque_fragment:f1,packing:d1,premultiplied_alpha_fragment:p1,project_vertex:m1,dithering_fragment:g1,dithering_pars_fragment:_1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:S1,shadowmap_vertex:M1,shadowmask_pars_fragment:b1,skinbase_vertex:w1,skinning_pars_vertex:T1,skinning_vertex:E1,skinnormal_vertex:A1,specularmap_fragment:C1,specularmap_pars_fragment:R1,tonemapping_fragment:P1,tonemapping_pars_fragment:I1,transmission_fragment:L1,transmission_pars_fragment:D1,uv_pars_fragment:N1,uv_pars_vertex:U1,uv_vertex:F1,worldpos_vertex:O1,background_vert:B1,background_frag:z1,backgroundCube_vert:k1,backgroundCube_frag:H1,cube_vert:V1,cube_frag:G1,depth_vert:W1,depth_frag:X1,distance_vert:q1,distance_frag:Y1,equirect_vert:Z1,equirect_frag:$1,linedashed_vert:J1,linedashed_frag:K1,meshbasic_vert:Q1,meshbasic_frag:j1,meshlambert_vert:tw,meshlambert_frag:ew,meshmatcap_vert:nw,meshmatcap_frag:iw,meshnormal_vert:sw,meshnormal_frag:rw,meshphong_vert:ow,meshphong_frag:aw,meshphysical_vert:lw,meshphysical_frag:cw,meshtoon_vert:hw,meshtoon_frag:uw,points_vert:fw,points_frag:dw,shadow_vert:pw,shadow_frag:mw,sprite_vert:gw,sprite_frag:_w},Pt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ms={basic:{uniforms:Gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Gn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Gn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Gn([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Gn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Gn([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Gn([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Gn([Pt.common,Pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Gn([Pt.lights,Pt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ms.physical={uniforms:Gn([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};$u={r:0,b:0,g:0},xw=new we,ex=new jt;ex.set(-1,0,0,0,1,0,0,0,1);Kl=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zi(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Us});r.uniforms.tEquirect.value=e;let o=new ye(i,r),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=ti),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},D_=256,ww=3,Tw=20,nx=256,ix=16,Ew=3,Aw=new k,Cw=new Jt,aa=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new ye(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Aw}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Cw));let m=new ta(n,i,h);return m.position.copy(a),m.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(D_,Sp(t))}_fromTexture(t,e){t.mapping===$r||t.mapping===ia?this._setSize(t.image.length===0?D_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=N_(t,!1,!1),n=Math.log2(t)-ww;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=N_(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$r||t.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=F_()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U_()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rw(),this._integrationMaterial=Pw());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ix);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Ew)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(nx*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Iw());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};zw={[Ul]:"LINEAR_TONE_MAPPING",[Fl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[kl]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};sx=new ci,rx=new Ns(1,1),ox=new yl(1),ax=new ul,lx=new Nh,cx=new vl,O_=[],B_=[],z_=new Float32Array(16),k_=new Float32Array(9),H_=new Float32Array(4);Fp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=oT(e.type)}},Op=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ET(e.type)}},Bp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Np=/(\w+)(\])?(\[|\.)?/g;oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);AT(a,c,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};CT=37297,RT=0;W_=new jt;DT={[Ul]:"Linear",[Fl]:"Reinhard",[Ol]:"Cineon",[Zr]:"ACESFilmic",[zl]:"AgX",[kl]:"Neutral",[Bl]:"Custom"};Ju=new k;zT=/^[ \t]*#include +<([\w\d./]+)>/gm;HT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;GT={[Nl]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};XT={[ia]:"ENVMAP_MODE_REFRACTION"};YT={[lu]:"ENVMAP_BLENDING_MULTIPLY",[f_]:"ENVMAP_BLENDING_MIX",[d_]:"ENVMAP_BLENDING_ADD"};JT=0,kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hp(t),e.set(t,n)),n}},Hp=class{constructor(t){this.id=JT++,this.code=t,this.usedTimes=0}};sE=0;lE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cE=`uniform sampler2D shadow_pass;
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
}`,hE=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],uE=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],j_=new we,$l=new k,Up=new k;gE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_E=`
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

}`,Vp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:gE,fragmentShader:_E,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gp=class extends as{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new Vp,g={},y=e.getContextAttributes(),b=null,v=null,T=[],E=[],x=new Dt,S=null,P=null,A=new Vn;A.viewport=new He;let U=new Vn;U.viewport=new He;let L=[A,U],D=new ou,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=T[X];return at===void 0&&(at=new Xo,T[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=T[X];return at===void 0&&(at=new Xo,T[X]=at),at.getGripSpace()},this.getHand=function(X){let at=T[X];return at===void 0&&(at=new Xo,T[X]=at),at.getHandSpace()};function H(X){let at=E.indexOf(X.inputSource);if(at===-1)return;let mt=T[at];mt!==void 0&&(mt.update(X.inputSource,X.frame,l||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",J);for(let X=0;X<T.length;X++){let at=E[X];at!==null&&(E[X]=null,T[X].disconnect(at))}I=null,z=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(b),u=null,f=null,d=null,i=null,v=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",B),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,St=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?Os:Ds,St=y.stencil?Jr:Ji);let Nt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Nt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new pn(f.textureWidth,f.textureHeight,{format:Ki,type:hi,depthTexture:new Ns(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new pn(u.framebufferWidth,u.framebufferHeight,{format:Ki,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(X){for(let at=0;at<X.removed.length;at++){let mt=X.removed[at],St=E.indexOf(mt);St>=0&&(E[St]=null,T[St].disconnect(mt))}for(let at=0;at<X.added.length;at++){let mt=X.added[at],St=E.indexOf(mt);if(St===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=E.length){E.push(mt),St=Nt;break}else if(E[Nt]===null){E[Nt]=mt,St=Nt;break}if(St===-1)break}let ht=T[St];ht&&ht.connect(mt)}}function W(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let at=X.near,mt=X.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),D.near=U.near=A.near=at,D.far=U.far=A.far=mt,(I!==D.near||z!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,z=D.far),D.layers.mask=X.layers.mask|6,A.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let St=X.parent,ht=D.cameras;W(D,St);for(let Nt=0;Nt<ht.length;Nt++)W(ht[Nt],St);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),R(X,D,St)};function R(X,at,mt){mt===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Go*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return g[X]};let j=null;function bt(X,at){if(h=at.getViewerPose(l||o),p=at,h!==null){let mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let St=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let Rt=0;Rt<mt.length;Rt++){let Yt=mt[Rt],Ot=null;if(u!==null)Ot=u.getViewport(Yt);else{let fe=d.getViewSubImage(f,Yt);Ot=fe.viewport,Rt===0&&(t.setRenderTargetTextures(v,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(v))}let Vt=L[Rt];Vt===void 0&&(Vt=new Vn,Vt.layers.enable(Rt),Vt.viewport=new He,L[Rt]=Vt),Vt.matrix.fromArray(Yt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Yt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Rt===0&&(D.matrix.copy(Vt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(Vt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Rt=d.getDepthInformation(mt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,i.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<mt.length;Rt++){let Yt=mt[Rt].camera;if(Yt){let Ot=g[Yt];Ot||(Ot=new Sl,g[Yt]=Ot);let Vt=d.getCameraImage(Yt);Ot.sourceTexture=Vt}}}}for(let mt=0;mt<T.length;mt++){let St=E[mt],ht=T[mt];St!==null&&ht!==void 0&&ht.update(St,at,l||o)}j&&j(X,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let ft=new tx;ft.setAnimationLoop(bt),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}},xE=new we,hx=new jt;hx.set(-1,0,0,0,1,0,0,0,1);SE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;Ku=class{constructor(t={}){let{canvas:e=w_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=hi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=u,m=new Set([xu,_u,gu]),g=new Set([hi,Ji,sa,Jr,du,pu]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,L=null,D=null,I=null,z=null;this._outputColorSpace=jn;let H=0,B=0,J=null,W=-1,R=null,j=new He,bt=new He,ft=null,X=new Jt(0),at=0,mt=e.width,St=e.height,ht=1,Nt=null,re=null,Rt=new He(0,0,mt,St),Yt=new He(0,0,mt,St),Ot=!1,Vt=new cr,fe=new Uh,ne=!1,$=!1,oe=new we,De=new k,lt=new He,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function gt(){return J===null?ht:1}let F=n;function Zt(w,O){return e.getContext(w,O)}let Bt,zt,ot,qt,At,Ut,C,M,V,ct,et,pt,Mt,q,tt,_t,N,Q,K,xt,dt,vt,ut;try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",it,!1),F===null){let O="webgl2";if(F=Zt(O,w),F===null)throw Zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(w){throw e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Qt("WebGLRenderer: "+w.message),w}function yt(){Bt=new Dw(F),Bt.init(),dt=new mE(F,Bt),zt=new Mw(F,Bt,t,dt),ot=new dE(F,Bt),zt.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),D=F.createFramebuffer(),I=F.createFramebuffer(),z=F.createFramebuffer(),qt=new Fw(F),At=new jT,Ut=new pE(F,Bt,ot,At,zt,dt,qt),C=new Lw(A),M=new BM(F),vt=new yw(F,M),V=new Nw(F,M,qt,vt),ct=new Bw(F,V,M,vt,qt),Q=new Ow(F,zt,Ut),tt=new bw(At),et=new QT(A,C,Bt,zt,vt,tt),pt=new vE(A,At),Mt=new eE,q=new aE(Bt),N=new vw(A,C,ot,ct,p,c),_t=new fE(A,ct,zt),ut=new yE(F,qt,zt,ot),K=new Sw(F,Bt,qt),xt=new Uw(F,Bt,qt),qt.programs=et.programs,A.capabilities=zt,A.extensions=Bt,A.properties=At,A.renderLists=Mt,A.shadowMap=_t,A.state=ot,A.info=qt}_!==hi&&(P=new kw(_,e.width,e.height,a,i,r));let st=new Gp(A,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(w){w!==void 0&&(ht=w,this.setSize(mt,St,!1))},this.getSize=function(w){return w.set(mt,St)},this.setSize=function(w,O,Z=!0){if(st.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=w,St=O,e.width=Math.floor(w*ht),e.height=Math.floor(O*ht),Z===!0&&(e.style.width=w+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(mt*ht,St*ht).floor()},this.setDrawingBufferSize=function(w,O,Z){mt=w,St=O,ht=Z,e.width=Math.floor(w*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===hi){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,O,Z,G){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,O,Z,G),ot.viewport(j.copy(Rt).multiplyScalar(gt()).round())},this.getScissor=function(w){return w.copy(Yt)},this.setScissor=function(w,O,Z,G){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,O,Z,G),ot.scissor(bt.copy(Yt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(w){ot.setScissorTest(Ot=w)},this.setOpaqueSort=function(w){Nt=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let G=0;if(w){let Y=!1;if(J!==null){let Et=J.texture.format;Y=m.has(Et)}if(Y){let Et=J.texture.type,Ht=g.has(Et),Tt=N.getClearColor(),Lt=N.getClearAlpha(),Xt=Tt.r,ee=Tt.g,de=Tt.b;Ht?(y[0]=Xt,y[1]=ee,y[2]=de,y[3]=Lt,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=Xt,b[1]=ee,b[2]=de,b[3]=Lt,F.clearBufferiv(F.COLOR,0,b))}else G|=F.COLOR_BUFFER_BIT}O&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),N.dispose(),Mt.dispose(),q.dispose(),Ut.dispose(),At.dispose(),C.dispose(),ct.dispose(),V.dispose(),vt.dispose(),ut.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ce),st.removeEventListener("sessionend",Se),cn.stop()};function nt(w){w.preventDefault(),vp("WebGLRenderer: Context Lost."),U=!0}function wt(){vp("WebGLRenderer: Context Restored."),U=!1;let w=qt.autoReset,O=_t.enabled,Z=_t.autoUpdate,G=_t.needsUpdate,Y=_t.type;yt(),qt.autoReset=w,_t.enabled=O,_t.autoUpdate=Z,_t.needsUpdate=G,_t.type=Y}function it(w){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let O=w.target;O.removeEventListener("dispose",It),ue(O)}function ue(w){te(w),At.remove(w)}function te(w){let O=At.get(w).programs;O!==void 0&&(O.forEach(function(Z){et.releaseProgram(Z)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,G,Y,Et){O===null&&(O=rt);let Ht=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Tt=Ei(w,O,Z,G,Y);ot.setMaterial(G,Ht);let Lt=Z.index,Xt=1;if(G.wireframe===!0){if(Lt=V.getWireframeAttribute(Z),Lt===void 0)return;Xt=2}let ee=Z.drawRange,de=Z.attributes.position,Gt=ee.start*Xt,pe=(ee.start+ee.count)*Xt;Et!==null&&(Gt=Math.max(Gt,Et.start*Xt),pe=Math.min(pe,(Et.start+Et.count)*Xt)),Lt!==null?(Gt=Math.max(Gt,0),pe=Math.min(pe,Lt.count)):de!=null&&(Gt=Math.max(Gt,0),pe=Math.min(pe,de.count));let sn=pe-Gt;if(sn<0||sn===1/0)return;vt.setup(Y,G,Tt,Z,Lt);let Ne,Pe=K;if(Lt!==null&&(Ne=M.get(Lt),Pe=xt,Pe.setIndex(Ne)),Y.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*gt()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(Y.isLine){let In=G.linewidth;In===void 0&&(In=1),ot.setLineWidth(In*gt()),Y.isLineSegments?Pe.setMode(F.LINES):Y.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else Y.isPoints?Pe.setMode(F.POINTS):Y.isSprite&&Pe.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let In=Y._multiDrawStarts,Wt=Y._multiDrawCounts,Wn=Y._multiDrawCount,ve=Lt?M.get(Lt).bytesPerElement:1,vr=At.get(G).currentProgram.getUniforms();for(let Ln=0;Ln<Wn;Ln++)vr.setValue(F,"_gl_DrawID",Ln),Pe.render(In[Ln]/ve,Wt[Ln])}else if(Y.isInstancedMesh)Pe.renderInstances(Gt,sn,Y.count);else if(Z.isInstancedBufferGeometry){let In=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Wt=Math.min(Z.instanceCount,In);Pe.renderInstances(Gt,sn,Wt)}else Pe.render(Gt,sn)};function Be(w,O,Z,G){L!==null&&w.isNodeMaterial&&L.setObject(G,w),ne===!0&&tt.setState(w,Z,!1),w.transparent===!0&&w.side===bi&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,fi(w,O,G),w.side=mr,w.needsUpdate=!0,fi(w,O,G),w.side=bi):fi(w,O,G)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),L!==null&&L.renderStart(w,O,Z),E=q.get(Z),E.init(O),S.push(E),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==Z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),$=this.localClippingEnabled,ne=tt.init(this.clippingPlanes,$),ne===!0&&tt.setGlobalState(this.clippingPlanes,O),L!==null&&_t.render(E.state.shadowsArray,Z,O);let G=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Ht=0;Ht<Et.length;Ht++){let Tt=Et[Ht];Be(Tt,Z,O,Y),G.add(Tt)}else Be(Et,Z,O,Y),G.add(Et)}),E=S.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(w,O,Z=null){let G=this.compile(w,O,Z);return new Promise(Y=>{function Et(){if(G.forEach(function(Ht){let Lt=At.get(Ht).currentProgram;(Lt===void 0||Lt.isReady())&&G.delete(Ht)}),G.size===0){Y(w);return}setTimeout(Et,10)}Bt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let en=null;function ze(w){en&&en(w)}function Ce(){cn.stop()}function Se(){cn.start()}let cn=new tx;cn.setAnimationLoop(ze),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(w){en=w,st.setAnimationLoop(w),w===null?cn.stop():cn.start()},st.addEventListener("sessionstart",Ce),st.addEventListener("sessionend",Se),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(w,O);let Z=st.enabled===!0&&st.isPresenting===!0,G=P!==null&&(J===null||Z)&&P.begin(A,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,J),E=q.get(w,S.length),E.init(O),E.state.textureUnits=Ut.getTextureUnits(),S.push(E),oe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?fe.setFromArrayCamera(O):Vt.setFromProjectionMatrix(oe,Ni,O.reversedDepth),$=this.localClippingEnabled,ne=tt.init(this.clippingPlanes,$),T=Mt.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&Re(Ht,O,-1/0,A.sortObjects)}Re(w,O,0,A.sortObjects),T.finish(),L!==null&&L.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Nt,re),Ct=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ct&&N.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ne===!0&&tt.beginShadows();let Y=E.state.shadowsArray;if(_t.render(Y,w,O),ne===!0&&tt.endShadows(),(G&&P.hasRenderPass())===!1){let Ht=T.opaque,Tt=T.transmissive;if(E.setupLights(),O.isArrayCamera){let Lt=O.cameras;if(Tt.length>0)for(let Xt=0,ee=Lt.length;Xt<ee;Xt++){let de=Lt[Xt];ui(Ht,Tt,w,de)}Ct&&N.render(w);for(let Xt=0,ee=Lt.length;Xt<ee;Xt++){let de=Lt[Xt];Pn(T,w,de,de.viewport)}}else Tt.length>0&&ui(Ht,Tt,w,O),Ct&&N.render(w),Pn(T,w,O)}J!==null&&B===0&&(Ut.updateMultisampleRenderTarget(J),Ut.updateRenderTargetMipmap(J)),G&&P.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),vt.resetDefaultState(),W=-1,R=null,S.pop(),S.length>0?(E=S[S.length-1],Ut.setTextureUnits(E.state.textureUnits),ne===!0&&tt.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Re(w,O,Z,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ht=O.isArrayCamera?fe:Vt;if(!w.frustumCulled||w.intersectsFrustum(Ht)){G&&lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);let Tt=ct.update(w),Lt=w.material;Lt.visible&&T.push(w,Tt,Lt,Z,lt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ht=O.isArrayCamera?fe:Vt;if(!w.frustumCulled||w.intersectsFrustum(Ht)){let Tt=ct.update(w),Lt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),lt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),lt.copy(Tt.boundingSphere.center)),lt.applyMatrix4(w.matrixWorld).applyMatrix4(oe)),Array.isArray(Lt)){let Xt=Tt.groups;for(let ee=0,de=Xt.length;ee<de;ee++){let Gt=Xt[ee],pe=Lt[Gt.materialIndex];pe&&pe.visible&&T.push(w,Tt,pe,Z,lt.z,Gt,O)}}else Lt.visible&&T.push(w,Tt,Lt,Z,lt.z,null,O)}}}let Et=w.children;for(let Ht=0,Tt=Et.length;Ht<Tt;Ht++)Re(Et[Ht],O,Z,G)}function Pn(w,O,Z,G){let{opaque:Y,transmissive:Et,transparent:Ht}=w;E.setupLightsView(Z),ne===!0&&tt.setGlobalState(A.clippingPlanes,Z),G&&ot.viewport(j.copy(G)),Y.length>0&&$e(Y,O,Z),Et.length>0&&$e(Et,O,Z),Ht.length>0&&$e(Ht,O,Z),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ui(w,O,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Gt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new pn(1,1,{generateMipmaps:!0,type:Gt?Rn:hi,minFilter:Fs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=E.state.transmissionRenderTarget[G.id],Ht=G.viewport||j;Et.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Tt=A.getRenderTarget(),Lt=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Et),A.getClearColor(X),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),Ct&&N.render(Z);let ee=A.toneMapping;A.toneMapping=ds;let de=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ne===!0&&tt.setGlobalState(A.clippingPlanes,G),$e(w,Z,G),Ut.updateMultisampleRenderTarget(Et),Ut.updateRenderTargetMipmap(Et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let pe=0,sn=O.length;pe<sn;pe++){let Ne=O[pe],{object:Pe,geometry:In,material:Wt,group:Wn}=Ne;if(Wt.side===bi&&Pe.layers.test(G.layers)){let ve=Wt.side;Wt.side=mn,Wt.needsUpdate=!0,nn(Pe,Z,G,In,Wt,Wn),Wt.side=ve,Wt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Ut.updateMultisampleRenderTarget(Et),Ut.updateRenderTargetMipmap(Et))}A.setRenderTarget(Tt,Lt,Xt),A.setClearColor(X,at),de!==void 0&&(G.viewport=de),A.toneMapping=ee}function $e(w,O,Z){let G=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Et=w.length;Y<Et;Y++){let Ht=w[Y],{object:Tt,geometry:Lt,group:Xt}=Ht,ee=Ht.material;ee.allowOverride===!0&&G!==null&&(ee=G),Tt.layers.test(Z.layers)&&nn(Tt,O,Z,Lt,ee,Xt)}}function nn(w,O,Z,G,Y,Et){L!==null&&Y.isNodeMaterial&&L.setObject(w,Y),w.onBeforeRender(A,O,Z,G,Y,Et),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,O,Z,G,w,Et),Y.transparent===!0&&Y.side===bi&&Y.forceSinglePass===!1?(Y.side=mn,Y.needsUpdate=!0,A.renderBufferDirect(Z,O,G,Y,w,Et),Y.side=mr,Y.needsUpdate=!0,A.renderBufferDirect(Z,O,G,Y,w,Et),Y.side=bi):A.renderBufferDirect(Z,O,G,Y,w,Et),w.onAfterRender(A,O,Z,G,Y,Et)}function hn(w){let O=0;for(let Z of w)Z.texture!==null&&O++;return O}function fi(w,O,Z){O.isScene!==!0&&(O=rt);let G=At.get(w),Y=E.state.lights,Et=E.state.shadowsArray,Ht=Y.state.version,Tt=et.getParameters(w,Y.state,Et,O,Z,E.state.lightProbeGridArray),Lt=et.getProgramCacheKey(Tt),Xt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,ee),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",It),Xt=new Map,G.programs=Xt,G.programVariants=new Map);let de=Xt.get(Lt);if(de!==void 0){if(G.currentProgram===de&&G.lightsStateVersion===Ht)return Je(w,Tt),de}else Tt.uniforms=et.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,Z,Tt),w.onBeforeCompile(Tt,A),de=et.acquireProgram(Tt,Lt),Xt.set(Lt,de),G.uniforms=Tt.uniforms;let Gt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=tt.uniform),Je(w,Tt),G.needsLights=sc(w),G.lightsStateVersion=Ht,G.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.lightProbe.value=Y.state.probe,Gt.sunLights.value=Y.state.sun,Gt.sunLightShadows.value=Y.state.sunShadow,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Gt.sunShadowCascade.value=Y.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=hn(E.state.lightProbeGridArray),G.currentProgram=de,G.uniformsList=null,de}function no(w,O,Z,G,Y){let Et=At.get(w),Ht=Et.currentProgram.id+","+G+","+Y,Tt=Et.programVariants.get(Ht);return Tt===void 0?(Tt=fi(w,O,Z),Et.programVariants.set(Ht,Tt)):(Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=G,Et.toneMapping=Y),Tt}function un(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=oa.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Je(w,O){let Z=At.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Ei(w,O,Z,G,Y){O.isScene!==!0&&(O=rt),Ut.resetTextureUnits();let Et=O.fog,Ht=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Tt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ce.workingColorSpace,Lt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Xt=C.get(G.envMap||Ht,Lt),ee=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,de=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Gt=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,sn=!!Z.morphAttributes.color,Ne=ds;G.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ne=A.toneMapping);let Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,In=Pe!==void 0?Pe.length:0,Wt=At.get(G),Wn=E.state.lights;if(ne===!0&&($===!0||w!==R)){let Ve=w===R&&G.id===W;tt.setState(G,w,Ve)}let ve=!1,vr=!1;G.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Wn.state.version||Y.isBatchedMesh&&Wt.batching===!1||!Y.isBatchedMesh&&Wt.batching===!0||Y.isBatchedMesh&&Wt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Wt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Wt.instancing===!1||!Y.isInstancedMesh&&Wt.instancing===!0||Y.isSkinnedMesh&&Wt.skinning===!1||!Y.isSkinnedMesh&&Wt.skinning===!0||Y.isInstancedMesh&&Wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Wt.instancingMorph===!1&&Y.morphTexture!==null||Wt.envMap!==Xt||G.fog===!0&&Wt.fog!==Et||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==tt.numPlanes||Wt.numIntersection!==tt.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==de||Wt.morphTargets!==Gt||Wt.morphNormals!==pe||Wt.morphColors!==sn||Wt.morphTargetsCount!==In||Wt.numLightProbeGrids!==hn(E.state.lightProbeGridArray)?ve=!0:(Wt.outputColorSpace!==Tt||Wt.toneMapping!==Ne)&&(vr=!0):(ve=!0,Wt.__version=G.version);let Ln=Wt.currentProgram;(ve===!0||vr===!0)&&(Ln=vr===!0?no(G,O,Y,Tt,Ne):fi(G,O,Y),L&&G.isNodeMaterial&&L.onUpdateProgram(G,Ln,Wt));let rc=!1,Vs=!1,yr=!1,ge=Ln.getUniforms(),Tn=Wt.uniforms;if(ot.useProgram(Ln.program)&&(rc=!0,Vs=!0,yr=!0),G.id!==W&&(W=G.id,Vs=!0),rc||R!==w){ot.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",w.projectionMatrix),ge.setValue(F,"viewMatrix",w.matrixWorldInverse);let yn=ge.map.cameraPosition;yn!==void 0&&yn.setValue(F,De.setFromMatrixPosition(w.matrixWorld)),zt.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,Vs=!0,yr=!0)}if(Wt.needsLights&&(Wn.state.sunShadowMap.length>0&&ge.setValue(F,"sunShadowMap",Wn.state.sunShadowMap,Ut),Wn.state.directionalShadowMap.length>0&&ge.setValue(F,"directionalShadowMap",Wn.state.directionalShadowMap,Ut),Wn.state.spotShadowMap.length>0&&ge.setValue(F,"spotShadowMap",Wn.state.spotShadowMap,Ut),Wn.state.pointShadowMap.length>0&&ge.setValue(F,"pointShadowMap",Wn.state.pointShadowMap,Ut)),Y.isSkinnedMesh){ge.setOptional(F,Y,"bindMatrix"),ge.setOptional(F,Y,"bindMatrixInverse");let Ve=Y.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ge.setValue(F,"boneTexture",Ve.boneTexture,Ut))}Y.isBatchedMesh&&(ge.setOptional(F,Y,"batchingTexture"),ge.setValue(F,"batchingTexture",Y._matricesTexture,Ut),ge.setOptional(F,Y,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",Y._indirectTexture,Ut),ge.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",Y._colorsTexture,Ut));let ki=Z.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&Q.update(Y,Z,Ln),(Vs||Wt.receiveShadow!==Y.receiveShadow)&&(Wt.receiveShadow=Y.receiveShadow,ge.setValue(F,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=ME()),Vs){if(ge.setValue(F,"toneMappingExposure",A.toneMappingExposure),Wt.needsLights&&ma(Tn,yr),Et&&G.fog===!0&&pt.refreshFogUniforms(Tn,Et),pt.refreshMaterialUniforms(Tn,G,ht,St,E.state.transmissionRenderTarget[w.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ve=v,yn=0;for(let gs of E.state.lightProbeGridArray)gs.texture!==null&&(Ve.textures[yn]=gs.texture,Ve.min[yn]=gs.boundingBox.min,Ve.max[yn]=gs.boundingBox.max,Ve.resolution[yn]=gs.resolution,yn++);for(let gs in Ve)Ve[gs].length=yn;Tn.probesSH.value=Ve.textures,Tn.probesMin.value=Ve.min,Tn.probesMax.value=Ve.max,Tn.probesResolution.value=Ve.resolution}oa.upload(F,un(Wt),Tn,Ut)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(oa.upload(F,un(Wt),Tn,Ut),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(F,"center",Y.center),ge.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ge.setValue(F,"normalMatrix",Y.normalMatrix),ge.setValue(F,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){let Ve=G.uniformsGroups;for(let yn=0,gs=Ve.length;yn<gs;yn++){let tm=Ve[yn];ut.update(tm,Ln),ut.bind(tm,Ln)}}return Ln}function ma(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function sc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,O,Z){let G=At.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),At.get(w.texture).__webglTexture=O,At.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=At.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Z=0){J=w,H=O,B=Z;let G=null,Y=!1,Et=!1;if(w){let Tt=At.get(w);if(Tt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,Tt.__webglFramebuffer),j.copy(w.viewport),bt.copy(w.scissor),ft=w.scissorTest,ot.viewport(j),ot.scissor(bt),ot.setScissorTest(ft),W=-1;return}else if(Tt.__webglFramebuffer===void 0)Ut.setupRenderTarget(w);else if(Tt.__hasExternalTextures)Ut.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(Tt.__boundDepthTexture!==ee){if(ee!==null&&At.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let Xt=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?G=Xt[O][Z]:G=Xt[O],Y=!0):w.samples>0&&Ut.useMultisampledRTT(w)===!1?G=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[Z]:G=Xt,j.copy(w.viewport),bt.copy(w.scissor),ft=w.scissorTest}else j.copy(Rt).multiplyScalar(ht).floor(),bt.copy(Yt).multiplyScalar(ht).floor(),ft=Ot;if(Z!==0&&(G=D),ot.bindFramebuffer(F.FRAMEBUFFER,G)&&ot.drawBuffers(w,G),ot.viewport(j),ot.scissor(bt),ot.setScissorTest(ft),Y){let Tt=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,Z)}else if(Et){let Tt=O;for(let Lt=0;Lt<w.textures.length;Lt++){let Xt=At.get(w.textures[Lt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Lt,Xt.__webglTexture,Z,Tt)}}else if(w!==null&&Z!==0){let Tt=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,Z)}W=-1};function Hs(w){let O=At.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=zt.textureFormatReadable(w.format),O.__typeReadable=zt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Z,G,Y,Et,Ht,Tt=0){if(!(w&&w.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Lt=Lt[Ht],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){ot.bindFramebuffer(F.FRAMEBUFFER,Lt);try{let Xt=w.textures[Tt],ee=Xt.format,de=Xt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let Gt=Hs(Xt);if(Gt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&Z>=0&&Z<=w.height-Y&&F.readPixels(O,Z,G,Y,dt.convert(ee),dt.convert(de),Et)}finally{let Xt=J!==null?At.get(J).__webglFramebuffer:null;ot.bindFramebuffer(F.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,G,Y,Et,Ht,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Lt=Lt[Ht],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(O>=0&&O<=w.width-G&&Z>=0&&Z<=w.height-Y){ot.bindFramebuffer(F.FRAMEBUFFER,Lt);let Xt=w.textures[Tt],ee=Xt.format,de=Xt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let Gt=Hs(Xt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),F.readPixels(O,Z,G,Y,dt.convert(ee),dt.convert(de),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let sn=J!==null?At.get(J).__webglFramebuffer:null;ot.bindFramebuffer(F.FRAMEBUFFER,sn);let Ne=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await E_(F,Ne,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pe),F.deleteSync(Ne),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let G=Math.pow(2,-Z),Y=Math.floor(w.image.width*G),Et=Math.floor(w.image.height*G),Ht=O!==null?O.x:0,Tt=O!==null?O.y:0;Ut.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ht,Tt,Y,Et),ot.unbindTexture()},this.copyTextureToTexture=function(w,O,Z=null,G=null,Y=0,Et=0){let Ht,Tt,Lt,Xt,ee,de,Gt,pe,sn,Ne=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(Z!==null)Ht=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Xt=Z.min.x,ee=Z.min.y,de=Z.isBox3?Z.min.z:0;else{let ge=Math.pow(2,-Y);Ht=Math.floor(Ne.width*ge),Tt=Math.floor(Ne.height*ge),w.isDataArrayTexture?Lt=Ne.depth:w.isData3DTexture?Lt=Math.floor(Ne.depth*ge):Lt=1,Xt=0,ee=0,de=0}G!==null?(Gt=G.x,pe=G.y,sn=G.z):(Gt=0,pe=0,sn=0);let Pe=dt.convert(O.format),In=dt.convert(O.type),Wt;O.isData3DTexture?(Ut.setTexture3D(O,0),Wt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ut.setTexture2DArray(O,0),Wt=F.TEXTURE_2D_ARRAY):(Ut.setTexture2D(O,0),Wt=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Wn=ot.getParameter(F.UNPACK_ROW_LENGTH),ve=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),vr=ot.getParameter(F.UNPACK_SKIP_PIXELS),Ln=ot.getParameter(F.UNPACK_SKIP_ROWS),rc=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,Ne.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ne.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Xt),ot.pixelStorei(F.UNPACK_SKIP_ROWS,ee),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let Vs=w.isDataArrayTexture||w.isData3DTexture,yr=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ge=At.get(w),Tn=At.get(O),ki=At.get(ge.__renderTarget),Ve=At.get(Tn.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,ki.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let yn=0;yn<Lt;yn++)Vs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(w).__webglTexture,Y,de+yn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(O).__webglTexture,Et,sn+yn)),F.blitFramebuffer(Xt,ee,Xt+Ht,ee+Tt,Gt,pe,Gt+Ht,pe+Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||At.has(w)){let ge=At.get(w),Tn=At.get(O);ot.bindFramebuffer(F.READ_FRAMEBUFFER,I),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let ki=0;ki<Lt;ki++)Vs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.__webglTexture,Y,de+ki):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,Y),yr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tn.__webglTexture,Et,sn+ki):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tn.__webglTexture,Et),Y!==0?F.blitFramebuffer(Xt,ee,Xt+Ht,ee+Tt,Gt,pe,Gt+Ht,pe+Tt,F.COLOR_BUFFER_BIT,F.NEAREST):yr?F.copyTexSubImage3D(Wt,Et,Gt,pe,sn+ki,Xt,ee,Ht,Tt):F.copyTexSubImage2D(Wt,Et,Gt,pe,Xt,ee,Ht,Tt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else yr?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Wt,Et,Gt,pe,sn,Ht,Tt,Lt,Pe,In,Ne.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Wt,Et,Gt,pe,sn,Ht,Tt,Lt,Pe,Ne.data):F.texSubImage3D(Wt,Et,Gt,pe,sn,Ht,Tt,Lt,Pe,In,Ne):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,Gt,pe,Ht,Tt,Pe,In,Ne.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,Gt,pe,Ne.width,Ne.height,Pe,Ne.data):F.texSubImage2D(F.TEXTURE_2D,Et,Gt,pe,Ht,Tt,Pe,In,Ne);ot.pixelStorei(F.UNPACK_ROW_LENGTH,Wn),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,vr),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Ln),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,rc),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Wt),ot.unbindTexture()},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&Ut.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ut.setTextureCube(w,0):w.isData3DTexture?Ut.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ut.setTexture2DArray(w,0):Ut.setTexture2D(w,0),ot.unbindTexture()},this.resetState=function(){H=0,B=0,J=null,ot.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}});var ca,Wp=Me(()=>{ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var wi,wE,Xp,TE,_r,ha=Me(()=>{Qi();wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wE=new qr(-1,1,1,-1,0,1),Xp=class extends Ze{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}},TE=new Xp,_r=class{constructor(t){this._mesh=new ye(TE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var ua,qp=Me(()=>{Qi();ha();ua=class extends wi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zs.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _r(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var jl,tf,ux=Me(()=>{ha();jl=class extends wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},tf=class extends wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var ef,fx=Me(()=>{Qi();Wp();qp();ux();ef=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ua(ca),this.copyPass.material.blending=Us,this.timer=new Dl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jl!==void 0&&(o instanceof jl?n=!0:o instanceof tf&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var nf,dx=Me(()=>{Qi();ha();nf=class extends wi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Jt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}});var px,mx=Me(()=>{Qi();px={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Jt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var fa,gx=Me(()=>{Qi();ha();Wp();mx();fa=class s extends wi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new Jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new pn(r,o,{type:Rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new pn(r,o,{type:Rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=px;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zs.clone(ca.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,premultipliedAlpha:!0,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Jt,this._oldClearAlpha=1,this._basic=new Yo,this._fsQuad=new _r(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Dt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;i.push((o*a+(o+1)*c)/l),r.push(l)}return new Le({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};fa.BlurDirectionX=new Dt(1,0);fa.BlurDirectionY=new Dt(0,1)});var tc,_x=Me(()=>{tc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var sf,xx=Me(()=>{Qi();ha();_x();sf=class extends wi{constructor(){super(),this.isOutputPass=!0,this.uniforms=zs.clone(tc.uniforms),this.material=new Qo({name:tc.name,uniforms:this.uniforms,vertexShader:tc.vertexShader,fragmentShader:tc.fragmentShader}),this._fsQuad=new _r(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ul?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ol?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function da(s){return new Al({color:0,emissive:16777215,emissiveIntensity:s})}var rf,vx=Me(()=>{Qi();rf=class extends Wr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Zi;t.deleteAttribute("uv");let e=new fs({side:mn}),n=new fs,i=new Xr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ye(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new _l(t,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ye(t,da(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ye(t,da(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ye(t,da(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ye(t,da(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ye(t,da(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ye(t,da(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function of(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ze;c.morphTargetsRelative=a;let l=0;for(let h=0;h<s.length;++h){let d=s[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,d=[];for(let f=0;f<s.length;++f){let u=s[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(d)}for(let h in r){let d=yx(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);let p=yx(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function yx(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ye(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);a.setComponent(f+d,p,_)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Sx=Me(()=>{Qi()});function jr(s,t=new k){let e=Qr+Mx*Math.cos(af*s);return t.set(e*Math.cos(s),Mx*.9*Math.sin(af*s),e*Math.sin(s))}function pa(s,t,e,n,i=new k){jr(s,i);let r=af*s/2*n,o=EE*e,a=AE*e,c=o*Math.cos(t)+.1*e*Math.cos(2*t),l=a*Math.sin(t),h=c*Math.cos(r)-l*Math.sin(r),d=c*Math.sin(r)+l*Math.cos(r);return i.x+=Math.cos(s)*h,i.z+=Math.sin(s)*h,i.y+=d,i}function Yp(s,t){let e=pa(s,1.75,.8,1),n=pa(s+.36,1.2,.35,1);return{pos:e,look:n,...t}}function Tx(){try{let s=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&s.getContext("webgl2"))}catch{return!1}}function Ex(s,{mobile:t=!1,reduced:e=!1}={}){let n=new Ku({canvas:s,antialias:!1,powerPreference:"high-performance",alpha:!1});n.toneMapping=Zr,n.toneMappingExposure=1.05,n.outputColorSpace=jn;let i=t?1.5:1.6,r=Math.min(window.devicePixelRatio||1,i);n.setPixelRatio(r);let o=l0(new Wr);o.background=new Jt("#05060b"),o.fog=new dl("#0a0b16",.006);let a=new Vn(48,1,.05,1200),c=new aa(n);o.environment=c.fromScene(new rf,.04).texture;let l={uTime:{value:0},uHeat:{value:.3},uDawn:{value:0},uGrid:{value:0},uMorph:{value:0},uShell:{value:0},uTwist:{value:1},uInside:{value:0}},h=new ye(new Tl(900,48,24),new Le({side:mn,depthWrite:!1,fog:!1,uniforms:{uDawn:l.uDawn,uTime:l.uTime},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform float uDawn; varying vec3 vD;
      void main(){ float h = vD.y; vec3 sunDir = normalize(vec3(0.0, mix(-0.12, 0.06, uDawn), -1.0));
        vec3 nightTop = vec3(0.012,0.014,0.03), nightHor = vec3(0.05,0.04,0.09);
        vec3 dawnTop = vec3(0.06,0.08,0.17), dawnHor = vec3(0.95,0.48,0.3);
        vec3 top = mix(nightTop, dawnTop, uDawn), hor = mix(nightHor, dawnHor, uDawn*uDawn);
        vec3 c = mix(hor, top, smoothstep(-0.02, 0.45, h));
        float s = max(dot(vD, sunDir), 0.0);
        c += vec3(1.0,0.55,0.3) * pow(s, 9.0) * 0.55 * uDawn;
        c += vec3(1.0,0.82,0.6) * smoothstep(0.9993, 0.9997, s) * 3.0 * smoothstep(0.55, 1.0, uDawn);
        c *= smoothstep(-0.25, 0.0, h) * 0.85 + 0.15;
        gl_FragColor = vec4(c, 1.0); }`}));o.add(h);{let lt=t?900:1600,rt=new Float32Array(lt*3),Ct=new Float32Array(lt);for(let F=0;F<lt;F++){let Zt=Math.random(),Bt=Math.random()*.95+.04,zt=Zt*Ti,ot=Math.acos(1-Bt);rt.set([Math.sin(ot)*Math.cos(zt)*800,Math.cos(ot)*800,Math.sin(ot)*Math.sin(zt)*800],F*3),Ct[F]=Math.random()}let gt=new Ze;gt.setAttribute("position",new Ye(rt,3)),gt.setAttribute("aS",new Ye(Ct,1)),o.add(new $o(gt,new Le({transparent:!0,depthWrite:!1,fog:!1,blending:$i,uniforms:{uDawn:l.uDawn,uTime:l.uTime,uPx:{value:r}},vertexShader:"attribute float aS; uniform float uTime, uPx; varying float vA; void main(){ vA = .63 + .18*sin(38.4*aS+uTime*.47) + .13*cos(71.1*aS+uTime*.32); gl_PointSize = (0.8 + aS*1.8)*uPx; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform float uDawn; varying float vA; void main(){ vec2 c = gl_PointCoord-0.5; float d = 1.0 - smoothstep(0.1,0.5,length(c)); gl_FragColor = vec4(vec3(0.85,0.88,1.0), d*vA*(1.0-uDawn*0.9)); }"})))}let d=-3.4,f=new ye(new ur(1400,1400,1,1),new Le({transparent:!1,fog:!1,uniforms:{uTime:l.uTime,uHeat:l.uHeat,uDawn:l.uDawn,uGrid:l.uGrid},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float uTime, uHeat, uDawn, uGrid; varying vec3 vW;
      float gridL(vec2 p, float s, float w){ vec2 g = abs(fract(p/s - 0.5) - 0.5)*s; vec2 fw = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(0.0), fw*w, g); return max(l.x, l.y); }
      float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p-a, ba = b-a; float h = clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0); return length(pa-ba*h); }
      void main(){
        vec2 p = vW.xz; float r = length(p); float dist = length(vW - cameraPosition);
        float fade = exp(-dist*0.012);
        vec3 base = mix(vec3(0.016,0.017,0.03), vec3(0.09,0.06,0.07), uDawn);
        float minor = gridL(p, 2.0, 1.2) * 0.25, major = gridL(p, 10.0, 1.4) * 0.6;
        vec3 lineC = mix(vec3(0.33,0.36,0.6), vec3(0.9,0.6,0.45), uDawn);
        vec3 c = base + lineC * (minor + major) * fade * 0.35;
        // Glut unter der Maschine
        float ring = exp(-abs(r - 6.0)*0.55) * 0.5 + exp(-r*0.12)*0.25;
        c += vec3(1.0,0.3,0.45) * ring * uHeat * 0.55;
        // Netz-Impulse: Ringe laufen nach au\xDFen
        float pulses = 0.0; for (int k=0;k<3;k++){ float rr = mod(uTime*9.0 + float(k)*45.0, 135.0) + 8.0; pulses += exp(-abs(r-rr)*0.6) * (1.0 - rr/145.0); }
        c += vec3(1.0,0.45,0.55) * pulses * uGrid * (major*0.9 + 0.12) * 1.6;
        // Stromtrassen zur Stadt
        vec2 T[3]; T[0] = vec2(-14.0,-110.0); T[1] = vec2(6.0,-125.0); T[2] = vec2(22.0,-104.0);
        for (int k=0;k<3;k++){ vec2 a = vec2(0.0,-7.0); float d = seg(p, a, T[k]); float along = length(p-a);
          float dash = smoothstep(0.55, 1.0, sin(along*0.35 - uTime*6.0 + float(k)))*0.9 + 0.1;
          c += vec3(1.0,0.5,0.6) * exp(-d*2.2) * dash * uGrid * 1.3; }
        gl_FragColor = vec4(c, 1.0);
      }`,extensions:{}}));f.rotation.x=-Math.PI/2,f.position.y=d,o.add(f);{let lt=[],rt=wx(7),Ct=new Ui;for(let Bt=0;Bt<(t?140:240);Bt++){let zt=1+rt()*2.2,ot=1+rt()*2.2,qt=.8+rt()*rt()*4.5,At=new Zi(zt,qt,ot),Ut=(rt()-.5)*1.3,C=8+rt()*26;At.translate(Math.sin(Ut)*C+4,d+qt/2,-115+Math.cos(Ut)*C*.6-C*.2);let M=new Float32Array(At.attributes.position.count).fill(rt());At.setAttribute("aSeed",new Ye(M,1)),lt.push(At)}let gt=(Bt,zt,ot,qt)=>{let At=new Zi(qt,ot,qt);At.translate(Bt,d+ot/2,zt);let Ut=new Ml(qt*.72,ot*.6,4);Ut.rotateY(Math.PI/4),Ut.translate(Bt,d+ot+ot*.3,zt),[At,Ut].forEach(C=>{C.setAttribute("aSeed",new Ye(new Float32Array(C.attributes.position.count).fill(.99),1)),lt.push(C.index?C.toNonIndexed():C)})};gt(2,-118,11,2.4),gt(-9,-112,8.5,2.6),gt(15,-121,8,2);let F=of(lt.map(Bt=>Bt.index?Bt.toNonIndexed():Bt)),Zt=new ye(F,new Le({fog:!1,uniforms:{uGrid:l.uGrid,uDawn:l.uDawn,uTime:l.uTime},vertexShader:"attribute float aSeed; varying float vS; varying vec3 vW; varying vec3 vN; void main(){ vS = aSeed; vN = normal; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float uGrid, uDawn, uTime; varying float vS; varying vec3 vW; varying vec3 vN;
        void main(){ vec3 base = mix(vec3(0.03,0.03,0.05), vec3(0.16,0.1,0.12), uDawn) * (0.6 + 0.4*max(vN.y,0.0));
          vec2 win = step(vec2(0.55), fract(vec2(vW.x+vW.z, vW.y)*vec2(1.6,1.4)));
          float lit = step(0.35, fract(vS*91.7 + floor(vW.y*1.4)*0.37 + floor((vW.x+vW.z)*1.6)*0.13)) * (1.0 - step(0.98, vS));
          float on = smoothstep(vS*0.8, vS*0.8+0.2, uGrid);
          vec3 c = base + vec3(1.0,0.72,0.45) * win.x*win.y * lit * on * 1.6 * (1.0-abs(vN.y));
          gl_FragColor = vec4(c, 1.0); }`}));Ct.add(Zt),o.add(Ct)}let u=[];function p(lt,rt,Ct,gt){let F=new ur(1,1,rt,Ct),Zt=F.attributes.uv,Bt=new Le({transparent:!0,depthWrite:!1,side:bi,blending:$i,fog:!1,uniforms:{...l,uS:{value:lt},uK:{value:gt}},vertexShader:bx+`uniform float uS, uTwist, uTime; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
        void main(){ vUv = uv; float phi = uv.x*6.2831853; float th = uv.y*6.2831853;
          float s = uS * (1.0 + 0.025*sin(uTime*1.3 + phi*N));
          vec3 p = surfP(phi, th, s, uTwist); vec3 p1 = surfP(phi+0.01, th, s, uTwist); vec3 p2 = surfP(phi, th+0.01, s, uTwist);
          vN = normalize(normalMatrix * normalize(cross(p1-p, p2-p)));
          vec4 mv = modelViewMatrix*vec4(p,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:bx+`uniform float uTime, uHeat, uK, uInside; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
        void main(){ vec3 n = normalize(vN); vec3 v = normalize(vV); float fr = 1.0 - abs(dot(n, v));
          float phi = vUv.x*6.2831853, th = vUv.y*6.2831853;
          float f = vnoise(vec3(phi*9.0 - uTime*2.2, cos(th)*2.5, sin(th)*2.5 + uTime*0.4));
          f += 0.5*vnoise(vec3(phi*23.0 - uTime*4.0, cos(th)*6.0, sin(th)*6.0));
          float twistWave=th*7.+phi*N*.5-uTime*1.13 + f*1.8;
          float width=clamp(fwidth(twistWave),.0,1.);
          float filaments=mix(pow(abs(sin(twistWave)),14.),.21,width);
          filaments *= .78 + .22*cos(phi*2. - uTime*1.3);
          // A confined annular wave passes the camera. Heat is carried by narrow strands.
          float packet=exp(4.5*(cos(phi*2.-uTime*.91+sin(th)*.66)-1.));
          float shear=sin(2.*th-phi*3.+f*2.-uTime*.86);
          float seam=1.-smoothstep(.03,.12+fwidth(shear),abs(shear));
          vec3 deep = vec3(.225,.011,.158), pink = vec3(.92,.182,.391), hot = vec3(1.,.74,.645);
          pink=mix(pink,vec3(.812,.452,.908),packet*.57);
          filaments*=.76+.39*packet;
          vec3 c = mix(deep, pink, f*0.8) + hot * (pow(fr, 2.5)*0.8 + filaments*0.5);
          c+=vec3(1.0,.62,.34)*(packet*.37+.82*seam*packet);
          float a = (.036 + pow(fr, 1.8)*.62 + filaments*.52+.12*seam*packet) * uK * (0.25 + uHeat*0.9) * mix(1.0, 0.367, uInside);
          gl_FragColor = vec4(c*a, a); }`});u.push(Bt);let zt=new ye(F,Bt);return zt.frustumCulled=!1,zt}let _=new Ui;_.add(p(1,t?360:520,t?40:56,1)),_.add(p(.55,t?240:320,28,.7)),o.add(_);let m=new Le({transparent:!0,depthWrite:!1,blending:$i,fog:!1,uniforms:{uTime:l.uTime,uShell:l.uShell,uHeat:l.uHeat},vertexShader:"attribute float aS; varying float vS; varying float vD; void main(){ vS = aS; vec4 mv = modelViewMatrix*vec4(position,1.0); vD = -mv.z; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform float uTime, uShell, uHeat; varying float vS; varying float vD;
      void main(){ float dash = smoothstep(.44,.99,cos(6.283185*(vS*33. - uTime*.57))); float a = (0.12 + dash*0.85) * (0.25 + uShell*0.75) * smoothstep(0.4, 3.0, vD);
        gl_FragColor = vec4(mix(vec3(.44,.67,.95),vec3(.95,.83,.73),dash*uHeat)*a, a); }`}),g=new Ze,y=new xl(g,m);y.frustumCulled=!1,o.add(y);function b(lt){let rt=t?6:10,Ct=1400,gt=.87*(.4+.6*lt);g.attributes.position&&(g.dispose(),g=new Ze,y.geometry=g);let F=new Float32Array(rt*Ct*2*3),Zt=new Float32Array(rt*Ct*2),Bt=new k,zt=new k,ot=0;for(let qt=0;qt<rt;qt++){let At=1.12+qt%3*.13,Ut=qt*2.39,C=3;for(let M=0;M<Ct;M++){let V=M/Ct,ct=(M+1)/Ct,et=V*Ti*C,pt=ct*Ti*C;pa(et,Ut+gt*et,At,lt,Bt),pa(pt,Ut+gt*pt,At,lt,zt),F.set([Bt.x,Bt.y,Bt.z,zt.x,zt.y,zt.z],ot*6),Zt[ot*2]=V+qt*.37,Zt[ot*2+1]=ct+qt*.37,ot++}}g.setAttribute("position",new Ye(F,3)),g.setAttribute("aS",new Ye(Zt,1)),g.attributes.position.needsUpdate=!0}b(1);let v=new Ui;function T(lt){v.children.forEach(Bt=>Bt.geometry.dispose()),v.clear();let rt=[],Ct=50,gt=[],F=new k;for(let Bt=0;Bt<Ct;Bt++){let zt=(Bt+.5)/Ct*Ti;gt.length=0;for(let qt=0;qt<48;qt++){let At=qt/48*Ti,Ut=zt+.045*Math.sin(At+Bt*1.7)*(.3+.7*lt);jr(Ut,F);let C=af*Ut/2*.65*lt,M=1.95*Math.cos(At),V=1.45*Math.sin(At),ct=M*Math.cos(C)-V*Math.sin(C),et=M*Math.sin(C)+V*Math.cos(C);gt.push(new k(F.x+Math.cos(Ut)*ct,F.y+et,F.z+Math.sin(Ut)*ct))}let ot=new hr(gt.map(qt=>qt.clone()),!0,"centripetal");rt.push(new El(ot,t?64:96,.1,6,!0))}let Zt=new ye(of(rt),E);v.add(Zt)}let E=new fs({color:"#aab0bb",metalness:.89,roughness:.28,envMapIntensity:.95});T(1),o.add(v);let x=[];for(let lt=0;lt<5;lt++){let rt=new Xr("#ff5c86",30,9,1.6);jr(lt/5*Ti+.3,rt.position),o.add(rt),x.push(rt)}o.add(new Rl("#6c76b8","#120a10",.35));let S=new Ll("#ffb37a",0);S.position.set(0,4,-60),o.add(S);let P=new Le({transparent:!0,depthWrite:!1,side:bi,blending:$i,fog:!1,uniforms:{uTime:l.uTime,uShell:l.uShell},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform float uTime, uShell; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
        vec2 g = abs(fract(vUv*vec2(60.0, 14.0)) - 0.5); vec2 fw = fwidth(vUv*vec2(60.0,14.0)); float l = max(1.0-smoothstep(vec2(0.0), fw*1.3, g).x, 1.0-smoothstep(vec2(0.0), fw*1.3, g).y);
        float scan = smoothstep(0.0, 0.02, abs(fract(vUv.x*2.0 - uTime*0.08) - 0.5));
        float a = (l*0.35 + fr*0.35) * uShell * (0.75 + 0.25*scan);
        gl_FragColor = vec4(vec3(0.55,0.75,1.0)*a, a); }`}),A=new ye(new Ko(Qr,2.75,40,180,Ti*.78),P);A.rotation.x=Math.PI/2,A.rotation.z=.95,o.add(A);{let lt=new ye(new Ko(Qr,.35,12,160),new fs({color:"#2a2d36",metalness:.8,roughness:.5}));lt.rotation.x=Math.PI/2,lt.position.y=d+.35,o.add(lt);let rt=[];for(let Ct=0;Ct<10;Ct++){let gt=new Jo(.12,.18,2,8),F=Ct/10*Ti;gt.translate(Math.cos(F)*Qr,d+1.2,Math.sin(F)*Qr),rt.push(gt)}o.add(new ye(of(rt),new fs({color:"#3a3e4a",metalness:.85,roughness:.45})))}let U=t?1800:3600,L=new Float32Array(U*3),D=new Float32Array(U*3),I=new Float32Array(U);{let lt=wx(3),rt=new k;for(let Ct=0;Ct<U;Ct++)L.set([(lt()-.5)*46,-2.5+lt()*14,-6+lt()*40],Ct*3),pa(lt()*Ti,lt()*Ti,.25+lt()*.75,1,rt),D.set([rt.x,rt.y,rt.z],Ct*3),I[Ct]=lt()}let z=new Ze;z.setAttribute("position",new Ye(L,3)),z.setAttribute("aEnd",new Ye(D,3)),z.setAttribute("aSeed",new Ye(I,1));let H=new $o(z,new Le({transparent:!0,depthWrite:!1,blending:$i,fog:!1,uniforms:{...l,uPx:{value:r}},vertexShader:`attribute vec3 aEnd; attribute float aSeed; uniform float uTime, uMorph, uPx; varying float vA;
      void main(){ float m = smoothstep(aSeed*0.6, aSeed*0.6 + 0.4, uMorph);
        vec3 drift = vec3(sin(uTime*0.3 + aSeed*40.0), cos(uTime*0.25 + aSeed*31.0)*0.6, sin(uTime*0.2 + aSeed*17.0)) * 0.6;
        vec3 p = mix(position + drift, aEnd, m);
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = clamp((14.0 + aSeed*18.0) / -mv.z, 1.0, 9.0) * uPx;
        vA = (.62 + .28*cos(aSeed*31. + uTime*.83)) * (1.0 - m*0.6); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(1.0,0.75,0.85)*a*vA, a*vA); }"}));H.frustumCulled=!1,o.add(H);let B=new ef(n);B.addPass(new nf(o,a));let J=new fa(new Dt(256,256),t?.75:.9,.55,.62);B.addPass(J);let W=new ua({uniforms:{tDiffuse:{value:null},uTime:{value:0},uVel:{value:0},uRes:{value:new Dt(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uVel; uniform vec2 uRes; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 c = vUv - 0.5; float r = dot(c,c); float k = 0.00019 + r*.0021 + min(abs(uVel),1.0)*.00096;
        vec3 col; col.r = texture2D(tDiffuse, vUv - c*k).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv + c*k).b;
        col *= 1.0 - smoothstep(0.18, 0.85, r*1.6) * 0.55;
        col += (h(floor(vUv*uRes))-.5)*.008;
        gl_FragColor = vec4(col, 1.0); }`});B.addPass(W),B.addPass(new sf);let R=new hr(ei.map(lt=>lt.pos.clone()),!1,"centripetal",.5),j=new hr(ei.map(lt=>lt.look.clone()),!1,"centripetal",.5),bt=ei.map((lt,rt)=>rt/(ei.length-1)),ft={p:0,target:0,vel:0,pointer:new Dt,pointerS:new Dt,heat:.3,sx:0,sy:0,mobile:t,w:1,h:1,twistTarget:1,phi:0},X=new k,at=new k,mt=ei.slice(0,-1).map((lt,rt)=>{let Ct=new Float32Array(33),gt=R.getPoint(rt/(ei.length-1));for(let F=1;F<=32;++F)R.getPoint((rt+F/32)/(ei.length-1),at),Ct[F]=Ct[F-1]+gt.distanceTo(at),gt.copy(at);return Ct});function St(lt,rt){let Ct=mt[lt],gt=rt*Ct[32];if(rt===0||rt===1||Ct[32]<1e-5)return rt;let F=1;for(;F<32&&Ct[F]<gt;)++F;let Zt=(gt-Ct[F-1])/Math.max(1e-8,Ct[F]-Ct[F-1]);return Bi.lerp(rt,(F-1+Zt)/32,.72)}function ht(lt){let rt=0;for(;rt<bt.length-2&&lt>bt[rt+1];)rt++;let Ct=Math.max(1e-6,bt[rt+1]-bt[rt]),gt=Bi.clamp((lt-bt[rt])/Ct,0,1);gt=Bi.lerp(gt,gt*gt*(3-2*gt),.65);let F=(rt+St(rt,gt))/(ei.length-1),Zt={};for(let Bt of CE)Zt[Bt]=Bi.lerp(ei[rt][Bt],ei[rt+1][Bt],gt);return Zt.u=F,Zt.i=rt,Zt.f=gt,Zt}function Nt(){let lt=window.innerWidth,rt=window.innerHeight;ft.w=lt,ft.h=rt,n.setSize(lt,rt,!1),B.setSize(lt,rt),B.setPixelRatio(r),J.resolution.set(Math.round(lt*r/2),Math.round(rt*r/2)),W.uniforms.uRes.value.set(lt,rt);let Ct=lt/rt;a.aspect=Ct,a.fov=Ct<1?Math.min(82,Bi.radToDeg(2*Math.atan(Math.tan(Bi.degToRad(48)/2)*1.15/Ct))):48,a.updateProjectionMatrix()}Nt();let re=(()=>{let lt=performance.now(),rt=0;return{getDelta(){let Ct=performance.now(),gt=(Ct-lt)/1e3;return lt=Ct,rt+=gt,gt},get elapsedTime(){return rt}}})(),Rt=!0,Yt=0,Ot=0,Vt=0;function fe(){if(!Rt)return;let lt=Math.min(re.getDelta(),.1),rt=re.elapsedTime,Ct=e?4:rt;Ot+=lt,Yt++,Ot>1.5&&(Yt/Ot<38&&r>1?(Vt++,Vt>=2&&(r=Math.max(1,r-.25),n.setPixelRatio(r),Nt(),Vt=0)):Vt=0,Ot=0,Yt=0),ft.p+=(ft.target-ft.p)*(e?1:1-Math.pow(9e-4,lt)),ft.pointerS.lerp(ft.pointer,1-Math.pow(.02,lt));let gt=ht(ft.p);R.getPoint(gt.u,a.position),j.getPoint(gt.u,X);let F=ft.mobile||e?0:.6;at.set(ft.pointerS.x*F,-ft.pointerS.y*F*.6,0).applyQuaternion(a.quaternion),a.position.add(at);let Zt=ft.w<760||ft.w/ft.h<.88;if(Zt&&ft.h>ft.w){let qt=gt.i>=4&&gt.i<=6?1:gt.i===3?gt.f:gt.i===7?1-gt.f:0,At=Bi.lerp(.8,1,qt);a.position.sub(X).multiplyScalar(At).add(X)}a.lookAt(X);let Bt=Zt?0:gt.sx,zt=Zt?gt.msy:gt.sy;a.setViewOffset(ft.w,ft.h,-Bt*ft.w,zt*ft.h,ft.w,ft.h),l.uTime.value=Ct,l.uHeat.value=gt.heat*(.94+.06*Math.sin(Ct*2.1)),l.uDawn.value=gt.dawn,l.uGrid.value=gt.grid,l.uMorph.value=gt.morph,l.uShell.value=gt.shell,l.uTwist.value+=(ft.twistTarget-l.uTwist.value)*(1-Math.pow(.01,lt)),x.forEach((qt,At)=>{let Ut=At/x.length*Ti+.3+Ct*.085;jr(Ut,qt.position);let C=Math.pow(.5+.5*Math.cos(Ut-Ct*.65),3);qt.intensity=(21+C*15)*l.uHeat.value,qt.color.setRGB(1,.092+.105*C,.24+.18*C)}),S.intensity=gt.dawn*1.4,o.fog.color.setRGB(.04+gt.dawn*.32,.04+gt.dawn*.17,.09+gt.dawn*.05),n.toneMappingExposure=1+gt.dawn*.15,W.uniforms.uTime.value=Ct,W.uniforms.uVel.value=Bi.clamp(ft.vel*.02,-1,1),ft.heat=gt.heat,ft.dawn=gt.dawn,ft.phi=(Math.atan2(a.position.z,a.position.x)+Ti)%Ti,ft.inside=gt.i>=4&&gt.i<=7;let ot=gt.i===4?gt.f:gt.i>=5&&gt.i<=6?1:gt.i===7?1-gt.f:0;l.uInside.value=ot,J.strength=(t?.75:.9)*(1-ot*.45),B.render(lt)}n.setAnimationLoop(fe);let ne=null;async function $(){try{return!!(navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}}async function oe(lt){let rt=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});Rt=!1,n.setAnimationLoop(null),a.clearViewOffset(),n.xr.enabled=!0,n.xr.setReferenceSpaceType("local-floor"),ne=new Ui,ne.position.set(0,-1.2,16),o.add(ne),ne.add(a),a.position.set(0,0,0),a.rotation.set(0,0,0),await n.xr.setSession(rt);let Ct=performance.now();n.setAnimationLoop(()=>{let gt=(performance.now()-Ct)/1e3;l.uTime.value=gt,l.uHeat.value=1,l.uShell.value=.7,l.uMorph.value=1,l.uDawn.value=.15+.1*Math.sin(gt*.05),ne.rotation.y=gt*.03,n.render(o,a)}),rt.addEventListener("end",()=>{n.setAnimationLoop(null),n.xr.enabled=!1,o.attach(a),o.remove(ne),ne=null,Rt=!0,re.getDelta(),n.setAnimationLoop(fe),Nt(),lt&&lt()})}let De=new k;return{state:ft,renderer:n,camera:a,setKeyTimes(lt){bt=lt},setTarget(lt,rt){ft.target=Bi.clamp(lt,0,1),ft.vel=rt||0},jump(lt){ft.target=ft.p=lt},setPointer(lt,rt){ft.pointer.set(lt,rt)},setTwist(lt){ft.twistTarget=lt,b(lt),T(lt)},project(lt,rt){De.copy(lt).project(a);let Ct=De.z<1&&De.z>-1;return rt.x=(De.x*.5+.5)*ft.w,rt.y=(-De.y*.5+.5)*ft.h,rt.vis=Ct,rt},anchors:{spule:jr(.2).add(Fe(Math.cos(.2)*1.9,.9,Math.sin(.2)*1.9)),kryostat:Fe(Math.cos(2.6)*(Qr+2.75),.6,Math.sin(2.6)*(Qr+2.75)),feld:pa(5.2,.9,1.2,1)},resize:Nt,xrSupported:$,enterXR:oe,pause(lt){lt?(Rt=!1,n.setAnimationLoop(null)):!Rt&&!ne&&(Rt=!0,re.getDelta(),n.setAnimationLoop(fe))}}}function wx(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var af,Qr,Mx,EE,AE,Ti,bx,Fe,ei,CE,Ax=Me(()=>{c0();Qi();fx();dx();gx();qp();xx();vx();Sx();af=5,Qr=6,Mx=.55,EE=1.05,AE=.48,Ti=Math.PI*2;bx=`
  const float N = 5.0; const float R0 = 6.0; const float D = 0.55; const float PA = 1.05; const float PB = 0.48;
  vec3 axisP(float phi){ float r = R0 + D*cos(N*phi); return vec3(r*cos(phi), D*0.9*sin(N*phi), r*sin(phi)); }
  vec3 surfP(float phi, float th, float s, float tw){
    vec3 p = axisP(phi); float al = N*phi*0.5*tw; float a = PA*s, b = PB*s;
    float cx = a*cos(th) + 0.1*s*cos(2.0*th), cy = b*sin(th);
    float x = cx*cos(al) - cy*sin(al), y = cx*sin(al) + cy*cos(al);
    return p + vec3(cos(phi)*x, y, sin(phi)*x);
  }
  float hash(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float vnoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,Fe=(s,t,e)=>new k(s,t,e);ei=[{id:"start",off:0,pos:Fe(0,2.6,31),look:Fe(0,5.3,0),heat:.6,dawn:0,grid:0,morph:0,shell:.2,sx:0,sy:0,msy:-.17},{id:"brennstoff",off:.5,pos:Fe(14,4.2,20),look:Fe(-1,0,0),heat:.4,dawn:0,grid:0,morph:.45,shell:.25,sx:.16,sy:0},{id:"kaefig",off:.15,pos:Fe(15,7.5,3),look:Fe(0,-.6,0),heat:.7,dawn:0,grid:0,morph:1,shell:1,sx:-.16,sy:0},{id:"kaefig",off:.85,pos:Fe(5,10.5,-11),look:Fe(0,-.8,0),heat:.85,dawn:0,grid:0,morph:1,shell:.85,sx:-.16,sy:0},{id:"plasma",off:0,pos:jr(.05).add(Fe(Math.cos(.05)*3.6,1.4,Math.sin(.05)*3.6)),look:jr(.42),heat:1,dawn:0,grid:0,morph:1,shell:.3,sx:0,sy:0},Yp(.3,{id:"plasma",off:.3,heat:1,dawn:0,grid:0,morph:1,shell:0,sx:0,sy:0}),Yp(.72,{id:"plasma",off:.65,heat:1,dawn:0,grid:0,morph:1,shell:0,sx:0,sy:0}),Yp(1.12,{id:"plasma",off:.95,heat:1,dawn:0,grid:0,morph:1,shell:0,sx:0,sy:0}),{id:"halle",off:.35,pos:Fe(-3,9,17),look:Fe(0,-.5,0),heat:.9,dawn:.05,grid:0,morph:1,shell:.6,sx:.17,sy:0},{id:"netz",off:.45,pos:Fe(10,42,58),look:Fe(0,-3,-45),heat:.9,dawn:.25,grid:1,morph:1,shell:.2,sx:-.12,sy:0},{id:"brief",off:.4,pos:Fe(-34,16,34),look:Fe(0,1,-6),heat:.8,dawn:.45,grid:.7,morph:1,shell:.3,sx:.18,sy:0},{id:"team",off:.5,pos:Fe(-26,12,-24),look:Fe(0,8.5,0),heat:.8,dawn:.6,grid:.5,morph:1,shell:.5,sx:0,sy:.1},{id:"besuch",off:.45,pos:Fe(26,9,-16),look:Fe(0,7.5,-6),heat:.85,dawn:.8,grid:.4,morph:1,shell:.4,sx:.12,sy:0},{id:"fragen",off:.5,pos:Fe(26,12,22),look:Fe(0,0,0),heat:.85,dawn:.92,grid:.3,morph:1,shell:.3,sx:-.14,sy:0},{id:"fuss",off:1,pos:Fe(0,2.6,25),look:Fe(0,1.2,-20),heat:1,dawn:1,grid:.6,morph:1,shell:.3,sx:0,sy:.08}],CE=["heat","dawn","grid","morph","shell","sx","sy","msy"];ei.forEach(s=>{s.msy===void 0&&(s.msy=s.sy*.8+.06)})});function Rx({onOpen:s,onClose:t}){let e=document.getElementById("book"),n=document.getElementById("bookForm"),i=[...e.querySelectorAll(".step")],r=[...e.querySelectorAll(".book__steps li")],o=document.getElementById("bookNext"),a=document.getElementById("bookBack"),c=document.getElementById("bookSum"),l={type:"",date:null,slot:"",step:0},h=null,d=document.getElementById("types");Object.entries(to).forEach(([x,S])=>{let P=document.createElement("button");P.type="button",P.className="choice",P.dataset.type=x,P.setAttribute("aria-pressed","false"),P.innerHTML=`<b>${S.label}</b><span>${S.meta}</span>`,P.addEventListener("click",()=>{l.type=x,l.date=null,l.slot="",g()}),d.appendChild(P)});function f(){let x=[],S=new Date;S.setHours(12,0,0,0),S.setDate(S.getDate()+1);for(let P=0;P<35;P++)x.push(new Date(S)),S.setDate(S.getDate()+1);return x}function u(x){let S=to[l.type];if(!S)return!1;let P=zi(x.getMonth()+1)+"-"+zi(x.getDate());return S.days.includes(x.getDay())&&!RE.includes(P)}function p(){let x=document.getElementById("cal");x.innerHTML="";let S=f(),P=document.createElement("div");P.className="cal__head",P.innerHTML=`<span>${Cx.format(S[0])}${S[0].getMonth()!==S[S.length-1].getMonth()?" \u2013 "+Cx.format(S[S.length-1]):""}</span>`,x.appendChild(P);let A=document.createElement("div");A.className="cal__grid",A.setAttribute("role","group"),A.setAttribute("aria-label","Verf\xFCgbare Tage"),["Mo","Di","Mi","Do","Fr","Sa","So"].forEach(L=>{let D=document.createElement("span");D.className="cal__dow",D.textContent=L,D.setAttribute("aria-hidden","true"),A.appendChild(D)});let U=(S[0].getDay()+6)%7;for(let L=0;L<U;L++)A.appendChild(document.createElement("span"));S.forEach(L=>{let D=document.createElement("button");D.type="button",D.textContent=L.getDate(),D.setAttribute("aria-label",Zp.format(L)),D.disabled=!u(L),D.setAttribute("aria-pressed",String(!!l.date&&l.date.toDateString()===L.toDateString())),D.addEventListener("click",()=>{l.date=L,l.slot="",g()}),A.appendChild(D)}),x.appendChild(A)}function _(){let x=document.getElementById("slots");x.innerHTML="";let S=to[l.type];!S||!l.date||S.slots.forEach((P,A)=>{let U=(l.date.getDate()*7+A*3)%5===0,L=U?0:2+(l.date.getDate()+A)%9,D=document.createElement("button");D.type="button",D.disabled=U,D.setAttribute("aria-pressed",String(l.slot===P)),D.innerHTML=`${P}<small>${U?"ausgebucht":L+" Pl\xE4tze frei"}</small>`,D.addEventListener("click",()=>{l.slot=P,g()}),x.appendChild(D)})}function m(){return l.step===0?!!l.type:l.step===1?!!l.date:l.step===2?!!l.slot:l.step===3?n.name.value.trim().length>1&&/.+@.+\..+/.test(n.email.value)&&n.ok.checked:!0}function g(){d.querySelectorAll(".choice").forEach(S=>S.setAttribute("aria-pressed",String(S.dataset.type===l.type))),l.step===1&&p(),l.step===2&&_(),i.forEach((S,P)=>S.classList.toggle("is-on",P===l.step)),r.forEach((S,P)=>S.classList.toggle("is-on",P<=l.step));let x=to[l.type];c.textContent=x?[x.label,l.date?Zp.format(l.date):"",l.slot?l.slot+" Uhr":""].filter(Boolean).join(" \xB7 "):"Bitte w\xE4hlen Sie einen Anlass.",a.disabled=l.step===0,o.disabled=!m(),o.textContent=l.step===3?"Termin vormerken":"Weiter"}n.addEventListener("input",g),n.addEventListener("change",g),o.addEventListener("click",()=>{m()&&(l.step<3?(l.step++,g(),i[l.step].querySelector("button:not(:disabled),input")?.focus({preventScroll:!0})):y())}),a.addEventListener("click",()=>{l.step>0&&(l.step--,g())}),n.addEventListener("submit",x=>{x.preventDefault(),l.step===3&&m()&&y()});function y(){let x=to[l.type],[S,P]=l.slot.split(":").map(Number),A=l.date,U="SW-"+zi(A.getMonth()+1)+zi(A.getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase(),L=`${A.getFullYear()}${zi(A.getMonth()+1)}${zi(A.getDate())}T${zi(S)}${zi(P)}00`,D=new Date(A);D.setHours(S,P+x.dur,0,0);let I=`${D.getFullYear()}${zi(D.getMonth()+1)}${zi(D.getDate())}T${zi(D.getHours())}${zi(D.getMinutes())}00`,z=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SONNWERK//Besucherforum//DE","BEGIN:VEVENT","UID:"+U+"@sonnwerk-fusion.de","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART;TZID=Europe/Berlin:"+L,"DTEND;TZID=Europe/Berlin:"+I,"SUMMARY:SONNWERK \u2013 "+x.label,"LOCATION:SONNWERK Besucherforum\\, Am Ryck 12\\, 17489 Greifswald","DESCRIPTION:Vorgemerkt (Demo). Referenz "+U,"END:VEVENT","END:VCALENDAR"].join(`\r
`),H=document.getElementById("icsLink");H.href=URL.createObjectURL(new Blob([z],{type:"text/calendar"})),document.getElementById("doneText").textContent=`${x.label} am ${Zp.format(A)} um ${l.slot} Uhr f\xFCr ${n.persons.value||1} Person(en). Referenz ${U}. Dies ist eine Demo: Es wurde nichts versendet und nichts gespeichert.`,l.step=4,i.forEach((B,J)=>B.classList.toggle("is-on",J===4)),e.classList.add("is-done"),r.forEach(B=>B.classList.add("is-on")),document.getElementById("bookDone").focus({preventScroll:!0})}function b(x){if(x.key==="Escape"){E();return}if(x.key!=="Tab")return;let S=[...e.querySelectorAll("button:not(:disabled),input,textarea,a[href]")].filter(P=>P.offsetParent);S.length&&(x.shiftKey&&document.activeElement===S[0]?(x.preventDefault(),S[S.length-1].focus()):!x.shiftKey&&document.activeElement===S[S.length-1]&&(x.preventDefault(),S[0].focus()))}function v(x){Object.assign(l,{type:to[x]?x:"",date:null,slot:"",step:to[x]?1:0}),n.reset(),e.classList.remove("is-done"),e.hidden=!1,g(),document.addEventListener("keydown",b),setTimeout(()=>(e.querySelector(".step.is-on button:not(:disabled)")||e.querySelector(".book__x")).focus({preventScroll:!0}),30)}function T(x,S){h=S||null,s&&s(),document.startViewTransition&&S&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(ec.classList.add("vt-book"),S.style.viewTransitionName="bookwin",document.startViewTransition(()=>{S.style.viewTransitionName="",v(x)}).finished.catch(()=>{}).finally(()=>ec.classList.remove("vt-book"))):v(x)}function E(){document.removeEventListener("keydown",b);let x=()=>{e.hidden=!0,t&&t(),h&&h.focus({preventScroll:!0})};document.startViewTransition&&h&&h.isConnected&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(ec.classList.add("vt-book"),document.startViewTransition(()=>{e.hidden=!0,h.style.viewTransitionName="bookwin"}).finished.then(()=>{h.style.viewTransitionName="",ec.classList.remove("vt-book"),x()}).catch(()=>{ec.classList.remove("vt-book"),x()})):x()}return e.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",E)),{open:T,close:E}}var to,RE,zi,Zp,Cx,ec,Px=Me(()=>{to={fuehrung:{label:"Hallenf\xFChrung",meta:"90 Min \xB7 Mi & Sa \xB7 kostenlos",dur:90,days:[3,6],slots:["11:00","14:00","16:00"]},schule:{label:"Schulen & Hochschulen",meta:"120 Min \xB7 Di\u2013Fr \xB7 Gruppen",dur:120,days:[2,3,4,5],slots:["09:00","12:00"]},partner:{label:"Partner & Industrie",meta:"60 Min \xB7 vor Ort oder Video",dur:60,days:[1,2,3,4,5],slots:["10:00","13:00","15:30"]},karriere:{label:"Karriere kennenlernen",meta:"45 Min \xB7 mit dem Team",dur:45,days:[2,4],slots:["16:30","17:30"]}},RE=["12-24","12-25","12-26","12-31","01-01"],zi=s=>String(s).padStart(2,"0"),Zp=new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"numeric",month:"long"}),Cx=new Intl.DateTimeFormat("de-DE",{month:"long",year:"numeric"}),ec=document.documentElement});function Ix(s,t={}){if(!s)return null;let e=Object.assign({mode:s.dataset.ffMode||"iris",reduced:!1,curtainMinW:640,curtainMaxH:.85,fitPad:0},t),n=s.querySelector("[data-ff-fit]"),i=[],r=[],o=-1,a=!1,c=0,l=document.createElement("div");l.className="ff-sentinel",l.setAttribute("aria-hidden","true"),s.parentNode.insertBefore(l,s),s.classList.add("ff","ff--js");function h(){if(!n)return;let p=n.firstElementChild||n;n.style.fontSize="100px";let _=n.clientWidth-e.fitPad,m=p.getBoundingClientRect().width||1,g=parseFloat(n.dataset.ffFit)||1;n.style.fontSize=Math.max(32,Math.floor(100*_*g/m*100)/100)+"px"}function d(){h();let p=e.mode;p==="curtain"&&(s.classList.remove("ff--curtain"),innerWidth>=e.curtainMinW&&s.offsetHeight<innerHeight*e.curtainMaxH?s.classList.add("ff--curtain"):p="iris"),s.dataset.ffActive=p,f(!0)}function f(p){c=0;let _=innerHeight,m=l.getBoundingClientRect().top,g=Math.max(1,Math.min(s.offsetHeight,_)*.92),y=e.reduced?1:PE((_-m)/g);!p&&Math.abs(y-o)<.001||(o=y,s.style.setProperty("--ff-p",o.toFixed(4)),s.classList.toggle("is-near",o>0),o>.55&&!a&&(a=!0,s.classList.add("is-in"),r.forEach(b=>b())),i.forEach(b=>b(o)))}let u=()=>{c||(c=requestAnimationFrame(()=>f(!1)))};return addEventListener("scroll",u,{passive:!0}),addEventListener("resize",()=>requestAnimationFrame(d)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(d),d(),{el:s,get progress(){return o},refit:d,onProgress(p){return i.push(p),p(Math.max(0,o)),this},onEnter(p){return a?p():r.push(p),this}}}var PE,Lx=Me(()=>{PE=(s,t=0,e=1)=>Math.min(e,Math.max(t,s))});function IE(s){let t=document.createTreeWalker(s,NodeFilter.SHOW_TEXT),e,n=null,i="";for(;e=t.nextNode();)e.textContent.trim()&&(n=e,i+=e.textContent);let r=n?n.parentElement:s,o=getComputedStyle(r),a=document.createRange();a.selectNodeContents(s);let c=a.getBoundingClientRect(),l=document.createElement("span");l.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline;padding:0;margin:0",r.appendChild(l);let h=l.getBoundingClientRect().top;return l.remove(),{text:i.trim(),font:`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,ls:o.letterSpacing==="normal"?"0px":o.letterSpacing,left:c.left,width:c.width,top:c.top,height:c.height,base:h,size:parseFloat(o.fontSize)}}function Dx(s,t,e={}){let n=Object.assign({colors:["#ff5c7a","#ff8aa0","#ffb46b","#fff3f5"],gap:0,radius:90,force:5.2,reduced:!1,max:5200,orbit:!0,glow:!0},e),i=s.getContext("2d");if(!i)return null;let r=0,o=0,a=1,c=[],l=n.reduced?1:0,h=!1,d=!1,f=0,u=0,p={x:-9999,y:-9999,on:!1},_=[];function m(){let D=s.getBoundingClientRect();a=Math.min(2,devicePixelRatio||1),r=Math.max(1,D.width),o=Math.max(1,D.height),s.width=Math.round(r*a),s.height=Math.round(o*a);let I=IE(t),z=document.createElement("canvas");z.width=Math.ceil(r),z.height=Math.ceil(o);let H=z.getContext("2d");H.font=I.font,"letterSpacing"in H&&(H.letterSpacing=I.ls),H.textBaseline="alphabetic",H.fillStyle="#fff";let B=I.text,J=H.measureText(B),W=J.actualBoundingBoxAscent||I.size*.72,R=J.actualBoundingBoxDescent||0,j=I.width/(J.width||1),bt=I.base-D.top;H.save(),H.translate(I.left-D.left,0),H.scale(j,1),H.fillText(B,0,bt),H.restore();let ft=I.width*(W+R),X=n.gap||Math.max(2.2,Math.sqrt(ft/n.max)),at=H.getImageData(0,0,z.width,z.height).data,mt=c;c=[];for(let St=0;St<z.height;St+=X)for(let ht=0;ht<z.width;ht+=X){let Nt=((St|0)*z.width+(ht|0))*4+3;if(at[Nt]>140){let re=c.length,Rt=Math.random()*Math.PI*2,Yt=mt[re]||{x:r/2+Math.cos(Rt)*r*.6,y:o*.5+Math.sin(Rt)*o*.5,vx:0,vy:0};Yt.tx=ht,Yt.ty=St,Yt.a=Rt,Yt.sp=.25+Math.random()*.5,Yt.d=Math.random()*.35+ht/z.width*.25,Yt.c=Math.min(n.colors.length-1,Math.floor(ht/z.width*n.colors.length*.75+Math.random()*n.colors.length*.35)),Yt.s=X*(n.size||.62)*(.8+Math.random()*.45),c.push(Yt)}}(n.reduced||!h)&&v(!0)}let g=D=>D<=0?0:D>=1?1:1-Math.pow(1-D,3);function y(D){f+=D;let I=r/2,z=o*.55,H=r*.47,B=Math.min(o*.32,r*.16),J=n.radius*(r<700?.8:1),W=J*J;for(let R of c){let j=g((l-R.d)/.4),bt=R.tx,ft=R.ty;if(j<1&&n.orbit){let X=R.a+f*R.sp,at=I+Math.cos(X)*H,mt=z+Math.sin(X)*B*Math.cos(X*.5+R.d*6);bt=at+(R.tx-at)*j,ft=mt+(R.ty-mt)*j}if(R.vx+=(bt-R.x)*.06,R.vy+=(ft-R.y)*.06,p.on){let X=R.x-p.x,at=R.y-p.y,mt=X*X+at*at;if(mt<W&&mt>.01){let St=Math.sqrt(mt),ht=(1-St/J)*n.force;R.vx+=X/St*ht,R.vy+=at/St*ht}}for(let X of _){let at=R.x-X.x,mt=R.y-X.y,St=at*at+mt*mt,ht=X.r*X.r;if(St<ht&&St>.01){let Nt=Math.sqrt(St),re=(1-Nt/X.r)*X.f;R.vx+=at/Nt*re,R.vy+=mt/Nt*re}}R.vx*=.84,R.vy*=.84,R.x+=R.vx,R.y+=R.vy}_.length=0}let b=1;function v(D){i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,r,o),i.globalCompositeOperation=n.glow?"lighter":"source-over";for(let I=0;I<2;I++)if(i.globalAlpha=I===0?b:1,!(i.globalAlpha<.01))for(let z=0;z<n.colors.length;z++){i.fillStyle=n.colors[z],i.beginPath();for(let H of c){if(H.c!==z)continue;let B=D?H.tx:H.x,J=D?H.ty:H.y;(!D&&Math.abs(B-H.tx)+Math.abs(J-H.ty)>2.2)===(I===1)&&i.rect(B,J,H.s,H.s)}i.fill()}i.globalAlpha=1,i.globalCompositeOperation="source-over"}function T(D){if(!h)return;let I=Math.min(.05,(D-(u||D))/1e3);u=D,y(I),v(!1),requestAnimationFrame(T)}function E(){h||n.reduced||(h=!0,u=0,requestAnimationFrame(T))}function x(){h=!1}let S=(D,I)=>{let z=s.getBoundingClientRect();return[D-z.left,I-z.top]},P=e.host||s.parentElement,A=(D,I)=>{[p.x,p.y]=S(D,I),p.on=!0};P.addEventListener("pointermove",D=>A(D.clientX,D.clientY),{passive:!0}),P.addEventListener("pointerleave",()=>{p.on=!1}),P.addEventListener("touchmove",D=>{let I=D.touches[0];I&&A(I.clientX,I.clientY)},{passive:!0}),P.addEventListener("touchend",()=>{setTimeout(()=>{p.on=!1},60)},{passive:!0}),P.addEventListener("pointerdown",D=>{let[I,z]=S(D.clientX,D.clientY);_.push({x:I,y:z,r:n.radius*2.2,f:22}),n.reduced}),new IntersectionObserver(D=>{d=D[0].isIntersecting,d?E():x()},{rootMargin:"80px"}).observe(s);let L=0;return addEventListener("resize",()=>{clearTimeout(L),L=setTimeout(m,180)}),m(),{rebuild:m,setSettled(D){b=D,(n.reduced||!h)&&v(!0)},setProgress(D){l=n.reduced?1:D},burst(D,I){_.push({x:D,y:I,r:n.radius*2.2,f:22})},get count(){return c.length},stats(){let D=0;for(let z of c)Math.abs(z.x-z.tx)+Math.abs(z.y-z.ty)>2.2&&D++;let I=c[100];return{q:I&&[I.x,I.y,I.tx,I.ty,I.vx],n:c.length,moving:D,prog:l,settled:b,running:h,ptr:p.on}}}}var Nx=Me(()=>{});function Ux(s,t=document){t.querySelectorAll(s).forEach(e=>{if(e.querySelector(".ba__arr"))return;let n=!1;e.querySelectorAll('span[aria-hidden="true"]').forEach(r=>{let o=r.textContent.trim();(o==="\u2192"||o==="\u2193")&&(n=o==="\u2193",r.remove())});let i=document.createElement("span");i.className="ba__arr",i.setAttribute("aria-hidden","true"),e.classList.add("ba"),(n||e.dataset.ba==="down")&&e.classList.add("ba--down"),e.appendChild(i)})}var Fx=Me(()=>{});function Ox(s,t={}){let e=Object.assign({mode:"circle",x:"50%",y:"50%",duration:1250,reduced:!1,slant:22},t);return new Promise(n=>{if(!s)return n();if(e.reduced){s.style.transition="opacity .35s",s.style.opacity="0",setTimeout(n,360);return}let i=performance.now(),r=Math.hypot(innerWidth,innerHeight)*1.05,o=c=>c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2;s.style.pointerEvents="none";function a(c){let l=Math.min(1,(c-i)/e.duration),h=o(l);if(e.mode==="circle"){let d=h*r,f=`radial-gradient(circle at ${e.x} ${e.y}, transparent ${d.toFixed(1)}px, #000 ${(d+1.5).toFixed(1)}px)`;s.style.webkitMaskImage=f,s.style.maskImage=f}else if(e.mode==="slash"){let d=h*(100+e.slant);s.style.clipPath=`polygon(${d}% 0,100% 0,100% 100%,${d-e.slant}% 100%)`}else s.style.clipPath=`inset(0 0 ${(h*100).toFixed(2)}% 0)`;l<1?requestAnimationFrame(a):n()}requestAnimationFrame(a)})}var Bx=Me(()=>{});function zx(s,{prev:t,next:e}={}){if(!s)return;s.classList.add("dr"),s.hasAttribute("tabindex")||(s.tabIndex=0);let n=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||new URLSearchParams(location.search).get("motion")==="reduced",i=()=>Math.max(0,s.scrollWidth-s.clientWidth);function r(){let f=[...s.children].filter(_=>_.getClientRects().length);if(!f.length)return[0];let u=f[0].offsetLeft,p=i();return[...new Set([0,...f.map(_=>Math.min(p,Math.max(0,_.offsetLeft-u))),p])]}function o(f){let u=r(),p=s.scrollLeft,_=f>0?u.find(m=>m>p+3)??i():u.reverse().find(m=>m<p-3)??0;s.scrollTo({left:_,behavior:n()?"instant":"smooth"})}t?.addEventListener("click",()=>o(-1)),e?.addEventListener("click",()=>o(1));function a(){let f=getComputedStyle(s);s.style.scrollPaddingLeft=f.paddingLeft,s.style.scrollPaddingRight=f.paddingRight}a();function c(){t&&(t.disabled=s.scrollLeft<3),e&&(e.disabled=s.scrollLeft>=i()-3)}if(s.addEventListener("scroll",c,{passive:!0}),typeof ResizeObserver=="function"){let f=new ResizeObserver(()=>{a(),c()});f.observe(s);for(let u of s.children)f.observe(u)}else window.addEventListener("resize",()=>{a(),c()});c(),s.addEventListener("keydown",f=>{f.target!==s||f.altKey||f.ctrlKey||f.metaKey||!i()||(f.key==="ArrowLeft"||f.key==="ArrowRight")&&(f.preventDefault(),o(f.key==="ArrowRight"?1:-1))});let l=null,h=!1;function d(){if(!l)return;let f=l.id;l=null,s.classList.remove("is-drag"),s.hasPointerCapture(f)&&s.releasePointerCapture(f)}s.addEventListener("pointerdown",f=>{h=!1,!(f.pointerType!=="mouse"||f.button!==0||!i()||f.target.closest("input,textarea,select"))&&(l={id:f.pointerId,x:f.clientX,origin:s.scrollLeft,velocity:0,lastX:f.clientX,time:f.timeStamp})}),s.addEventListener("pointermove",f=>{let u=l;if(!u||u.id!==f.pointerId)return;if(!(f.buttons&1))return d();let p=f.clientX-u.x;if(!h&&Math.abs(p)<5)return;h||(h=!0,s.setPointerCapture(u.id),s.classList.add("is-drag"));let _=Math.max(1,f.timeStamp-u.time);u.velocity=.6*u.velocity+.4*(u.lastX-f.clientX)/_,u.lastX=f.clientX,u.time=f.timeStamp,s.scrollLeft=u.origin-p}),s.addEventListener("pointerup",f=>{let u=l;if(!u||u.id!==f.pointerId)return;if(!h)return d();let p=n()||f.timeStamp-u.time>90?0:Math.min(1.7,Math.max(-1.7,u.velocity))*155,_=s.scrollLeft+p,m=r().reduce((g,y)=>Math.abs(g-_)<Math.abs(y-_)?g:y);d(),s.scrollTo({left:m,behavior:n()?"instant":"smooth"})}),s.addEventListener("pointerleave",()=>{h||d()});for(let f of["pointercancel","lostpointercapture"])s.addEventListener(f,d);window.addEventListener("blur",d),s.addEventListener("click",f=>{h&&f.detail&&(f.preventDefault(),f.stopPropagation(),h=!1)},!0),s.addEventListener("dragstart",f=>f.preventDefault())}var kx=Me(()=>{});function Hx(s=document,t={}){let e=Object.assign({duration:1600,reduced:!1},t),n=[...s.querySelectorAll("[data-count]")];if(e.reduced||!n.length)return;let i=(o,a)=>o.toLocaleString("de-DE",{minimumFractionDigits:a,maximumFractionDigits:a}),r=new IntersectionObserver(o=>o.forEach(a=>{if(!a.isIntersecting)return;r.unobserve(a.target);let c=a.target,l=parseFloat(c.dataset.count),h=+(c.dataset.dec||0),d=performance.now(),f=u=>{let p=Math.min(1,(u-d)/e.duration),_=1-Math.pow(2,-10*p);c.textContent=i(l*(p>=1?1:_),h),p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});n.forEach(o=>{o.style.fontVariantNumeric="tabular-nums",o.textContent=i(0,+(o.dataset.dec||0)),r.observe(o)})}var Vx=Me(()=>{});function Wx(s,t={}){if(!s)return;let e=Object.assign({on:"Bewegung reduzieren",off:"Bewegung wieder einschalten",sys:"Bewegung reduziert (Systemeinstellung)",className:"mt"},t),n=matchMedia("(prefers-reduced-motion: reduce)").matches,i=/[?&]motion=reduced/.test(location.search),r=document.createElement("button");return r.type="button",r.className=e.className,r.setAttribute("aria-pressed",String(n||i)),r.innerHTML='<span class="mt__dot" aria-hidden="true"></span><span></span>',r.lastChild.textContent=n?e.sys:i?e.off:e.on,n&&(r.disabled=!0),r.addEventListener("click",()=>{let o=new URL(location.href);i?o.searchParams.delete("motion"):o.searchParams.set("motion","reduced"),location.href=o.toString()}),s.appendChild(r),r}var Gx,Xx=Me(()=>{Gx=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]motion=reduced/.test(location.search)});var jE=uv(()=>{og();Qg();o0();Ax();Px();Lx();Nx();Fx();Bx();kx();Vx();Xx();qe.registerPlugin(Kt);var xe=(s,t=document)=>t.querySelector(s),xn=(s,t=document)=>[...t.querySelectorAll(s)],Jx=document.documentElement,DI=matchMedia("(prefers-reduced-motion: reduce)"),ni=Gx(),Kx=matchMedia("(hover: hover) and (pointer: fine)").matches,LE=()=>innerWidth<760;ni&&Jx.classList.add("reduced");var Oe=null;if(Tx())try{Oe=Ex(xe("#world"),{mobile:matchMedia("(pointer: coarse)").matches||innerWidth<760,reduced:ni})}catch{Oe=null}Oe||Jx.classList.add("no-webgl");var vn=null;ni||(vn=new s0({duration:1.15,easing:s=>1-Math.pow(1-s,3.2),smoothWheel:!0,syncTouch:!1}),window.__cfDrive=vn,vn.on("scroll",Kt.update),qe.ticker.add(s=>vn.raf(s*1e3)),qe.ticker.lagSmoothing(0));var qx=s=>{vn?vn.scrollTo(s,{offset:s===0?0:-10,duration:1.6}):typeof s=="number"?DE(s):s.scrollIntoView()},DE=s=>window.scrollTo(0,s),NE=s=>s.getBoundingClientRect().top+window.scrollY,$p=1;function nc(){if($p=Math.max(1,document.documentElement.scrollHeight-innerHeight),!Oe)return;let s=ei.map((t,e)=>{if(e===0)return 0;if(e===ei.length-1)return 1;let n=document.getElementById(t.id);if(!n)return e/(ei.length-1);let i=NE(n)+t.off*n.offsetHeight-innerHeight*.4;return Math.min(1,Math.max(0,i/$p))});for(let t=1;t<s.length;t++)s[t]=Math.max(s[t],s[t-1]+.002);s[s.length-1]=Math.max(1,s[s.length-2]+.002),Oe.setKeyTimes(s)}var UE=["start","brennstoff","kaefig","plasma","halle","netz","brief","team","besuch","fragen","fuss"],cf="";function FE(){let s=innerHeight*.5,t="start";for(let r of UE){let o=document.getElementById(r);o&&o.getBoundingClientRect().top<=s&&(t=r)}if(t===cf)return;cf=t,document.body.dataset.ch=t,xn(".rail a").forEach(r=>r.classList.toggle("is-on",r.dataset.ch===t||t==="fuss"&&r.dataset.ch==="fragen"));let e={kaefig:"kaefig",plasma:"kaefig",brennstoff:"kaefig",halle:"halle",netz:"halle",team:"team",brief:"team",besuch:"besuch",fragen:"fragen"};xn(".nav__links a").forEach(r=>r.classList.toggle("is-on",r.getAttribute("href")==="#"+e[t]));let n=(document.getElementById(t)||{}).dataset?.side||"center",i=xe(".scrim");LE()?i.style.background="linear-gradient(180deg,rgba(5,6,11,.6) 0,transparent 20%,transparent 50%,rgba(5,6,11,.7) 100%)":i.style.background=n==="left"?"linear-gradient(90deg,rgba(5,6,11,.72) 0,rgba(5,6,11,.35) 40%,transparent 62%)":n==="right"?"linear-gradient(270deg,rgba(5,6,11,.72) 0,rgba(5,6,11,.35) 40%,transparent 62%)":"linear-gradient(180deg,rgba(5,6,11,.55) 0,rgba(5,6,11,.42) 45%,rgba(5,6,11,.5) 100%)",xe("#tele").classList.toggle("is-hidden",!["start","brennstoff","kaefig","plasma","halle","netz"].includes(t)||!Oe)}var Qx=new Intl.NumberFormat("de-DE"),OE=xe("#tT"),BE=xe("#tB"),zE=xe("#tP"),kE=xe("#tele"),HE=xn(".pin"),ks={x:0,y:0,vis:!1},Yx=window.scrollY,lf=0;function VE(){let s=vn?vn.animatedScroll:window.scrollY;lf=lf*.85+(s-Yx)*.15,Yx=s;let t=s/$p;if(Oe){Oe.setTarget(t,lf);let e=Oe.state,n=e.inside?150:Math.pow(e.heat,3)*150;OE.textContent=(n>=149.5?"150":n.toFixed(1).replace(".",","))+" Mio \xB0C",BE.textContent=(Math.min(1,e.heat*1.15)*3).toFixed(2).replace(".",",")+" T",zE.textContent=String(Math.round(e.phi*180/Math.PI)).padStart(3,"0")+"\xB0";let i=cf==="kaefig";for(let r of HE){Oe.project(Oe.anchors[r.dataset.anchor],ks);let o=i&&ks.vis&&ks.x>10&&ks.x<innerWidth-10&&ks.y>90&&ks.y<innerHeight-40;r.classList.toggle("is-on",o),o&&(r.style.transform=`translate3d(${ks.x.toFixed(1)}px,${ks.y.toFixed(1)}px,0)`,r.classList.toggle("pin--l",ks.x>innerWidth-240))}}kE.style.setProperty("--p",Math.min(1,Math.max(0,t)).toFixed(4)),FE(),ni||(jx=Math.min(1,Math.abs(lf)/60))}qe.ticker.add(VE);var jx=0,tv=!1;function ev(s){let t=s.textContent;return s.textContent="",[...t].forEach(e=>{let n=document.createElement("span");n.className="ch",n.textContent=e,s.appendChild(n)}),xn(".ch",s)}var nv=xe(".hero .wm"),Qp=xe(".foot__wm"),iv=ev(nv),NI=ev(Qp),sv=()=>innerWidth<600?72:innerWidth<1100?90:104;function Zx(s,t){s.style.setProperty("--wm-size","100px"),xn(".ch",s).forEach(r=>r.style.setProperty("--s",sv()+"%")),s.style.display="inline-block";let e=s.getBoundingClientRect().width||1;s.style.display="";let n=s.parentElement.clientWidth*.95,i=Math.min(100*n/e,t);s.style.setProperty("--wm-size",i.toFixed(1)+"px")}function rv(){Zx(nv,innerHeight*(innerHeight<520?.17:.26)),Zx(Qp,innerHeight*.3)}var Jp=-1;function GE(){if(!tv)return;let s=sv();iv.forEach((t,e)=>{let n=850,i=s-jx*14;if(Jp>=0&&Kx){let r=t.getBoundingClientRect(),o=Math.abs(r.left+r.width/2-Jp)/innerWidth;n=850-Math.max(0,1-o*4)*520}t.style.setProperty("--g",n.toFixed(0)),t.style.setProperty("--s",i.toFixed(1)+"%")})}ni||(qe.ticker.add(GE),addEventListener("pointermove",s=>{Jp=s.clientX},{passive:!0}));function WE(s){let t=s.matches(".letter")?xn(".letter__text > *, .letter__photo",s):xn(".win__bar, .win__body > *, .person__body > *, img, .offer > *, .visit__col",s).filter(r=>r.closest("[data-win]")===s),e=getComputedStyle(s).borderRadius||"24px",n=qe.timeline(),i=s.matches(".letter,.offer")||!!s.querySelector(".offer");n.set(s,{opacity:1,clipPath:`inset(${i?0:12}% 0% ${i?0:12}% 0% round ${e})`,"--seam":i?0:.19,transformPerspective:1400,rotationX:3,y:19,transformOrigin:"50% 50%"}).to(s,{clipPath:`inset(0% 0% 0% 0% round ${e})`,rotationX:0,y:0,duration:.73,ease:"power3.out"}).to(s,{"--seam":0,duration:.8,ease:"power2.out"},.15).from(t,{opacity:.82,y:10,duration:.62,stagger:.019,ease:"power3.out"},0).add(()=>qe.set(s,{clearProps:"clipPath,transform"})),xn("[data-kin]",s).forEach(r=>qe.fromTo(r,{"--kin-ratio":.918},{"--kin-ratio":1,duration:1.08,ease:"expo.out",delay:.2})),xn("[data-count]",s).forEach(XE)}function XE(s){let t=+s.dataset.count;if(ni||!t)return;let e={v:0};qe.to(e,{v:t,duration:1.6,ease:"power2.out",delay:.4,onUpdate:()=>{s.textContent=Qx.format(Math.round(e.v))}})}function qE(){if(ni){xn("[data-win],[data-reveal]").forEach(s=>{s.style.opacity=1});return}xn("[data-win]").forEach(s=>Kt.create({trigger:s,start:"top 104%",once:!0,onEnter:()=>WE(s)})),xn(".sec-head[data-reveal]").forEach(s=>Kt.create({trigger:s,start:"top 85%",once:!0,onEnter:()=>{qe.to(s,{opacity:1,duration:.01}),qe.from(s.children,{opacity:0,y:30,stagger:.08,duration:.9,ease:"power3.out"}),xn("[data-kin]",s).forEach(t=>qe.fromTo(t,{"--kin-ratio":.918},{"--kin-ratio":1,duration:1.08,ease:"expo.out"}))}})),xn("[data-win-mini]").forEach(s=>Kt.create({trigger:s,start:"top 90%",once:!0,onEnter:()=>qe.fromTo(s,{opacity:0,y:40,rotation:8},{opacity:1,y:0,rotation:2.2,duration:1,ease:"back.out(1.6)"})})),xn(".kicker[data-reveal]").forEach(s=>Kt.create({trigger:s,start:"top 90%",once:!0,onEnter:()=>qe.to(s,{opacity:1,duration:.8})}))}var ov=()=>innerWidth<600?68:100;function av(){let s=xe("#megaNum"),t=s.parentElement,e=[s.textContent,s.style.getPropertyValue("--mw"),s.style.getPropertyValue("--ms")];s.textContent="150.000.000",s.style.setProperty("--mw","900"),s.style.setProperty("--ms",ov()+"%"),s.style.setProperty("--mega","100px");let n=s.getBoundingClientRect().width+t.querySelector(".mega__unit").getBoundingClientRect().width*1.6+8,i=Math.min(190,100*(document.documentElement.clientWidth*.9)/n,innerHeight*.2);s.style.setProperty("--mega",i.toFixed(1)+"px"),s.textContent=e[0],e[1]&&s.style.setProperty("--mw",e[1]),e[2]&&s.style.setProperty("--ms",e[2])}function YE(){let s=xe("#megaNum");av();let t=e=>{let n=Math.round(15e7*Math.min(1,e*1.6));s.textContent=Qx.format(n),s.style.setProperty("--mw",String(Math.round(200+700*Math.min(1,e*1.4)))),s.style.setProperty("--ms",(55+(ov()-55)*Math.min(1,e*1.4)).toFixed(1)+"%")};if(ni){t(1);return}t(0),Kt.create({trigger:"#plasma",start:"top 70%",end:"bottom 60%",onUpdate:e=>t(e.progress)})}function ZE(){let s=xe("#twist"),t=xe("#twistOut"),e=xe("#twistHint"),n=0,i=()=>{let r=s.value/100;t.textContent="\u03B9 = "+(.87*(.4+.6*r)).toFixed(2).replace(".",","),s.setAttribute("aria-valuetext",t.textContent),e.textContent=r<.35?"Zu wenig Verdrillung: Die Teilchen driften nach au\xDFen und treffen die Wand.":r<.8?"Schon besser. Der K\xE4fig h\xE4lt, aber er leckt noch.":"Volle Verdrillung: Der K\xE4fig ist geschlossen. So ist SW-1 gebaut.",Oe&&(cancelAnimationFrame(n),n=requestAnimationFrame(()=>Oe.setTwist(r)))};s.addEventListener("input",i),i()}function lv(){try{xe("#clock").textContent=new Intl.DateTimeFormat("de-DE",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Berlin"}).format(new Date)+" Uhr"}catch{}}lv();setInterval(lv,2e4);var eo=xe("#menu"),jp=xe("#menuBtn");function ic(s){eo.hidden=!s,jp.setAttribute("aria-expanded",String(s)),document.body.classList.toggle("menu-open",s),s?(vn&&vn.stop(),eo.querySelector("a").focus()):vn&&vn.start()}jp.addEventListener("click",()=>ic(eo.hidden));addEventListener("keydown",s=>{s.key==="Escape"&&!eo.hidden&&(ic(!1),jp.focus())});document.addEventListener("click",s=>{let t=s.target.closest('a[href^="#"]');if(!t||t.hasAttribute("data-book"))return;let e=t.getAttribute("href").slice(1),n=e?document.getElementById(e):null;!n&&e||(s.preventDefault(),eo.hidden||ic(!1),qx(e==="start"||!e?0:n),history.replaceState(null,"","#"+e))});var $E=Rx({onOpen:()=>{vn&&vn.stop(),eo.hidden||ic(!1)},onClose:()=>vn&&vn.start()});document.addEventListener("click",s=>{let t=s.target.closest("[data-book]");t&&(s.preventDefault(),$E.open(t.dataset.book||"",t))});if(Kx&&!ni){let s=xe(".cursor"),t=-100,e=-100,n=-100,i=-100;addEventListener("pointermove",r=>{n=r.clientX,i=r.clientY,s.classList.add("is-on");let o=r.target.closest("a,button,summary,input,label,textarea");s.classList.toggle("is-hot",!!o)},{passive:!0}),document.addEventListener("pointerleave",()=>s.classList.remove("is-on")),qe.ticker.add(()=>{t+=(n-t)*.22,e+=(i-e)*.22,s.style.transform=`translate3d(${t}px,${e}px,0)`}),xn(".win,.letter").forEach(r=>r.addEventListener("pointermove",o=>{let a=r.getBoundingClientRect();r.style.setProperty("--mx",o.clientX-a.left+"px"),r.style.setProperty("--my",o.clientY-a.top+"px")})),xn(".btn--cta").forEach(r=>{r.addEventListener("pointermove",o=>{let a=r.getBoundingClientRect();qe.to(r,{x:(o.clientX-a.left-a.width/2)*.18,y:(o.clientY-a.top-a.height/2)*.3,duration:.4})}),r.addEventListener("pointerleave",()=>qe.to(r,{x:0,y:0,duration:.6,ease:"elastic.out(1,0.5)"}))}),addEventListener("pointermove",r=>Oe&&Oe.setPointer(r.clientX/innerWidth-.5,r.clientY/innerHeight-.5),{passive:!0})}async function JE(){if(!Oe||!navigator.xr||!await Oe.xrSupported())return;let t=xe("#xrBtn");t.hidden=!1;let e=document.createElement("a");e.href="#",e.innerHTML="<small>VR</small>In VR ansehen",xe("#menu nav").insertBefore(e,xe("#menu nav a:nth-child(2)"));let n=async i=>{i.preventDefault(),eo.hidden||ic(!1);try{await Oe.enterXR()}catch{t.lastChild.textContent=" VR nicht verf\xFCgbar"}};t.addEventListener("click",n),e.addEventListener("click",n)}document.addEventListener("visibilitychange",()=>Oe&&Oe.pause(document.hidden));var $x=0;addEventListener("resize",()=>{clearTimeout($x),$x=setTimeout(()=>{Oe&&Oe.resize(),rv(),av(),xr&&xr.rebuild(),Kt.refresh(),nc(),cf=""},120)});Kt.addEventListener("refresh",nc);async function KE(){let s=xe("#preloader"),t=xe(".pre__pct"),e=xe(".pre__ring"),n=xn("img").filter(l=>l.complete===!1&&l.loading!=="lazy").slice(0,3),i=0,r=n.length+2,o=()=>{i++;let l=Math.round(i/r*100);t.textContent=l,e.style.setProperty("--p",l)},a=performance.now();await Promise.race([new Promise(l=>setTimeout(l,2400)),Promise.all([document.fonts?document.fonts.ready.then(o):Promise.resolve(o()),new Promise(l=>requestAnimationFrame(()=>requestAnimationFrame(()=>{o(),l()}))),...n.map(l=>Promise.race([(l.decode?l.decode():Promise.resolve()).catch(()=>{}),new Promise(h=>setTimeout(h,2e3))]).then(o))])]),t.textContent=100,e.style.setProperty("--p",100);let c=Math.max(0,(ni?200:1100)-(performance.now()-a));await new Promise(l=>setTimeout(l,c)),rv(),nc(),qE(),YE(),ZE(),JE(),document.body.classList.add("is-ready"),QE();{let l=xe(".pre__ring").getBoundingClientRect();Ox(s,{mode:"circle",x:l.left+l.width/2+"px",y:l.top+l.height/2+"px",duration:1300,reduced:ni}).then(()=>s.remove())}if(location.hash&&document.getElementById(location.hash.slice(1))){let l=document.getElementById(location.hash.slice(1));setTimeout(()=>{vn?vn.scrollTo(l,{immediate:!0}):l.scrollIntoView()},50)}ni?xn("[data-reveal]").forEach(l=>l.style.opacity=1):(qe.from(iv,{opacity:0,yPercent:40,"--s":"50%","--g":200,duration:1.6,stagger:.06,ease:"expo.out",delay:.2,onComplete:()=>{tv=!0}}),qe.to(".hero [data-reveal]",{opacity:1,duration:1.2,stagger:.12,delay:.7}),qe.from(".hero [data-reveal]",{y:24,duration:1.2,stagger:.12,delay:.7,ease:"power3.out"}),qe.from(".tagline",{opacity:0,letterSpacing:"0.5em",duration:1.6,delay:.6,ease:"expo.out"})),Kt.refresh(),nc()}var xr=null,Kp=null;function QE(){Ux(".hero__ctas .btn, .nav__cta, .foot .btn--cta, .menu__cta, .offer .btn--cta"),zx(xe("#teamRail"),{prev:xe("#teamPrev"),next:xe("#teamNext")}),Hx(document,{reduced:ni}),Wx(xe("#motionHost"));let s=xe("#fuss");Kp=Ix(s,{mode:"iris",reduced:ni});let t=xe(".foot__fx");try{xr=Dx(t,Qp,{host:xe(".foot__stage"),reduced:ni,colors:["#ff5c7a","#ff8aa0","#ffb46b","#ffffff"],glow:!1,size:.55,radius:85,force:4.8,max:innerWidth<700?4200:9e3})}catch{xr=null}xr&&(s.classList.add("has-fx"),Kp.onProgress(e=>{xr.setProgress(Math.min(1,e*1.15));let n=Math.max(0,Math.min(1,(e-.72)/.26));s.style.setProperty("--wm-o",n.toFixed(3)),xr.setSettled(1-n)}))}KE();window.__sw={get fx(){return xr},get ff(){return Kp},world:Oe,lenis:vn,jump:s=>{Oe&&Oe.jump(s)},computeKeys:nc}});jE();})();
