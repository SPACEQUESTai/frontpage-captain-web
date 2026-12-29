(()=>{var Wx=Object.defineProperty;var Xx=(s,t,e)=>t in s?Wx(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Ot=(s,t,e)=>Xx(s,typeof t!="symbol"?t+"":t,e);function Es(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function wm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ca={duration:.5,overwrite:!1,delay:0},Uf,Pn,Ze,Bi=1e8,Ne=1/Bi,Rf=Math.PI*2,qx=Rf/4,Yx=0,Em=Math.sqrt,Zx=Math.cos,$x=Math.sin,gn=function(t){return typeof t=="string"},sn=function(t){return typeof t=="function"},Rs=function(t){return typeof t=="number"},wc=function(t){return typeof t>"u"},ls=function(t){return typeof t=="object"},pi=function(t){return t!==!1},Of=function(){return typeof window<"u"},pc=function(t){return sn(t)||gn(t)},Am=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},kn=Array.isArray,Jx=/random\([^)]+\)/g,Kx=/,\s*/g,_m=/(?:-?\.?\d|\.)+/gi,Bf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Dr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zf=/[+-]=-?[.\d]+/,Qx=/[^,'"\[\]\s]+/gi,jx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,je,os,Cf,kf,bi={},xc={},Rm,Cm=function(t){return(xc=po(t,bi))&&Hn},Ec=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Pa=function(t,e){return!e&&console.warn(t)},Pm=function(t,e){return t&&(bi[t]=e)&&xc&&(xc[t]=e)||bi},Ia=function(){return 0},tv={suppressEvents:!0,isStart:!0,kill:!1},mc={suppressEvents:!0,kill:!1},ev={suppressEvents:!0},Hf={},er=[],Pf={},Im,fi={},Mf={},xm=30,gc=[],Vf="",Gf=function(t){var e=t[0],n,i;if(ls(e)||sn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=gc.length;i--&&!gc[i].targetTest(e););n=gc[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Yf(t[i],n)))||t.splice(i,1);return t},nr=function(t){return t._gsap||Gf(zi(t))[0]._gsap},Wf=function(t,e,n){return(n=t[e])&&sn(n)?t[e]():wc(n)&&t.getAttribute&&t.getAttribute(e)||n},jn=function(t,e){return(t=t.split(",")).forEach(e)||t},rn=function(t){return Math.round(t*1e5)/1e5||0},Qe=function(t){return Math.round(t*1e7)/1e7||0},Nr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},nv=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},vc=function(){var t=er.length,e=er.slice(0),n,i;for(Pf={},er.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Xf=function(t){return!!(t._initted||t._startAt||t.add)},Lm=function(t,e,n,i){er.length&&!Pn&&vc(),t.render(e,n,i||!!(Pn&&e<0&&Xf(t))),er.length&&!Pn&&vc()},Dm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Qx).length<2?e:gn(t)?t.trim():t},Nm=function(t){return t},Ti=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},iv=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},po=function(t,e){for(var n in e)t[n]=e[n];return t},vm=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ls(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},yc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ea=function(t){var e=t.parent||je,n=t.keyframes?iv(kn(t.keyframes)):Ti;if(pi(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},sv=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Fm=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Ac=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},ir=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Pr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},rv=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},If=function(t,e,n,i){return t._startAt&&(Pn?t._startAt.revert(mc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},ov=function s(t){return!t||t._ts&&s(t.parent)},ym=function(t){return t._repeat?mo(t._tTime,t=t.duration()+t._rDelay)*t:0},mo=function(t,e){var n=Math.floor(t=Qe(t/e));return t&&n===t?n-1:n},Sc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Rc=function(t){return t._end=Qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ne)||0))},Cc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Qe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Rc(t),n._dirty||Pr(n,t)),t},Um=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Sc(t.rawTime(),e),(!e._dur||Fa(0,e.totalDuration(),n)-e._tTime>Ne)&&e.render(n,!0)),Pr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ne}},as=function(t,e,n,i){return e.parent&&ir(e),e._start=Qe((Rs(n)?n:!n&&Mc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==je?Oi(t,n,e):t._time)+e._delay),e._end=Qe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Fm(t,e,"_first","_last",t._sort?"_start":0),Mc(e)||(t._recent=e),i||Um(t,e),t._ts<0&&Cc(t,t._tTime),t},Om=function(t,e){return(bi.ScrollTrigger||Ec("scrollTrigger",e))&&bi.ScrollTrigger.create(e,t)},Bm=function(t,e,n,i,r){if(Jf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Pn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Im!==di.frame)return er.push(t),t._lazy=[r,i],1},av=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Mc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},lv=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&av(t)&&!(!t._initted&&Mc(t))||(t._ts<0||t._dp._ts<0)&&!Mc(t))?0:1,a=t._rDelay,l=0,c,h,d;if(a&&t._repeat&&(l=Fa(0,t._tDur,e),h=mo(l,a),t._yoyo&&h&1&&(o=1-o),h!==mo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Pn||i||t._zTime===Ne||!e&&t._zTime){if(!t._initted&&Bm(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Ne:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&If(t,e,n,!0),t._onUpdate&&!n&&Mi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Mi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&ir(t,1),!n&&!Pn&&(Mi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},cv=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},go=function(t,e,n,i){var r=t._repeat,o=Qe(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Qe(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Cc(t,t._tTime=t._tDur*a),t.parent&&Rc(t),n||Pr(t.parent,t),t},Sm=function(t){return t instanceof zn?Pr(t):go(t,t._dur)},hv={_start:0,endTime:Ia,totalDuration:Ia},Oi=function s(t,e,n){var i=t.labels,r=t._recent||hv,o=t.duration()>=Bi?r.endTime(!1):t._dur,a,l,c;return gn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(kn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Aa=function(t,e,n){var i=Rs(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=pi(l.vars.inherit)&&l.parent;o.immediateRender=pi(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new hn(e[0],o,e[r+1])},sr=function(t,e){return t||t===0?e(t):e},Fa=function(t,e,n){return n<t?t:n>e?e:n},In=function(t,e){return!gn(t)||!(e=jx.exec(t))?"":e[1]},uv=function(t,e,n){return sr(n,function(i){return Fa(t,e,i)})},Lf=[].slice,zm=function(t,e){return t&&ls(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ls(t[0]))&&!t.nodeType&&t!==os},fv=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return gn(i)&&!e||zm(i,1)?(r=n).push.apply(r,zi(i)):n.push(i)})||n},zi=function(t,e,n){return Ze&&!e&&Ze.selector?Ze.selector(t):gn(t)&&!n&&(Cf||!_o())?Lf.call((e||kf).querySelectorAll(t),0):kn(t)?fv(t,n):zm(t)?Lf.call(t,0):t?[t]:[]},Df=function(t){return t=zi(t)[0]||Pa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return zi(e,n.querySelectorAll?n:n===t?Pa("Invalid scope")||kf.createElement("div"):t)}},km=function(t){return t.sort(function(){return .5-Math.random()})},Hm=function(t){if(sn(t))return t;var e=ls(t)?t:{each:t},n=Ir(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,d=i;return gn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],d=i[1]),function(f,u,m){var _=(m||e).length,p=o[_],g,y,w,v,b,E,x,M,P;if(!p){if(P=e.grid==="auto"?0:(e.grid||[1,Bi])[1],!P){for(x=-Bi;x<(x=m[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(p=o[_]=[],g=l?Math.min(P,_)*h-.5:i%P,y=P===Bi?0:l?_*d/P-.5:i/P|0,x=0,M=Bi,E=0;E<_;E++)w=E%P-g,v=y-(E/P|0),p[E]=b=c?Math.abs(c==="y"?v:w):Em(w*w+v*v),b>x&&(x=b),b<M&&(M=b);i==="random"&&km(p),p.max=x-M,p.min=M,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),p.b=_<0?r-_:r,p.u=In(e.amount||e.each)||0,n=n&&_<0?wv(n):n}return _=(p[f]-p.min)/p.max||0,Qe(p.b+(n?n(_):_)*p.v)+p.u}},Nf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Qe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Rs(n)?0:In(n))}},Vm=function(t,e){var n=kn(t),i,r;return!n&&ls(t)&&(i=n=t.radius||Bi,t.values?(t=zi(t.values),(r=!Rs(t[0]))&&(i*=i)):t=Nf(t.increment)),sr(e,n?sn(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Bi,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-a,u=t[d].y-l,f=f*f+u*u):f=Math.abs(t[d]-a),f<c&&(c=f,h=d);return h=!i||c<=i?t[h]:o,r||h===o||Rs(o)?h:h+In(o)}:Nf(t))},Gm=function(t,e,n,i){return sr(kn(t)?!e:n===!0?!!(n=0):!i,function(){return kn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},dv=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},pv=function(t,e){return function(n){return t(parseFloat(n))+(e||In(n))}},mv=function(t,e,n){return Xm(t,e,0,1,n)},Wm=function(t,e,n){return sr(n,function(i){return t[~~e(i)]})},gv=function s(t,e,n){var i=e-t;return kn(t)?Wm(t,s(0,t.length),e):sr(n,function(r){return(i+(r-t)%i)%i+t})},_v=function s(t,e,n){var i=e-t,r=i*2;return kn(t)?Wm(t,s(0,t.length-1),e):sr(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},xo=function(t){return t.replace(Jx,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Kx);return Gm(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Xm=function(t,e,n,i,r){var o=e-t,a=i-n;return sr(r,function(l){return n+((l-t)/o*a||0)})},xv=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=gn(t),a={},l,c,h,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(kn(t)&&!kn(e)){for(h=[],d=t.length,f=d-2,c=1;c<d;c++)h.push(s(t[c-1],t[c]));d--,r=function(m){m*=d;var _=Math.min(f,~~m);return h[_](m-_)},n=e}else i||(t=po(kn(t)?[]:{},t));if(!h){for(l in e)Zf.call(a,t,l,"get",e[l]);r=function(m){return jf(m,a)||(o?t.p:t)}}}return sr(n,r)},Mm=function(t,e,n){var i=t.labels,r=Bi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Mi=function(t,e,n){var i=t.vars,r=i[e],o=Ze,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&er.length&&vc(),a&&(Ze=a),h=l?r.apply(c,l):r.call(c),Ze=o,h},Ta=function(t){return ir(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Pn),t.progress()<1&&Mi(t,"onInterrupt"),t},fo,qm=[],Ym=function(t){if(t)if(t=!t.name&&t.default||t,Of()||t.headless){var e=t.name,n=sn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Ia,render:jf,add:Zf,kill:Fv,modifier:Nv,rawVars:0},o={targetTest:0,get:0,getSetter:Pc,aliases:{},register:0};if(_o(),t!==i){if(fi[e])return;Ti(i,Ti(yc(t,r),o)),po(i.prototype,po(r,yc(t,o))),fi[i.prop=e]=i,t.targetTest&&(gc.push(i),Hf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Pm(e,i),t.register&&t.register(Hn,i,ti)}else qm.push(t)},Be=255,wa={aqua:[0,Be,Be],lime:[0,Be,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Be],navy:[0,0,128],white:[Be,Be,Be],olive:[128,128,0],yellow:[Be,Be,0],orange:[Be,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Be,0,0],pink:[Be,192,203],cyan:[0,Be,Be],transparent:[Be,Be,Be,0]},bf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Be+.5|0},Zm=function(t,e,n){var i=t?Rs(t)?[t>>16,t>>8&Be,t&Be]:0:wa.black,r,o,a,l,c,h,d,f,u,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),wa[t])i=wa[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Be,i&Be,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Be,t&Be]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(_m),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=bf(l+1/3,r,o),i[1]=bf(l,r,o),i[2]=bf(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Bf),n&&i.length<4&&(i[3]=1),i}else i=t.match(_m)||wa.transparent;i=i.map(Number)}return e&&!m&&(r=i[0]/Be,o=i[1]/Be,a=i[2]/Be,d=Math.max(r,o,a),f=Math.min(r,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(o-a)/u+(o<a?6:0):d===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},$m=function(t){var e=[],n=[],i=-1;return t.split(As).forEach(function(r){var o=r.match(Dr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},bm=function(t,e,n){var i="",r=(t+i).match(As),o=e?"hsla(":"rgba(",a=0,l,c,h,d;if(!r)return t;if(r=r.map(function(f){return(f=Zm(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=$m(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(As,"1").split(Dr),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(As),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},As=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in wa)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),vv=/hsl[a]?\(/,qf=function(t){var e=t.join(" "),n;if(As.lastIndex=0,As.test(e))return n=vv.test(e),t[1]=bm(t[1],n),t[0]=bm(t[0],n,$m(t[1])),!0},La,di=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,d,f,u,m=function _(p){var g=s()-i,y=p===!0,w,v,b,E;if((g>t||g<0)&&(n+=g-e),i+=g,b=i-n,w=b-o,(w>0||y)&&(E=++d.frame,f=b-d.time*1e3,d.time=b=b/1e3,o+=w+(w>=r?0:r-w),v=1),y||(l=c(_)),v)for(u=0;u<a.length;u++)a[u](b,f,E,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Rm&&(!Cf&&Of()&&(os=Cf=window,kf=os.document||{},bi.gsap=Hn,(os.gsapVersions||(os.gsapVersions=[])).push(Hn.version),Cm(xc||os.GreenSockGlobals||!os.gsap&&os||{}),qm.forEach(Ym)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(p){return setTimeout(p,o-d.time*1e3+1|0)},La=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),La=0,c=Ia},lagSmoothing:function(p,g){t=p||1/0,e=Math.min(g||33,t)},fps:function(p){r=1e3/(p||240),o=d.time*1e3+r},add:function(p,g,y){var w=g?function(v,b,E,x){p(v,b,E,x),d.remove(w)}:p;return d.remove(p),a[y?"unshift":"push"](w),_o(),w},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&u>=g&&u--},_listeners:a},d})(),_o=function(){return!La&&di.wake()},ge={},yv=/^[\d.\-M][\d.\-,\s]/,Sv=/["']/g,Mv=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Sv,"").trim():+c,i=l.substr(a+1).trim();return e},bv=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Tv=function(t){var e=(t+"").split("("),n=ge[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Mv(e[1])]:bv(t).split(",").map(Dm)):ge._CE&&yv.test(t)?ge._CE("",t):n},wv=function(t){return function(e){return 1-t(1-e)}},Ir=function(t,e){return t&&(sn(t)?t:ge[t]||Tv(t))||e},Fr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return jn(t,function(a){ge[a]=bi[a]=r,ge[o=a.toLowerCase()]=n;for(var l in r)ge[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ge[a+"."+l]=r[l]}),r},Jm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Tf=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Rf*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*$x((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Jm(a);return r=Rf/r,l.config=function(c,h){return s(t,c,h)},l},wf=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:Jm(n);return i.config=function(r){return s(t,r)},i};jn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Fr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ge.Linear.easeNone=ge.none=ge.Linear.easeIn;Fr("Elastic",Tf("in"),Tf("out"),Tf());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Fr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Fr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Fr("Circ",function(s){return-(Em(1-s*s)-1)});Fr("Sine",function(s){return s===1?1:-Zx(s*qx)+1});Fr("Back",wf("in"),wf("out"),wf());ge.SteppedEase=ge.steps=bi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Ne;return function(a){return((i*Fa(0,o,a)|0)+r)*n}}};Ca.ease=ge["quad.out"];jn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Vf+=s+","+s+"Params,"});var Yf=function(t,e){this.id=Yx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Wf,this.set=e?e.getSetter:Pc},Da=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,go(this,+e.duration,1,1),this.data=e.data,Ze&&(this._ctx=Ze,Ze.data.push(this)),La||di.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,go(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(_o(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Cc(this,n),!r._dp||r.parent||Um(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&as(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ne||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Lm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ym(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ym(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?mo(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ne?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Sc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ne?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Fa(-Math.abs(this._delay),a,r),i!==!1),Rc(this),rv(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{_o(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ne,o;if(r)for(this._tTime-=Ne,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ne){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Qe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&as(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(pi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Sc(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=ev);var i=Pn;return Pn=n,Xf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Pn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Sm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Sm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Oi(this,n),pi(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,pi(i)),this._dur||(this._zTime=-Ne),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ne:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ne,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Ne)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=sn(n)?n:Nm,l=function(){var h=i.then;i.then=null,r&&r(),sn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Ta(this)},s})();Ti(Da.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ne,_prom:0,_ps:!1,_rts:1});var zn=(function(s){wm(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=pi(n.sortChildren),je&&as(n.parent||je,Es(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Om(Es(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Aa(0,arguments,this),this},e.from=function(i,r,o){return Aa(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Aa(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,Ea(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new hn(i,r,Oi(this,o),1),this},e.call=function(i,r,o){return as(this,hn.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new hn(i,o,Oi(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,Ea(o).immediateRender=pi(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,d){return a.startAt=o,Ea(a).immediateRender=pi(a.immediateRender),this.staggerTo(i,r,a,l,c,h,d)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Qe(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,u,m,_,p,g,y,w,v,b,E,x;if(this!==je&&h>l&&i>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,v=this._start,w=this._ts,g=!w,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(f=Qe(h%p),h===l?(_=this._repeat,f=c):(b=Qe(h/p),_=~~b,_&&_===b&&(f=c,_--),f>c&&(f=c)),b=mo(this._tTime,p),!a&&this._tTime&&b!==_&&this._tTime-b*p-this._dur<=0&&(b=_),E&&_&1&&(f=c-f,x=1),_!==b&&!this._lock){var M=E&&b&1,P=M===(E&&_&1);if(_<b&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Qe(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Mi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=cv(this,Qe(a),Qe(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!b&&(Mi(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(u=this._first;u;){if(m=u._next,(u._act||f>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,o),f!==this._time||!this._ts&&!g){y=0,m&&(h+=this._zTime=-Ne);break}}u=m}else{u=this._last;for(var R=i<0?i:f;u;){if(m=u._prev,(u._act||R<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(R-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(R-u._start)*u._ts,r,o||Pn&&Xf(u)),f!==this._time||!this._ts&&!g){y=0,m&&(h+=this._zTime=R?-Ne:Ne);break}}u=m}}if(y&&!r&&(this.pause(),y.render(f>=a?0:-Ne)._zTime=f>=a?1:-1,this._ts))return this._start=v,Rc(this),this.render(i,r,o);this._onUpdate&&!r&&Mi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ir(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(Mi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Rs(r)||(r=Oi(this,r,i)),!(i instanceof Da)){if(kn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(gn(i))return this.addLabel(i,r);if(sn(i))i=hn.delayedCall(0,i);else return this}return this!==i?as(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Bi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof hn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return gn(i)?this.removeLabel(i):sn(i)?this.killTweensOf(i):(i.parent===this&&Ac(this,i),i===this._recent&&(this._recent=this._last),Pr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Qe(di.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Oi(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=hn.delayedCall(0,r||Ia,o);return a.data="isPause",this._hasPause=1,as(this,a,Oi(this,i))},e.removePause=function(i){var r=this._first;for(i=Oi(this,i);r;)r._start===i&&r.data==="isPause"&&ir(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)tr!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=zi(i),l=this._first,c=Rs(r),h;l;)l instanceof hn?nv(l._targets,a)&&(c?(!tr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Oi(o,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,m=hn.to(o,Ti({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ne,onStart:function(){if(o.pause(),!u){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&go(m,p,0,1).render(m._time,!0,!0),u=1}h&&h.apply(m,d||[])}},r));return f?m.render(0):m},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,Ti({startAt:{time:Oi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Mm(this,Oi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Mm(this,Oi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ne)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Qe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Pr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Pr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Bi,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,as(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Qe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;go(o,o===je&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(je._ts&&(Lm(je,Sc(i,je)),Im=di.frame),di.frame>=xm){xm+=mi.autoSleep||120;var r=je._first;if((!r||!r._ts)&&mi.autoSleep&&di._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||di.sleep()}}},t})(Da);Ti(zn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Ev=function(t,e,n,i,r,o,a){var l=new ti(this._pt,t,e,0,1,Qf,null,r),c=0,h=0,d,f,u,m,_,p,g,y;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=xo(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),f=n.match(Sf)||[];d=Sf.exec(i);)m=d[0],_=i.substring(c,d.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),m!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:m.charAt(1)==="="?Nr(p,m)-p:parseFloat(m)-p,m:u&&u<4?Math.round:0},c=Sf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(zf.test(i)||g)&&(l.e=0),this._pt=l,l},Zf=function(t,e,n,i,r,o,a,l,c,h){sn(i)&&(i=i(r||0,t,o));var d=t[e],f=n!=="get"?n:sn(d)?c?t[e.indexOf("set")||!sn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,u=sn(d)?c?Iv:Qm:Kf,m;if(gn(i)&&(~i.indexOf("random(")&&(i=xo(i)),i.charAt(1)==="="&&(m=Nr(f,i)+(In(f)||0),(m||m===0)&&(i=m))),!h||f!==i||Ff)return!isNaN(f*i)&&i!==""?(m=new ti(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?Dv:jm,0,u),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!d&&!(e in t)&&Ec(e,i),Ev.call(this,t,e,f,i,u,l||mi.stringFilter,c))},Av=function(t,e,n,i,r){if(sn(t)&&(t=Ra(t,r,e,n,i)),!ls(t)||t.style&&t.nodeType||kn(t)||Am(t))return gn(t)?Ra(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Ra(t[a],r,e,n,i);return o},$f=function(t,e,n,i,r,o){var a,l,c,h;if(fi[t]&&(a=new fi[t]).init(r,a.rawVars?e[t]:Av(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new ti(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==fo))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},tr,Ff,Jf=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,m=t._dur,_=t._startAt,p=t._targets,g=t.parent,y=g&&g.data==="nested"?g.vars.targets:p,w=t._overwrite==="auto"&&!Uf,v=t.timeline,b=i.easeReverse||d,E,x,M,P,R,N,F,H,L,B,V,O,K;if(v&&(!f||!r)&&(r="none"),t._ease=Ir(r,Ca.ease),t._rEase=b&&(Ir(b)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(H=p[0]?nr(p[0]).harness:0,O=H&&i[H.prop],E=yc(i,Hf),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&m?mc:tv),_._lazy=0),o){if(ir(t._startAt=hn.set(p,Ti({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&pi(l),startAt:null,delay:0,onUpdate:c&&function(){return Mi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pn||!a&&!u)&&t._startAt.revert(mc),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!_){if(e&&(a=!1),M=Ti({overwrite:!1,data:"isFromStart",lazy:a&&!_&&pi(l),immediateRender:a,stagger:0,parent:g},E),O&&(M[H.prop]=O),ir(t._startAt=hn.set(p,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pn?t._startAt.revert(mc):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Ne,Ne);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&pi(l)||l&&!m,x=0;x<p.length;x++){if(R=p[x],F=R._gsap||Gf(p)[x]._gsap,t._ptLookup[x]=B={},Pf[F.id]&&er.length&&vc(),V=y===p?x:y.indexOf(R),H&&(L=new H).init(R,O||E,t,V,y)!==!1&&(t._pt=P=new ti(t._pt,R,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(q){B[q]=P}),L.priority&&(N=1)),!H||O)for(M in E)fi[M]&&(L=$f(M,E,t,V,R,y))?L.priority&&(N=1):B[M]=P=Zf.call(t,R,M,"get",E[M],V,y,0,i.stringFilter);t._op&&t._op[x]&&t.kill(R,t._op[x]),w&&t._pt&&(tr=t,je.killTweensOf(R,B,t.globalTime(e)),K=!t.parent,tr=0),t._pt&&l&&(Pf[F.id]=1)}N&&td(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,f&&e<=0&&v.render(Bi,!0,!0)},Rv=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Ff=1,t.vars[e]="+=0",Jf(t,a),Ff=0,l?Pa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,d.e&&(d.e=rn(n)+In(d.e)),d.b&&(d.b=h.s+In(d.b))},Cv=function(t,e){var n=t[0]?nr(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=po({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Pv=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(kn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Ra=function(t,e,n,i,r){return sn(t)?t.call(e,n,i,r):gn(t)&&~t.indexOf("random(")?xo(t):t},bc=Vf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Km={};jn(bc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Km[s]=1});bc=bc.split(",");var hn=(function(s){wm(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Ea(i))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=i.parent||je,y=(kn(n)||Am(n)?Rs(n[0]):"length"in i)?[n]:zi(n),w,v,b,E,x,M,P,R;if(a._targets=y.length?Gf(y):Pa("GSAP target "+n+" not found. https://gsap.com",!mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,m||f||pc(c)||pc(h)){i=a.vars;var N=i.easeReverse||i.yoyoEase;if(w=a.timeline=new zn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),w.kill(),w.parent=w._dp=Es(a),w._start=0,f||pc(c)||pc(h)){if(E=y.length,P=f&&Hm(f),ls(f))for(x in f)~bc.indexOf(x)&&(R||(R={}),R[x]=f[x]);for(v=0;v<E;v++)b=yc(i,Km),b.stagger=0,N&&(b.easeReverse=N),R&&po(b,R),M=y[v],b.duration=+Ra(c,Es(a),v,M,y),b.delay=(+Ra(h,Es(a),v,M,y)||0)-a._delay,!f&&E===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),w.to(M,b,P?P(v,M,y):0),w._ease=ge.none;w.duration()?c=h=0:a.timeline=0}else if(m){Ea(Ti(w.vars.defaults,{ease:"none"})),w._ease=Ir(m.ease||i.ease||"none");var F=0,H,L,B;if(kn(m))m.forEach(function(V){return w.to(y,V,">")}),w.duration();else{b={};for(x in m)x==="ease"||x==="easeEach"||Pv(x,m[x],b,m.easeEach);for(x in b)for(H=b[x].sort(function(V,O){return V.t-O.t}),F=0,v=0;v<H.length;v++)L=H[v],B={ease:L.e,duration:(L.t-(v?H[v-1].t:0))/100*c},B[x]=L.v,w.to(y,B,F),F+=B.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;return u===!0&&!Uf&&(tr=Es(a),je.killTweensOf(y),tr=0),as(g,Es(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!m&&a._start===Qe(g._time)&&pi(d)&&ov(Es(a))&&g.data!=="nested")&&(a._tTime=-Ne,a.render(Math.max(0,-h)||0)),p&&Om(Es(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Ne&&!h?l:i<Ne?0:i,f,u,m,_,p,g,y,w;if(!c)lv(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,w=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,o);if(f=Qe(d%_),d===l?(m=this._repeat,f=c):(p=Qe(d/_),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(f=c-f),p=mo(this._tTime,_),f===a&&!o&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(Qe(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(Bm(this,h?i:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var b=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!p&&(Mi(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;w&&w.render(i<0?i:w._dur*w._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&If(this,i,r,o),Mi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&Mi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&If(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ir(this,1),!r&&!(h&&!a)&&(d||a||g)&&(Mi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){La||di.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Jf(this,c),h=this._ease(c/this._dur),Rv(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(Cc(this,0),this.parent||Fm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ta(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Pn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,tr&&tr.vars.overwrite!==!0)._first||Ta(this),this.parent&&o!==this.timeline.totalDuration()&&go(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?zi(i):a,c=this._ptLookup,h=this._pt,d,f,u,m,_,p,g;if((!r||r==="all")&&sv(a,l))return r==="all"&&(this._pt=0),Ta(this);for(d=this._op=this._op||[],r!=="all"&&(gn(r)&&(_={},jn(r,function(y){return _[y]=1}),r=_),r=Cv(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],r==="all"?(d[g]=r,m=f,u={}):(u=d[g]=d[g]||{},m=r);for(_ in m)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Ac(this,p,"_pt"),delete f[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&Ta(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Aa(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Aa(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return je.killTweensOf(i,r,o)},t})(Da);Ti(hn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});jn("staggerTo,staggerFrom,staggerFromTo",function(s){hn[s]=function(){var t=new zn,e=Lf.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Kf=function(t,e,n){return t[e]=n},Qm=function(t,e,n){return t[e](n)},Iv=function(t,e,n,i){return t[e](i.fp,n)},Lv=function(t,e,n){return t.setAttribute(e,n)},Pc=function(t,e){return sn(t[e])?Qm:wc(t[e])&&t.setAttribute?Lv:Kf},jm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Dv=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Qf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},jf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Nv=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},Fv=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Ac(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Uv=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},td=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},ti=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||jm,this.d=l||this,this.set=c||Kf,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Uv,this.m=n,this.mt=r,this.tween=i},s})();jn(Vf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Hf[s]=1});bi.TweenMax=bi.TweenLite=hn;bi.TimelineLite=bi.TimelineMax=zn;je=new zn({sortChildren:!1,defaults:Ca,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});mi.stringFilter=qf;var Lr=[],_c={},Ov=[],Tm=0,Bv=0,Ef=function(t){return(_c[t]||Ov).map(function(e){return e()})},Na=function(){var t=Date.now(),e=[];t-Tm>2&&(Ef("matchMediaInit"),Lr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=os.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Ef("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Tm=t,Ef("matchMedia"))},tg=(function(){function s(e,n){this.selector=n&&Df(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Bv++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){sn(n)&&(r=i,i=n,n=sn);var o=this,a=function(){var c=Ze,h=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=Df(r)),Ze=o,d=i.apply(o,arguments),sn(d)&&o._r.push(d),Ze=c,o.selector=h,o.isReverted=!1,d};return o.last=a,n===sn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ze;Ze=null,n(this),Ze=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof hn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof zn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof hn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Lr.length;o--;)Lr[o].id===this.id&&Lr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Na):a.removeEventListener("change",Na)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),zv=(function(){function s(e){this.contexts=[],this.scope=e,Ze&&Ze.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){ls(n)||(n={matches:n});var o=new tg(0,r||this.scope),a=o.conditions={},l,c,h;Ze&&!o.selector&&(o.selector=Ze.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=os.matchMedia(n[c]),l&&(Lr.indexOf(o)<0&&Lr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Na):l.addEventListener("change",Na),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Tc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Ym(i)})},timeline:function(t){return new zn(t)},getTweensOf:function(t,e){return je.getTweensOf(t,e)},getProperty:function(t,e,n,i){gn(t)&&(t=zi(t)[0]);var r=nr(t||{}).get,o=n?Nm:Dm;return n==="native"&&(n=""),t&&(e?o((fi[e]&&fi[e].get||r)(t,e,n,i)):function(a,l,c){return o((fi[a]&&fi[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=zi(t),t.length>1){var i=t.map(function(h){return Hn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}t=t[0]||{};var o=fi[e],a=nr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var d=new o;fo._pt=0,d.init(t,n?h+n:h,fo,0,[t]),d.render(1,d),fo._pt&&jf(1,fo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=Hn.to(t,Ti((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return je.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ir(t.ease,Ca.ease)),vm(Ca,t||{})},config:function(t){return vm(mi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!fi[a]&&!bi[a]&&Pa(e+" effect requires "+a+" plugin.")}),Mf[e]=function(a,l,c){return n(zi(a),Ti(l||{},r),c)},o&&(zn.prototype[e]=function(a,l,c){return this.add(Mf[e](a,ls(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ge[t]=Ir(e)},parseEase:function(t,e){return arguments.length?Ir(t,e):ge},getById:function(t){return je.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new zn(t),i,r;for(n.smoothChildTiming=pi(t.smoothChildTiming),je.remove(n),n._dp=0,n._time=n._tTime=je._time,i=je._first;i;)r=i._next,(e||!(!i._dur&&i instanceof hn&&i.vars.onComplete===i._targets[0]))&&as(n,i,i._start-i._delay),i=r;return as(je,n,0),n},context:function(t,e){return t?new tg(t,e):Ze},matchMedia:function(t){return new zv(t)},matchMediaRefresh:function(){return Lr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Na()},addEventListener:function(t,e){var n=_c[t]||(_c[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=_c[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:gv,wrapYoyo:_v,distribute:Hm,random:Gm,snap:Vm,normalize:mv,getUnit:In,clamp:uv,splitColor:Zm,toArray:zi,selector:Df,mapRange:Xm,pipe:dv,unitize:pv,interpolate:xv,shuffle:km},install:Cm,effects:Mf,ticker:di,updateRoot:zn.updateRoot,plugins:fi,globalTimeline:je,core:{PropTween:ti,globals:Pm,Tween:hn,Timeline:zn,Animation:Da,getCache:nr,_removeLinkedListItem:Ac,reverting:function(){return Pn},context:function(t){return t&&Ze&&(Ze.data.push(t),t._ctx=Ze),Ze},suppressOverwrites:function(t){return Uf=t}}};jn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Tc[s]=hn[s]});di.add(zn.updateRoot);fo=Tc.to({},{duration:0});var kv=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Hv=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=kv(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Af=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(gn(r)&&(l={},jn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Hv(a,r)}}}},Hn=Tc.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Pn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Af("roundProps",Nf),Af("modifiers"),Af("snap",Vm))||Tc;hn.version=zn.version=Hn.version="3.15.1";Rm=1;Of()&&_o();var Vv=ge.Power0,Gv=ge.Power1,Wv=ge.Power2,Xv=ge.Power3,qv=ge.Power4,Yv=ge.Linear,Zv=ge.Quad,$v=ge.Cubic,Jv=ge.Quart,Kv=ge.Quint,Qv=ge.Strong,jv=ge.Elastic,ty=ge.Back,ey=ge.SteppedEase,ny=ge.Bounce,iy=ge.Sine,sy=ge.Expo,ry=ge.Circ;var eg,rr,yo,od,zr,oy,ng,ad,ay=function(){return typeof window<"u"},Ps={},Br=180/Math.PI,So=Math.PI/180,vo=Math.atan2,ig=1e8,ld=/([A-Z])/g,ly=/(left|right|width|margin|padding|x)/i,cy=/[\s,\(]\S/,cs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},hy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},uy=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},fy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},dy=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},ug=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},fg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},py=function(t,e,n){return t.style[e]=n},my=function(t,e,n){return t.style.setProperty(e,n)},gy=function(t,e,n){return t._gsap[e]=n},_y=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},xy=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},vy=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},tn="transform",gi=tn+"Origin",yy=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in Ps&&r){if(this.tfm=this.tfm||{},t!=="transform")t=cs[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Cs(i,a)}):this.tfm[t]=o.x?o[t]:Cs(i,t),t===gi&&(this.tfm.zOrigin=o.zOrigin);else return cs.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(tn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gi,e,"")),t=tn}(r||e)&&this.props.push(t,e,r[t])},dg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Sy=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(ld,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=ad(),(!r||!r.isStart)&&!n[tn]&&(dg(n),i.zOrigin&&n[gi]&&(n[gi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},pg=function(t,e){var n={target:t,props:[],revert:Sy,save:yy};return t._gsap||Hn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},mg,id=function(t,e){var n=rr.createElementNS?rr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):rr.createElement(t);return n&&n.style?n:rr.createElement(t)},wi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(ld,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Mo(e)||e,1)||""},sg="O,Moz,ms,Ms,Webkit".split(","),Mo=function(t,e,n){var i=e||zr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(sg[o]+t in r););return o<0?null:(o===3?"ms":o>=0?sg[o]:"")+t},sd=function(){ay()&&window.document&&(eg=window,rr=eg.document,yo=rr.documentElement,zr=id("div")||{style:{}},oy=id("div"),tn=Mo(tn),gi=tn+"Origin",zr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",mg=!!Mo("perspective"),ad=Hn.core.reverting,od=1)},rg=function(t){var e=t.ownerSVGElement,n=id("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),yo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),yo.removeChild(n),r},og=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},gg=function(t){var e,n;try{e=t.getBBox()}catch{e=rg(t),n=1}return e&&(e.width||e.height)||n||(e=rg(t)),e&&!e.width&&!e.x&&!e.y?{x:+og(t,["x","cx","x1"])||0,y:+og(t,["y","cy","y1"])||0,width:0,height:0}:e},_g=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&gg(t))},ar=function(t,e){if(e){var n=t.style,i;e in Ps&&e!==gi&&(e=tn),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(ld,"-$1").toLowerCase())):n.removeAttribute(e)}},or=function(t,e,n,i,r,o){var a=new ti(t._pt,e,n,0,1,o?fg:ug);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},ag={deg:1,rad:1,turn:1},My={grid:1,flex:1},lr=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=zr.style,l=ly.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",u=i==="%",m,_,p,g;if(i===o||!r||ag[i]||ag[o])return r;if(o!=="px"&&!f&&(r=s(t,e,n,"px")),g=t.getCTM&&_g(t),(u||o==="%")&&(Ps[e]||~e.indexOf("adius")))return m=g?t.getBBox()[l?"width":"height"]:t[h],rn(u?r/m*d:r/100*m);if(a[l?"width":"height"]=d+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===rr||!_.appendChild)&&(_=rr.body),p=_._gsap,p&&u&&p.width&&l&&p.time===di.time&&!p.uncache)return rn(r/p.width*d);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,m=t[h],y?t.style[e]=y:ar(t,e)}else(u||o==="%")&&!My[wi(_,"display")]&&(a.position=wi(t,"position")),_===t&&(a.position="static"),_.appendChild(zr),m=zr[h],_.removeChild(zr),a.position="absolute";return l&&u&&(p=nr(_),p.time=di.time,p.width=_[h]),rn(f?m*r/d:m&&r?d/m*r:0)},Cs=function(t,e,n,i){var r;return od||sd(),e in cs&&e!=="transform"&&(e=cs[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ps[e]&&e!=="transform"?(r=Ba(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Lc(wi(t,gi))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Ic[e]&&Ic[e](t,e,n)||wi(t,e)||Wf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?lr(t,e,r,n)+n:r},by=function(t,e,n,i){if(!n||n==="none"){var r=Mo(e,t,1),o=r&&wi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=wi(t,"borderTopColor"))}var a=new ti(this._pt,t.style,e,0,1,Qf),l=0,c=0,h,d,f,u,m,_,p,g,y,w,v,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=wi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=wi(t,e)||i,_?t.style[e]=_:ar(t,e)),h=[n,i],qf(h),n=h[0],i=h[1],f=n.match(Dr)||[],b=i.match(Dr)||[],b.length){for(;d=Dr.exec(i);)p=d[0],y=i.substring(l,d.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),p!==(_=f[c++]||"")&&(u=parseFloat(_)||0,v=_.substr((u+"").length),p.charAt(1)==="="&&(p=Nr(u,p)+v),g=parseFloat(p),w=p.substr((g+"").length),l=Dr.lastIndex-w.length,w||(w=w||mi.units[e]||v,l===i.length&&(i+=w,a.e+=w)),v!==w&&(u=lr(t,e,_,w)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:g-u,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?fg:ug;return zf.test(i)&&(a.e=0),this._pt=a,a},lg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ty=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=lg[n]||n,e[1]=lg[i]||i,e.join(" ")},wy=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ps[a]&&(l=1,a=a==="transformOrigin"?gi:tn),ar(n,a);l&&(ar(n,tn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ba(n,1),o.uncache=1,dg(i)))}},Ic={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new ti(t._pt,e,n,0,0,wy);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Oa=[1,0,0,1,0,0],xg={},vg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},cg=function(t){var e=wi(t,tn);return vg(e)?Oa:e.substr(7).match(Bf).map(rn)},cd=function(t,e){var n=t._gsap||nr(t),i=t.style,r=cg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Oa:r):(r===Oa&&!t.offsetParent&&t!==yo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,yo.appendChild(t)),r=cg(t),l?i.display=l:ar(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):yo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},rd=function(t,e,n,i,r,o){var a=t._gsap,l=r||cd(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],m=l[1],_=l[2],p=l[3],g=l[4],y=l[5],w=e.split(" "),v=parseFloat(w[0])||0,b=parseFloat(w[1])||0,E,x,M,P;n?l!==Oa&&(x=u*p-m*_)&&(M=v*(p/x)+b*(-_/x)+(_*y-p*g)/x,P=v*(-m/x)+b*(u/x)-(u*y-m*g)/x,v=M,b=P):(E=gg(t),v=E.x+(~w[0].indexOf("%")?v/100*E.width:v),b=E.y+(~(w[1]||w[0]).indexOf("%")?b/100*E.height:b)),i||i!==!1&&a.smooth?(g=v-c,y=b-h,a.xOffset=d+(g*u+y*_)-g,a.yOffset=f+(g*m+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=b,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[gi]="0px 0px",o&&(or(o,a,"xOrigin",c,v),or(o,a,"yOrigin",h,b),or(o,a,"xOffset",d,a.xOffset),or(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+b)},Ba=function(t,e){var n=t._gsap||new Yf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=wi(t,gi)||"0",h,d,f,u,m,_,p,g,y,w,v,b,E,x,M,P,R,N,F,H,L,B,V,O,K,q,I,it,wt,kt,Z,ct;return h=d=f=_=p=g=y=w=v=0,u=m=1,n.svg=!!(t.getCTM&&_g(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[tn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[tn]!=="none"?l[tn]:"")),i.scale=i.rotate=i.translate="none"),x=cd(t,n.svg),n.svg&&(n.uncache?(K=t.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),rd(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,E=n.yOrigin||0,x!==Oa&&(N=x[0],F=x[1],H=x[2],L=x[3],h=B=x[4],d=V=x[5],x.length===6?(u=Math.sqrt(N*N+F*F),m=Math.sqrt(L*L+H*H),_=N||F?vo(F,N)*Br:0,y=H||L?vo(H,L)*Br+_:0,y&&(m*=Math.abs(Math.cos(y*So))),n.svg&&(h-=b-(b*N+E*H),d-=E-(b*F+E*L))):(ct=x[6],kt=x[7],I=x[8],it=x[9],wt=x[10],Z=x[11],h=x[12],d=x[13],f=x[14],M=vo(ct,wt),p=M*Br,M&&(P=Math.cos(-M),R=Math.sin(-M),O=B*P+I*R,K=V*P+it*R,q=ct*P+wt*R,I=B*-R+I*P,it=V*-R+it*P,wt=ct*-R+wt*P,Z=kt*-R+Z*P,B=O,V=K,ct=q),M=vo(-H,wt),g=M*Br,M&&(P=Math.cos(-M),R=Math.sin(-M),O=N*P-I*R,K=F*P-it*R,q=H*P-wt*R,Z=L*R+Z*P,N=O,F=K,H=q),M=vo(F,N),_=M*Br,M&&(P=Math.cos(M),R=Math.sin(M),O=N*P+F*R,K=B*P+V*R,F=F*P-N*R,V=V*P-B*R,N=O,B=K),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),u=rn(Math.sqrt(N*N+F*F+H*H)),m=rn(Math.sqrt(V*V+ct*ct)),M=vo(B,V),y=Math.abs(M)>2e-4?M*Br:0,v=Z?1/(Z<0?-Z:Z):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!vg(wi(t,tn)),O&&t.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(u*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=rn(u),n.scaleY=rn(m),n.rotation=rn(_)+a,n.rotationX=rn(p)+a,n.rotationY=rn(g)+a,n.skewX=y+a,n.skewY=w+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[gi]=Lc(c)),n.xOffset=n.yOffset=0,n.force3D=mi.force3D,n.renderTransform=n.svg?Ay:mg?yg:Ey,n.uncache=0,n},Lc=function(t){return(t=t.split(" "))[0]+" "+t[1]},ed=function(t,e,n){var i=In(e);return rn(parseFloat(e)+parseFloat(lr(t,"x",n+"px",i)))+i},Ey=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,yg(t,e)},Ur="0deg",Ua="0px",Or=") ",yg=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,y=n.target,w=n.zOrigin,v="",b=g==="auto"&&t&&t!==1||g===!0;if(w&&(d!==Ur||h!==Ur)){var E=parseFloat(h)*So,x=Math.sin(E),M=Math.cos(E),P;E=parseFloat(d)*So,P=Math.cos(E),o=ed(y,o,x*P*-w),a=ed(y,a,-Math.sin(E)*-w),l=ed(y,l,M*P*-w+w)}p!==Ua&&(v+="perspective("+p+Or),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(b||o!==Ua||a!==Ua||l!==Ua)&&(v+=l!==Ua||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Or),c!==Ur&&(v+="rotate("+c+Or),h!==Ur&&(v+="rotateY("+h+Or),d!==Ur&&(v+="rotateX("+d+Or),(f!==Ur||u!==Ur)&&(v+="skew("+f+", "+u+Or),(m!==1||_!==1)&&(v+="scale("+m+", "+_+Or),y.style[tn]=v||"translate(0, 0)"},Ay=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,y=n.forceCSS,w=parseFloat(o),v=parseFloat(a),b,E,x,M,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=So,c*=So,b=Math.cos(l)*d,E=Math.sin(l)*d,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=So,P=Math.tan(c-h),P=Math.sqrt(1+P*P),x*=P,M*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),b*=P,E*=P)),b=rn(b),E=rn(E),x=rn(x),M=rn(M)):(b=d,M=f,E=x=0),(w&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(w=lr(u,"x",o,"px"),v=lr(u,"y",a,"px")),(m||_||p||g)&&(w=rn(w+m-(m*b+_*x)+p),v=rn(v+_-(m*E+_*M)+g)),(i||r)&&(P=u.getBBox(),w=rn(w+i/100*P.width),v=rn(v+r/100*P.height)),P="matrix("+b+","+E+","+x+","+M+","+w+","+v+")",u.setAttribute("transform",P),y&&(u.style[tn]=P)},Ry=function(t,e,n,i,r){var o=360,a=gn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Br:1),c=l-i,h=i+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*ig)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*ig)%o-~~(c/o)*o)),t._pt=f=new ti(t._pt,e,n,i,c,hy),f.e=h,f.u="deg",t._props.push(n),f},hg=function(t,e){for(var n in e)t[n]=e[n];return t},Cy=function(t,e,n){var i=hg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,d,f,u,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[tn]=e,a=Ba(n,1),ar(n,tn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[tn],o[tn]=e,a=Ba(n,1),o[tn]=c);for(l in Ps)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=In(c),m=In(h),d=u!==m?lr(n,l,c,m):parseFloat(c),f=parseFloat(h),t._pt=new ti(t._pt,a,l,d,f-d,nd),t._pt.u=m||0,t._props.push(l));hg(a,i)};jn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});Ic[t>1?"border"+s:s]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(m){return Cs(a,m,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(m,_){return u[m]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,u,d)}});var hd={name:"css",register:sd,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,d,f,u,m,_,p,g,y,w,v,b,E,x,M,P;od||sd(),this.styles=this.styles||pg(t),M=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(fi[_]&&$f(_,e,n,i,t,r)))){if(u=typeof h,m=Ic[_],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=xo(h)),m)m(this,t,_,h,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",As.lastIndex=0,As.test(c)||(p=In(c),g=In(h),g?p!==g&&(c=lr(t,_,c,g)+g):p&&(h+=p)),this.add(a,"setProperty",c,h,i,r,0,0,_),o.push(_),M.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,r):l[_],gn(c)&&~c.indexOf("random(")&&(c=xo(c)),In(c+"")||c==="auto"||(c+=mi.units[_]||In(Cs(t,_))||""),(c+"").charAt(1)==="="&&(c=Cs(t,_))):c=Cs(t,_),f=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),_ in cs&&(_==="autoAlpha"&&(f===1&&Cs(t,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),or(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=cs[_],~_.indexOf(",")&&(_=_.split(",")[0]))),w=_ in Ps,w){if(this.styles.save(_),P=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=wi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var R=t.style.perspective;t.style.perspective=h,h=wi(t,"perspective"),R?t.style.perspective=R:ar(t,"perspective")}d=parseFloat(h)}if(v||(b=t._gsap,b.renderTransform&&!e.parseTransform||Ba(t,e.parseTransform),E=e.smoothOrigin!==!1&&b.smooth,v=this._pt=new ti(this._pt,a,tn,0,1,b.renderTransform,b,0,-1),v.dep=1),_==="scale")this._pt=new ti(this._pt,b,"scaleY",b.scaleY,(y?Nr(b.scaleY,y+d):d)-b.scaleY||0,nd),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(gi,0,a[gi]),h=Ty(h),b.svg?rd(t,h,0,E,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==b.zOrigin&&or(this,b,"zOrigin",b.zOrigin,g),or(this,a,_,Lc(c),Lc(h)));continue}else if(_==="svgOrigin"){rd(t,h,1,E,0,this);continue}else if(_ in xg){Ry(this,b,_,f,y?Nr(f,y+h):h);continue}else if(_==="smoothOrigin"){or(this,b,"smooth",b.smooth,h);continue}else if(_==="force3D"){b[_]=h;continue}else if(_==="transform"){Cy(this,h,t);continue}}else _ in a||(_=Mo(_)||_);if(w||(d||d===0)&&(f||f===0)&&!cy.test(h)&&_ in a)p=(c+"").substr((f+"").length),d||(d=0),g=In(h)||(_ in mi.units?mi.units[_]:p),p!==g&&(f=lr(t,_,c,g)),this._pt=new ti(this._pt,w?b:a,_,f,(y?Nr(f,y+d):d)-f,!w&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?dy:nd),this._pt.u=g||0,w&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=fy):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=uy);else if(_ in a)by.call(this,t,_,c,y?y+h:h);else if(_ in t)this.add(t,_,c||t[_],y?y+h:h,i,r);else if(_!=="parseTransform"){Ec(_,h);continue}w||(_ in a?M.push(_,0,a[_]):typeof t[_]=="function"?M.push(_,2,t[_]()):M.push(_,1,c||t[_])),o.push(_)}}x&&td(this)},render:function(t,e){if(e.tween._time||!ad())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Cs,aliases:cs,getSetter:function(t,e,n){var i=cs[e];return i&&i.indexOf(",")<0&&(e=i),e in Ps&&e!==gi&&(t._gsap.x||Cs(t,"x"))?n&&ng===n?e==="scale"?_y:gy:(ng=n||{})&&(e==="scale"?xy:vy):t.style&&!wc(t.style[e])?py:~e.indexOf("-")?my:Pc(t,e)},core:{_removeProperty:ar,_getMatrix:cd}};Hn.utils.checkPrefix=Mo;Hn.core.getStyleSaver=pg;(function(s,t,e,n){var i=jn(s+","+t+","+e,function(r){Ps[r]=1});jn(t,function(r){mi.units[r]="deg",xg[r]=1}),cs[i[13]]=s+","+t,jn(n,function(r){var o=r.split(":");cs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");jn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){mi.units[s]="px"});Hn.registerPlugin(hd);var Fe=Hn.registerPlugin(hd)||Hn,FE=Fe.core.Tween;function Sg(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Py(s,t,e){return t&&Sg(s.prototype,t),e&&Sg(s,e),s}var Ln,Fc,Iy,_i,cr,hr,To,bg,kr,wo,Tg,Is,Ki,wg,Eg=function(){return Ln||typeof window<"u"&&(Ln=window.gsap)&&Ln.registerPlugin&&Ln},Ag=1,bo=[],se=[],Qi=[],ka=Date.now,ud=function(t,e){return e},Ly=function(){var t=wo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,se),i.push.apply(i,Qi),se=n,Qi=i,ud=function(o,a){return e[o](a)}},Ds=function(t,e){return~Qi.indexOf(t)&&Qi[Qi.indexOf(t)+1][e]},Ha=function(t){return!!~Tg.indexOf(t)},ni=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},ei=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Dc="scrollLeft",Nc="scrollTop",fd=function(){return Is&&Is.isPressed||se.cache++},Uc=function(t,e){var n=function i(r){if(r||r===0){Ag&&_i.history.scrollRestoration!=="manual"&&(_i.history.scrollRestoration="manual");var o=Is&&Is.isPressed;r=i.v=Math.round(r)||(Is&&Is.iOS?1:0),t(r),i.cacheID=se.cache,o&&ud("ss",r)}else(e||se.cache!==i.cacheID||ud("ref"))&&(i.cacheID=se.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Vn={s:Dc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Uc(function(s){return arguments.length?_i.scrollTo(s,fn.sc()):_i.pageXOffset||cr[Dc]||hr[Dc]||To[Dc]||0})},fn={s:Nc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Vn,sc:Uc(function(s){return arguments.length?_i.scrollTo(Vn.sc(),s):_i.pageYOffset||cr[Nc]||hr[Nc]||To[Nc]||0})},ii=function(t,e){return(e&&e._ctx&&e._ctx.selector||Ln.utils.toArray)(t)[0]||(typeof t=="string"&&Ln.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Dy=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Ls=function(t,e){var n=e.s,i=e.sc;Ha(t)&&(t=cr.scrollingElement||hr);var r=se.indexOf(t),o=i===fn.sc?1:2;!~r&&(r=se.push(t)-1),se[r+o]||ni(t,"scroll",fd);var a=se[r+o],l=a||(se[r+o]=Uc(Ds(t,n),!0)||(Ha(t)?i:Uc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Ln.getProperty(t,"scrollBehavior")==="smooth"),l},Oc=function(t,e,n){var i=t,r=t,o=ka(),a=o,l=e||50,c=Math.max(500,l*3),h=function(m,_){var p=ka();_||p-o>l?(r=i,i=m,a=o,o=p):n?i+=m:i=r+(m-r)/(p-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},f=function(m){var _=a,p=r,g=ka();return(m||m===0)&&m!==i&&h(m),o===a||g-a>c?0:(i+(n?p:-p))/((n?g:o)-_)*1e3};return{update:h,reset:d,getVelocity:f}},za=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Mg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Rg=function(){wo=Ln.core.globals().ScrollTrigger,wo&&wo.core&&Ly()},Cg=function(t){return Ln=t||Eg(),!Fc&&Ln&&typeof document<"u"&&document.body&&(_i=window,cr=document,hr=cr.documentElement,To=cr.body,Tg=[_i,cr,hr,To],Iy=Ln.utils.clamp,wg=Ln.core.context||function(){},kr="onpointerenter"in To?"pointer":"mouse",bg=on.isTouch=_i.matchMedia&&_i.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in _i||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ki=on.eventTypes=("ontouchstart"in hr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in hr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Ag=0},500),Fc=1),wo||Rg(),Fc};Vn.op=fn;se.cache=0;var on=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Fc||Cg(Ln)||console.warn("Please gsap.registerPlugin(Observer)"),wo||Rg();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,y=n.onDrag,w=n.onPress,v=n.onRelease,b=n.onRight,E=n.onLeft,x=n.onUp,M=n.onDown,P=n.onChangeX,R=n.onChangeY,N=n.onChange,F=n.onToggleX,H=n.onToggleY,L=n.onHover,B=n.onHoverEnd,V=n.onMove,O=n.ignoreCheck,K=n.isNormalizer,q=n.onGestureStart,I=n.onGestureEnd,it=n.onWheel,wt=n.onEnable,kt=n.onDisable,Z=n.onClick,ct=n.scrollSpeed,Tt=n.capture,Rt=n.allowClicks,dt=n.lockAxis,Lt=n.onLockAxis;this.target=a=ii(a)||hr,this.vars=n,u&&(u=Ln.utils.toArray(u)),i=i||1e-9,r=r||0,m=m||1,ct=ct||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(_i.getComputedStyle(To).lineHeight)||22);var Me,It,qt,Ut,Vt,me,de,$=this,ee=0,Je=0,ve=n.passive||!h&&n.passive!==!1,te=Ls(a,Vn),Ge=Ls(a,fn),ze=te(),z=Ge(),pe=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ki[0]==="pointerdown",he=Ha(a),Yt=a.ownerDocument||cr,_t=[0,0,0],_e=[0,0,0],Ht=0,Xt=function(){return Ht=ka()},C=function(yt,st){return($.event=yt)&&u&&Dy(yt.target,u)||st&&pe&&yt.pointerType!=="touch"||O&&O(yt,st)},T=function(){$._vx.reset(),$._vy.reset(),It.pause(),d&&d($)},G=function(){var yt=$.deltaX=Mg(_t),st=$.deltaY=Mg(_e),et=Math.abs(yt)>=i,gt=Math.abs(st)>=i;N&&(et||gt)&&N($,yt,st,_t,_e),et&&(b&&$.deltaX>0&&b($),E&&$.deltaX<0&&E($),P&&P($),F&&$.deltaX<0!=ee<0&&F($),ee=$.deltaX,_t[0]=_t[1]=_t[2]=0),gt&&(M&&$.deltaY>0&&M($),x&&$.deltaY<0&&x($),R&&R($),H&&$.deltaY<0!=Je<0&&H($),Je=$.deltaY,_e[0]=_e[1]=_e[2]=0),(Ut||qt)&&(V&&V($),qt&&(p&&qt===1&&p($),y&&y($),qt=0),Ut=!1),me&&!(me=!1)&&Lt&&Lt($),Vt&&(it($),Vt=!1),Me=0},ot=function(yt,st,et){_t[et]+=yt,_e[et]+=st,$._vx.update(yt),$._vy.update(st),c?Me||(Me=requestAnimationFrame(G)):G()},rt=function(yt,st){dt&&!de&&($.axis=de=Math.abs(yt)>Math.abs(st)?"x":"y",me=!0),de!=="y"&&(_t[2]+=yt,$._vx.update(yt,!0)),de!=="x"&&(_e[2]+=st,$._vy.update(st,!0)),c?Me||(Me=requestAnimationFrame(G)):G()},ht=function(yt){if(!C(yt,1)){yt=za(yt,h);var st=yt.clientX,et=yt.clientY,gt=st-$.x,nt=et-$.y,Et=$.isDragging;$.x=st,$.y=et,(Et||(gt||nt)&&(Math.abs($.startX-st)>=r||Math.abs($.startY-et)>=r))&&(qt||(qt=Et?2:1),Et||($.isDragging=!0),rt(gt,nt))}},xt=$.onPress=function(lt){C(lt,1)||lt&&lt.button||($.axis=de=null,It.pause(),$.isPressed=!0,lt=za(lt),ee=Je=0,$.startX=$.x=lt.clientX,$.startY=$.y=lt.clientY,$._vx.reset(),$._vy.reset(),ni(K?a:Yt,Ki[1],ht,ve,!0),$.deltaX=$.deltaY=0,w&&w($))},Y=$.onRelease=function(lt){if(!C(lt,1)){ei(K?a:Yt,Ki[1],ht,!0);var yt=!isNaN($.y-$.startY),st=$.isDragging,et=st&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),gt=za(lt);!et&&yt&&($._vx.reset(),$._vy.reset(),h&&Rt&&Ln.delayedCall(.08,function(){if(ka()-Ht>300&&!lt.defaultPrevented){if(lt.target.click)lt.target.click();else if(Yt.createEvent){var nt=Yt.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,_i,1,gt.screenX,gt.screenY,gt.clientX,gt.clientY,!1,!1,!1,!1,0,null),lt.target.dispatchEvent(nt)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,d&&st&&!K&&It.restart(!0),qt&&G(),g&&st&&g($),v&&v($,et)}},Q=function(yt){return yt.touches&&yt.touches.length>1&&($.isGesturing=!0)&&q(yt,$.isDragging)},ut=function(){return($.isGesturing=!1)||I($)},D=function(yt){if(!C(yt)){var st=te(),et=Ge();ot((st-ze)*ct,(et-z)*ct,1),ze=st,z=et,d&&It.restart(!0)}},j=function(yt){if(!C(yt)){yt=za(yt,h),it&&(Vt=!0);var st=(yt.deltaMode===1?l:yt.deltaMode===2?_i.innerHeight:1)*m;ot(yt.deltaX*st,yt.deltaY*st,0),d&&!K&&It.restart(!0)}},J=function(yt){if(!C(yt)){var st=yt.clientX,et=yt.clientY,gt=st-$.x,nt=et-$.y;$.x=st,$.y=et,Ut=!0,d&&It.restart(!0),(gt||nt)&&rt(gt,nt)}},vt=function(yt){$.event=yt,L($)},at=function(yt){$.event=yt,B($)},pt=function(yt){return C(yt)||za(yt,h)&&Z($)};It=$._dc=Ln.delayedCall(f||.25,T).pause(),$.deltaX=$.deltaY=0,$._vx=Oc(0,50,!0),$._vy=Oc(0,50,!0),$.scrollX=te,$.scrollY=Ge,$.isDragging=$.isGesturing=$.isPressed=!1,wg(this),$.enable=function(lt){return $.isEnabled||(ni(he?Yt:a,"scroll",fd),o.indexOf("scroll")>=0&&ni(he?Yt:a,"scroll",D,ve,Tt),o.indexOf("wheel")>=0&&ni(a,"wheel",j,ve,Tt),(o.indexOf("touch")>=0&&bg||o.indexOf("pointer")>=0)&&(ni(a,Ki[0],xt,ve,Tt),ni(Yt,Ki[2],Y),ni(Yt,Ki[3],Y),Rt&&ni(a,"click",Xt,!0,!0),Z&&ni(a,"click",pt),q&&ni(Yt,"gesturestart",Q),I&&ni(Yt,"gestureend",ut),L&&ni(a,kr+"enter",vt),B&&ni(a,kr+"leave",at),V&&ni(a,kr+"move",J)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=Ut=qt=!1,$._vx.reset(),$._vy.reset(),ze=te(),z=Ge(),lt&&lt.type&&xt(lt),wt&&wt($)),$},$.disable=function(){$.isEnabled&&(bo.filter(function(lt){return lt!==$&&Ha(lt.target)}).length||ei(he?Yt:a,"scroll",fd),$.isPressed&&($._vx.reset(),$._vy.reset(),ei(K?a:Yt,Ki[1],ht,!0)),ei(he?Yt:a,"scroll",D,Tt),ei(a,"wheel",j,Tt),ei(a,Ki[0],xt,Tt),ei(Yt,Ki[2],Y),ei(Yt,Ki[3],Y),ei(a,"click",Xt,!0),ei(a,"click",pt),ei(Yt,"gesturestart",Q),ei(Yt,"gestureend",ut),ei(a,kr+"enter",vt),ei(a,kr+"leave",at),ei(a,kr+"move",J),$.isEnabled=$.isPressed=$.isDragging=!1,kt&&kt($))},$.kill=$.revert=function(){$.disable();var lt=bo.indexOf($);lt>=0&&bo.splice(lt,1),Is===$&&(Is=0)},bo.push($),K&&Ha(a)&&(Is=$),$.enable(_)},Py(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();on.version="3.15.1";on.create=function(s){return new on(s)};on.register=Cg;on.getAll=function(){return bo.slice()};on.getById=function(s){return bo.filter(function(t){return t.vars.id===s})[0]};Eg()&&Ln.registerPlugin(on);var zt,Co,le,Le,Ri,Re,Ed,jc,tl,Za,Ga,Bc,Gn,nh,vd,ri,Pg,Ig,Po,Yg,dd,Zg,si,yd,$g,Jg,ur,Sd,Ad,Io,Rd,fr,Md,pd,zc=1,Wn=Date.now,md=Wn(),Vi=0,Wa=0,Lg=function(t,e,n){var i=Ai(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Dg=function(t,e){return e&&(!Ai(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Ny=function s(){return Wa&&requestAnimationFrame(s)},Ng=function(){return nh=1},Fg=function(){return nh=0},hs=function(t){return t},Xa=function(t){return Math.round(t*1e5)/1e5||0},Kg=function(){return typeof window<"u"},Qg=function(){return zt||Kg()&&(zt=window.gsap)&&zt.registerPlugin&&zt},qr=function(t){return!!~Ed.indexOf(t)},jg=function(t){return(t==="Height"?Rd:le["inner"+t])||Ri["client"+t]||Re["client"+t]},t0=function(t){return Ds(t,"getBoundingClientRect")||(qr(t)?function(){return Qc.width=le.innerWidth,Qc.height=Rd,Qc}:function(){return Ns(t)})},Fy=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Ds(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?jg(r):t["client"+r])||0}},Uy=function(t,e){return!e||~Qi.indexOf(t)?t0(t):function(){return Qc}},us=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Ds(t,n))?o()-t0(t)()[r]:qr(t)?(Ri[n]||Re[n])-jg(i):t[n]-t["offset"+i])},kc=function(t,e){for(var n=0;n<Po.length;n+=3)(!e||~e.indexOf(Po[n+1]))&&t(Po[n],Po[n+1],Po[n+2])},Ai=function(t){return typeof t=="string"},Xn=function(t){return typeof t=="function"},qa=function(t){return typeof t=="number"},Hr=function(t){return typeof t=="object"},Va=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Eo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Ao=Math.abs,e0="left",n0="top",Cd="right",Pd="bottom",Gr="width",Wr="height",$a="Right",Ja="Left",Ka="Top",Qa="Bottom",dn="padding",ki="margin",Do="Width",Id="Height",_n="px",Hi=function(t){return le.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Oy=function(t){var e=Hi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Ug=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ns=function(t,e){var n=e&&Hi(t)[vd]!=="matrix(1, 0, 0, 1, 0, 0)"&&zt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},th=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},i0=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},By=function(t){return function(e){return zt.utils.snap(i0(t),e)}},Ld=function(t){var e=zt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},zy=function(t){return function(e,n){return Ld(i0(t))(e,n.direction)}},Hc=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},bn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},Mn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Vc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Og={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Gc={toggleActions:"play",anticipatePin:0},eh={top:0,left:0,center:.5,bottom:1,right:1},Zc=function(t,e){if(Ai(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in eh?eh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Wc=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,m=Le.createElement("div"),_=qr(n)||Ds(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,g=_?Re:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,w=y?c:h,v="border-color:"+w+";font-size:"+d+";color:"+w+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(v+=(i===fn?Cd:Pd)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=y,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=v,m.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+i.op.d2],$c(m,0,i,y),m},$c=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Do]=1,r["border"+a+Do]=0,r[n.p]=e+"px",zt.set(t,r)},ae=[],bd={},el,Bg=function(){return Wn()-Vi>34&&(el||(el=requestAnimationFrame(Fs)))},Ro=function(){(!si||!si.isPressed||si.startX>Re.clientWidth)&&(se.cache++,si?el||(el=requestAnimationFrame(Fs)):Fs(),Vi||Zr("scrollStart"),Vi=Wn())},gd=function(){Jg=le.innerWidth,$g=le.innerHeight},Ya=function(t){se.cache++,(t===!0||!Gn&&!Zg&&!Le.fullscreenElement&&!Le.webkitFullscreenElement&&(!yd||Jg!==le.innerWidth||Math.abs(le.innerHeight-$g)>le.innerHeight*.25))&&jc.restart(!0)},Yr={},ky=[],s0=function s(){return Mn(Qt,"scrollEnd",s)||Vr(!0)},Zr=function(t){return Yr[t]&&Yr[t].map(function(e){return e()})||ky},Ei=[],r0=function(t){for(var e=0;e<Ei.length;e+=5)(!t||Ei[e+4]&&Ei[e+4].query===t)&&(Ei[e].style.cssText=Ei[e+1],Ei[e].getBBox&&Ei[e].setAttribute("transform",Ei[e+2]||""),Ei[e+3].uncache=1)},o0=function(){se.cache++,se.forEach(function(t){return Xn(t)&&(t.rec=t())})},Dd=function(t,e){var n;for(ri=0;ri<ae.length;ri++)n=ae[ri],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));fr=!0,e&&r0(e),e||Zr("revert")},a0=function(t,e){se.cache++,(e||!oi)&&se.forEach(function(n){return Xn(n)&&n.cacheID++&&(n.rec=0)}),Ai(t)&&(Ad=t,le.history.scrollRestoration!==t&&(le.history.scrollRestoration=t))},oi,Xr=0,zg,Hy=function(){if(zg!==Xr){var t=zg=Xr;requestAnimationFrame(function(){return t===Xr&&Vr(!0)})}},l0=function(){Re.appendChild(Io),Rd=!si&&Io.offsetHeight||le.innerHeight,Re.removeChild(Io)},kg=function(t){return tl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Vr=function(t,e){if(Ri=Le.documentElement,Re=Le.body,Ed=[le,Le,Ri,Re],Vi&&!t&&!fr){bn(Qt,"scrollEnd",s0);return}l0(),oi=Qt.isRefreshing=!0,fr||o0();var n=Zr("refreshInit");Yg&&Qt.sort(),e||Dd(),se.forEach(function(i){Xn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ae.slice(0).forEach(function(i){return i.refresh()}),fr=!1,ae.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Md=1,kg(!0),ae.forEach(function(i){var r=us(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),kg(!1),Md=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),se.forEach(function(i){Xn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),a0(Ad,1),jc.pause(),Xr++,oi=2,Fs(2),ae.forEach(function(i){return Xn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),oi=Qt.isRefreshing=!1,Zr("refresh")},Td=0,Jc=1,ja,Fs=function(t){if(t===2||!oi&&!fr){Qt.isUpdating=!0,ja&&ja.update(0);var e=ae.length,n=Wn(),i=n-md>=50,r=e&&ae[0].scroll();if(Jc=Td>r?-1:1,oi||(Td=r),i&&(Vi&&!nh&&n-Vi>200&&(Vi=0,Zr("scrollEnd")),Ga=md,md=n),Jc<0){for(ri=e;ri-- >0;)ae[ri]&&ae[ri].update(0,i);Jc=1}else for(ri=0;ri<e;ri++)ae[ri]&&ae[ri].update(0,i);Qt.isUpdating=!1}el=0},wd=[e0,n0,Pd,Cd,ki+Qa,ki+$a,ki+Ka,ki+Ja,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Kc=wd.concat([Gr,Wr,"boxSizing","max"+Do,"max"+Id,"position",ki,dn,dn+Ka,dn+$a,dn+Qa,dn+Ja]),Vy=function(t,e,n){Lo(n);var i=t._gsap;if(i.spacerIsNative)Lo(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},_d=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=wd.length,o=e.style,a=t.style,l;r--;)l=wd[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Pd]=a[Cd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Gr]=th(t,Vn)+_n,o[Wr]=th(t,fn)+_n,o[dn]=a[ki]=a[n0]=a[e0]="0",Lo(i),a[Gr]=a["max"+Do]=n[Gr],a[Wr]=a["max"+Id]=n[Wr],a[dn]=n[dn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Gy=/([A-Z])/g,Lo=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||zt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(Gy,"-$1").toLowerCase())}},Xc=function(t){for(var e=Kc.length,n=t.style,i=[],r=0;r<e;r++)i.push(Kc[r],n[Kc[r]]);return i.t=t,i},Wy=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Qc={left:0,top:0},Hg=function(t,e,n,i,r,o,a,l,c,h,d,f,u,m){Xn(t)&&(t=t(l)),Ai(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Zc("0"+t.substr(3),n):0));var _=u?u.time():0,p,g,y;if(u&&u.seek(0),isNaN(t)||(t=+t),qa(t))u&&(t=zt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),a&&$c(a,n,i,!0);else{Xn(e)&&(e=e(l));var w=(t||"0").split(" "),v,b,E,x;y=ii(e,l)||Re,v=Ns(y)||{},(!v||!v.left&&!v.top)&&Hi(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Ns(y),x?y.style.display=x:y.style.removeProperty("display")),b=Zc(w[0],v[i.d]),E=Zc(w[1]||"0",n),t=v[i.p]-c[i.p]-h+b+r-E,a&&$c(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(m&&(l[m]=t||-.001,t<0&&(t=0)),o){var M=t+n,P=o._isStart;p="scroll"+i.d2,$c(o,M,i,P&&M>20||!P&&(d?Math.max(Re[p],Ri[p]):o.parentNode[p])<=M+1),d&&(c=Ns(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+_n))}return u&&y&&(p=Ns(y),u.seek(f),g=Ns(y),u._caScrollDist=p[i.p]-g[i.p],t=t/u._caScrollDist*f),u&&u.seek(_),u?t:Math.round(t)},Xy=/(webkit|moz|length|cssText|inset)/i,Vg=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===Re){t._stOrig=r.cssText,a=Hi(t);for(o in a)!+o&&!Xy.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;zt.core.getCache(t).uncache=1,e.appendChild(t)}},c0=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},qc=function(t,e,n){var i={};i[e.p]="+="+n,zt.set(t,i)},Gg=function(t,e){var n=Ls(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,m={};c=c||n();var _=c0(n,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return _(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){se.cache++,o.tween&&Fs()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=zt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},bn(t,"wheel",n.wheelHandler),Qt.isTouch&&bn(t,"touchmove",n.wheelHandler),r},Qt=(function(){function s(e,n){Co||s.register(zt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Sd(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Wa){this.update=this.refresh=this.kill=hs;return}n=Ug(Ai(n)||qa(n)||n.nodeType?{trigger:n}:n,Gc);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,m=r.pinSpacing,_=r.invalidateOnRefresh,p=r.anticipatePin,g=r.onScrubComplete,y=r.onSnapComplete,w=r.once,v=r.snap,b=r.pinReparent,E=r.pinSpacer,x=r.containerAnimation,M=r.fastScrollEnd,P=r.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Vn:fn,N=!d&&d!==0,F=ii(n.scroller||le),H=zt.core.getCache(F),L=qr(F),B=("pinType"in n?n.pinType:Ds(F,"pinType")||L&&"fixed")==="fixed",V=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=N&&n.toggleActions.split(" "),K="markers"in n?n.markers:Gc.markers,q=L?0:parseFloat(Hi(F)["border"+R.p2+Do])||0,I=this,it=n.onRefreshInit&&function(){return n.onRefreshInit(I)},wt=Fy(F,L,R),kt=Uy(F,L),Z=0,ct=0,Tt=0,Rt=Ls(F,R),dt,Lt,Me,It,qt,Ut,Vt,me,de,$,ee,Je,ve,te,Ge,ze,z,pe,he,Yt,_t,_e,Ht,Xt,C,T,G,ot,rt,ht,xt,Y,Q,ut,D,j,J,vt,at;if(I._startClamp=I._endClamp=!1,I._dir=R,p*=45,I.scroller=F,I.scroll=x?x.time.bind(x):Rt,It=Rt(),fr&&Rt.rec==null&&(Rt.rec=It),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(Yg=1,n.refreshPriority===-9999&&(ja=I)),H.tweenScroll=H.tweenScroll||{top:Gg(F,fn),left:Gg(F,Vn)},I.tweenTo=dt=H.tweenScroll[R.p],I.scrubDuration=function(et){Q=qa(et)&&et,Q?Y?Y.duration(et):Y=zt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Q,paused:!0,onComplete:function(){return g&&g(I)}}):(Y&&Y.progress(1).kill(),Y=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(d),ht=0,l||(l=i.vars.id)),v&&((!Hr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Re.style&&zt.set(L?[Re,Ri]:F,{scrollBehavior:"auto"}),se.forEach(function(et){return Xn(et)&&et.target===(L?Le.scrollingElement||Ri:F)&&(et.smooth=!1)}),Me=Xn(v.snapTo)?v.snapTo:v.snapTo==="labels"?By(i):v.snapTo==="labelsDirectional"?zy(i):v.directional!==!1?function(et,gt){return Ld(v.snapTo)(et,Wn()-ct<500?0:gt.direction)}:zt.utils.snap(v.snapTo),ut=v.duration||{min:.1,max:2},ut=Hr(ut)?Za(ut.min,ut.max):Za(ut,ut),D=zt.delayedCall(v.delay||Q/2||.1,function(){var et=Rt(),gt=Wn()-ct<500,nt=dt.tween;if((gt||Math.abs(I.getVelocity())<10)&&!nt&&!nh&&Z!==et){var Et=(et-Ut)/te,ft=i&&!N?i.totalProgress():Et,Kt=gt?0:(ft-xt)/(Wn()-Ga)*1e3||0,Ue=zt.utils.clamp(-Et,1-Et,Ao(Kt/2)*Kt/.185),We=Et+(v.inertia===!1?0:Ue),Oe,Ee,ye=v,ke=ye.onStart,Ae=ye.onInterrupt,mn=ye.onComplete;if(Oe=Me(We,I),qa(Oe)||(Oe=We),Ee=Math.max(0,Math.round(Ut+Oe*te)),et<=Vt&&et>=Ut&&Ee!==et){if(nt&&!nt._initted&&nt.data<=Ao(Ee-et))return;v.inertia===!1&&(Ue=Oe-Et),dt(Ee,{duration:ut(Ao(Math.max(Ao(We-ft),Ao(Oe-ft))*.185/Kt/.05||0)),ease:v.ease||"power3",data:Ao(Ee-et),onInterrupt:function(){return D.restart(!0)&&Ae&&Eo(I,Ae)},onComplete:function(){I.update(),Z=Rt(),i&&!N&&(Y?Y.resetTo("totalProgress",Oe,i._tTime/i._tDur):i.progress(Oe)),ht=xt=i&&!N?i.totalProgress():I.progress,y&&y(I),mn&&Eo(I,mn)}},et,Ue*te,Ee-et-Ue*te),ke&&Eo(I,ke,dt.tween)}}else I.isActive&&Z!==et&&D.restart(!0)}).pause()),l&&(bd[l]=I),f=I.trigger=ii(f||u!==!0&&u),at=f&&f._gsap&&f._gsap.stRevert,at&&(at=at(I)),u=u===!0?f:ii(u),Ai(a)&&(a={targets:f,className:a}),u&&(m===!1||m===ki||(m=!m&&u.parentNode&&u.parentNode.style&&Hi(u.parentNode).display==="flex"?!1:dn),I.pin=u,Lt=zt.core.getCache(u),Lt.spacer?Ge=Lt.pinState:(E&&(E=ii(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Lt.spacerIsNative=!!E,E&&(Lt.spacerState=Xc(E))),Lt.spacer=pe=E||Le.createElement("div"),pe.classList.add("pin-spacer"),l&&pe.classList.add("pin-spacer-"+l),Lt.pinState=Ge=Xc(u)),n.force3D!==!1&&zt.set(u,{force3D:!0}),I.spacer=pe=Lt.spacer,rt=Hi(u),Xt=rt[m+R.os2],Yt=zt.getProperty(u),_t=zt.quickSetter(u,R.a,_n),_d(u,pe,rt),z=Xc(u)),K){Je=Hr(K)?Ug(K,Og):Og,$=Wc("scroller-start",l,F,R,Je,0),ee=Wc("scroller-end",l,F,R,Je,0,$),he=$["offset"+R.op.d2];var pt=ii(Ds(F,"content")||F);me=this.markerStart=Wc("start",l,pt,R,Je,he,0,x),de=this.markerEnd=Wc("end",l,pt,R,Je,he,0,x),x&&(vt=zt.quickSetter([me,de],R.a,_n)),!B&&!(Qi.length&&Ds(F,"fixedMarkers")===!0)&&(Oy(L?Re:F),zt.set([$,ee],{force3D:!0}),T=zt.quickSetter($,R.a,_n),ot=zt.quickSetter(ee,R.a,_n))}if(x){var lt=x.vars.onUpdate,yt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){I.update(0,0,1),lt&&lt.apply(x,yt||[])})}if(I.previous=function(){return ae[ae.indexOf(I)-1]},I.next=function(){return ae[ae.indexOf(I)+1]},I.revert=function(et,gt){if(!gt)return I.kill(!0);var nt=et!==!1||!I.enabled,Et=Gn;nt!==I.isReverted&&(nt&&(j=Math.max(Rt(),I.scroll.rec||0),Tt=I.progress,J=i&&i.progress()),me&&[me,de,$,ee].forEach(function(ft){return ft.style.display=nt?"none":"block"}),nt&&(Gn=I,I.update(nt)),u&&(!b||!I.isActive)&&(nt?Vy(u,pe,Ge):_d(u,pe,Hi(u),C)),nt||I.update(nt),Gn=Et,I.isReverted=nt)},I.refresh=function(et,gt,nt,Et){if(!((Gn||!I.enabled)&&!gt)){if(u&&et&&Vi){bn(s,"scrollEnd",s0);return}!oi&&it&&it(I),Gn=I,dt.tween&&!nt&&(dt.tween.kill(),dt.tween=0),Y&&Y.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(k){return k.vars.immediateRender&&k.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var ft=wt(),Kt=kt(),Ue=x?x.duration():us(F,R),We=te<=.01||!te,Oe=0,Ee=Et||0,ye=Hr(nt)?nt.end:n.end,ke=n.endTrigger||f,Ae=Hr(nt)?nt.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),mn=I.pinnedContainer=n.pinnedContainer&&ii(n.pinnedContainer,I),Un=f&&Math.max(0,ae.indexOf(I))||0,Xe=Un,He,qe,On,Ts,cn,Ye,ui,tt,St,Nt,S,A,X;for(K&&Hr(nt)&&(A=zt.getProperty($,R.p),X=zt.getProperty(ee,R.p));Xe-- >0;)Ye=ae[Xe],Ye.end||Ye.refresh(0,1)||(Gn=I),ui=Ye.pin,ui&&(ui===f||ui===u||ui===mn)&&!Ye.isReverted&&(Nt||(Nt=[]),Nt.unshift(Ye),Ye.revert(!0,!0)),Ye!==ae[Xe]&&(Un--,Xe--);for(Xn(Ae)&&(Ae=Ae(I)),Ae=Lg(Ae,"start",I),Ut=Hg(Ae,f,ft,R,Rt(),me,$,I,Kt,q,B,Ue,x,I._startClamp&&"_startClamp")||(u?-.001:0),Xn(ye)&&(ye=ye(I)),Ai(ye)&&!ye.indexOf("+=")&&(~ye.indexOf(" ")?ye=(Ai(Ae)?Ae.split(" ")[0]:"")+ye:(Oe=Zc(ye.substr(2),ft),ye=Ai(Ae)?Ae:(x?zt.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ut):Ut)+Oe,ke=f)),ye=Lg(ye,"end",I),Vt=Math.max(Ut,Hg(ye||(ke?"100% 0":Ue),ke,ft,R,Rt()+Oe,de,ee,I,Kt,q,B,Ue,x,I._endClamp&&"_endClamp"))||-.001,Oe=0,Xe=Un;Xe--;)Ye=ae[Xe]||{},ui=Ye.pin,ui&&Ye.start-Ye._pinPush<=Ut&&!x&&Ye.end>0&&(He=Ye.end-(I._startClamp?Math.max(0,Ye.start):Ye.start),(ui===f&&Ye.start-Ye._pinPush<Ut||ui===mn)&&isNaN(Ae)&&(Oe+=He*(1-Ye.progress)),ui===u&&(Ee+=He));if(Ut+=Oe,Vt+=Oe,I._startClamp&&(I._startClamp+=Oe),I._endClamp&&!oi&&(I._endClamp=Vt||-.001,Vt=Math.min(Vt,us(F,R))),te=Vt-Ut||(Ut-=.01)&&.001,We&&(Tt=zt.utils.clamp(0,1,zt.utils.normalize(Ut,Vt,j))),I._pinPush=Ee,me&&Oe&&(He={},He[R.a]="+="+Oe,mn&&(He[R.p]="-="+Rt()),zt.set([me,de],He)),u&&!(Md&&I.end>=us(F,R)))He=Hi(u),Ts=R===fn,On=Rt(),_e=parseFloat(Yt(R.a))+Ee,!Ue&&Vt>1&&(S=(L?Le.scrollingElement||Ri:F).style,S={style:S,value:S["overflow"+R.a.toUpperCase()]},L&&Hi(Re)["overflow"+R.a.toUpperCase()]!=="scroll"&&(S.style["overflow"+R.a.toUpperCase()]="scroll")),_d(u,pe,He),z=Xc(u),qe=Ns(u,!0),tt=B&&Ls(F,Ts?Vn:fn)(),m?(C=[m+R.os2,te+Ee+_n],C.t=pe,Xe=m===dn?th(u,R)+te+Ee:0,Xe&&(C.push(R.d,Xe+_n),pe.style.flexBasis!=="auto"&&(pe.style.flexBasis=Xe+_n)),Lo(C),mn&&ae.forEach(function(k){k.pin===mn&&k.vars.pinSpacing!==!1&&(k._subPinOffset=!0)}),B&&Rt(j)):(Xe=th(u,R),Xe&&pe.style.flexBasis!=="auto"&&(pe.style.flexBasis=Xe+_n)),B&&(cn={top:qe.top+(Ts?On-Ut:tt)+_n,left:qe.left+(Ts?tt:On-Ut)+_n,boxSizing:"border-box",position:"fixed"},cn[Gr]=cn["max"+Do]=Math.ceil(qe.width)+_n,cn[Wr]=cn["max"+Id]=Math.ceil(qe.height)+_n,cn[ki]=cn[ki+Ka]=cn[ki+$a]=cn[ki+Qa]=cn[ki+Ja]="0",cn[dn]=He[dn],cn[dn+Ka]=He[dn+Ka],cn[dn+$a]=He[dn+$a],cn[dn+Qa]=He[dn+Qa],cn[dn+Ja]=He[dn+Ja],ze=Wy(Ge,cn,b),oi&&Rt(0)),i?(St=i._initted,dd(1),i.render(i.duration(),!0,!0),Ht=Yt(R.a)-_e+te+Ee,G=Math.abs(te-Ht)>1,B&&G&&ze.splice(ze.length-2,2),i.render(0,!0,!0),St||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),dd(0)):Ht=te,S&&(S.value?S.style["overflow"+R.a.toUpperCase()]=S.value:S.style.removeProperty("overflow-"+R.a));else if(f&&Rt()&&!x)for(qe=f.parentNode;qe&&qe!==Re;)qe._pinOffset&&(Ut-=qe._pinOffset,Vt-=qe._pinOffset),qe=qe.parentNode;Nt&&Nt.forEach(function(k){return k.revert(!1,!0)}),I.start=Ut,I.end=Vt,It=qt=oi?j:Rt(),!x&&!oi&&!fr&&(It<j&&Rt(j),I.scroll.rec=0),I.revert(!1,!0),ct=Wn(),D&&(Z=-1,D.restart(!0)),Gn=0,i&&N&&(i._initted||J)&&i.progress()!==J&&i.progress(J||0,!0).render(i.time(),!0,!0),(We||Tt!==I.progress||x||_||i&&!i._initted)&&(i&&!N&&(i._initted||Tt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ut<-.001&&!Tt?zt.utils.normalize(Ut,Vt,0):Tt,!0),I.progress=We||(It-Ut)/te===Tt?0:Tt),u&&m&&(pe._pinOffset=Math.round(I.progress*Ht)),Y&&Y.invalidate(),isNaN(A)||(A-=zt.getProperty($,R.p),X-=zt.getProperty(ee,R.p),qc($,R,A),qc(me,R,A-(Et||0)),qc(ee,R,X),qc(de,R,X-(Et||0))),We&&!oi&&I.update(),h&&!oi&&!ve&&(ve=!0,h(I),ve=!1)}},I.getVelocity=function(){return(Rt()-qt)/(Wn()-Ga)*1e3||0},I.endAnimation=function(){Va(I.callbackAnimation),i&&(Y?Y.progress(1):i.paused()?N||Va(i,I.direction<0,1):Va(i,i.reversed()))},I.labelToScroll=function(et){return i&&i.labels&&(Ut||I.refresh()||Ut)+i.labels[et]/i.duration()*te||0},I.getTrailing=function(et){var gt=ae.indexOf(I),nt=I.direction>0?ae.slice(0,gt).reverse():ae.slice(gt+1);return(Ai(et)?nt.filter(function(Et){return Et.vars.preventOverlaps===et}):nt).filter(function(Et){return I.direction>0?Et.end<=Ut:Et.start>=Vt})},I.update=function(et,gt,nt){if(!(x&&!nt&&!et)){var Et=oi===!0?j:I.scroll(),ft=et?0:(Et-Ut)/te,Kt=ft<0?0:ft>1?1:ft||0,Ue=I.progress,We,Oe,Ee,ye,ke,Ae,mn,Un;if(gt&&(qt=It,It=x?Rt():Et,v&&(xt=ht,ht=i&&!N?i.totalProgress():Kt)),p&&u&&!Gn&&!zc&&Vi&&(!Kt&&Ut<Et+(Et-qt)/(Wn()-Ga)*p?Kt=1e-4:Kt===1&&Vt>Et+(Et-qt)/(Wn()-Ga)*p&&(Kt=.9999)),Kt!==Ue&&I.enabled){if(We=I.isActive=!!Kt&&Kt<1,Oe=!!Ue&&Ue<1,Ae=We!==Oe,ke=Ae||!!Kt!=!!Ue,I.direction=Kt>Ue?1:-1,I.progress=Kt,ke&&!Gn&&(Ee=Kt&&!Ue?0:Kt===1?1:Ue===1?2:3,N&&(ye=!Ae&&O[Ee+1]!=="none"&&O[Ee+1]||O[Ee],Un=i&&(ye==="complete"||ye==="reset"||ye in i))),P&&(Ae||Un)&&(Un||d||!i)&&(Xn(P)?P(I):I.getTrailing(P).forEach(function(On){return On.endAnimation()})),N||(Y&&!Gn&&!zc?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",Kt,i._tTime/i._tDur):(Y.vars.totalProgress=Kt,Y.invalidate().restart())):i&&i.totalProgress(Kt,!!(Gn&&(ct||et)))),u){if(et&&m&&(pe.style[m+R.os2]=Xt),!B)_t(Xa(_e+Ht*Kt));else if(ke){if(mn=!et&&Kt>Ue&&Vt+1>Et&&Et+1>=us(F,R),b)if(!et&&(We||mn)){var Xe=Ns(u,!0),He=Et-Ut;Vg(u,Re,Xe.top+(R===fn?He:0)+_n,Xe.left+(R===fn?0:He)+_n)}else Vg(u,pe);Lo(We||mn?ze:z),G&&Kt<1&&We||_t(_e+(Kt===1&&!mn?Ht:0))}}v&&!dt.tween&&!Gn&&!zc&&D.restart(!0),a&&(Ae||w&&Kt&&(Kt<1||!pd))&&tl(a.targets).forEach(function(On){return On.classList[We||w?"add":"remove"](a.className)}),o&&!N&&!et&&o(I),ke&&!Gn?(N&&(Un&&(ye==="complete"?i.pause().totalProgress(1):ye==="reset"?i.restart(!0).pause():ye==="restart"?i.restart(!0):i[ye]()),o&&o(I)),(Ae||!pd)&&(c&&Ae&&Eo(I,c),V[Ee]&&Eo(I,V[Ee]),w&&(Kt===1?I.kill(!1,1):V[Ee]=0),Ae||(Ee=Kt===1?1:3,V[Ee]&&Eo(I,V[Ee]))),M&&!We&&Math.abs(I.getVelocity())>(qa(M)?M:2500)&&(Va(I.callbackAnimation),Y?Y.progress(1):Va(i,ye==="reverse"?1:!Kt,1))):N&&o&&!Gn&&o(I)}if(ot){var qe=x?Et/x.duration()*(x._caScrollDist||0):Et;T(qe+($._isFlipped?1:0)),ot(qe)}vt&&vt(-Et/x.duration()*(x._caScrollDist||0))}},I.enable=function(et,gt){I.enabled||(I.enabled=!0,bn(F,"resize",Ya),L||bn(F,"scroll",Ro),it&&bn(s,"refreshInit",it),et!==!1&&(I.progress=Tt=0,It=qt=Z=Rt()),gt!==!1&&I.refresh())},I.getTween=function(et){return et&&dt?dt.tween:Y},I.setPositions=function(et,gt,nt,Et){if(x){var ft=x.scrollTrigger,Kt=x.duration(),Ue=ft.end-ft.start;et=ft.start+Ue*et/Kt,gt=ft.start+Ue*gt/Kt}I.refresh(!1,!1,{start:Dg(et,nt&&!!I._startClamp),end:Dg(gt,nt&&!!I._endClamp)},Et),I.update()},I.adjustPinSpacing=function(et){if(C&&et){var gt=C.indexOf(R.d)+1;C[gt]=parseFloat(C[gt])+et+_n,C[1]=parseFloat(C[1])+et+_n,Lo(C)}},I.disable=function(et,gt){if(et!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,gt||Y&&Y.pause(),j=0,Lt&&(Lt.uncache=1),it&&Mn(s,"refreshInit",it),D&&(D.pause(),dt.tween&&dt.tween.kill()&&(dt.tween=0)),!L)){for(var nt=ae.length;nt--;)if(ae[nt].scroller===F&&ae[nt]!==I)return;Mn(F,"resize",Ya),L||Mn(F,"scroll",Ro)}},I.kill=function(et,gt){I.disable(et,gt),Y&&!gt&&Y.kill(),l&&delete bd[l];var nt=ae.indexOf(I);nt>=0&&ae.splice(nt,1),nt===ri&&Jc>0&&ri--,nt=0,ae.forEach(function(Et){return Et.scroller===I.scroller&&(nt=1)}),nt||oi||fr||(I.scroll.rec=0),i&&(i.scrollTrigger=null,et&&i.revert({kill:!1}),gt||i.kill()),me&&[me,de,$,ee].forEach(function(Et){return Et.parentNode&&Et.parentNode.removeChild(Et)}),ja===I&&(ja=0),u&&(Lt&&(Lt.uncache=1),nt=0,ae.forEach(function(Et){return Et.pin===u&&nt++}),nt||(Lt.spacer=0)),n.onKill&&n.onKill(I)},ae.push(I),I.enable(!1,!1),at&&at(I),i&&i.add&&!te){var st=I.update;I.update=function(){I.update=st,se.cache++,Ut||Vt||I.refresh()},zt.delayedCall(.01,I.update),te=.01,Ut=Vt=0}else I.refresh();u&&Hy()},s.register=function(n){return Co||(zt=n||Qg(),Kg()&&window.document&&s.enable(),Co=Wa),Co},s.defaults=function(n){if(n)for(var i in n)Gc[i]=n[i];return Gc},s.disable=function(n,i){Wa=0,ae.forEach(function(o){return o[i?"kill":"disable"](n)}),Mn(le,"wheel",Ro),Mn(Le,"scroll",Ro),clearInterval(Bc),Mn(Le,"touchcancel",hs),Mn(Re,"touchstart",hs),Hc(Mn,Le,"pointerdown,touchstart,mousedown",Ng),Hc(Mn,Le,"pointerup,touchend,mouseup",Fg),jc.kill(),kc(Mn);for(var r=0;r<se.length;r+=3)Vc(Mn,se[r],se[r+1]),Vc(Mn,se[r],se[r+2])},s.enable=function(){if(le=window,Le=document,Ri=Le.documentElement,Re=Le.body,zt){if(tl=zt.utils.toArray,Za=zt.utils.clamp,Sd=zt.core.context||hs,dd=zt.core.suppressOverwrites||hs,Ad=le.history.scrollRestoration||"auto",Td=le.pageYOffset||0,zt.core.globals("ScrollTrigger",s),Re){Wa=1,Io=document.createElement("div"),Io.style.height="100vh",Io.style.position="absolute",l0(),Ny(),on.register(zt),s.isTouch=on.isTouch,ur=on.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),yd=on.isTouch===1,bn(le,"wheel",Ro),Ed=[le,Le,Ri,Re],zt.matchMedia?(s.matchMedia=function(h){var d=zt.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},zt.addEventListener("matchMediaInit",function(){o0(),Dd()}),zt.addEventListener("matchMediaRevert",function(){return r0()}),zt.addEventListener("matchMedia",function(){Vr(0,1),Zr("matchMedia")}),zt.matchMedia().add("(orientation: portrait)",function(){return gd(),gd})):console.warn("Requires GSAP 3.11.0 or later"),gd(),bn(Le,"scroll",Ro);var n=Re.hasAttribute("style"),i=Re.style,r=i.borderTopStyle,o=zt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ns(Re),fn.m=Math.round(a.top+fn.sc())||0,Vn.m=Math.round(a.left+Vn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Re.setAttribute("style",""),Re.removeAttribute("style")),Bc=setInterval(Bg,250),zt.delayedCall(.5,function(){return zc=0}),bn(Le,"touchcancel",hs),bn(Re,"touchstart",hs),Hc(bn,Le,"pointerdown,touchstart,mousedown",Ng),Hc(bn,Le,"pointerup,touchend,mouseup",Fg),vd=zt.utils.checkPrefix("transform"),Kc.push(vd),Co=Wn(),jc=zt.delayedCall(.2,Vr).pause(),Po=[Le,"visibilitychange",function(){var h=le.innerWidth,d=le.innerHeight;Le.hidden?(Pg=h,Ig=d):(Pg!==h||Ig!==d)&&Ya()},Le,"DOMContentLoaded",Vr,le,"load",Vr,le,"resize",Ya],kc(bn),ae.forEach(function(h){return h.enable(0,1)}),l=0;l<se.length;l+=3)Vc(Mn,se[l],se[l+1]),Vc(Mn,se[l],se[l+2])}else if(Le){var c=function h(){s.enable(),Le.removeEventListener("DOMContentLoaded",h)};Le.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(pd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Bc)||(Bc=i)&&setInterval(Bg,i),"ignoreMobileResize"in n&&(yd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(kc(Mn)||kc(bn,n.autoRefreshEvents||"none"),Zg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=ii(n),o=se.indexOf(r),a=qr(r);~o&&se.splice(o,a?6:2),i&&(a?Qi.unshift(le,i,Re,i,Ri,i):Qi.unshift(r,i))},s.clearMatchMedia=function(n){ae.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Ai(n)?ii(n):n).getBoundingClientRect(),a=o[r?Gr:Wr]*i||0;return r?o.right-a>0&&o.left+a<le.innerWidth:o.bottom-a>0&&o.top+a<le.innerHeight},s.positionInViewport=function(n,i,r){Ai(n)&&(n=ii(n));var o=n.getBoundingClientRect(),a=o[r?Gr:Wr],l=i==null?a/2:i in eh?eh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/le.innerWidth:(o.top+l)/le.innerHeight},s.killAll=function(n){if(ae.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Yr.killAll||[];Yr={},i.forEach(function(r){return r()})}},s})();Qt.version="3.15.1";Qt.saveStyles=function(s){return s?tl(s).forEach(function(t){if(t&&t.style){var e=Ei.indexOf(t);e>=0&&Ei.splice(e,5),Ei.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),zt.core.getCache(t),Sd())}}):Ei};Qt.revert=function(s,t){return Dd(!s,t)};Qt.create=function(s,t){return new Qt(s,t)};Qt.refresh=function(s){return s?Ya(!0):(Co||Qt.register())&&Vr(!0)};Qt.update=function(s){return++se.cache&&Fs(s===!0?2:0)};Qt.clearScrollMemory=a0;Qt.maxScroll=function(s,t){return us(s,t?Vn:fn)};Qt.getScrollFunc=function(s,t){return Ls(ii(s),t?Vn:fn)};Qt.getById=function(s){return bd[s]};Qt.getAll=function(){return ae.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Qt.isScrolling=function(){return!!Vi};Qt.snapDirectional=Ld;Qt.addEventListener=function(s,t){var e=Yr[s]||(Yr[s]=[]);~e.indexOf(t)||e.push(t)};Qt.removeEventListener=function(s,t){var e=Yr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Qt.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var d=[],f=[],u=zt.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(m){d.length||u.restart(!0),d.push(m.trigger),f.push(m),r<=d.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Xn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Xn(r)&&(r=r(),bn(Qt,"refresh",function(){return r=t.batchMax()})),tl(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(Qt.create(c))}),e};var Wg=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},xd=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(on.isTouch?" pinch-zoom":""):"none",t===Ri&&s(Re,e)},Yc={auto:1,scroll:1},qy=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||zt.core.getCache(r),a=Wn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Re&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Yc[(l=Hi(r)).overflowY]||Yc[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!qr(r)&&(Yc[(l=Hi(r)).overflowY]||Yc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},h0=function(t,e,n,i){return on.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&qy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&bn(Le,on.eventTypes[0],qg,!1,!0)},onDisable:function(){return Mn(Le,on.eventTypes[0],qg,!0)}})},Yy=/(input|label|select|textarea)/i,Xg,qg=function(t){var e=Yy.test(t.target.tagName);(e||Xg)&&(t._gsapAllow=!0,Xg=e)},Zy=function(t){Hr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=ii(t.target)||Ri,h=zt.core.globals().ScrollSmoother,d=h&&h.get(),f=ur&&(t.content&&ii(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=Ls(c,fn),m=Ls(c,Vn),_=1,p=(on.isTouch&&le.visualViewport?le.visualViewport.scale*le.visualViewport.width:le.outerWidth)/le.innerWidth,g=0,y=Xn(i)?function(){return i(a)}:function(){return i||2.8},w,v,b=h0(c,t.type,!0,r),E=function(){return v=!1},x=hs,M=hs,P=function(){l=us(c,fn),M=Za(ur?1:0,l),n&&(x=Za(0,us(c,Vn))),w=Xr},R=function(){f._gsap.y=Xa(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},N=function(){if(v){requestAnimationFrame(E);var K=Xa(a.deltaY/2),q=M(u.v-K);if(f&&q!==u.v+u.offset){u.offset=q-u.v;var I=Xa((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",f._gsap.y=I+"px",u.cacheID=se.cache,Fs()}return!0}u.offset&&R(),v=!0},F,H,L,B,V=function(){P(),F.isActive()&&F.vars.scrollY>l&&(u()>l?F.progress(1)&&u(l):F.resetTo("scrollY",l))};return f&&zt.set(f,{y:"+=0"}),t.ignoreCheck=function(O){return ur&&O.type==="touchmove"&&N(O)||_>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},t.onPress=function(){v=!1;var O=_;_=Xa((le.visualViewport&&le.visualViewport.scale||1)/p),F.pause(),O!==_&&xd(c,_>1.01?!0:n?!1:"x"),H=m(),L=u(),P(),w=Xr},t.onRelease=t.onGestureStart=function(O,K){if(u.offset&&R(),!K)B.restart(!0);else{se.cache++;var q=y(),I,it;n&&(I=m(),it=I+q*.05*-O.velocityX/.227,q*=Wg(m,I,it,us(c,Vn)),F.vars.scrollX=x(it)),I=u(),it=I+q*.05*-O.velocityY/.227,q*=Wg(u,I,it,us(c,fn)),F.vars.scrollY=M(it),F.invalidate().duration(q).play(.01),(ur&&F.vars.scrollY>=l||I>=l-1)&&zt.to({},{onUpdate:V,duration:q})}o&&o(O)},t.onWheel=function(){F._ts&&F.pause(),Wn()-g>1e3&&(w=0,g=Wn())},t.onChange=function(O,K,q,I,it){if(Xr!==w&&P(),K&&n&&m(x(I[2]===K?H+(O.startX-O.x):m()+K-I[1])),q){u.offset&&R();var wt=it[2]===q,kt=wt?L+O.startY-O.y:u()+q-it[1],Z=M(kt);wt&&kt!==Z&&(L+=Z-kt),u(Z)}(q||K)&&Fs()},t.onEnable=function(){xd(c,n?!1:"x"),Qt.addEventListener("refresh",V),bn(le,"resize",V),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=m.smooth=!1),b.enable()},t.onDisable=function(){xd(c,!0),Mn(le,"resize",V),Qt.removeEventListener("refresh",V),b.kill()},t.lockAxis=t.lockAxis!==!1,a=new on(t),a.iOS=ur,ur&&!u()&&u(1),ur&&zt.ticker.add(hs),B=a._dc,F=zt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:c0(u,u(),function(){return F.pause()})},onUpdate:Fs,onComplete:B.vars.onComplete}),a};Qt.sort=function(s){if(Xn(s))return ae.sort(s);var t=le.pageYOffset||0;return Qt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+le.innerHeight}),ae.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Qt.observe=function(s){return new on(s)};Qt.normalizeScroll=function(s){if(typeof s>"u")return si;if(s===!0&&si)return si.enable();if(s===!1){si&&si.kill(),si=s;return}var t=s instanceof on?s:Zy(s);return si&&si.target===t.target&&si.kill(),qr(t.target)&&(si=t),t};Qt.core={_getVelocityProp:Oc,_inputObserver:h0,_scrollers:se,_proxies:Qi,bridge:{ss:function(){Vi||Zr("scrollStart"),Vi=Wn()},ref:function(){return Gn}}};Qg()&&zt.registerPlugin(Qt);var u0="1.3.30";function p0(s,t,e){return Math.max(s,Math.min(t,e))}function $y(s,t,e){return(1-e)*s+e*t}function Jy(s,t,e,n){return $y(s,t,1-Math.exp(-e*n))}function Ky(s,t){return(s%t+t)%t}var Qy=.05,jy=class{constructor(){Ot(this,"isRunning",!1);Ot(this,"value",0);Ot(this,"from",0);Ot(this,"to",0);Ot(this,"currentTime",0);Ot(this,"lerp");Ot(this,"duration");Ot(this,"easing");Ot(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=p0(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=Jy(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<Qy&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function tS(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}var eS=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Ot(this,"wrapper");Ot(this,"content");Ot(this,"width",0);Ot(this,"height",0);Ot(this,"scrollHeight",0);Ot(this,"scrollWidth",0);Ot(this,"debouncedResize");Ot(this,"wrapperResizeObserver");Ot(this,"contentResizeObserver");Ot(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ot(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ot(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=tS(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},m0=class{constructor(){Ot(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},nS=100/6,dr={passive:!1};function f0(s,t){return s===1?nS:s===2?t:1}var iS=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Ot(this,"element");Ot(this,"options");Ot(this,"touchStart",{x:0,y:0});Ot(this,"lastDelta",{x:0,y:0});Ot(this,"window",{width:0,height:0});Ot(this,"emitter",new m0);Ot(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Ot(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Ot(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Ot(this,"onWheel",s=>{let{deltaX:t,deltaY:e,deltaMode:n}=s,i=f0(n,this.window.width),r=f0(n,this.window.height);t*=i,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:s})});Ot(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,dr),this.element.addEventListener("touchstart",this.onTouchStart,dr),this.element.addEventListener("touchmove",this.onTouchMove,dr),this.element.addEventListener("touchend",this.onTouchEnd,dr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,dr),this.element.removeEventListener("touchstart",this.onTouchStart,dr),this.element.removeEventListener("touchmove",this.onTouchMove,dr),this.element.removeEventListener("touchend",this.onTouchEnd,dr)}},d0=s=>Math.min(1,1.001-2**(-10*s)),nl=new WeakMap,g0=class _0{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:g,virtualScroll:y,overscroll:w=!0,autoRaf:v=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:P=M,stopInertiaOnNavigate:R=!1,respectReducedMotion:N=!0}={}){Ot(this,"_isScrolling",!1);Ot(this,"_isStopped",!1);Ot(this,"_isLocked",!1);Ot(this,"_isManuallyLocked",!1);Ot(this,"_preventNextNativeScrollEvent",!1);Ot(this,"_resetVelocityTimeout",null);Ot(this,"_rafId",null);Ot(this,"_isDraggingSelection",!1);Ot(this,"nestedInstances",new Set);Ot(this,"_nestedSweepFrame",0);Ot(this,"_adopter",null);Ot(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ot(this,"isTouching");Ot(this,"isIos");Ot(this,"time",0);Ot(this,"userData",{});Ot(this,"lastVelocity",0);Ot(this,"velocity",0);Ot(this,"direction",0);Ot(this,"options");Ot(this,"targetScroll");Ot(this,"animatedScroll");Ot(this,"animate",new jy);Ot(this,"emitter",new m0);Ot(this,"dimensions");Ot(this,"virtualScroll");Ot(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Ot(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ot(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Ot(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Ot(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Ot(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=i.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=v=>typeof f=="function"&&f?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||r&&v.hasAttribute?.("data-lenis-prevent-touch")||o&&v.hasAttribute?.("data-lenis-prevent-wheel"),m=d.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:e,deltaY:n})));if(m){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(m)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(l)return;let _=this.options.syncTouch&&r||this.options.smoothWheel&&o,p=!_&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!p){i.cancelable&&i.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=r&&this.options.syncTouch,w=r&&i.type==="touchend";w&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...y?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ot(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ot(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=u0,window.lenis||(window.lenis={}),window.lenis.version=u0,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=d0:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:m,wheelMultiplier:_,autoResize:p,prevent:g,virtualScroll:y,overscroll:w,autoRaf:v,anchors:b,autoToggle:E,allowNestedScroll:x,naiveDimensions:P,stopInertiaOnNavigate:R,respectReducedMotion:N},this.dimensions=new eS(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new iS(n,{touchMultiplier:m,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),nl.set(this.rootElement,this)}static get(t){return nl.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),nl.get(this.rootElement)===this&&nl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=t,m=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let _=null;if(typeof u=="string"?(_=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),_||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(_=u),_){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?b.left:b.top}let p=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),w=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);u=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=u-this.animatedScroll;_>this.limit/2?u-=this.limit:_<-this.limit/2&&(u+=this.limit)}}else u=p0(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=d0:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(nl.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new _0({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,d,f,u,m,_;if(i-(r.time??0)>2e3){r.time=Date.now();let x=window.getComputedStyle(t);if(r.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),d=["auto"].includes(x.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,m=t.clientWidth,_=t.clientHeight,l=f>m,c=u>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=m,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,m=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,y,w,v,b,E;if(p==="horizontal")g=Math.round(t.scrollLeft),y=f-m,w=e,v=o,b=l,E=h;else if(p==="vertical")g=Math.round(t.scrollTop),y=u-_,w=n,v=a,b=c,E=d;else return!1;return!E&&(g>=y||g<=0)?!0:(w>0?g<y:g>0)&&v&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Ky(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var sS=`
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
}`,rS=`
vec3 pMat=vSurfacePoint * 6.0;
float footprint=length(fwidth(pMat));
float band=1.-smoothstep(.29,.91,footprint);
float soft=1.-smoothstep(.71,2.1,footprint);
float field=grain(pMat*.32)*soft;
float detail=grain(pMat)*band;
float pulp=.65*field+.14*detail+.21*band*sin(pMat.z*2.6+field*1.7);
`;function x0(s){if(!s?.isMeshStandardMaterial||s.transparent||s.flatShading||s.transmission>0||s.wireframe||s.userData.fineSurface||Object.hasOwn(s,"onBeforeCompile")||Object.hasOwn(s,"customProgramCacheKey"))return;s.userData.fineSurface=!0;let t=s.metalness>.57?"satin":"lacquer",e=!1;s.customProgramCacheKey=()=>t+"6.0",s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSurfacePoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurfacePoint=`+(e?"vec3(uv*1.35,.17)":"position")+";");let i=t==="satin"?`float polish=.43*field+.36*detail+.21*band*sin(2.6*(pMat.y+pMat.z)+field);
   roughnessFactor=clamp(roughnessFactor+.038*polish,.035,1.);
   diffuseColor.rgb*=1.+.037*polish;`:"diffuseColor.rgb*=1.+pulp*0.062;roughnessFactor=clamp(roughnessFactor+.048*pulp,.035,1.);";n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+sS).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{`+rS+i+`}
`)}}function v0(s){return s.traverse(t=>{!t.isMesh||t.isSkinnedMesh||(Array.isArray(t.material)?t.material.forEach(x0):x0(t.material))}),s}var j0=0,gp=1,t_=2;var Wl=1,e_=2,da=3,_s=0,hi=1,Nn=2,Ys=0,pa=1,Zi=2,_p=3,xp=4,n_=5;var ro=100,i_=101,s_=102,r_=103,o_=104,a_=200,l_=201,c_=202,h_=203,vp=204,yp=205,u_=206,f_=207,d_=208,p_=209,m_=210,g_=211,__=212,x_=213,v_=214,Ih=0,Lh=1,Dh=2,jo=3,Nh=4,Fh=5,Uh=6,Oh=7,Sp=0,y_=1,S_=2,xs=0,Xl=1,ql=2,Yl=3,oo=4,Zl=5,$l=6,Jl=7;var Mp=300,ao=301,ma=302,du=303,pu=304,vr=1e3,ds=1001,Bh=1002,En=1003,M_=1004;var Kl=1005;var li=1006,mu=1007;var Zs=1008;var yi=1009,bp=1010,Tp=1011,ga=1012,gu=1013,is=1014,$i=1015,Fn=1016,_u=1017,xu=1018,lo=1020,wp=35902,Ep=35899,Ap=1021,Rp=1022,ss=1023,Gs=1026,$s=1027,vu=1028,yu=1029,Tr=1030,Su=1031;var Mu=1033,Ql=33776,jl=33777,tc=33778,ec=33779,bu=35840,Tu=35841,wu=35842,Eu=35843,Au=36196,Ru=37492,Cu=37496,Pu=37488,Iu=37489,nc=37490,Lu=37491,Du=37808,Nu=37809,Fu=37810,Uu=37811,Ou=37812,Bu=37813,zu=37814,ku=37815,Hu=37816,Vu=37817,Gu=37818,Wu=37819,Xu=37820,qu=37821,Yu=36492,Zu=36494,$u=36495,Ju=36283,Ku=36284,ic=36285,Qu=36286;var pl=2300,zh=2301,Ch=2302,op=2303,ap=2400,lp=2401,cp=2402;var b_=3200;var ju=0,T_=1,Js="",Zn="srgb",ml="srgb-linear",gl="linear",be="srgb";var Ph=7680;var w_=519,E_=512,A_=513,R_=514,Cp=515,C_=516,P_=517,Pp=518,Ip=519,Lp=35044;var Dp="300 es",Wi=2e3,ta=2001;function oS(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function aS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _l(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function I_(){let s=_l("canvas");return s.style.display="block",s}var y0={},ea=null;function xl(...s){let t="THREE."+s.shift();ea?ea("log",t,...s):console.log(t,...s)}function L_(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=L_(s);let t="THREE."+s.shift();if(ea)ea("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=L_(s);let t="THREE."+s.shift();if(ea)ea("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function jr(...s){let t=s.join(" ");t in y0||(y0[t]=!0,Zt(...s))}function D_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var N_={[Ih]:Ih,[Dh]:Uh,[Nh]:Nh,[jo]:Fh,[Lh]:Lh,[Uh]:Dh,[Oh]:Oh,[Fh]:jo},ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nd=Math.PI/180,vl=180/Math.PI;function co(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function lS(s,t){return(s%t+t)%t}function Fd(s,t,e){return(1-e)*s+e*t}function F_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function U_(s,t){if(t.constructor===Float32Array)return s;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function O_(s,t){if(t.constructor===Float32Array)return s;let e=tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var zp=class zp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zp.prototype.isVector2=!0;var bt=zp,Ii=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==u||h!==m){let p=l*f+c*u+h*m+d*_;p<0&&(f=-f,u=-u,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,d=d*g+_*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,d=d*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kp=class kp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(S0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(S0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ud.copy(this).projectOnVector(t),this.sub(Ud)}reflect(t){return this.sub(Ud.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kp.prototype.isVector3=!0;var U=kp,Ud=new U,S0=new Ii,Hp=class Hp{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],_=i[0],p=i[3],g=i[6],y=i[1],w=i[4],v=i[7],b=i[2],E=i[5],x=i[8];return r[0]=o*_+a*y+l*b,r[3]=o*p+a*w+l*E,r[6]=o*g+a*v+l*x,r[1]=c*_+h*y+d*b,r[4]=c*p+h*w+d*E,r[7]=c*g+h*v+d*x,r[2]=f*_+u*y+m*b,r[5]=f*p+u*w+m*E,r[8]=f*g+u*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Od.makeScale(t,e)),this}rotate(t){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Od.makeRotation(-t)),this}translate(t,e){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Od.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hp.prototype.isMatrix3=!0;var jt=Hp,Od=new jt,M0=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b0=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cS(){let s={enabled:!0,workingColorSpace:ml,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(i.r=Qo(i.r),i.g=Qo(i.g),i.b=Qo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Js?gl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ml]:{primaries:t,whitePoint:n,transfer:gl,toXYZ:M0,fromXYZ:b0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:M0,fromXYZ:b0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),s}var ue=cS();function Vs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var No,kh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{No===void 0&&(No=_l("canvas")),No.width=t.width,No.height=t.height;let i=No.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=No}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_l("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vs(e[n]/255)*255):e[n]=Vs(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hS=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Bd(i[o].image)):r.push(Bd(i[o]))}else r=Bd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var uS=0,zd=new U,ci=class s extends ps{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ds,i=ds,r=li,o=Zs,a=ss,l=yi,c=s.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uS++}),this.uuid=co(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zd).x}get height(){return this.source.getSize(zd).y}get depth(){return this.source.getSize(zd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Bh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Bh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Mp;ci.DEFAULT_ANISOTROPY=1;var Vp=class Vp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(u+1)/2,b=(g+1)/2,E=(h+f)/4,x=(d+_)/4,M=(m+p)/4;return w>v&&w>b?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=x/n):v>b?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vp.prototype.isVector4=!0;var $e=Vp,Hh=class extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ci({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new na(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Hh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yl=class extends ci{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vh=class extends ci{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fu=class fu{constructor(t,e,n,i,r,o,a,l,c,h,d,f,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,f,u,m,_,p)}set(t,e,n,i,r,o,a,l,c,h,d,f,u,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fo.setFromMatrixColumn(t,0).length(),r=1/Fo.setFromMatrixColumn(t,1).length(),o=1/Fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fS,t,dS)}lookAt(t,e,n){let i=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),pr.crossVectors(n,Ci),pr.lengthSq()===0&&(Math.abs(n.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),pr.crossVectors(n,Ci)),pr.normalize(),ih.crossVectors(Ci,pr),i[0]=pr.x,i[4]=ih.x,i[8]=Ci.x,i[1]=pr.y,i[5]=ih.y,i[9]=Ci.y,i[2]=pr.z,i[6]=ih.z,i[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],_=n[6],p=n[10],g=n[14],y=n[3],w=n[7],v=n[11],b=n[15],E=i[0],x=i[4],M=i[8],P=i[12],R=i[1],N=i[5],F=i[9],H=i[13],L=i[2],B=i[6],V=i[10],O=i[14],K=i[3],q=i[7],I=i[11],it=i[15];return r[0]=o*E+a*R+l*L+c*K,r[4]=o*x+a*N+l*B+c*q,r[8]=o*M+a*F+l*V+c*I,r[12]=o*P+a*H+l*O+c*it,r[1]=h*E+d*R+f*L+u*K,r[5]=h*x+d*N+f*B+u*q,r[9]=h*M+d*F+f*V+u*I,r[13]=h*P+d*H+f*O+u*it,r[2]=m*E+_*R+p*L+g*K,r[6]=m*x+_*N+p*B+g*q,r[10]=m*M+_*F+p*V+g*I,r[14]=m*P+_*H+p*O+g*it,r[3]=y*E+w*R+v*L+b*K,r[7]=y*x+w*N+v*B+b*q,r[11]=y*M+w*F+v*V+b*I,r[15]=y*P+w*H+v*O+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=l*u-c*f,w=a*u-c*d,v=a*f-l*d,b=o*u-c*h,E=o*f-l*h,x=o*d-a*h;return e*(_*y-p*w+g*v)-n*(m*y-p*b+g*E)+i*(m*w-_*b+g*x)-r*(m*v-_*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*a-n*o,w=e*l-i*o,v=e*c-r*o,b=n*l-i*a,E=n*c-r*a,x=i*c-r*l,M=h*_-d*m,P=h*p-f*m,R=h*g-u*m,N=d*p-f*_,F=d*g-u*_,H=f*g-u*p,L=y*H-w*F+v*N+b*R-E*P+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*H-l*F+c*N)*B,t[1]=(i*F-n*H-r*N)*B,t[2]=(_*x-p*E+g*b)*B,t[3]=(f*E-d*x-u*b)*B,t[4]=(l*R-o*H-c*P)*B,t[5]=(e*H-i*R+r*P)*B,t[6]=(p*v-m*x-g*w)*B,t[7]=(h*x-f*v+u*w)*B,t[8]=(o*F-a*R+c*M)*B,t[9]=(n*R-e*F-r*M)*B,t[10]=(m*E-_*v+g*y)*B,t[11]=(d*v-h*E-u*y)*B,t[12]=(a*P-o*N-l*M)*B,t[13]=(e*N-n*P+i*M)*B,t[14]=(_*w-m*b-p*y)*B,t[15]=(h*b-d*w+f*y)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,_=o*h,p=o*d,g=a*d,y=l*c,w=l*h,v=l*d,b=n.x,E=n.y,x=n.z;return i[0]=(1-(_+g))*b,i[1]=(u+v)*b,i[2]=(m-w)*b,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(f+g))*E,i[6]=(p+y)*E,i[7]=0,i[8]=(m+w)*x,i[9]=(p-y)*x,i[10]=(1-(f+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fo.set(i[0],i[1],i[2]).length(),a=Fo.set(i[4],i[5],i[6]).length(),l=Fo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,h=1/a,d=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=d,ji.elements[9]*=d,ji.elements[10]*=d,e.setFromRotationMatrix(ji),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Wi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ta)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Wi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ta)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fu.prototype.isMatrix4=!0;var Ce=fu,Fo=new U,ji=new Ce,fS=new U(0,0,0),dS=new U(1,1,1),pr=new U,ih=new U,Ci=new U,T0=new Ce,w0=new Ii,Ws=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return T0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(T0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return w0.setFromEuler(this),this.setFromQuaternion(w0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ws.DEFAULT_ORDER="XYZ";var Sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pS=0,E0=new U,Uo=new Ii,Us=new Ce,sh=new U,il=new U,mS=new U,gS=new Ii,A0=new U(1,0,0),R0=new U(0,1,0),C0=new U(0,0,1),P0={type:"added"},_S={type:"removed"},Oo={type:"childadded",child:null},kd={type:"childremoved",child:null},en=class s extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Ws,n=new Ii,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new jt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.multiply(Uo),this}rotateOnWorldAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.premultiply(Uo),this}rotateX(t){return this.rotateOnAxis(A0,t)}rotateY(t){return this.rotateOnAxis(R0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return E0.copy(t).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(A0,t)}translateY(t){return this.translateOnAxis(R0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sh.copy(t):sh.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(il,sh,this.up):Us.lookAt(sh,il,this.up),this.quaternion.setFromRotationMatrix(Us),i&&(Us.extractRotation(i.matrixWorld),Uo.setFromRotationMatrix(Us),this.quaternion.premultiply(Uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(P0),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_S),kd.child=t,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Us.multiply(t.parent.matrixWorld)),t.applyMatrix4(Us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(P0),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,t,mS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,gS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},xS={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},B_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},rh={h:0,s:0,l:0};function Hd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=lS(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Hd(o,r,t+1/3),this.g=Hd(o,r,t),this.b=Hd(o,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=Zn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let n=B_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return ue.workingToColorSpace(Yn.copy(this),t),Math.round(ce(Yn.r*255,0,255))*65536+Math.round(ce(Yn.g*255,0,255))*256+Math.round(ce(Yn.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,i=Yn.g,r=Yn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Zn){ue.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,i=Yn.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mr),this.setHSL(mr.h+t,mr.s+e,mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mr),t.getHSL(rh);let n=Fd(mr.h,rh.h,e),i=Fd(mr.s,rh.s,e),r=Fd(mr.l,rh.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Gt;Gt.NAMES=B_;var Ml=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sa=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ws,this.environmentIntensity=1,this.environmentRotation=new Ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=new U,Os=new U,Vd=new U,Bs=new U,Bo=new U,zo=new U,I0=new U,Gd=new U,Wd=new U,Xd=new U,qd=new $e,Yd=new $e,Zd=new $e,Hs=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ts.subVectors(t,e),i.cross(ts);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ts.subVectors(i,e),Os.subVectors(n,e),Vd.subVectors(t,e);let o=ts.dot(ts),a=ts.dot(Os),l=ts.dot(Vd),c=Os.dot(Os),h=Os.dot(Vd),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return qd.setScalar(0),Yd.setScalar(0),Zd.setScalar(0),qd.fromBufferAttribute(t,e),Yd.fromBufferAttribute(t,n),Zd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(qd,r.x),o.addScaledVector(Yd,r.y),o.addScaledVector(Zd,r.z),o}static isFrontFacing(t,e,n,i){return ts.subVectors(n,e),Os.subVectors(t,e),ts.cross(Os).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),ts.cross(Os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Bo.subVectors(i,n),zo.subVectors(r,n),Gd.subVectors(t,n);let l=Bo.dot(Gd),c=zo.dot(Gd);if(l<=0&&c<=0)return e.copy(n);Wd.subVectors(t,i);let h=Bo.dot(Wd),d=zo.dot(Wd);if(h>=0&&d<=h)return e.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Bo,o);Xd.subVectors(t,r);let u=Bo.dot(Xd),m=zo.dot(Xd);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(zo,a);let p=h*m-u*d;if(p<=0&&d-h>=0&&u-m>=0)return I0.subVectors(r,i),a=(d-h)/(d-h+(u-m)),e.copy(i).addScaledVector(I0,a);let g=1/(p+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(Bo,o).addScaledVector(zo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ms=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(t.matrixWorld),this.expandByPoint(es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oh.copy(n.boundingBox)),oh.applyMatrix4(t.matrixWorld),this.union(oh)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,es),es.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sl),ah.subVectors(this.max,sl),ko.subVectors(t.a,sl),Ho.subVectors(t.b,sl),Vo.subVectors(t.c,sl),gr.subVectors(Ho,ko),_r.subVectors(Vo,Ho),$r.subVectors(ko,Vo);let e=[0,-gr.z,gr.y,0,-_r.z,_r.y,0,-$r.z,$r.y,gr.z,0,-gr.x,_r.z,0,-_r.x,$r.z,0,-$r.x,-gr.y,gr.x,0,-_r.y,_r.x,0,-$r.y,$r.x,0];return!$d(e,ko,Ho,Vo,ah)||(e=[1,0,0,0,1,0,0,0,1],!$d(e,ko,Ho,Vo,ah))?!1:(lh.crossVectors(gr,_r),e=[lh.x,lh.y,lh.z],$d(e,ko,Ho,Vo,ah))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zs=[new U,new U,new U,new U,new U,new U,new U,new U],es=new U,oh=new ms,ko=new U,Ho=new U,Vo=new U,gr=new U,_r=new U,$r=new U,sl=new U,ah=new U,lh=new U,Jr=new U;function $d(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Jr.fromArray(s,r);let a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),l=t.dot(Jr),c=e.dot(Jr),h=n.dot(Jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pn=new U,ch=new bt,vS=0,wn=class extends ps{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lp,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=t!==void 0?tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ch.fromBufferAttribute(this,e),ch.applyMatrix3(t),this.setXY(e,ch.x,ch.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):U_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):O_(t,this.array)}};var bl=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tl=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},yS=new ms,rl=new U,Jd=new U,Xs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yS.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rl.subVectors(t,this.center);let e=rl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rl,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rl.copy(t.center).add(Jd)),this.expandByPoint(rl.copy(t.center).sub(Jd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},SS=0,Gi=new Ce,Kd=new en,Go=new U,Pi=new ms,ol=new ms,Tn=new U,un=class s extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:SS++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oS(t)?Tl:bl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,n){return Gi.makeTranslation(t,e,n),this.applyMatrix4(Gi),this}scale(t,e,n){return Gi.makeScale(t,e,n),this.applyMatrix4(Gi),this}lookAt(t){return Kd.lookAt(t),Kd.updateMatrix(),this.applyMatrix4(Kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ol.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(Pi.min,ol.min),Pi.expandByPoint(Tn),Tn.addVectors(Pi.max,ol.max),Pi.expandByPoint(Tn)):(Pi.expandByPoint(ol.min),Pi.expandByPoint(ol.max))}Pi.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tn.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(t,c),Tn.add(Go)),i=Math.max(i,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let h=new U,d=new U,f=new U,u=new bt,m=new bt,_=new bt,p=new U,g=new U;function y(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),f.sub(h),m.sub(u),_.sub(u);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(F),a[P].add(p),a[R].add(p),a[N].add(p),l[P].add(g),l[R].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let N=w[P],F=N.start,H=N.count;for(let L=F,B=F+H;L<B;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new U,b=new U,E=new U,x=new U;function M(P){E.fromBufferAttribute(i,P),x.copy(E);let R=a[P];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),b.crossVectors(x,R);let F=b.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)f[m++]=c[u++]}return new wn(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lp,this.updateRanges=[],this.version=0,this.uuid=co()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=L0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=L0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function L0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=co()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ai=new U,wl=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?tf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):U_(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):O_(t,this.data.array)}},Qd=new U,MS=new U,bS=new jt,ns=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Qd.subVectors(n,e).cross(MS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Qd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bS.getNormalMatrix(t),i=this.coplanarPoint(Qd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},TS=0,gs=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=co(),this.name="",this.type="Material",this.blending=pa,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vp,this.blendDst=yp,this.blendEquation=ro,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ph,this.stencilZFail=Ph,this.stencilZPass=Ph,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ns().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ra=class extends gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wo,al=new U,Xo=new U,qo=new U,Yo=new bt,ll=new bt,z_=new Ce,hh=new U,cl=new U,uh=new U,D0=new bt,jd=new bt,N0=new bt,El=class extends en{constructor(t=new ra){if(super(),this.isSprite=!0,this.type="Sprite",Wo===void 0){Wo=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gh(e,5);Wo.setIndex([0,1,2,0,2,3]),Wo.setAttribute("position",new wl(n,3,0,!1)),Wo.setAttribute("uv",new wl(n,2,3,!1))}this.geometry=Wo,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),z_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-qo.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;fh(hh.set(-.5,-.5,0),qo,o,Xo,i,r),fh(cl.set(.5,-.5,0),qo,o,Xo,i,r),fh(uh.set(.5,.5,0),qo,o,Xo,i,r),D0.set(0,0),jd.set(1,0),N0.set(1,1);let a=t.ray.intersectTriangle(hh,cl,uh,!1,al);if(a===null&&(fh(cl.set(-.5,.5,0),qo,o,Xo,i,r),jd.set(0,1),a=t.ray.intersectTriangle(hh,uh,cl,!1,al),a===null))return;let l=t.ray.origin.distanceTo(al);l<t.near||l>t.far||e.push({distance:l,point:al.clone(),uv:Hs.getInterpolation(al,hh,cl,uh,D0,jd,N0,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function fh(s,t,e,n,i,r){Yo.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ll.x=r*Yo.x-i*Yo.y,ll.y=i*Yo.x+r*Yo.y):ll.copy(Yo),s.copy(t),s.x+=ll.x,s.y+=ll.y,s.applyMatrix4(z_)}var ks=new U,tp=new U,dh=new U,ph=new U,Al=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,e),ks.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){tp.copy(t).add(e).multiplyScalar(.5),dh.copy(e).sub(t).normalize(),ph.copy(this.origin).sub(tp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(dh),a=ph.dot(this.direction),l=-ph.dot(dh),c=ph.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(tp).addScaledVector(dh,f),u}intersectSphere(t,e){if(t.radius<0)return null;ks.subVectors(t.center,this.origin);let n=ks.dot(this.direction),i=ks.dot(ks)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,w=n.z-o.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),x,M,P,R,N,F,H,L,B,V,O,K;if(v>=b&&v>=E?(P=l,F=d,B=m,K=g,l>=0?(x=c,M=h,R=f,N=u,H=_,L=p,V=y,O=w):(x=h,M=c,R=u,N=f,H=p,L=_,V=w,O=y)):b>=E?(P=c,F=f,B=_,K=y,c>=0?(x=h,M=l,R=u,N=d,H=p,L=m,V=w,O=g):(x=l,M=h,R=d,N=u,H=m,L=p,V=g,O=w)):(P=h,F=u,B=p,K=w,h>=0?(x=l,M=c,R=d,N=f,H=m,L=_,V=g,O=y):(x=c,M=l,R=f,N=d,H=_,L=m,V=y,O=g)),P===0)return null;let q=x/P,I=M/P,it=1/P,wt=R-q*F,kt=N-I*F,Z=H-q*B,ct=L-I*B,Tt=V-q*K,Rt=O-I*K,dt=Tt*ct-Rt*Z,Lt=wt*Rt-kt*Tt,Me=Z*kt-ct*wt;if(i){if(dt<0||Lt<0||Me<0)return null}else if((dt<0||Lt<0||Me<0)&&(dt>0||Lt>0||Me>0))return null;let It=dt+Lt+Me;if(It===0)return null;let qt=it*(dt*F+Lt*B+Me*K);return(It>0?qt<0:qt>0)?null:this.at(qt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=Sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},F0=new Ce,Kr=new Al,mh=new Xs,U0=new U,gh=new U,_h=new U,xh=new U,ep=new U,vh=new U,O0=new U,yh=new U,ne=class extends en{constructor(t=new un,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){vh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ep.fromBufferAttribute(d,t),o?vh.addScaledVector(ep,h):vh.addScaledVector(ep.sub(e),h))}e.add(vh)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mh.copy(n.boundingSphere),mh.applyMatrix4(r),Kr.copy(t.ray).recast(t.near),!(mh.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(mh,U0)===null||Kr.origin.distanceToSquared(U0)>(t.far-t.near)**2))&&(F0.copy(r).invert(),Kr.copy(t.ray).applyMatrix4(F0),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,b=w;v<b;v+=3){let E=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);i=Sh(this,g,t,n,c,h,d,E,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let y=a.getX(p),w=a.getX(p+1),v=a.getX(p+2);i=Sh(this,o,t,n,c,h,d,y,w,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,b=w;v<b;v+=3){let E=v,x=v+1,M=v+2;i=Sh(this,g,t,n,c,h,d,E,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let y=p,w=p+1,v=p+2;i=Sh(this,o,t,n,c,h,d,y,w,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function wS(s,t,e,n,i,r,o,a){let l;if(t.side===hi?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===_s,a),l===null)return null;yh.copy(a),yh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yh);return c<e.near||c>e.far?null:{distance:c,point:yh.clone(),object:s}}function Sh(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,gh),s.getVertexPosition(l,_h),s.getVertexPosition(c,xh);let h=wS(s,t,e,n,gh,_h,xh,O0);if(h){let d=new U;Hs.getBarycoord(O0,gh,_h,xh,d),i&&(h.uv=Hs.getInterpolatedAttribute(i,a,l,c,d,new bt)),r&&(h.uv1=Hs.getInterpolatedAttribute(r,a,l,c,d,new bt)),o&&(h.normal=Hs.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Hs.getNormal(gh,_h,xh,f.normal),h.face=f,h.barycoord=d}return h}var Rl=class extends ci{constructor(t=null,e=1,n=1,i,r,o,a,l,c=En,h=En,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cl=class extends wn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zo=new Ce,B0=new Ce,Mh=[],z0=new ms,ES=new Ce,hl=new ne,ul=new Xs,to=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ES)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zo),z0.copy(t.boundingBox).applyMatrix4(Zo),this.boundingBox.union(z0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zo),ul.copy(t.boundingSphere).applyMatrix4(Zo),this.boundingSphere.union(ul)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(hl.geometry=this.geometry,hl.material=this.material,hl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),t.ray.intersectsSphere(ul)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zo),B0.multiplyMatrices(n,Zo),hl.matrixWorld=B0,hl.raycast(t,Mh);for(let o=0,a=Mh.length;o<a;o++){let l=Mh[o];l.instanceId=r,l.object=this,e.push(l)}Mh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rl(new Float32Array(i*this.count),i,this.count,vu,$i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qr=new Xs,AS=new bt(.5,.5),bh=new U,yr=class{constructor(t=new ns,e=new ns,n=new ns,i=new ns,r=new ns,o=new ns){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],w=r[13],v=r[14],b=r[15];if(i[0].setComponents(c-o,u-h,g-m,b-y).normalize(),i[1].setComponents(c+o,u+h,g+m,b+y).normalize(),i[2].setComponents(c+a,u+d,g+_,b+w).normalize(),i[3].setComponents(c-a,u-d,g-_,b-w).normalize(),n)i[4].setComponents(l,f,p,v).normalize(),i[5].setComponents(c-l,u-f,g-p,b-v).normalize();else if(i[4].setComponents(c-l,u-f,g-p,b-v).normalize(),e===Wi)i[5].setComponents(c+l,u+f,g+p,b+v).normalize();else if(e===ta)i[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(t){Qr.center.set(0,0,0);let e=AS.distanceTo(t.center);return Qr.radius=.7071067811865476+e,Qr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(bh.x=i.normal.x>0?t.max.x:t.min.x,bh.y=i.normal.y>0?t.max.y:t.min.y,bh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},k0=new Ce,Wh=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];k0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new yr),n[i].setFromProjectionMatrix(k0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new yr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Xh=class extends gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},H0=new Ce,hp=new Al,Th=new Xs,wh=new U,oa=class extends en{constructor(t=new un,e=new Xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Th.copy(n.boundingSphere),Th.applyMatrix4(i),Th.radius+=r,t.ray.intersectsSphere(Th)===!1)return;H0.copy(i).invert(),hp.copy(t.ray).applyMatrix4(H0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){let p=c.getX(m);wh.fromBufferAttribute(d,p),V0(wh,p,l,i,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,_=u;m<_;m++)wh.fromBufferAttribute(d,m),V0(wh,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function V0(s,t,e,n,i,r,o){let a=hp.distanceSqToPoint(s);if(a<e){let l=new U;hp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pl=class extends ci{constructor(t=[],e=ao,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Il=class extends ci{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends ci{constructor(t,e,n=is,i,r,o,a=En,l=En,c,h=Gs,d=1){if(h!==Gs&&h!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ll=class extends qs{constructor(t,e=is,n=ao,i,r,o=En,a=En,l,c=Gs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dl=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class s extends un{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function m(_,p,g,y,w,v,b,E,x,M,P){let R=v/x,N=b/M,F=v/2,H=b/2,L=E/2,B=x+1,V=M+1,O=0,K=0,q=new U;for(let I=0;I<V;I++){let it=I*N-H;for(let wt=0;wt<B;wt++){let kt=wt*R-F;q[_]=kt*y,q[p]=it*w,q[g]=L,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),d.push(wt/x),d.push(1-I/M),O+=1}}for(let I=0;I<M;I++)for(let it=0;it<x;it++){let wt=f+it+B*I,kt=f+it+B*(I+1),Z=f+(it+1)+B*(I+1),ct=f+(it+1)+B*I;l.push(wt,kt,ct),l.push(kt,Z,ct),K+=6}a.addGroup(u,K,P),u+=K,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Nl=class s extends un{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},eo=class s extends un{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,_=[],p=n/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(u,2));function y(){let v=new U,b=new U,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let P=[],R=M/r,N=R*(e-t)+t;for(let F=0;F<=i;F++){let H=F/i,L=H*l+a,B=Math.sin(L),V=Math.cos(L);b.x=N*B,b.y=-R*n+p,b.z=N*V,d.push(b.x,b.y,b.z),v.set(B,x,V).normalize(),f.push(v.x,v.y,v.z),u.push(H,1-R),P.push(m++)}_.push(P)}for(let M=0;M<i;M++)for(let P=0;P<r;P++){let R=_[P][M],N=_[P+1][M],F=_[P+1][M+1],H=_[P][M+1];(t>0||P!==0)&&(h.push(R,N,H),E+=3),(e>0||P!==r-1)&&(h.push(N,F,H),E+=3)}c.addGroup(g,E,0),g+=E}function w(v){let b=m,E=new bt,x=new U,M=0,P=v===!0?t:e,R=v===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*R,0),f.push(0,R,0),u.push(.5,.5),m++;let N=m;for(let F=0;F<=i;F++){let L=F/i*l+a,B=Math.cos(L),V=Math.sin(L);x.x=P*V,x.y=p*R,x.z=P*B,d.push(x.x,x.y,x.z),f.push(0,R,0),E.x=B*.5+.5,E.y=V*.5*R+.5,u.push(E.x,E.y),m++}for(let F=0;F<i;F++){let H=b+F,L=N+F;v===!0?h.push(L,L+1,H):h.push(L+1,L,H),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new bt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],o=[],a=new U,l=new Ce;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ce(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fl=class extends Yi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qh=class extends Fl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Np(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var G0=new U,W0=new U,np=new Np,ip=new Np,sp=new Np,no=class extends Yi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(W0.subVectors(i[0],i[1]).add(i[0]),c=W0);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(G0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=G0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),np.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,_,p),ip.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,_,p),sp.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(np.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ip.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),sp.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(np.calc(l),ip.calc(l),sp.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function X0(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function RS(s,t){let e=1-s;return e*e*t}function CS(s,t){return 2*(1-s)*s*t}function PS(s,t){return s*s*t}function fl(s,t,e,n){return RS(s,t)+CS(s,e)+PS(s,n)}function IS(s,t){let e=1-s;return e*e*e*t}function LS(s,t){let e=1-s;return 3*e*e*s*t}function DS(s,t){return 3*(1-s)*s*s*t}function NS(s,t){return s*s*s*t}function dl(s,t,e,n,i){return IS(s,t)+LS(s,e)+DS(s,n)+NS(s,i)}var Yh=class extends Yi{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dl(t,i.x,r.x,o.x,a.x),dl(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zh=class extends Yi{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dl(t,i.x,r.x,o.x,a.x),dl(t,i.y,r.y,o.y,a.y),dl(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends Yi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends Yi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kh=class extends Yi{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(fl(t,i.x,r.x,o.x),fl(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Yi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(fl(t,i.x,r.x,o.x),fl(t,i.y,r.y,o.y),fl(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qh=class extends Yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(X0(a,l.x,c.x,h.x,d.x),X0(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new bt().fromArray(i))}return this}},FS=Object.freeze({__proto__:null,ArcCurve:qh,CatmullRomCurve3:no,CubicBezierCurve:Yh,CubicBezierCurve3:Zh,EllipseCurve:Fl,LineCurve:$h,LineCurve3:Jh,QuadraticBezierCurve:Kh,QuadraticBezierCurve3:Ul,SplineCurve:Qh});var aa=class s extends un{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ce(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new U,f=new bt,u=new U,m=new U,_=new U,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-p,u.z=g*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let y=0;y<=e;y++){let w=n+y*h*i,v=Math.sin(w),b=Math.cos(w);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*v,d.y=t[E].y,d.z=t[E].x*b,o.push(d.x,d.y,d.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);let x=l[3*E+0]*v,M=l[3*E+1],P=l[3*E+0]*b;c.push(x,M,P)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let v=w+y*t.length,b=v,E=v+t.length,x=v+t.length+1,M=v+1;r.push(b,E,M),r.push(x,M,E)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class s extends un{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let w=0;w<c;w++){let v=w*d-r;m.push(v,-y,0),_.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,v=y+c*(g+1),b=y+1+c*(g+1),E=y+1+c*g;u.push(w,v,E),u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var la=class s extends un{constructor(t=new Ul(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new bt,h=new U,d=[],f=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(u,2));function _(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),y(),g()}function p(w){h=t.getPointAt(w/e,h);let v=o.normals[w],b=o.binormals[w];for(let E=0;E<=i;E++){let x=E/i*Math.PI*2,M=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+M*b.x,l.y=P*v.y+M*b.y,l.z=P*v.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let v=1;v<=i;v++){let b=(i+1)*(w-1)+(v-1),E=(i+1)*w+(v-1),x=(i+1)*w+v,M=(i+1)*(w-1)+v;m.push(b,E,M),m.push(E,x,M)}}function y(){for(let w=0;w<=e;w++)for(let v=0;v<=i;v++)c.x=w/e,c.y=v/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new FS[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ho(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(q0(i))i.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(q0(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Jn(s){let t={};for(let e=0;e<s.length;e++){let n=ho(s[e]);for(let i in n)t[i]=n[i]}return t}function q0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function US(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Ks={clone:ho,merge:Jn},OS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OS,this.fragmentShader=BS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=US(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vi=class extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends vi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){jr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var jh=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tu=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $o(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Eh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Sr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eu=class extends Sr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ap,endingEnd:ap}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case lp:r=t,a=2*e-n;break;case cp:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lp:o=t,l=2*n-e;break;case cp:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,w=(-1-u)*p+(1.5+u)*_+.5*m,v=u*p-u*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[c+b]+w*o[l+b]+v*o[d+b];return r}},nu=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},iu=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},su=class extends Sr{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(i-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let f=a*2,u=t-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=u*f+m*2,y=d[g],w=d[g+1],v=t*f+m*2,b=h[v],E=h[v+1],x=kS(n,e,y,b,i);r[m]=k_(x,_,w,E,p)}return r}};function k_(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function zS(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function kS(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=k_(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=zS(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Li=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(e,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Eh(t.settings)&&(n.settings={inTangents:$o(t.settings.inTangents,Array),outTangents:$o(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new su(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pl:e=this.InterpolantFactoryMethodDiscrete;break;case zh:e=this.InterpolantFactoryMethodLinear;break;case Ch:e=this.InterpolantFactoryMethodSmooth;break;case op:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return zh;case this.InterpolantFactoryMethodSmooth:return Ch;case this.InterpolantFactoryMethodBezier:return op}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Eh(this.settings)&&(Y0(this.settings.inTangents,t),Y0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Eh(this.settings)&&(Z0(this.settings.inTangents,t),Z0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&aS(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ch,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[f+m]||_!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Eh(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Y0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Z0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=zh;var Mr=class extends Li{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=pl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}};ru.prototype.ValueTypeName="color";var ou=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}};ou.prototype.ValueTypeName="number";var au=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ol=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}};Ol.prototype.ValueTypeName="quaternion";Ol.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Li{constructor(t,e,n){super(t,e,n)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=pl;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}};lu.prototype.ValueTypeName="vector";var cu=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},H_=new cu,hu=class{constructor(t){this.manager=t!==void 0?t:H_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var rp=new Ce,$0=new U,J0=new U,ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$0.setFromMatrixPosition(t.matrixWorld),e.position.copy($0),J0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(J0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){rp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ta||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ah=new U,Rh=new Ii,fs=new U,Bl=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ah,Rh,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ah,Rh,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ah,Rh,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ah,Rh,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xr=new U,K0=new bt,Q0=new bt,Dn=class extends Bl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Nd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xr.x,xr.y).multiplyScalar(-t/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-t/xr.z)}getViewSize(t,e){return this.getViewBounds(t,K0,Q0),e.subVectors(Q0,K0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nd*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},up=class extends ua{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vl*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},zl=class extends io{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new up}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},fp=class extends ua{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},kl=class extends io{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},so=class extends Bl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dp=class extends ua{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hl=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new dp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Vl=class extends io{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Jo=-90,Ko=1,fa=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(Jo,Ko,t,e);i.layers=this.layers,this.add(i);let r=new Dn(Jo,Ko,t,e);r.layers=this.layers,this.add(r);let o=new Dn(Jo,Ko,t,e);o.layers=this.layers,this.add(o);let a=new Dn(Jo,Ko,t,e);a.layers=this.layers,this.add(a);let l=new Dn(Jo,Ko,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Jo,Ko,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},uu=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Gl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=HS.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function HS(){this._document.hidden===!1&&this.reset()}var Up="\\[\\]\\.:\\/",VS=new RegExp("["+Up+"]","g"),Op="[^"+Up+"]",GS="[^"+Up.replace("\\.","")+"]",WS=/((?:WC+[\/:])*)/.source.replace("WC",Op),XS=/(WCOD+)?/.source.replace("WCOD",GS),qS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Op),YS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Op),ZS=new RegExp("^"+WS+XS+qS+YS+"$"),$S=["material","materials","bones","map"],pp=class{constructor(t,e,n){let i=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(VS,"")}static parseTrackName(t){let e=ZS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);$S.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=pp;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YE=new Float32Array(1);var Gp=class Gp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Gp.prototype.isMatrix2=!0;var mp=Gp;function Bp(s,t,e,n){let i=JS(n);switch(e){case Ap:return s*t;case vu:return s*t/i.components*i.byteLength;case yu:return s*t/i.components*i.byteLength;case Tr:return s*t*2/i.components*i.byteLength;case Su:return s*t*2/i.components*i.byteLength;case Rp:return s*t*3/i.components*i.byteLength;case ss:return s*t*4/i.components*i.byteLength;case Mu:return s*t*4/i.components*i.byteLength;case Ql:case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case tc:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tu:case Eu:return Math.max(s,16)*Math.max(t,8)/4;case bu:case wu:return Math.max(s,8)*Math.max(t,8)/2;case Au:case Ru:case Pu:case Iu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cu:case nc:case Lu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Du:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bu:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zu:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ku:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Hu:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gu:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wu:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qu:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yu:case Zu:case $u:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ju:case Ku:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ic:case Qu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function JS(s){switch(s){case yi:case bp:return{byteLength:1,components:1};case ga:case Tp:case Fn:return{byteLength:2,components:1};case _u:case xu:return{byteLength:2,components:4};case is:case gu:case $i:return{byteLength:4,components:1};case wp:case Ep:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cx(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function QS(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let _=d[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var jS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tM=`#ifdef USE_ALPHAHASH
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
#endif`,eM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rM=`#ifdef USE_AOMAP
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
#endif`,oM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aM=`#ifdef USE_BATCHING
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
#endif`,lM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fM=`#ifdef USE_IRIDESCENCE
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
#endif`,dM=`#ifdef USE_BUMPMAP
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,SM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,MM=`#define PI 3.141592653589793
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
} // validated`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,TM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RM="gl_FragColor = linearToOutputTexel( gl_FragColor );",CM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PM=`#ifdef USE_ENVMAP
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
#endif`,IM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NM=`#ifdef USE_ENVMAP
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
#endif`,FM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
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
}`,kM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WM=`#ifdef USE_ENVMAP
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
#endif`,XM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$M=`PhysicalMaterial material;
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
#endif`,JM=`uniform sampler2D dfgLUT;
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
}`,KM=`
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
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
#endif`,jM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lb=`#if defined( USE_POINTS_UV )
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
#endif`,cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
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
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`#ifdef USE_MORPHTARGETS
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
#endif`,mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_b=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,Mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ab=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Db=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ob=`float getShadowMask() {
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
}`,Bb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,kb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hb=`#ifdef USE_SKINNING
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
#endif`,Vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qb=`#ifdef USE_TRANSMISSION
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
#endif`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jb=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform float backgroundBlurriness;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,w1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:jS,alphahash_pars_fragment:tM,alphamap_fragment:eM,alphamap_pars_fragment:nM,alphatest_fragment:iM,alphatest_pars_fragment:sM,aomap_fragment:rM,aomap_pars_fragment:oM,batching_pars_vertex:aM,batching_vertex:lM,begin_vertex:cM,beginnormal_vertex:hM,bsdfs:uM,iridescence_fragment:fM,bumpmap_pars_fragment:dM,clipping_planes_fragment:pM,clipping_planes_pars_fragment:mM,clipping_planes_pars_vertex:gM,clipping_planes_vertex:_M,color_fragment:xM,color_pars_fragment:vM,color_pars_vertex:yM,color_vertex:SM,common:MM,defaultnormal_vertex:bM,displacementmap_pars_vertex:TM,displacementmap_vertex:wM,emissivemap_fragment:EM,emissivemap_pars_fragment:AM,colorspace_fragment:RM,colorspace_pars_fragment:CM,envmap_fragment:PM,envmap_common_pars_fragment:IM,envmap_pars_fragment:LM,envmap_pars_vertex:DM,envmap_physical_pars_fragment:WM,envmap_vertex:NM,fog_vertex:FM,fog_pars_vertex:UM,fog_fragment:OM,fog_pars_fragment:BM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:kM,lights_lambert_fragment:HM,lights_lambert_pars_fragment:VM,lights_pars_begin:GM,lights_toon_fragment:XM,lights_toon_pars_fragment:qM,lights_phong_fragment:YM,lights_phong_pars_fragment:ZM,lights_physical_fragment:$M,lights_physical_pars_fragment:JM,lights_fragment_begin:KM,lights_fragment_maps:QM,lights_fragment_end:jM,lightprobes_pars_fragment:tb,logdepthbuf_fragment:eb,logdepthbuf_pars_fragment:nb,logdepthbuf_pars_vertex:ib,logdepthbuf_vertex:sb,map_fragment:rb,map_pars_fragment:ob,map_particle_fragment:ab,map_particle_pars_fragment:lb,metalnessmap_fragment:cb,metalnessmap_pars_fragment:hb,morphinstance_vertex:ub,morphcolor_vertex:fb,morphnormal_vertex:db,morphtarget_pars_vertex:pb,morphtarget_vertex:mb,normal_fragment_begin:gb,normal_fragment_maps:_b,normal_pars_fragment:xb,normal_pars_vertex:vb,normal_vertex:yb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:Mb,clearcoat_normal_fragment_maps:bb,clearcoat_pars_fragment:Tb,iridescence_pars_fragment:wb,opaque_fragment:Eb,packing:Ab,premultiplied_alpha_fragment:Rb,project_vertex:Cb,dithering_fragment:Pb,dithering_pars_fragment:Ib,roughnessmap_fragment:Lb,roughnessmap_pars_fragment:Db,shadowmap_pars_fragment:Nb,shadowmap_pars_vertex:Fb,shadowmap_vertex:Ub,shadowmask_pars_fragment:Ob,skinbase_vertex:Bb,skinning_pars_vertex:zb,skinning_vertex:kb,skinnormal_vertex:Hb,specularmap_fragment:Vb,specularmap_pars_fragment:Gb,tonemapping_fragment:Wb,tonemapping_pars_fragment:Xb,transmission_fragment:qb,transmission_pars_fragment:Yb,uv_pars_fragment:Zb,uv_pars_vertex:$b,uv_vertex:Jb,worldpos_vertex:Kb,background_vert:Qb,background_frag:jb,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:o1,distance_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:_1,meshnormal_vert:x1,meshnormal_frag:v1,meshphong_vert:y1,meshphong_frag:S1,meshphysical_vert:M1,meshphysical_frag:b1,meshtoon_vert:T1,meshtoon_frag:w1,points_vert:E1,points_frag:A1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},Pt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ys={basic:{uniforms:Jn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Jn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Jn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Jn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Jn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Jn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Jn([Pt.points,Pt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Jn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Jn([Pt.common,Pt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Jn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Jn([Pt.sprite,Pt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Jn([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Jn([Pt.lights,Pt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ys.physical={uniforms:Jn([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var ef={r:0,b:0,g:0},L1=new Ce,hx=new jt;hx.set(-1,0,0,0,1,0,0,0,1);function D1(s,t,e,n,i,r){let o=new Gt(0),a=i===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=t.get(w,v)}return w}function m(y){let w=!1,v=u(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),w=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,w){let v=u(w);v&&v.isCubeTexture?(c===void 0&&(c=new ne(new qi(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ho(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hx),c.material.toneMapped=ue.getTransfer(v.colorSpace)!==be,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ne(new xi(2,2),new an({name:"BackgroundMaterial",uniforms:ho(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ue.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(ef,Fp(s)),e.buffers.color.setClear(ef.r,ef.g,ef.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:_,dispose:g}}function N1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(N,F,H,L,B){let V=!1,O=d(N,L,H,F);r!==O&&(r=O,c(r.object)),V=u(N,L,H,B),V&&m(N,L,H,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(N,F,H,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function d(N,F,H,L){let B=L.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let O=N.isInstancedMesh===!0?N.id:0,K=V[O];K===void 0&&(K={},V[O]=K);let q=K[H.id];q===void 0&&(q={},K[H.id]=q);let I=q[B];return I===void 0&&(I=f(l()),q[B]=I),I}function f(N){let F=[],H=[],L=[];for(let B=0;B<e;B++)F[B]=0,H[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:L,object:N,attributes:{},index:null}}function u(N,F,H,L){let B=r.attributes,V=F.attributes,O=0,K=H.getAttributes();for(let q in K)if(K[q].location>=0){let it=B[q],wt=V[q];if(wt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),it===void 0||it.attribute!==wt||wt&&it.data!==wt.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(N,F,H,L){let B={},V=F.attributes,O=0,K=H.getAttributes();for(let q in K)if(K[q].location>=0){let it=V[q];it===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let wt={};wt.attribute=it,it&&it.data&&(wt.data=it.data),B[q]=wt,O++}r.attributes=B,r.attributesNum=O,r.index=L}function _(){let N=r.newAttributes;for(let F=0,H=N.length;F<H;F++)N[F]=0}function p(N){g(N,0)}function g(N,F){let H=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;H[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),B[N]!==F&&(s.vertexAttribDivisor(N,F),B[N]=F)}function y(){let N=r.newAttributes,F=r.enabledAttributes;for(let H=0,L=F.length;H<L;H++)F[H]!==N[H]&&(s.disableVertexAttribArray(H),F[H]=0)}function w(N,F,H,L,B,V,O){O===!0?s.vertexAttribIPointer(N,F,H,B,V):s.vertexAttribPointer(N,F,H,L,B,V)}function v(N,F,H,L){_();let B=L.attributes,V=H.getAttributes(),O=F.defaultAttributeValues;for(let K in V){let q=V[K];if(q.location>=0){let I=B[K];if(I===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(I=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(I=N.instanceColor)),I!==void 0){let it=I.normalized,wt=I.itemSize,kt=t.get(I);if(kt===void 0)continue;let Z=kt.buffer,ct=kt.type,Tt=kt.bytesPerElement,Rt=ct===s.INT||ct===s.UNSIGNED_INT||I.gpuType===gu;if(I.isInterleavedBufferAttribute){let dt=I.data,Lt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Me=I.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let It=0;It<q.locationSize;It++)g(q.location+It,dt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let It=0;It<q.locationSize;It++)p(q.location+It);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let It=0;It<q.locationSize;It++)w(q.location+It,wt/q.locationSize,ct,it,Lt*Tt,(Me+wt/q.locationSize*It)*Tt,Rt)}else{if(I.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)g(q.location+dt,I.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let dt=0;dt<q.locationSize;dt++)p(q.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let dt=0;dt<q.locationSize;dt++)w(q.location+dt,wt/q.locationSize,ct,it,wt*Tt,wt/q.locationSize*dt*Tt,Rt)}}else if(O!==void 0){let it=O[K];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(q.location,it);break;case 3:s.vertexAttrib3fv(q.location,it);break;case 4:s.vertexAttrib4fv(q.location,it);break;default:s.vertexAttrib1fv(q.location,it)}}}}y()}function b(){P();for(let N in n){let F=n[N];for(let H in F){let L=F[H];for(let B in L){let V=L[B];for(let O in V)h(V[O].object),delete V[O];delete L[B]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let H in F){let L=F[H];for(let B in L){let V=L[B];for(let O in V)h(V[O].object),delete V[O];delete L[B]}}delete n[N.id]}function x(N){for(let F in n){let H=n[F];for(let L in H){let B=H[L];if(B[N.id]===void 0)continue;let V=B[N.id];for(let O in V)h(V[O].object),delete V[O];delete B[N.id]}}}function M(N){for(let F in n){let H=n[F],L=N.isInstancedMesh===!0?N.id:0,B=H[L];if(B!==void 0){for(let V in B){let O=B[V];for(let K in O)h(O[K].object),delete O[K];delete B[V]}delete H[L],Object.keys(H).length===0&&delete n[F]}}}function P(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function F1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function U1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==ss&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yi&&x!==$i&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:b,samples:E}}function O1(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ns,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,v=g.clippingState||null;l.value=v,v=h(m,f,w,u);for(let b=0;b!==w;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=u+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,v=u;w!==_;++w,v+=4)o.copy(d[w]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var oc=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Pl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qi(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hi,blending:Ys});r.uniforms.tEquirect.value=e;let o=new ne(i,r),a=e.minFilter;return e.minFilter===Zs&&(e.minFilter=li),new fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},V_=256,B1=3,z1=20,ux=256,fx=16,k1=3,H1=new U,V1=new Gt,xa=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fa(1,10,null),this._boxMesh=new ne(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=H1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(V1));let p=new fa(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(V_,F_(t))}_fromTexture(t,e){t.mapping===ao||t.mapping===ma?this._setSize(t.image.length===0?V_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=G_(t,!1,!1),n=Math.log2(t)-B1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=G_(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ao||t.mapping===ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=X_()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=W_()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G1(),this._integrationMaterial=W1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fx);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-k1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ux*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function G_(s,t,e){return new oc(s,{minFilter:Zs,generateMipmaps:t,type:Fn,colorSpace:ml,depthBuffer:e})}function ac(s,t,e){return new an({name:s,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:hi,blending:Ys,depthTest:!1,depthWrite:!1})}function G1(){return ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ux}u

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
	`)}function W1(){return ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fx}},`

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
	`)}function X1(){return ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function W_(){return ac("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function X_(){return ac("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===du||u===pu)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new oc(m.height);return _.fromEquirectangularTexture(s,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===du||u===pu,_=u===ao||u===ma;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new xa(s)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new xa(s)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===du?f.mapping=ao:u===pu&&(f.mapping=ma),f}function l(f){let u=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Y1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&jr("WebGLRenderer: "+n+" extension not supported."),i}}}function Z1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?Tl:bl,v=new w(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,P=0;M<y;M+=3){let R=x[M+0],N=x[M+1],F=x[M+2];b[P++]=R,b[P++]=N,b[P++]=N,b[P++]=F,b[P++]=F,b[P++]=R}}else{g=p.version;for(let x=0,M=0;x<y;x+=3){let P=x+0,R=x+1,N=x+2;b[M++]=P,b[M++]=R,b[M++]=R,b[M++]=N,b[M++]=N,b[M++]=P}}v.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,v)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in i){let _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function $1(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let _=0;for(let p=0;p<u;p++)_+=f[p];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function K1(s,t,e){let n=new WeakMap,i=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*d),x=new yl(E,v,b,d);x.type=$i,x.needsUpdate=!0;let M=w*4;for(let R=0;R<d;R++){let N=p[R],F=g[R],H=y[R],L=v*b*4*R;for(let B=0;B<N.count;B++){let V=B*M;u===!0&&(i.fromBufferAttribute(N,B),E[L+V+0]=i.x,E[L+V+1]=i.y,E[L+V+2]=i.z,E[L+V+3]=0),m===!0&&(i.fromBufferAttribute(F,B),E[L+V+4]=i.x,E[L+V+5]=i.y,E[L+V+6]=i.z,E[L+V+7]=0),_===!0&&(i.fromBufferAttribute(H,B),E[L+V+8]=i.x,E[L+V+9]=i.y,E[L+V+10]=i.z,E[L+V+11]=H.itemSize===4?i.w:1)}}f={count:d,texture:x,size:new bt(v,b)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Q1(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var j1={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function tT(s,t,e,n,i,r){let o=new xn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let d=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ne(h,d),u=new so(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,w=[],v=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){w=b,v=w.length>0&&w[0].isRenderPass===!0;let E=o.width,x=o.height;w.length>0&&a===null&&(a=new xn(E,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(E,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&w.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new qs(E,x),r===!0&&(c.format=$s,c.type=lo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<w.length;P++){let R=w[P];R.setSize&&R.setSize(E,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===xs&&w.length===0)return!1;if(y=E,E!==null){let x=E.width,M=E.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=xs,!0},this.hasRenderPass=function(){return v},this.end=function(b,E){b.toneMapping=g,p=!0;let x=o,M=a;for(let P=0;P<w.length;P++){let R=w[P];R.enabled!==!1&&(R.render(b,M,x,E),R.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,d.defines={},ue.getTransfer(m)===be&&(d.defines.SRGB_TRANSFER="");let P=j1[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(f,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var dx=new ci,px=new qs(1,1),mx=new Ll(1),gx=new yl,_x=new Vh,xx=new Pl,q_=[],Y_=[],Z_=new Float32Array(16),$_=new Float32Array(9),J_=new Float32Array(4);function va(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=q_[i];if(r===void 0&&(r=new Float32Array(i),q_[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function vn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function yn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function rf(s,t){let e=Y_[t];e===void 0&&(e=new Int32Array(t),Y_[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function eT(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function nT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2fv(this.addr,t),yn(e,t)}}function iT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;s.uniform3fv(this.addr,t),yn(e,t)}}function sT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4fv(this.addr,t),yn(e,t)}}function rT(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;J_.set(n),s.uniformMatrix2fv(this.addr,!1,J_),yn(e,n)}}function oT(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;$_.set(n),s.uniformMatrix3fv(this.addr,!1,$_),yn(e,n)}}function aT(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;Z_.set(n),s.uniformMatrix4fv(this.addr,!1,Z_),yn(e,n)}}function lT(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function cT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2iv(this.addr,t),yn(e,t)}}function hT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;s.uniform3iv(this.addr,t),yn(e,t)}}function uT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4iv(this.addr,t),yn(e,t)}}function fT(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2uiv(this.addr,t),yn(e,t)}}function pT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;s.uniform3uiv(this.addr,t),yn(e,t)}}function mT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4uiv(this.addr,t),yn(e,t)}}function of(s){return s.version===0&&(s.compareFunction=Ip,s.needsUpdate=!0),s}function gT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=of(px):r=dx,e.setTexture2D(t||r,i)}function _T(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_x,i)}function xT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=of(mx):r=xx,e.setTextureCube(t||r,i)}function vT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gx,i)}function yT(s){switch(s){case 5126:return eT;case 35664:return nT;case 35665:return iT;case 35666:return sT;case 35674:return rT;case 35675:return oT;case 35676:return aT;case 5124:case 35670:return lT;case 35667:case 35671:return cT;case 35668:case 35672:return hT;case 35669:case 35673:return uT;case 5125:return fT;case 36294:return dT;case 36295:return pT;case 36296:return mT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return _T;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return vT}}function ST(s,t){s.uniform1fv(this.addr,t)}function MT(s,t){let e=va(t,this.size,2);s.uniform2fv(this.addr,e)}function bT(s,t){let e=va(t,this.size,3);s.uniform3fv(this.addr,e)}function TT(s,t){let e=va(t,this.size,4);s.uniform4fv(this.addr,e)}function wT(s,t){let e=va(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ET(s,t){let e=va(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function AT(s,t){let e=va(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function RT(s,t){s.uniform1iv(this.addr,t)}function CT(s,t){s.uniform2iv(this.addr,t)}function PT(s,t){s.uniform3iv(this.addr,t)}function IT(s,t){s.uniform4iv(this.addr,t)}function LT(s,t){s.uniform1uiv(this.addr,t)}function DT(s,t){s.uniform2uiv(this.addr,t)}function NT(s,t){s.uniform3uiv(this.addr,t)}function FT(s,t){s.uniform4uiv(this.addr,t)}function UT(s,t,e){let n=this.cache,i=t.length,r=rf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=of(px):o=dx;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function OT(s,t,e){let n=this.cache,i=t.length,r=rf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||_x,r[o])}function BT(s,t,e){let n=this.cache,i=t.length,r=rf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=of(mx):o=xx;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function zT(s,t,e){let n=this.cache,i=t.length,r=rf(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||gx,r[o])}function kT(s){switch(s){case 5126:return ST;case 35664:return MT;case 35665:return bT;case 35666:return TT;case 35674:return wT;case 35675:return ET;case 35676:return AT;case 5124:case 35670:return RT;case 35667:case 35671:return CT;case 35668:case 35672:return PT;case 35669:case 35673:return IT;case 5125:return LT;case 36294:return DT;case 36295:return NT;case 36296:return FT;case 35678:case 36198:case 36298:case 36306:case 35682:return UT;case 35679:case 36299:case 36307:return OT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return zT}}var qp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yT(e.type)}},Yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kT(e.type)}},Zp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Wp=/(\w+)(\])?(\[|\.)?/g;function K_(s,t){s.seq.push(t),s.map[t.id]=t}function HT(s,t,e){let n=s.name,i=n.length;for(Wp.lastIndex=0;;){let r=Wp.exec(n),o=Wp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){K_(e,c===void 0?new qp(a,s,t):new Yp(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Zp(a),K_(e,d)),e=d}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);HT(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Q_(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var VT=37297,GT=0;function WT(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var j_=new jt;function XT(s){ue._getMatrix(j_,ue.workingColorSpace,s);let t=`mat3( ${j_.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case gl:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function tx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+WT(s.getShaderSource(t),a)}else return r}function qT(s,t){let e=XT(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YT={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[oo]:"ACESFilmic",[$l]:"AgX",[Jl]:"Neutral",[Zl]:"Custom"};function ZT(s,t){let e=YT[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nf=new U;function $T(){ue.getLuminanceCoefficients(nf);let s=nf.x.toFixed(4),t=nf.y.toFixed(4),e=nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function KT(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function QT(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function rc(s){return s!==""}function ex(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jT=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(s){return s.replace(jT,tw)}function tw(s,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $p(e)}var ew=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ix(s){return s.replace(ew,nw)}function nw(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sx(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var iw={[Wl]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function sw(s){return iw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rw={[ma]:"ENVMAP_MODE_REFRACTION"};function ow(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":rw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aw={[Sp]:"ENVMAP_BLENDING_MULTIPLY",[y_]:"ENVMAP_BLENDING_MIX",[S_]:"ENVMAP_BLENDING_ADD"};function lw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":aw[s.combine]||"ENVMAP_BLENDING_NONE"}function cw(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ow(e),d=lw(e),f=JT(e),u=KT(r),m=i.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(rc).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(rc).join(`
`),p.length>0&&(p+=`
`)):(_=[sx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),p=[sx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?re.tonemapping_pars_fragment:"",e.toneMapping!==xs?ZT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,qT("linearToOutputTexel",e.outputColorSpace),$T(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rc).join(`
`)),o=$p(o),o=ex(o,e),o=nx(o,e),a=$p(a),a=ex(a,e),a=nx(a,e),o=ix(o),a=ix(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Dp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+o,w=g+p+a,v=Q_(i,i.VERTEX_SHADER,y),b=Q_(i,i.FRAGMENT_SHADER,w);i.attachShader(m,v),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(v)||"",H=i.getShaderInfoLog(b)||"",L=N.trim(),B=F.trim(),V=H.trim(),O=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,v,b);else{let q=tx(i,v,"vertex"),I=tx(i,b,"fragment");Jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+q+`
`+I)}else L!==""?Zt("WebGLProgram: Program Info Log:",L):(B===""||V==="")&&(K=!1);K&&(R.diagnostics={runnable:O,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:p}})}i.deleteShader(v),i.deleteShader(b),x=new _a(i,m),M=QT(i,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,VT)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=GT++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var hw=0,Jp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kp(t),e.set(t,n)),n}},Kp=class{constructor(t){this.id=hw++,this.code=t,this.usedTimes=0}};function uw(s){return s===Tr||s===nc||s===ic}function fw(s,t,e,n,i,r){let o=new Sl,a=new Jp,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,R,N,F){let H=R.fog,L=N.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||B,V),K=f[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let I=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=I!==void 0?I.length:0,wt=0;L.morphAttributes.position!==void 0&&(wt=1),L.morphAttributes.normal!==void 0&&(wt=2),L.morphAttributes.color!==void 0&&(wt=3);let kt,Z,ct,Tt;if(K){let nt=ys[K];kt=nt.vertexShader,Z=nt.fragmentShader}else{kt=x.vertexShader,Z=x.fragmentShader;let nt=a.getVertexShaderStage(x),Et=a.getFragmentShaderStage(x);a.update(x,nt,Et),ct=nt.id,Tt=Et.id}let Rt=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,It=!!x.map,qt=!!x.matcap,Ut=!!O,Vt=Ut&&O.isPMREMTexture===!0,me=!!x.aoMap,de=!!x.lightMap,$=!!x.bumpMap&&x.wireframe===!1,ee=!!x.normalMap,Je=!!x.displacementMap,ve=!!x.emissiveMap,te=!!x.metalnessMap,Ge=!!x.roughnessMap,ze=x.anisotropy>0,z=x.clearcoat>0,pe=x.diffuseRoughness>0,he=x.dispersion>0,Yt=x.retroreflectivity>0,_t=x.iridescence>0,_e=x.sheen>0,Ht=x.transmission>0,Xt=ze&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,G=z&&!!x.clearcoatRoughnessMap,ot=pe&&!!x.diffuseRoughnessMap,rt=_t&&!!x.iridescenceMap,ht=_t&&!!x.iridescenceThicknessMap,xt=_e&&!!x.sheenColorMap,Y=_e&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ut=!!x.specularColorMap,D=!!x.specularIntensityMap,j=Ht&&!!x.transmissionMap,J=Ht&&!!x.thicknessMap,vt=!!x.gradientMap,at=!!x.alphaMap,pt=x.alphaTest>0,lt=!!x.alphaHash,yt=!!x.extensions,st=xs;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(st=s.toneMapping);let et=Vt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,gt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:qt,envMap:Ut,envMapMode:Ut&&O.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?et.length-1:null,envMapSize:Vt?et[0].width:null,aoMap:me,lightMap:de,bumpMap:$,normalMap:ee,displacementMap:Je,emissiveMap:ve,normalMapObjectSpace:ee&&x.normalMapType===T_,normalMapTangentSpace:ee&&x.normalMapType===ju,packedNormalMap:ee&&x.normalMapType===ju&&uw(x.normalMap.format),metalnessMap:te,roughnessMap:Ge,anisotropy:ze,anisotropyMap:Xt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:pe,diffuseRoughnessMap:ot,dispersion:he,retroreflection:Yt,iridescence:_t,iridescenceMap:rt,iridescenceThicknessMap:ht,sheen:_e,sheenColorMap:xt,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:ut,specularIntensityMap:D,transmission:Ht,transmissionMap:j,thicknessMap:J,gradientMap:vt,opaque:x.transparent===!1&&x.blending===pa&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:pt,alphaHash:lt,combine:x.combine,mapUv:It&&u(x.map.channel),aoMapUv:me&&u(x.aoMap.channel),lightMapUv:de&&u(x.lightMap.channel),bumpMapUv:$&&u(x.bumpMap.channel),normalMapUv:ee&&u(x.normalMap.channel),displacementMapUv:Je&&u(x.displacementMap.channel),emissiveMapUv:ve&&u(x.emissiveMap.channel),metalnessMapUv:te&&u(x.metalnessMap.channel),roughnessMapUv:Ge&&u(x.roughnessMap.channel),anisotropyMapUv:Xt&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(x.sheenRoughnessMap.channel),specularMapUv:Q&&u(x.specularMap.channel),specularColorMapUv:ut&&u(x.specularColorMap.channel),specularIntensityMapUv:D&&u(x.specularIntensityMap.channel),transmissionMapUv:j&&u(x.transmissionMap.channel),thicknessMapUv:J&&u(x.thicknessMap.channel),alphaMapUv:at&&u(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ee||ze),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(It||at),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===hi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=f[x.type],P;if(M){let R=ys[M];P=Ks.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new cw(s,M,x,i),c.push(P),h.set(M,P)),P}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function dw(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function pw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ox(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,m,_,p,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=m,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=g),t++,y}function l(f,u,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let w=a(f,u,m,_,p,g);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):e.push(w)}function c(f,u,m,_,p,g){let y=a(f,u,m,_,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||pw),n.length>1&&n.sort(u||rx),i.length>1&&i.sort(u||rx)}function d(){for(let f=t,u=s.length;f<u;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function mw(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ox,s.set(n,[o])):i>=r.length?(o=new ox,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function gw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function _w(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var xw=0;function vw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yw(s){let t=new gw,e=_w(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Ce,o=new Ce;function a(c){let h=0,d=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,m=0,_=0,p=0,g=0,y=0,w=0,v=0,b=0,E=0,x=0,M=0,P=0,R=0;c.sort(vw);for(let F=0,H=c.length;F<H;F++){let L=c[F],B=L.color,V=L.intensity,O=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Tr?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*V,d+=B.g*V,f+=B.b*V;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],V);R++}else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let I=L.shadow,it=e.get(L);it.shadowIntensity=I.intensity,it.shadowBias=I.bias,it.shadowNormalBias=I.normalBias,it.shadowRadius=I.radius,it.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[m]=it,n.sunShadowMap[m]=K;let wt=I.getViewportCount();for(let kt=0;kt<wt;kt++)n.sunShadowMatrix[_+kt]=I.getMatrix(kt),n.sunShadowCascade[_+kt]=I._cascadeData[kt];_+=wt,m++}n.sun[u]=q,u++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let I=L.shadow,it=e.get(L);it.shadowIntensity=I.intensity,it.shadowBias=I.bias,it.shadowNormalBias=I.normalBias,it.shadowRadius=I.radius,it.shadowMapSize=I.mapSize,n.directionalShadow[p]=it,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=q,p++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(B).multiplyScalar(V),q.distance=O,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[y]=q;let I=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,I.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=I.matrix,L.castShadow){let it=e.get(L);it.shadowIntensity=I.intensity,it.shadowBias=I.bias,it.shadowNormalBias=I.normalBias,it.shadowRadius=I.radius,it.shadowMapSize=I.mapSize,n.spotShadow[y]=it,n.spotShadowMap[y]=K,x++}y++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(B).multiplyScalar(V),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=q,w++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let I=L.shadow,it=e.get(L);it.shadowIntensity=I.intensity,it.shadowBias=I.bias,it.shadowNormalBias=I.normalBias,it.shadowRadius=I.radius,it.shadowMapSize=I.mapSize,it.shadowCameraNear=I.camera.near,it.shadowCameraFar=I.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(V),q.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[v]=q,v++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.sunLength!==u||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==w||N.hemiLength!==v||N.numSunShadows!==m||N.numDirectionalShadows!==b||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==M||N.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=u,N.directionalLength=p,N.pointLength=g,N.spotLength=y,N.rectAreaLength=w,N.hemiLength=v,N.numSunShadows=m,N.numDirectionalShadows=b,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=R,n.version=xw++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function ax(s){let t=new yw(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Sw(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new ax(s),t.set(i,[a])):r>=o.length?(a=new ax(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bw=`uniform sampler2D shadow_pass;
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
}`,Tw=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ww=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lx=new Ce,sc=new U,Xp=new U;function Ew(s,t,e){let n=new yr,i=new bt,r=new bt,o=new $e,a=new jh,l=new tu,c={},h=e.maxTextureSize,d={[_s]:hi,[hi]:_s,[Nn]:Nn},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Mw,fragmentShader:bw}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new un;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let g=this.type;this.render=function(E,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===e_&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wl);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){let V=E[L],O=V.shadow;if(O===void 0){Zt("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let K=O.getFrameExtents();i.multiply(K),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,O.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===da){if(V.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new xn(i.x,i.y,{format:Tr,type:Fn,minFilter:li,magFilter:li,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new qs(i.x,i.y,$i),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=Gs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=En,O.map.depthTexture.magFilter=En}else V.isPointLight?(O.map=new oc(i.x),O.map.depthTexture=new Ll(i.x,is)):(O.map=new xn(i.x,i.y),O.map.depthTexture=new qs(i.x,i.y,is)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=Gs,this.type===Wl?(O.map.depthTexture.compareFunction=q?Pp:Cp,O.map.depthTexture.minFilter=li,O.map.depthTexture.magFilter=li):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=En,O.map.depthTexture.magFilter=En);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let I=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,M);let it=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let wt=0;wt<I;wt++){let kt=O.getCamera(wt);if(V.isPointLight){let Z=O.camera,ct=O.matrix,Tt=V.distance||Z.far;Tt!==Z.far&&(Z.far=Tt,Z.updateProjectionMatrix()),sc.setFromMatrixPosition(V.matrixWorld),Z.position.copy(sc),Xp.copy(Z.position),Xp.add(Tw[wt]),Z.up.copy(ww[wt]),Z.lookAt(Xp),Z.updateMatrixWorld(),ct.makeTranslation(-sc.x,-sc.y,-sc.z),lx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(lx,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(O.map),s.clear());let Z=O.getViewport(wt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(o)}n=O.getFrustum(wt),v(x,M,kt,V,it,this.type)}O.isPointLightShadow!==!0&&this.type===da&&y(O,M),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(P,R,N)};function y(E,x){let M=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new xn(i.x,i.y,{format:Tr,type:Fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,M,f,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,M,u,_,null)}function w(E,x,M,P){let R=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,H=x.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let B=L[H];B===void 0&&(B=R.clone(),L[H]=B,x.addEventListener("dispose",b)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,P===da?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=M}return R}function v(E,x,M,P,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===da)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let L=t.update(E),B=E.material;if(Array.isArray(B)){let V=L.groups;for(let O=0,K=V.length;O<K;O++){let q=V[O],I=B[q.materialIndex];if(I&&I.visible){let it=w(E,I,P,N);E.onBeforeShadow(s,E,x,M,L,it,q),s.renderBufferDirect(M,null,L,it,E,q),E.onAfterShadow(s,E,x,M,L,it,q)}}}else if(B.visible){let V=w(E,B,P,N);E.onBeforeShadow(s,E,x,M,L,V,null),s.renderBufferDirect(M,null,L,V,E,null),E.onAfterShadow(s,E,x,M,L,V,null)}}let H=E.children;for(let L=0,B=H.length;L<B;L++)v(H[L],x,M,P,R,N)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let P=c[M],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Aw(s,t){function e(){let D=!1,j=new $e,J=null,vt=new $e(0,0,0,0);return{setMask:function(at){J!==at&&!D&&(s.colorMask(at,at,at,at),J=at)},setLocked:function(at){D=at},setClear:function(at,pt,lt,yt,st){st===!0&&(at*=yt,pt*=yt,lt*=yt),j.set(at,pt,lt,yt),vt.equals(j)===!1&&(s.clearColor(at,pt,lt,yt),vt.copy(j))},reset:function(){D=!1,J=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,J=null,vt=null,at=null;return{setReversed:function(pt){if(j!==pt){let lt=t.get("EXT_clip_control");pt?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),j=pt;let yt=at;at=null,this.setClear(yt)}},getReversed:function(){return j},setTest:function(pt){pt?dt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(pt){J!==pt&&!D&&(s.depthMask(pt),J=pt)},setFunc:function(pt){if(j&&(pt=N_[pt]),vt!==pt){switch(pt){case Ih:s.depthFunc(s.NEVER);break;case Lh:s.depthFunc(s.ALWAYS);break;case Dh:s.depthFunc(s.LESS);break;case jo:s.depthFunc(s.LEQUAL);break;case Nh:s.depthFunc(s.EQUAL);break;case Fh:s.depthFunc(s.GEQUAL);break;case Uh:s.depthFunc(s.GREATER);break;case Oh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=pt}},setLocked:function(pt){D=pt},setClear:function(pt){at!==pt&&(at=pt,j&&(pt=1-pt),s.clearDepth(pt))},reset:function(){D=!1,J=null,vt=null,at=null,j=!1}}}function i(){let D=!1,j=null,J=null,vt=null,at=null,pt=null,lt=null,yt=null,st=null;return{setTest:function(et){D||(et?dt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(et){j!==et&&!D&&(s.stencilMask(et),j=et)},setFunc:function(et,gt,nt){(J!==et||vt!==gt||at!==nt)&&(s.stencilFunc(et,gt,nt),J=et,vt=gt,at=nt)},setOp:function(et,gt,nt){(pt!==et||lt!==gt||yt!==nt)&&(s.stencilOp(et,gt,nt),pt=et,lt=gt,yt=nt)},setLocked:function(et){D=et},setClear:function(et){st!==et&&(s.clearStencil(et),st=et)},reset:function(){D=!1,j=null,J=null,vt=null,at=null,pt=null,lt=null,yt=null,st=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],_=null,p=!1,g=null,y=null,w=null,v=null,b=null,E=null,x=null,M=new Gt(0,0,0),P=0,R=!1,N=null,F=null,H=null,L=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=K>=2);let I=null,it={},wt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),Z=new $e().fromArray(wt),ct=new $e().fromArray(kt);function Tt(D,j,J,vt){let at=new Uint8Array(4),pt=s.createTexture();s.bindTexture(D,pt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let lt=0;lt<J;lt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(j+lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return pt}let Rt={};Rt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(s.DEPTH_TEST),o.setFunc(jo),$(!1),ee(gp),dt(s.CULL_FACE),me(Ys);function dt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Lt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Me(D,j){return f[D]!==j?(s.bindFramebuffer(D,j),f[D]=j,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=j),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=j),!0):!1}function It(D,j){let J=m,vt=!1;if(D){J=u.get(j),J===void 0&&(J=[],u.set(j,J));let at=D.textures;if(J.length!==at.length||J[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,lt=at.length;pt<lt;pt++)J[pt]=s.COLOR_ATTACHMENT0+pt;J.length=at.length,vt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,vt=!0);vt&&s.drawBuffers(J)}function qt(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let Ut={[ro]:s.FUNC_ADD,[i_]:s.FUNC_SUBTRACT,[s_]:s.FUNC_REVERSE_SUBTRACT};Ut[r_]=s.MIN,Ut[o_]=s.MAX;let Vt={[a_]:s.ZERO,[l_]:s.ONE,[c_]:s.SRC_COLOR,[vp]:s.SRC_ALPHA,[m_]:s.SRC_ALPHA_SATURATE,[d_]:s.DST_COLOR,[u_]:s.DST_ALPHA,[h_]:s.ONE_MINUS_SRC_COLOR,[yp]:s.ONE_MINUS_SRC_ALPHA,[p_]:s.ONE_MINUS_DST_COLOR,[f_]:s.ONE_MINUS_DST_ALPHA,[g_]:s.CONSTANT_COLOR,[__]:s.ONE_MINUS_CONSTANT_COLOR,[x_]:s.CONSTANT_ALPHA,[v_]:s.ONE_MINUS_CONSTANT_ALPHA};function me(D,j,J,vt,at,pt,lt,yt,st,et){if(D===Ys){p===!0&&(Lt(s.BLEND),p=!1);return}if(p===!1&&(dt(s.BLEND),p=!0),D!==n_){if(D!==g||et!==R){if((y!==ro||b!==ro)&&(s.blendEquation(s.FUNC_ADD),y=ro,b=ro),et)switch(D){case pa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zi:s.blendFunc(s.ONE,s.ONE);break;case _p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case pa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _p:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xp:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}w=null,v=null,E=null,x=null,M.set(0,0,0),P=0,g=D,R=et}return}at=at||j,pt=pt||J,lt=lt||vt,(j!==y||at!==b)&&(s.blendEquationSeparate(Ut[j],Ut[at]),y=j,b=at),(J!==w||vt!==v||pt!==E||lt!==x)&&(s.blendFuncSeparate(Vt[J],Vt[vt],Vt[pt],Vt[lt]),w=J,v=vt,E=pt,x=lt),(yt.equals(M)===!1||st!==P)&&(s.blendColor(yt.r,yt.g,yt.b,st),M.copy(yt),P=st),g=D,R=!1}function de(D,j){D.side===Nn?Lt(s.CULL_FACE):dt(s.CULL_FACE);let J=D.side===hi;j&&(J=!J),$(J),D.blending===pa&&D.transparent===!1?me(Ys):me(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let vt=D.stencilWrite;a.setTest(vt),vt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){N!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),N=D)}function ee(D){D!==j0?(dt(s.CULL_FACE),D!==F&&(D===gp?s.cullFace(s.BACK):D===t_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),F=D}function Je(D){D!==H&&(O&&s.lineWidth(D),H=D)}function ve(D,j,J){D?(dt(s.POLYGON_OFFSET_FILL),(L!==j||B!==J)&&(L=j,B=J,o.getReversed()&&(j=-j,J=-J),s.polygonOffset(j,J))):Lt(s.POLYGON_OFFSET_FILL)}function te(D){D?dt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function Ge(D){D===void 0&&(D=s.TEXTURE0+V-1),I!==D&&(s.activeTexture(D),I=D)}function ze(D,j,J){J===void 0&&(I===null?J=s.TEXTURE0+V-1:J=I);let vt=it[J];vt===void 0&&(vt={type:void 0,texture:void 0},it[J]=vt),(vt.type!==D||vt.texture!==j)&&(I!==J&&(s.activeTexture(J),I=J),s.bindTexture(D,j||Rt[D]),vt.type=D,vt.texture=j)}function z(){let D=it[I];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function he(){try{s.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Yt(){try{s.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function _t(){try{s.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Xt(){try{s.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function C(){try{s.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function T(){try{s.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function G(){try{s.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ot(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function rt(D,j){d[D]!==j&&(s.pixelStorei(D,j),d[D]=j)}function ht(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function xt(D){ct.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function Y(D,j){let J=c.get(j);J===void 0&&(J=new WeakMap,c.set(j,J));let vt=J.get(D);vt===void 0&&(vt=s.getUniformBlockIndex(j,D.name),s.uniformBlockBinding(j,vt,vt),J.set(D,vt))}function Q(D,j,J){let at=c.get(j).get(D);l[at]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,J),l[at]=J)}function ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},I=null,it={},f={},l={},u=new WeakMap,m=[],_=null,p=!1,g=null,y=null,w=null,v=null,b=null,E=null,x=null,M=new Gt(0,0,0),P=0,R=!1,N=null,F=null,H=null,L=null,B=null,Z.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Lt,bindFramebuffer:Me,drawBuffers:It,useProgram:qt,setBlending:me,setMaterial:de,setFlipSided:$,setCullFace:ee,setLineWidth:Je,setPolygonOffset:ve,setScissorTest:te,activeTexture:Ge,bindTexture:ze,unbindTexture:z,compressedTexImage2D:pe,compressedTexImage3D:he,texImage2D:T,texImage3D:G,pixelStorei:rt,getParameter:ot,updateUBOMapping:Y,uniformBlockBinding:Q,texStorage2D:Xt,texStorage3D:C,texSubImage2D:Yt,texSubImage3D:_t,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ht,scissor:ht,viewport:xt,reset:ut}}function Rw(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,f,u=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):_l("canvas")}function y(C,T,G){let ot=1,rt=Xt(C);if((rt.width>G||rt.height>G)&&(ot=G/Math.max(rt.width,rt.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(ot*rt.width),xt=Math.floor(ot*rt.height);f===void 0&&(f=g(ht,xt));let Y=T?g(ht,xt):f;return Y.width=ht,Y.height=xt,Y.getContext("2d").drawImage(C,0,0,ht,xt),Zt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ht+"x"+xt+")."),Y}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function w(C){return C.generateMipmaps}function v(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(C,T,G,ot,rt,ht=!1){if(C!==null){if(s[C]!==void 0)return s[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===s.RED&&(G===s.FLOAT&&(Y=s.R32F),G===s.HALF_FLOAT&&(Y=s.R16F),G===s.UNSIGNED_BYTE&&(Y=s.R8),G===s.UNSIGNED_SHORT&&xt&&(Y=xt.R16_EXT),G===s.SHORT&&xt&&(Y=xt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.R8UI),G===s.UNSIGNED_SHORT&&(Y=s.R16UI),G===s.UNSIGNED_INT&&(Y=s.R32UI),G===s.BYTE&&(Y=s.R8I),G===s.SHORT&&(Y=s.R16I),G===s.INT&&(Y=s.R32I)),T===s.RG&&(G===s.FLOAT&&(Y=s.RG32F),G===s.HALF_FLOAT&&(Y=s.RG16F),G===s.UNSIGNED_BYTE&&(Y=s.RG8),G===s.UNSIGNED_SHORT&&xt&&(Y=xt.RG16_EXT),G===s.SHORT&&xt&&(Y=xt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RG8UI),G===s.UNSIGNED_SHORT&&(Y=s.RG16UI),G===s.UNSIGNED_INT&&(Y=s.RG32UI),G===s.BYTE&&(Y=s.RG8I),G===s.SHORT&&(Y=s.RG16I),G===s.INT&&(Y=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),G===s.UNSIGNED_INT&&(Y=s.RGB32UI),G===s.BYTE&&(Y=s.RGB8I),G===s.SHORT&&(Y=s.RGB16I),G===s.INT&&(Y=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),G===s.UNSIGNED_INT&&(Y=s.RGBA32UI),G===s.BYTE&&(Y=s.RGBA8I),G===s.SHORT&&(Y=s.RGBA16I),G===s.INT&&(Y=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&xt&&(Y=xt.RGB16_EXT),G===s.SHORT&&xt&&(Y=xt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),T===s.RGBA){let Q=ht?gl:ue.getTransfer(rt);G===s.FLOAT&&(Y=s.RGBA32F),G===s.HALF_FLOAT&&(Y=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Y=Q===be?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&xt&&(Y=xt.RGBA16_EXT),G===s.SHORT&&xt&&(Y=xt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(C,T){let G;return C?T===null||T===is||T===lo?G=s.DEPTH24_STENCIL8:T===$i?G=s.DEPTH32F_STENCIL8:T===ga&&(G=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===is||T===lo?G=s.DEPTH_COMPONENT24:T===$i?G=s.DEPTH_COMPONENT32F:T===ga&&(G=s.DEPTH_COMPONENT16),G}function M(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==En&&C.minFilter!==li?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),_.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function N(C){H(C.target)}function F(C){L(C.target)}function H(C){C.removeEventListener("dispose",N),R(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function L(C){C.removeEventListener("dispose",F),R(C),K(C)}function B(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):H(T))}m.clear(),d.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let G=C.source,ot=u.get(G);if(ot){let rt=ot[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&O(C),Object.keys(ot).length===0&&u.delete(G)}n.remove(C)}function O(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let G=C.source,ot=u.get(G);delete ot[T.__cacheKey],o.memory.textures--}function K(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&H(G),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let ht=0;ht<T.__webglFramebuffer[rt].length;ht++)s.deleteFramebuffer(T.__webglFramebuffer[rt][ht]);else s.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)s.deleteFramebuffer(T.__webglFramebuffer[rt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=C.textures;for(let rt=0,ht=ot.length;rt<ht;rt++){let xt=n.get(ot[rt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ot[rt])}n.remove(C)}let q=0;function I(){q=0}function it(){return q}function wt(C){q=C}function kt(){let C=q;return C>=i.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ct(C,T){let G=n.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ot=C.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,C,T);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function Tt(C,T){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,T);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Rt(C,T){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function dt(C,T){let G=n.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let Lt={[vr]:s.REPEAT,[ds]:s.CLAMP_TO_EDGE,[Bh]:s.MIRRORED_REPEAT},Me={[En]:s.NEAREST,[M_]:s.NEAREST_MIPMAP_NEAREST,[Kl]:s.NEAREST_MIPMAP_LINEAR,[li]:s.LINEAR,[mu]:s.LINEAR_MIPMAP_NEAREST,[Zs]:s.LINEAR_MIPMAP_LINEAR},It={[E_]:s.NEVER,[Ip]:s.ALWAYS,[A_]:s.LESS,[Cp]:s.LEQUAL,[R_]:s.EQUAL,[Pp]:s.GEQUAL,[C_]:s.GREATER,[P_]:s.NOTEQUAL};function qt(C,T){if(T.type===$i&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===li||T.magFilter===mu||T.magFilter===Kl||T.magFilter===Zs||T.minFilter===li||T.minFilter===mu||T.minFilter===Kl||T.minFilter===Zs)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Lt[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Lt[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Lt[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Me[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Me[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==Kl&&T.minFilter!==Zs||T.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),P(T));let ot=T.source,rt=u.get(ot);rt===void 0&&(rt={},u.set(ot,rt));let ht=Z(T);if(ht!==C.__cacheKey){rt[ht]===void 0&&(rt[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[ht].usedTimes++;let xt=rt[C.__cacheKey];xt!==void 0&&(rt[C.__cacheKey].usedTimes--,xt.usedTimes===0&&O(T)),C.__cacheKey=ht,C.__webglTexture=rt[ht].texture}return G}function Vt(C,T,G){return Math.floor(Math.floor(C/G)/T)}function me(C,T,G,ot){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,ot,T.data);else{ht.sort((D,j)=>D.start-j.start);let xt=0;for(let D=1;D<ht.length;D++){let j=ht[xt],J=ht[D],vt=j.start+j.count,at=Vt(J.start,T.width,4),pt=Vt(j.start,T.width,4);J.start<=vt+1&&at===pt&&Vt(J.start+J.count-1,T.width,4)===at?j.count=Math.max(j.count,J.start+J.count-j.start):(++xt,ht[xt]=J)}ht.length=xt+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let D=0,j=ht.length;D<j;D++){let J=ht[D],vt=Math.floor(J.start/4),at=Math.ceil(J.count/4),pt=vt%T.width,lt=Math.floor(vt/T.width),yt=at,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(s.TEXTURE_2D,0,pt,lt,yt,st,G,ot,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function de(C,T,G){let ot=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=s.TEXTURE_3D);let rt=Ut(C,T),ht=T.source;e.bindTexture(ot,C.__webglTexture,s.TEXTURE0+G);let xt=n.get(ht);if(ht.version!==xt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=ue.getPrimaries(ue.workingColorSpace),et=T.colorSpace===Js?null:ue.getPrimaries(T.colorSpace),gt=T.colorSpace===Js||st===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,i.maxTextureSize);Q=Ht(T,Q);let ut=r.convert(T.format,T.colorSpace),D=r.convert(T.type),j=E(T.internalFormat,ut,D,T.normalized,T.colorSpace,T.isVideoTexture);qt(ot,T);let J,vt=T.mipmaps,at=T.isVideoTexture!==!0,pt=xt.__version===void 0||rt===!0,lt=ht.dataReady,yt=M(T,Q);if(T.isDepthTexture)j=x(T.format===$s,T.type),pt&&(at?e.texStorage2D(s.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,D,null));else if(T.isDataTexture)if(vt.length>0){at&&pt&&e.texStorage2D(s.TEXTURE_2D,yt,j,vt[0].width,vt[0].height);for(let st=0,et=vt.length;st<et;st++)J=vt[st],at?lt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,ut,D,J.data):e.texImage2D(s.TEXTURE_2D,st,j,J.width,J.height,0,ut,D,J.data);T.generateMipmaps=!1}else at?(pt&&e.texStorage2D(s.TEXTURE_2D,yt,j,Q.width,Q.height),lt&&me(T,Q,ut,D)):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,D,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,j,vt[0].width,vt[0].height,Q.depth);for(let st=0,et=vt.length;st<et;st++)if(J=vt[st],T.format!==ss)if(ut!==null)if(at){if(lt)if(T.layerUpdates.size>0){let gt=Bp(J.width,J.height,T.format,T.type);for(let nt of T.layerUpdates){let Et=J.data.subarray(nt*gt/J.data.BYTES_PER_ELEMENT,(nt+1)*gt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,nt,J.width,J.height,1,ut,Et)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,ut,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,j,J.width,J.height,Q.depth,0,J.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,ut,D,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,j,J.width,J.height,Q.depth,0,ut,D,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{at&&pt&&e.texStorage2D(s.TEXTURE_2D,yt,j,vt[0].width,vt[0].height);for(let st=0,et=vt.length;st<et;st++)J=vt[st],T.format!==ss?ut!==null?at?lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,ut,J.data):e.compressedTexImage2D(s.TEXTURE_2D,st,j,J.width,J.height,0,J.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?lt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,ut,D,J.data):e.texImage2D(s.TEXTURE_2D,st,j,J.width,J.height,0,ut,D,J.data)}else if(T.isDataArrayTexture)if(at){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,j,Q.width,Q.height,Q.depth),lt)if(T.layerUpdates.size>0){let st=Bp(Q.width,Q.height,T.format,T.type);for(let et of T.layerUpdates){let gt=Q.data.subarray(et*st/Q.data.BYTES_PER_ELEMENT,(et+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,Q.width,Q.height,1,ut,D,gt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,D,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ut,D,Q.data);else if(T.isData3DTexture)at?(pt&&e.texStorage3D(s.TEXTURE_3D,yt,j,Q.width,Q.height,Q.depth),lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,D,Q.data)):e.texImage3D(s.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ut,D,Q.data);else if(T.isFramebufferTexture){if(pt)if(at)e.texStorage2D(s.TEXTURE_2D,yt,j,Q.width,Q.height);else{let st=Q.width,et=Q.height;for(let gt=0;gt<yt;gt++)e.texImage2D(s.TEXTURE_2D,gt,j,st,et,0,ut,D,null),st>>=1,et>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Q.parentNode!==st){st.appendChild(Q),d.add(T),st.onpaint=et=>{let gt=et.changedElements;for(let nt of d)gt.includes(nt.image)&&(nt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let gt=s.RGBA,nt=s.RGBA,Et=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,gt,nt,Et,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(at&&pt){let st=Xt(vt[0]);e.texStorage2D(s.TEXTURE_2D,yt,j,st.width,st.height)}for(let st=0,et=vt.length;st<et;st++)J=vt[st],at?lt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ut,D,J):e.texImage2D(s.TEXTURE_2D,st,j,ut,D,J);T.generateMipmaps=!1}else if(at){if(pt){let st=Xt(Q);e.texStorage2D(s.TEXTURE_2D,yt,j,st.width,st.height)}lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,D,Q)}else e.texImage2D(s.TEXTURE_2D,0,j,ut,D,Q);w(T)&&T.mipmapsAutoUpdate===!0&&v(ot),xt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function $(C,T,G){if(T.image.length!==6)return;let ot=Ut(C,T),rt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let ht=n.get(rt);if(rt.version!==ht.__version||ot===!0){e.activeTexture(s.TEXTURE0+G);let xt=ue.getPrimaries(ue.workingColorSpace),Y=T.colorSpace===Js?null:ue.getPrimaries(T.colorSpace),Q=T.colorSpace===Js||xt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,j=[];for(let nt=0;nt<6;nt++)!ut&&!D?j[nt]=y(T.image[nt],!0,i.maxCubemapSize):j[nt]=D?T.image[nt].image:T.image[nt],j[nt]=Ht(T,j[nt]);let J=j[0],vt=r.convert(T.format,T.colorSpace),at=r.convert(T.type),pt=E(T.internalFormat,vt,at,T.normalized,T.colorSpace),lt=T.isVideoTexture!==!0,yt=ht.__version===void 0||ot===!0,st=rt.dataReady,et=M(T,J);qt(s.TEXTURE_CUBE_MAP,T);let gt;if(T.isDepthTexture){if(pt=x(T.format===$s,T.type),yt)if(lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let nt=0;nt<6;nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pt,J.width,J.height,0,vt,at,null)}else if(ut){lt&&yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,et,pt,J.width,J.height);for(let nt=0;nt<6;nt++){gt=j[nt].mipmaps;for(let Et=0;Et<gt.length;Et++){let ft=gt[Et];T.format!==ss?vt!==null?lt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,ft.width,ft.height,vt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,pt,ft.width,ft.height,0,ft.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,ft.width,ft.height,vt,at,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,pt,ft.width,ft.height,0,vt,at,ft.data)}}}else{if(gt=T.mipmaps,lt&&yt){gt.length>0&&et++;let nt=Xt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,et,pt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(D){lt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,j[nt].width,j[nt].height,vt,at,j[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pt,j[nt].width,j[nt].height,0,vt,at,j[nt].data);for(let Et=0;Et<gt.length;Et++){let Kt=gt[Et].image[nt].image;lt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Kt.width,Kt.height,vt,at,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,pt,Kt.width,Kt.height,0,vt,at,Kt.data)}}else{lt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt,at,j[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pt,vt,at,j[nt]);for(let Et=0;Et<gt.length;Et++){let ft=gt[Et];lt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,vt,at,ft.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,pt,vt,at,ft.image[nt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ht.__version=rt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ee(C,T,G,ot,rt,ht){let xt=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),Q=E(G.internalFormat,xt,Y,G.normalized,G.colorSpace),ut=n.get(T),D=n.get(G);if(D.__renderTarget=T,!ut.__hasExternalTextures){let j=Math.max(1,T.width>>ht),J=Math.max(1,T.height>>ht);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,ht,Q,j,J,T.depth,0,xt,Y,null):e.texImage2D(rt,ht,Q,j,J,0,xt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,rt,D.__webglTexture,0,Yt(T)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,rt,D.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(C,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let ot=T.depthTexture,rt=ot&&ot.isDepthTexture?ot.type:null,ht=x(T.stencilBuffer,rt),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt(T),ht,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt(T),ht,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ht,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,C)}else{let ot=T.textures;for(let rt=0;rt<ot.length;rt++){let ht=ot[rt],xt=r.convert(ht.format,ht.colorSpace),Y=r.convert(ht.type),Q=E(ht.internalFormat,xt,Y,ht.normalized,ht.colorSpace);_t(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt(T),Q,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt(T),Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(C,T,G){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let ht=ot?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||ht.width!==T.width||ht.height!==T.height)&&(ht.width=T.width,ht.height=T.height,T.depthTexture.needsUpdate=!0),ot?dt(T.depthTexture,0):ct(T.depthTexture,0);let xt=rt.__webglTexture,Y=Yt(T),Q=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ut=T.depthTexture.format===$s?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gs)_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,Q,xt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ut,Q,xt,0);else if(T.depthTexture.format===$s)_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,Q,xt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ut,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(C){let T=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",rt)};ot.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=ot}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)ve(T.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?ve(T.__webglFramebuffer[0],C,0):ve(T.__webglFramebuffer,C,0);else if(G){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=s.createRenderbuffer(),Je(T.__webglDepthbuffer[ot],C,!1);else{let rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Je(T.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(C,T,G){let ot=n.get(C);T!==void 0&&ee(ot.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&te(C)}function ze(C){let T=C.texture,G=n.get(C),ot=n.get(T);C.addEventListener("dispose",F),P(C);let rt=C.textures,ht=C.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=T.version,o.memory.textures++),ht){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[Y][Q]=s.createFramebuffer()}else G.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)G.__webglFramebuffer[Y]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(xt)for(let Y=0,Q=rt.length;Y<Q;Y++){let ut=n.get(rt[Y]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&_t(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<rt.length;Y++){let Q=rt[Y];G.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let ut=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),j=E(Q.internalFormat,ut,D,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=Yt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,j,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Je(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),qt(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ee(G.__webglFramebuffer[Y][Q],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else ee(G.__webglFramebuffer[Y],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Y=0,Q=rt.length;Y<Q;Y++){let ut=rt[Y],D=n.get(ut),j=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,D.__webglTexture),qt(j,ut),ee(G.__webglFramebuffer,C,ut,s.COLOR_ATTACHMENT0+Y,j,0),w(ut)&&v(j)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,ot.__webglTexture),qt(Y,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ee(G.__webglFramebuffer[Q],C,T,s.COLOR_ATTACHMENT0,Y,Q);else ee(G.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,Y,0);w(T)?v(Y):T.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&te(C)}function z(C){let T=C.textures;for(let G=0,ot=T.length;G<ot;G++){let rt=T[G];if(w(rt)&&rt.mipmapsAutoUpdate===!0){let ht=b(C),xt=n.get(rt).__webglTexture;e.bindTexture(ht,xt),v(ht),e.unbindTexture()}}}let pe=[];function he(C){if(C.samples>0){if(_t(C)===!1){let T=C.textures,G=C.width,ot=C.height,rt=s.COLOR_BUFFER_BIT,ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(C),Y=T.length>1;if(Y)for(let ut=0;ut<T.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ut=0;ut<T.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ut]);let D=n.get(T[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,G,ot,0,0,G,ot,rt,s.NEAREST),l===!0&&(pe.length=0,pe.push(s.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&pe.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ut=0;ut<T.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ut]);let D=n.get(T[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Yt(C){return Math.min(i.maxSamples,C.samples)}function _t(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ht(C,T){let G=C.colorSpace,ot=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ml&&G!==Js&&(ue.getTransfer(G)===be?(ot!==ss||rt!==yi)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",G)),T}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=I,this.getTextureUnits=it,this.setTextureUnits=wt,this.setTexture2D=ct,this.setTexture2DArray=Tt,this.setTexture3D=Rt,this.setTextureCube=dt,this.rebindTextures=Ge,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=_t,this.dispose=B}function Cw(s,t){function e(n,i=Js){let r,o=ue.getTransfer(i);if(n===yi)return s.UNSIGNED_BYTE;if(n===_u)return s.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ep)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bp)return s.BYTE;if(n===Tp)return s.SHORT;if(n===ga)return s.UNSIGNED_SHORT;if(n===gu)return s.INT;if(n===is)return s.UNSIGNED_INT;if(n===$i)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===Ap)return s.ALPHA;if(n===Rp)return s.RGB;if(n===ss)return s.RGBA;if(n===Gs)return s.DEPTH_COMPONENT;if(n===$s)return s.DEPTH_STENCIL;if(n===vu)return s.RED;if(n===yu)return s.RED_INTEGER;if(n===Tr)return s.RG;if(n===Su)return s.RG_INTEGER;if(n===Mu)return s.RGBA_INTEGER;if(n===Ql||n===jl||n===tc||n===ec)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ql)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bu||n===Tu||n===wu||n===Eu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===nc||n===Lu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Au||n===Ru)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pu)return r.COMPRESSED_R11_EAC;if(n===Iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nc)return r.COMPRESSED_RG11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu||n===qu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Du)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ou)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ku)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yu||n===Zu||n===$u)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yu)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===Ku||n===ic||n===Qu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ju)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Pw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iw=`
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

}`,Qp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Pw,fragmentShader:Iw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jp=class extends ps{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,_=typeof XRWebGLBinding<"u",p=new Qp,g={},y=e.getContextAttributes(),w=null,v=null,b=[],E=[],x=new bt,M=null,P=null,R=new Dn;R.viewport=new $e;let N=new Dn;N.viewport=new $e;let F=[R,N],H=new uu,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=b[Z];return ct===void 0&&(ct=new ia,b[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=b[Z];return ct===void 0&&(ct=new ia,b[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=b[Z];return ct===void 0&&(ct=new ia,b[Z]=ct),ct.getHandSpace()};function V(Z){let ct=E.indexOf(Z.inputSource);if(ct===-1)return;let Tt=b[ct];Tt!==void 0&&(Tt.update(Z.inputSource,Z.frame,c||o),Tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){let ct=E[Z];ct!==null&&(E[Z]=null,b[Z].disconnect(ct))}L=null,B=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),u=null,f=null,d=null,i=null,v=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",O),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Rt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=y.stencil?$s:Gs,Rt=y.stencil?lo:is);let Lt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Lt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new xn(f.textureWidth,f.textureHeight,{format:ss,type:yi,depthTexture:new qs(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new xn(u.framebufferWidth,u.framebufferHeight,{format:ss,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let ct=0;ct<Z.removed.length;ct++){let Tt=Z.removed[ct],Rt=E.indexOf(Tt);Rt>=0&&(E[Rt]=null,b[Rt].disconnect(Tt))}for(let ct=0;ct<Z.added.length;ct++){let Tt=Z.added[ct],Rt=E.indexOf(Tt);if(Rt===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=E.length){E.push(Tt),Rt=Lt;break}else if(E[Lt]===null){E[Lt]=Tt,Rt=Lt;break}if(Rt===-1)break}let dt=b[Rt];dt&&dt.connect(Tt)}}function q(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ct=Z.near,Tt=Z.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),H.near=N.near=R.near=ct,H.far=N.far=R.far=Tt,(L!==H.near||B!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,B=H.far),H.layers.mask=Z.layers.mask|6,R.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Rt=Z.parent,dt=H.cameras;q(H,Rt);for(let Lt=0;Lt<dt.length;Lt++)q(dt[Lt],Rt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),I(Z,H,Rt)};function I(Z,ct,Tt){Tt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(Tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Z){return g[Z]};let it=null;function wt(Z,ct){if(h=ct.getViewerPose(c||o),m=ct,h!==null){let Tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Rt=!1;Tt.length!==H.cameras.length&&(H.cameras.length=0,Rt=!0);for(let It=0;It<Tt.length;It++){let qt=Tt[It],Ut=null;if(u!==null)Ut=u.getViewport(qt);else{let me=d.getViewSubImage(f,qt);Ut=me.viewport,It===0&&(t.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(v))}let Vt=F[It];Vt===void 0&&(Vt=new Dn,Vt.layers.enable(It),Vt.viewport=new $e,F[It]=Vt),Vt.matrix.fromArray(qt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(qt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),It===0&&(H.matrix.copy(Vt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Rt===!0&&H.cameras.push(Vt)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let It=d.getDepthInformation(Tt[0]);It&&It.isValid&&It.texture&&p.init(It,i.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<Tt.length;It++){let qt=Tt[It].camera;if(qt){let Ut=g[qt];Ut||(Ut=new Dl,g[qt]=Ut);let Vt=d.getCameraImage(qt);Ut.sourceTexture=Vt}}}}for(let Tt=0;Tt<b.length;Tt++){let Rt=E[Tt],dt=b[Tt];Rt!==null&&dt!==void 0&&dt.update(Rt,ct,c||o)}it&&it(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}let kt=new cx;kt.setAnimationLoop(wt),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},Lw=new Ce,vx=new jt;vx.set(-1,0,0,0,1,0,0,0,1);function Dw(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Fp(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===hi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===hi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,v=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Lw.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(vx),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nw(s,t,e,n){let i={},r={};function o(y,w){let v=w.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,w){let v=i[y.id];v===void 0&&(m(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",p));let b=w.program;n.updateUBOMapping(y,b);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=s.createBuffer(),v=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=i[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,x=v.length;E<x;E++){let M=v[E];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],E,P,b);else h(M,E,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,v,b){if(f(y,w,v,b)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let R=x[P],N=_(R,!0);d(R,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function d(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function f(y,w,v,b){let E=y.value,x=w+"_"+v;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);let M=b[x],P=!1;for(let R=0;R<E.length;R++)u(E[R],M,R)===!0&&(P=!0);return P}return u(E,b,x)}function u(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let b=w[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let w=y.uniforms,v=0,b=16;for(let x=0,M=w.length;x<M;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=P.length;R<N;R++){let F=P[R],H=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(w[x])||Array.isArray(F.value),B=v;for(let O=0,K=H.length;O<K;O++){let q=H[O],I=_(q,L),it=v%b,wt=it%I.boundary,kt=it+wt;v+=wt,kt!==0&&b-kt<I.storage&&(v+=b-kt),O===0&&(B=v),v+=I.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((v-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var Fw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function Uw(){return vs===null&&(vs=new Rl(Fw,16,16,Tr,Fn),vs.name="DFG_LUT",vs.minFilter=li,vs.magFilter=li,vs.wrapS=ds,vs.wrapT=ds,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var sf=class{constructor(t={}){let{canvas:e=I_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=yi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=u,p=new Set([Mu,Su,yu]),g=new Set([yi,is,ga,lo,_u,xu]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,E=null,x=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,H=null,L=null,B=null;this._outputColorSpace=Zn;let V=0,O=0,K=null,q=-1,I=null,it=new $e,wt=new $e,kt=null,Z=new Gt(0),ct=0,Tt=e.width,Rt=e.height,dt=1,Lt=null,Me=null,It=new $e(0,0,Tt,Rt),qt=new $e(0,0,Tt,Rt),Ut=!1,Vt=new yr,me=new Wh,de=!1,$=!1,ee=new Ce,Je=new U,ve=new $e,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ze(){return K===null?dt:1}let z=n;function pe(S,A){return e.getContext(S,A)}let he,Yt,_t,_e,Ht,Xt,C,T,G,ot,rt,ht,xt,Y,Q,ut,D,j,J,vt,at,pt,lt;try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),z===null){let A="webgl2";if(z=pe(A,S),z===null)throw pe(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(S){throw e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Jt("WebGLRenderer: "+S.message),S}function yt(){he=new Y1(z),he.init(),at=new Cw(z,he),Yt=new U1(z,he,t,at),_t=new Aw(z,he),Yt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),H=z.createFramebuffer(),L=z.createFramebuffer(),B=z.createFramebuffer(),_e=new J1(z),Ht=new dw,Xt=new Rw(z,he,_t,Ht,Yt,at,_e),C=new q1(R),T=new QS(z),pt=new N1(z,T),G=new Z1(z,T,_e,pt),ot=new Q1(z,G,T,pt,_e),j=new K1(z,Yt,Xt),Q=new O1(Ht),rt=new fw(R,C,he,Yt,pt,Q),ht=new Dw(R,Ht),xt=new mw,Y=new Sw(he),D=new D1(R,C,_t,ot,m,l),ut=new Ew(R,ot,Yt),lt=new Nw(z,_e,Yt,_t),J=new F1(z,he,_e),vt=new $1(z,he,_e),_e.programs=rt.programs,R.capabilities=Yt,R.extensions=he,R.properties=Ht,R.renderLists=xt,R.shadowMap=ut,R.state=_t,R.info=_e}_!==yi&&(P=new tT(_,e.width,e.height,a,i,r));let st=new jp(R,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(S){S!==void 0&&(dt=S,this.setSize(Tt,Rt,!1))},this.getSize=function(S){return S.set(Tt,Rt)},this.setSize=function(S,A,X=!0){if(st.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=S,Rt=A,e.width=Math.floor(S*dt),e.height=Math.floor(A*dt),X===!0&&(e.style.width=S+"px",e.style.height=A+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,A)},this.getDrawingBufferSize=function(S){return S.set(Tt*dt,Rt*dt).floor()},this.setDrawingBufferSize=function(S,A,X){Tt=S,Rt=A,dt=X,e.width=Math.floor(S*X),e.height=Math.floor(A*X),this.setViewport(0,0,S,A)},this.setEffects=function(S){if(_===yi){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let A=0;A<S.length;A++)if(S[A].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(It)},this.setViewport=function(S,A,X,k){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,A,X,k),_t.viewport(it.copy(It).multiplyScalar(ze()).round())},this.getScissor=function(S){return S.copy(qt)},this.setScissor=function(S,A,X,k){S.isVector4?qt.set(S.x,S.y,S.z,S.w):qt.set(S,A,X,k),_t.scissor(wt.copy(qt).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(S){_t.setScissorTest(Ut=S)},this.setOpaqueSort=function(S){Lt=S},this.setTransparentSort=function(S){Me=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,A=!0,X=!0){let k=0;if(S){let W=!1;if(K!==null){let mt=K.texture.format;W=p.has(mt)}if(W){let mt=K.texture.type,At=g.has(mt),Mt=D.getClearColor(),Ct=D.getClearAlpha(),Dt=Mt.r,$t=Mt.g,oe=Mt.b;At?(y[0]=Dt,y[1]=$t,y[2]=oe,y[3]=Ct,z.clearBufferuiv(z.COLOR,0,y)):(w[0]=Dt,w[1]=$t,w[2]=oe,w[3]=Ct,z.clearBufferiv(z.COLOR,0,w))}else k|=z.COLOR_BUFFER_BIT}A&&(k|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&z.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),D.dispose(),xt.dispose(),Y.dispose(),Xt.dispose(),Ht.dispose(),C.dispose(),ot.dispose(),G.dispose(),pt.dispose(),lt.dispose(),rt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ee),st.removeEventListener("sessionend",ye),ke.stop()};function et(S){S.preventDefault(),xl("WebGLRenderer: Context Lost."),N=!0}function gt(){xl("WebGLRenderer: Context Restored."),N=!1;let S=_e.autoReset,A=ut.enabled,X=ut.autoUpdate,k=ut.needsUpdate,W=ut.type;yt(),_e.autoReset=S,ut.enabled=A,ut.autoUpdate=X,ut.needsUpdate=k,ut.type=W}function nt(S){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Et(S){let A=S.target;A.removeEventListener("dispose",Et),ft(A)}function ft(S){Kt(S),Ht.remove(S)}function Kt(S){let A=Ht.get(S).programs;A!==void 0&&(A.forEach(function(X){rt.releaseProgram(X)}),S.isShaderMaterial&&rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,A,X,k,W,mt){A===null&&(A=te);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,Mt=ui(S,A,X,k,W);_t.setMaterial(k,At);let Ct=X.index,Dt=1;if(k.wireframe===!0){if(Ct=G.getWireframeAttribute(X),Ct===void 0)return;Dt=2}let $t=X.drawRange,oe=X.attributes.position,Bt=$t.start*Dt,ie=($t.start+$t.count)*Dt;mt!==null&&(Bt=Math.max(Bt,mt.start*Dt),ie=Math.min(ie,(mt.start+mt.count)*Dt)),Ct!==null?(Bt=Math.max(Bt,0),ie=Math.min(ie,Ct.count)):oe!=null&&(Bt=Math.max(Bt,0),ie=Math.min(ie,oe.count));let nn=ie-Bt;if(nn<0||nn===1/0)return;pt.setup(W,k,Mt,X,Ct);let De,Pe=J;if(Ct!==null&&(De=T.get(Ct),Pe=vt,Pe.setIndex(De)),W.isMesh)k.wireframe===!0?(_t.setLineWidth(k.wireframeLinewidth*ze()),Pe.setMode(z.LINES)):Pe.setMode(z.TRIANGLES);else if(W.isLine){let Ie=k.linewidth;Ie===void 0&&(Ie=1),_t.setLineWidth(Ie*ze()),W.isLineSegments?Pe.setMode(z.LINES):W.isLineLoop?Pe.setMode(z.LINE_LOOP):Pe.setMode(z.LINE_STRIP)}else W.isPoints?Pe.setMode(z.POINTS):W.isSprite&&Pe.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ie=W._multiDrawStarts,Ft=W._multiDrawCounts,Qn=W._multiDrawCount,we=Ct?T.get(Ct).bytesPerElement:1,Rr=Ht.get(k).currentProgram.getUniforms();for(let Bn=0;Bn<Qn;Bn++)Rr.setValue(z,"_gl_DrawID",Bn),Pe.render(Ie[Bn]/we,Ft[Bn])}else if(W.isInstancedMesh)Pe.renderInstances(Bt,nn,W.count);else if(X.isInstancedBufferGeometry){let Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ft=Math.min(X.instanceCount,Ie);Pe.renderInstances(Bt,nn,Ft)}else Pe.render(Bt,nn)};function Ue(S,A,X,k){F!==null&&S.isNodeMaterial&&F.setObject(k,S),de===!0&&Q.setState(S,X,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=hi,S.needsUpdate=!0,On(S,A,k),S.side=_s,S.needsUpdate=!0,On(S,A,k),S.side=Nn):On(S,A,k)}this.compile=function(S,A,X=null){X===null&&(X=S),F!==null&&F.renderStart(S,A,X),E=Y.get(X),E.init(A),M.push(E),X.traverseVisible(function(W){W.isLight&&W.layers.test(A.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),S!==X&&S.traverseVisible(function(W){W.isLight&&W.layers.test(A.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),$=this.localClippingEnabled,de=Q.init(this.clippingPlanes,$),de===!0&&Q.setGlobalState(this.clippingPlanes,A),F!==null&&ut.render(E.state.shadowsArray,X,A);let k=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let Mt=mt[At];Ue(Mt,X,A,W),k.add(Mt)}else Ue(mt,X,A,W),k.add(mt)}),E=M.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(S,A,X=null){let k=this.compile(S,A,X);return new Promise(W=>{function mt(){if(k.forEach(function(At){let Ct=Ht.get(At).currentProgram;(Ct===void 0||Ct.isReady())&&k.delete(At)}),k.size===0){W(S);return}setTimeout(mt,10)}he.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let We=null;function Oe(S){We&&We(S)}function Ee(){ke.stop()}function ye(){ke.start()}let ke=new cx;ke.setAnimationLoop(Oe),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(S){We=S,st.setAnimationLoop(S),S===null?ke.stop():ke.start()},st.addEventListener("sessionstart",Ee),st.addEventListener("sessionend",ye),this.render=function(S,A){if(A!==void 0&&A.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(S,A);let X=st.enabled===!0&&st.isPresenting===!0,k=P!==null&&(K===null||X)&&P.begin(R,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(A),A=st.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,A,K),E=Y.get(S,M.length),E.init(A),E.state.textureUnits=Xt.getTextureUnits(),M.push(E),ee.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?me.setFromArrayCamera(A):Vt.setFromProjectionMatrix(ee,Wi,A.reversedDepth),$=this.localClippingEnabled,de=Q.init(this.clippingPlanes,$),b=xt.get(S,x.length),b.init(),x.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Ae(At,A,-1/0,R.sortObjects)}Ae(S,A,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&b.sort(Lt,Me),Ge=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ge&&D.addToRenderList(b,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();let W=E.state.shadowsArray;if(ut.render(W,S,A),de===!0&&Q.endShadows(),(k&&P.hasRenderPass())===!1){let At=b.opaque,Mt=b.transmissive;if(E.setupLights(),A.isArrayCamera){let Ct=A.cameras;if(Mt.length>0)for(let Dt=0,$t=Ct.length;Dt<$t;Dt++){let oe=Ct[Dt];Un(At,Mt,S,oe)}Ge&&D.render(S);for(let Dt=0,$t=Ct.length;Dt<$t;Dt++){let oe=Ct[Dt];mn(b,S,oe,oe.viewport)}}else Mt.length>0&&Un(At,Mt,S,A),Ge&&D.render(S),mn(b,S,A)}K!==null&&O===0&&(Xt.updateMultisampleRenderTarget(K),Xt.updateRenderTargetMipmap(K)),k&&P.end(R),S.isScene===!0&&S.onAfterRender(R,S,A),pt.resetDefaultState(),q=-1,I=null,M.pop(),M.length>0?(E=M[M.length-1],Xt.setTextureUnits(E.state.textureUnits),de===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,F!==null&&F.renderEnd()};function Ae(S,A,X,k){if(S.visible===!1)return;if(S.layers.test(A.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(A);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let At=A.isArrayCamera?me:Vt;if(!S.frustumCulled||S.intersectsFrustum(At)){k&&ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ee);let Mt=ot.update(S),Ct=S.material;Ct.visible&&b.push(S,Mt,Ct,X,ve.z,null,A)}}else if(S.isMesh||S.isLine||S.isPoints){let At=A.isArrayCamera?me:Vt;if(!S.frustumCulled||S.intersectsFrustum(At)){let Mt=ot.update(S),Ct=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ve.copy(S.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ve.copy(Mt.boundingSphere.center)),ve.applyMatrix4(S.matrixWorld).applyMatrix4(ee)),Array.isArray(Ct)){let Dt=Mt.groups;for(let $t=0,oe=Dt.length;$t<oe;$t++){let Bt=Dt[$t],ie=Ct[Bt.materialIndex];ie&&ie.visible&&b.push(S,Mt,ie,X,ve.z,Bt,A)}}else Ct.visible&&b.push(S,Mt,Ct,X,ve.z,null,A)}}}let mt=S.children;for(let At=0,Mt=mt.length;At<Mt;At++)Ae(mt[At],A,X,k)}function mn(S,A,X,k){let{opaque:W,transmissive:mt,transparent:At}=S;E.setupLightsView(X),de===!0&&Q.setGlobalState(R.clippingPlanes,X),k&&_t.viewport(it.copy(k)),W.length>0&&Xe(W,A,X),mt.length>0&&Xe(mt,A,X),At.length>0&&Xe(At,A,X),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Un(S,A,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new xn(1,1,{generateMipmaps:!0,type:Bt?Fn:yi,minFilter:Zs,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let mt=E.state.transmissionRenderTarget[k.id],At=k.viewport||it;mt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(Z),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&D.render(X);let $t=R.toneMapping;R.toneMapping=xs;let oe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),de===!0&&Q.setGlobalState(R.clippingPlanes,k),Xe(S,X,k),Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ie=0,nn=A.length;ie<nn;ie++){let De=A[ie],{object:Pe,geometry:Ie,material:Ft,group:Qn}=De;if(Ft.side===Nn&&Pe.layers.test(k.layers)){let we=Ft.side;Ft.side=hi,Ft.needsUpdate=!0,He(Pe,X,k,Ie,Ft,Qn),Ft.side=we,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt))}R.setRenderTarget(Mt,Ct,Dt),R.setClearColor(Z,ct),oe!==void 0&&(k.viewport=oe),R.toneMapping=$t}function Xe(S,A,X){let k=A.isScene===!0?A.overrideMaterial:null;for(let W=0,mt=S.length;W<mt;W++){let At=S[W],{object:Mt,geometry:Ct,group:Dt}=At,$t=At.material;$t.allowOverride===!0&&k!==null&&($t=k),Mt.layers.test(X.layers)&&He(Mt,A,X,Ct,$t,Dt)}}function He(S,A,X,k,W,mt){F!==null&&W.isNodeMaterial&&F.setObject(S,W),S.onBeforeRender(R,A,X,k,W,mt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(R,A,X,k,S,mt),W.transparent===!0&&W.side===Nn&&W.forceSinglePass===!1?(W.side=hi,W.needsUpdate=!0,R.renderBufferDirect(X,A,k,W,S,mt),W.side=_s,W.needsUpdate=!0,R.renderBufferDirect(X,A,k,W,S,mt),W.side=Nn):R.renderBufferDirect(X,A,k,W,S,mt),S.onAfterRender(R,A,X,k,W,mt)}function qe(S){let A=0;for(let X of S)X.texture!==null&&A++;return A}function On(S,A,X){A.isScene!==!0&&(A=te);let k=Ht.get(S),W=E.state.lights,mt=E.state.shadowsArray,At=W.state.version,Mt=rt.getParameters(S,W.state,mt,A,X,E.state.lightProbeGridArray),Ct=rt.getProgramCacheKey(Mt),Dt=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?A.environment:null,k.fog=A.fog;let $t=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=C.get(S.envMap||k.environment,$t),k.envMapRotation=k.environment!==null&&S.envMap===null?A.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",Et),Dt=new Map,k.programs=Dt,k.programVariants=new Map);let oe=Dt.get(Ct);if(oe!==void 0){if(k.currentProgram===oe&&k.lightsStateVersion===At)return Ye(S,Mt),oe}else Mt.uniforms=rt.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,X,Mt),S.onBeforeCompile(Mt,R),oe=rt.acquireProgram(Mt,Ct),Dt.set(Ct,oe),k.uniforms=Mt.uniforms;let Bt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),Ye(S,Mt),k.needsLights=St(S),k.lightsStateVersion=At,k.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.sunLights.value=W.state.sun,Bt.sunLightShadows.value=W.state.sunShadow,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.sunShadowMatrix.value=W.state.sunShadowMatrix,Bt.sunShadowCascade.value=W.state.sunShadowCascade,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=qe(E.state.lightProbeGridArray),k.currentProgram=oe,k.uniformsList=null,oe}function Ts(S,A,X,k,W){let mt=Ht.get(S),At=mt.currentProgram.id+","+k+","+W,Mt=mt.programVariants.get(At);return Mt===void 0?(Mt=On(S,A,X),mt.programVariants.set(At,Mt)):(mt.currentProgram=Mt,mt.uniformsList=null,mt.outputColorSpace=k,mt.toneMapping=W),Mt}function cn(S){if(S.uniformsList===null){let A=S.currentProgram.getUniforms();S.uniformsList=_a.seqWithValue(A.seq,S.uniforms)}return S.uniformsList}function Ye(S,A){let X=Ht.get(S);X.outputColorSpace=A.outputColorSpace,X.batching=A.batching,X.batchingColor=A.batchingColor,X.instancing=A.instancing,X.instancingColor=A.instancingColor,X.instancingMorph=A.instancingMorph,X.skinning=A.skinning,X.morphTargets=A.morphTargets,X.morphNormals=A.morphNormals,X.morphColors=A.morphColors,X.morphTargetsCount=A.morphTargetsCount,X.numClippingPlanes=A.numClippingPlanes,X.numIntersection=A.numClipIntersection,X.vertexAlphas=A.vertexAlphas,X.vertexTangents=A.vertexTangents,X.toneMapping=A.toneMapping}function ui(S,A,X,k,W){A.isScene!==!0&&(A=te),Xt.resetTextureUnits();let mt=A.fog,At=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?A.environment:null,Mt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ue.workingColorSpace,Ct=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Dt=C.get(k.envMap||At,Ct),$t=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,oe=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Bt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,nn=!!X.morphAttributes.color,De=xs;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(De=R.toneMapping);let Pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ie=Pe!==void 0?Pe.length:0,Ft=Ht.get(k),Qn=E.state.lights;if(de===!0&&($===!0||S!==I)){let Ke=S===I&&k.id===q;Q.setState(k,S,Ke)}let we=!1,Rr=!1;k.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Qn.state.version||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==Dt||k.fog===!0&&Ft.fog!==mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Q.numPlanes||Ft.numIntersection!==Q.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==oe||Ft.morphTargets!==Bt||Ft.morphNormals!==ie||Ft.morphColors!==nn||Ft.morphTargetsCount!==Ie||Ft.numLightProbeGrids!==qe(E.state.lightProbeGridArray)?we=!0:(Ft.outputColorSpace!==Mt||Ft.toneMapping!==De)&&(Rr=!0):(we=!0,Ft.__version=k.version);let Bn=Ft.currentProgram;(we===!0||Rr===!0)&&(Bn=Rr===!0?Ts(k,A,W,Mt,De):On(k,A,W),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Bn,Ft));let dc=!1,js=!1,Cr=!1,Se=Bn.getUniforms(),Cn=Ft.uniforms;if(_t.useProgram(Bn.program)&&(dc=!0,js=!0,Cr=!0),k.id!==q&&(q=k.id,js=!0),dc||I!==S){_t.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(z,"projectionMatrix",S.projectionMatrix),Se.setValue(z,"viewMatrix",S.matrixWorldInverse);let Sn=Se.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,Je.setFromMatrixPosition(S.matrixWorld)),Yt.logarithmicDepthBuffer&&Se.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Se.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),I!==S&&(I=S,js=!0,Cr=!0)}if(Ft.needsLights&&(Qn.state.sunShadowMap.length>0&&Se.setValue(z,"sunShadowMap",Qn.state.sunShadowMap,Xt),Qn.state.directionalShadowMap.length>0&&Se.setValue(z,"directionalShadowMap",Qn.state.directionalShadowMap,Xt),Qn.state.spotShadowMap.length>0&&Se.setValue(z,"spotShadowMap",Qn.state.spotShadowMap,Xt),Qn.state.pointShadowMap.length>0&&Se.setValue(z,"pointShadowMap",Qn.state.pointShadowMap,Xt)),W.isSkinnedMesh){Se.setOptional(z,W,"bindMatrix"),Se.setOptional(z,W,"bindMatrixInverse");let Ke=W.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Se.setValue(z,"boneTexture",Ke.boneTexture,Xt))}W.isBatchedMesh&&(Se.setOptional(z,W,"batchingTexture"),Se.setValue(z,"batchingTexture",W._matricesTexture,Xt),Se.setOptional(z,W,"batchingIdTexture"),Se.setValue(z,"batchingIdTexture",W._indirectTexture,Xt),Se.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(z,"batchingColorTexture",W._colorsTexture,Xt));let Ji=X.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&j.update(W,X,Bn),(js||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,Se.setValue(z,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&A.environment!==null&&(Cn.envMapIntensity.value=A.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=Uw()),js){if(Se.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ft.needsLights&&tt(Cn,Cr),mt&&k.fog===!0&&ht.refreshFogUniforms(Cn,mt),ht.refreshMaterialUniforms(Cn,k,dt,Rt,E.state.transmissionRenderTarget[S.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ke=v,Sn=0;for(let ws of E.state.lightProbeGridArray)ws.texture!==null&&(Ke.textures[Sn]=ws.texture,Ke.min[Sn]=ws.boundingBox.min,Ke.max[Sn]=ws.boundingBox.max,Ke.resolution[Sn]=ws.resolution,Sn++);for(let ws in Ke)Ke[ws].length=Sn;Cn.probesSH.value=Ke.textures,Cn.probesMin.value=Ke.min,Cn.probesMax.value=Ke.max,Cn.probesResolution.value=Ke.resolution}_a.upload(z,cn(Ft),Cn,Xt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(_a.upload(z,cn(Ft),Cn,Xt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Se.setValue(z,"center",W.center),Se.setValue(z,"modelViewMatrix",W.modelViewMatrix),Se.setValue(z,"normalMatrix",W.normalMatrix),Se.setValue(z,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let Ke=k.uniformsGroups;for(let Sn=0,ws=Ke.length;Sn<ws;Sn++){let gm=Ke[Sn];lt.update(gm,Bn),lt.bind(gm,Bn)}}return Bn}function tt(S,A){S.ambientLightColor.needsUpdate=A,S.lightProbe.needsUpdate=A,S.sunLights.needsUpdate=A,S.sunLightShadows.needsUpdate=A,S.directionalLights.needsUpdate=A,S.directionalLightShadows.needsUpdate=A,S.pointLights.needsUpdate=A,S.pointLightShadows.needsUpdate=A,S.spotLights.needsUpdate=A,S.spotLightShadows.needsUpdate=A,S.rectAreaLights.needsUpdate=A,S.hemisphereLights.needsUpdate=A}function St(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,A,X){let k=Ht.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ht.get(S.texture).__webglTexture=A,Ht.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,A){let X=Ht.get(S);X.__webglFramebuffer=A,X.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(S,A=0,X=0){K=S,V=A,O=X;let k=null,W=!1,mt=!1;if(S){let Mt=Ht.get(S);if(Mt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),it.copy(S.viewport),wt.copy(S.scissor),kt=S.scissorTest,_t.viewport(it),_t.scissor(wt),_t.setScissorTest(kt),q=-1;return}else if(Mt.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(Mt.__hasExternalTextures)Xt.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $t=S.depthTexture;if(Mt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}let Ct=S.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(mt=!0);let Dt=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[A])?k=Dt[A][X]:k=Dt[A],W=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?k=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?k=Dt[X]:k=Dt,it.copy(S.viewport),wt.copy(S.scissor),kt=S.scissorTest}else it.copy(It).multiplyScalar(dt).floor(),wt.copy(qt).multiplyScalar(dt).floor(),kt=Ut;if(X!==0&&(k=H),_t.bindFramebuffer(z.FRAMEBUFFER,k)&&_t.drawBuffers(S,k),_t.viewport(it),_t.scissor(wt),_t.setScissorTest(kt),W){let Mt=Ht.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+A,Mt.__webglTexture,X)}else if(mt){let Mt=A;for(let Ct=0;Ct<S.textures.length;Ct++){let Dt=Ht.get(S.textures[Ct]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ct,Dt.__webglTexture,X,Mt)}}else if(S!==null&&X!==0){let Mt=Ht.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,X)}q=-1};function Nt(S){let A=Ht.get(S);return(A.__readFormat!==S.format||A.__readType!==S.type)&&(A.__readFormat=S.format,A.__readType=S.type,A.__formatReadable=Yt.textureFormatReadable(S.format),A.__typeReadable=Yt.textureTypeReadable(S.type)),A}this.readRenderTargetPixels=function(S,A,X,k,W,mt,At,Mt=0){if(!(S&&S.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){_t.bindFramebuffer(z.FRAMEBUFFER,Ct);try{let Dt=S.textures[Mt],$t=Dt.format,oe=Dt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Bt=Nt(Dt);if(Bt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=S.width-k&&X>=0&&X<=S.height-W&&z.readPixels(A,X,k,W,at.convert($t),at.convert(oe),mt)}finally{let Dt=K!==null?Ht.get(K).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,A,X,k,W,mt,At,Mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(A>=0&&A<=S.width-k&&X>=0&&X<=S.height-W){_t.bindFramebuffer(z.FRAMEBUFFER,Ct);let Dt=S.textures[Mt],$t=Dt.format,oe=Dt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Bt=Nt(Dt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(A,X,k,W,at.convert($t),at.convert(oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let nn=K!==null?Ht.get(K).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,nn);let De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await D_(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ie),z.deleteSync(De),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,A=null,X=0){let k=Math.pow(2,-X),W=Math.floor(S.image.width*k),mt=Math.floor(S.image.height*k),At=A!==null?A.x:0,Mt=A!==null?A.y:0;Xt.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,At,Mt,W,mt),_t.unbindTexture()},this.copyTextureToTexture=function(S,A,X=null,k=null,W=0,mt=0){let At,Mt,Ct,Dt,$t,oe,Bt,ie,nn,De=S.isCompressedTexture?S.mipmaps[mt]:S.image;if(X!==null)At=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,$t=X.min.y,oe=X.isBox3?X.min.z:0;else{let Se=Math.pow(2,-W);At=Math.floor(De.width*Se),Mt=Math.floor(De.height*Se),S.isDataArrayTexture?Ct=De.depth:S.isData3DTexture?Ct=Math.floor(De.depth*Se):Ct=1,Dt=0,$t=0,oe=0}k!==null?(Bt=k.x,ie=k.y,nn=k.z):(Bt=0,ie=0,nn=0);let Pe=at.convert(A.format),Ie=at.convert(A.type),Ft;A.isData3DTexture?(Xt.setTexture3D(A,0),Ft=z.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Xt.setTexture2DArray(A,0),Ft=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(A,0),Ft=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,A.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,A.unpackAlignment);let Qn=_t.getParameter(z.UNPACK_ROW_LENGTH),we=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),Rr=_t.getParameter(z.UNPACK_SKIP_PIXELS),Bn=_t.getParameter(z.UNPACK_SKIP_ROWS),dc=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Dt),_t.pixelStorei(z.UNPACK_SKIP_ROWS,$t),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let js=S.isDataArrayTexture||S.isData3DTexture,Cr=A.isDataArrayTexture||A.isData3DTexture;if(S.isDepthTexture){let Se=Ht.get(S),Cn=Ht.get(A),Ji=Ht.get(Se.__renderTarget),Ke=Ht.get(Cn.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Ji.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Sn=0;Sn<Ct;Sn++)js&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(S).__webglTexture,W,oe+Sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,mt,nn+Sn)),z.blitFramebuffer(Dt,$t,Dt+At,$t+Mt,Bt,ie,Bt+At,ie+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Ht.has(S)){let Se=Ht.get(S),Cn=Ht.get(A);_t.bindFramebuffer(z.READ_FRAMEBUFFER,L),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let Ji=0;Ji<Ct;Ji++)js?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Se.__webglTexture,W,oe+Ji):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Se.__webglTexture,W),Cr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Cn.__webglTexture,mt,nn+Ji):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Cn.__webglTexture,mt),W!==0?z.blitFramebuffer(Dt,$t,Dt+At,$t+Mt,Bt,ie,Bt+At,ie+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):Cr?z.copyTexSubImage3D(Ft,mt,Bt,ie,nn+Ji,Dt,$t,At,Mt):z.copyTexSubImage2D(Ft,mt,Bt,ie,Dt,$t,At,Mt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Cr?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Ft,mt,Bt,ie,nn,At,Mt,Ct,Pe,Ie,De.data):A.isCompressedArrayTexture?z.compressedTexSubImage3D(Ft,mt,Bt,ie,nn,At,Mt,Ct,Pe,De.data):z.texSubImage3D(Ft,mt,Bt,ie,nn,At,Mt,Ct,Pe,Ie,De):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,Bt,ie,At,Mt,Pe,Ie,De.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,Bt,ie,De.width,De.height,Pe,De.data):z.texSubImage2D(z.TEXTURE_2D,mt,Bt,ie,At,Mt,Pe,Ie,De);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Qn),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Rr),_t.pixelStorei(z.UNPACK_SKIP_ROWS,Bn),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,dc),mt===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&z.generateMipmap(Ft),_t.unbindTexture()},this.initRenderTarget=function(S){Ht.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),_t.unbindTexture()},this.resetState=function(){V=0,O=0,K=null,_t.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function yx({renderer:s,maxDpr:t=Math.min(window.devicePixelRatio||1,1.75),minDpr:e=1,minFps:n=42,onLevel:i=()=>{},warmup:r=900,maxLevel:o=4}={}){let a=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,l=a?Math.max(e,t*.8):t,c=a?1:0,h=()=>{s.setPixelRatio(l),i(c,l)};a&&h();let d=0,f=0,u=0,m=0,_=0,p=0;return{get level(){return c},get dpr(){return l},weak:a,frame(y=performance.now()){if(!m){m=y,u=y;return}let w=y-u;if(u=y,document.hidden||w>250){d=0,f=0,p=0;return}if(!(y-m<r||c>=o)){if(!d){d=y,f=0;return}if(f++,y-d>1200){let v=f*1e3/(y-d);if(d=y,f=0,p=v<n?p+1:0,_>=6&&p===1&&v>=n*.7)return;v<n&&l>e+.01?(l=Math.max(e,l*.75),c++,_=0,h()):v<n*.7&&c<o?(c++,_=0,i(c,l)):_=Math.min(7,_+1)}}}}}var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bw=new so(-1,1,1,-1,0,1),tm=class extends un{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}},zw=new tm,wr=class{constructor(t){this._mesh=new ne(zw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Sa=class extends Di{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof an?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ks.clone(t.uniforms),this.material=new an({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new wr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lc=class extends Di{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},af=class extends Di{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var lf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sa(ya),this.copyPass.material.blending=Ys,this.timer=new Gl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lc!==void 0&&(o instanceof lc?n=!0:o instanceof af&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cf=class extends Di{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Sx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ma=class s extends Di{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new xn(r,o,{type:Fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new xn(r,o,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Sx;this.highPassUniforms=Ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(ya.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,premultipliedAlpha:!0,blending:Zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new $n,this._fsQuad=new wr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new an({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ma.BlurDirectionX=new bt(1,0);Ma.BlurDirectionY=new bt(0,1);var cc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hf=class extends Di{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ks.clone(cc.uniforms),this.material=new ca({name:cc.name,uniforms:this.uniforms,vertexShader:cc.vertexShader,fragmentShader:cc.fragmentShader}),this._fsQuad=new wr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Zl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ms=(s,t,e)=>Math.min(e,Math.max(t,s)),Kn=(s,t,e)=>s+(t-s)*e,kw=s=>s*s*(3-2*s)*.54+s*s*s*(10+s*(6*s-15))*.46,uf=(s,t,e)=>Math.exp(-((s-t)*(s-t))/(2*e*e)),Hw=s=>{let t=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]},Ni={clash:.594,touch:.735,lampOff:.772},ff=[{p:0,cam:[.34,1.2,.98],tgt:[-.12,1.12,0],fov:30,aPos:[.16,1.04,0],aDir:[-.92,.38,.06],aRoll:.6,bPos:[-9,1.04,0],bDir:[1,.1,0],bRoll:0,mA:[3.2,1.62,0],mAy:-1.5708,mB:[-9.5,1.62,0],mBy:1.5708,piste:0,bloom:.32,aberr:.6,blur:0,vig:1.1,expo:1,day:0,ox:0,oy:-.04,moy:.13,mz:2.6},{p:.15,cam:[.5,1.22,.95],tgt:[0,1.64,-.3],fov:38,aPos:[0,1.3,-.22],aDir:[.02,1,.05],aRoll:0,bPos:[-7,1.04,0],bDir:[1,.1,0],bRoll:0,mA:[3.2,1.62,0],mAy:-1.5708,mB:[-7.5,1.62,0],mBy:1.5708,piste:.1,bloom:.3,aberr:.4,blur:0,vig:1,expo:1,day:0,ox:.2,oy:0,moy:.1,mz:1.45},{p:.3,cam:[0,.8,4.7],tgt:[0,1.16,0],fov:38,aPos:[1.3,1.04,0],aDir:[-1,.14,0],aRoll:.3,bPos:[-1.3,1.04,0],bDir:[1,.14,0],bRoll:-.3,mA:[1.92,1.62,0],mAy:-1.5708,mB:[-1.92,1.62,0],mBy:1.5708,piste:1,bloom:.3,aberr:.35,blur:0,vig:1,expo:1,day:0,ox:0,oy:.1,moy:.2,mz:1.9},{p:.45,cam:[1.75,1.16,.32],tgt:[-.2,1.02,0],fov:30,aPos:[1.24,1.05,0],aDir:[-1,.2,.1],aRoll:.5,bPos:[-.34,.98,.02],bDir:[1,-.02,0],bRoll:-.2,mA:[1.88,1.62,0],mAy:-1.5708,mB:[-1,1.36,.02],mBy:1.5708,piste:1,bloom:.34,aberr:1.2,blur:1,vig:1.15,expo:1,day:0,ox:.18,oy:0,moy:.14,mz:1.35},{p:.58,cam:[.98,1.32,.78],tgt:[.62,1.15,.04],fov:28,aPos:[1.18,1.03,0],aDir:[-.95,.3,.08],aRoll:1.1,bPos:[-.3,.99,.02],bDir:[.97,.22,.06],bRoll:-.2,mA:[1.86,1.6,0],mAy:-1.5708,mB:[-.98,1.37,.02],mBy:1.5708,piste:1,bloom:.45,aberr:1.4,blur:.2,vig:1.25,expo:1,day:0,ox:-.2,oy:0,moy:.14,mz:1.5},{p:.73,cam:[-.25,.98,2.05],tgt:[-.92,1.33,0],fov:34,aPos:[-.62,1.17,0],aDir:[-1,.25,0],aRoll:.2,bPos:[-1.15,1.02,.25],bDir:[.8,.35,.45],bRoll:-.6,mA:[.2,1.4,0],mAy:-1.5708,mB:[-1.62,1.58,.04],mBy:1.5708,piste:1,bloom:.5,aberr:.9,blur:.35,vig:1.1,expo:1,day:0,ox:.18,oy:0,moy:.14,mz:1.55},{p:.8,cam:[1.96,1.63,0],tgt:[-3,1.4,0],fov:54,aPos:[1.3,1.04,0],aDir:[-1,.12,0],aRoll:.2,bPos:[-1.3,1.04,0],bDir:[1,.12,0],bRoll:-.3,mA:[1.92,1.62,0],mAy:-1.5708,mB:[-1.92,1.62,0],mBy:1.5708,piste:1,bloom:.4,aberr:.8,blur:0,vig:1.2,expo:1.35,day:0,ox:0,oy:0,moy:0,mz:1},{p:.89,cam:[.95,1.3,1.55],tgt:[.06,1.16,.05],fov:32,aPos:[.2,.98,.2],aDir:[-.42,.9,.12],aRoll:.4,bPos:[-3.4,1.04,-1.2],bDir:[1,.12,0],bRoll:-.3,mA:[3.2,1.62,-.5],mAy:-1.5708,mB:[-4.2,1.62,-1.2],mBy:1.5708,piste:1,bloom:.25,aberr:.3,blur:0,vig:.8,expo:1,day:1,ox:-.25,oy:0,moy:.16,mz:1.5},{p:1,cam:[-.45,1.34,1.7],tgt:[.06,1.16,.05],fov:32,aPos:[.2,.98,.2],aDir:[-.42,.9,.12],aRoll:.9,bPos:[-3.4,1.04,-1.2],bDir:[1,.12,0],bRoll:-.3,mA:[3.2,1.62,-.5],mAy:-1.5708,mB:[-4.2,1.62,-1.2],mBy:1.5708,piste:1,bloom:.25,aberr:.25,blur:0,vig:.75,expo:1,day:1,ox:-.2,oy:0,moy:.16,mz:1.5}];function Vw(s){let t=0;for(;t<ff.length-2&&s>ff[t+1].p;)t++;let e=ff[t],n=ff[t+1],i=kw(Ms((s-e.p)/(n.p-e.p),0,1)),r={seg:t,t:i};for(let o in e)o!=="p"&&(Array.isArray(e[o])?r[o]=e[o].map((a,l)=>Kn(a,n[o][l],i)):r[o]=Kn(e[o],n[o],i));return r}var rs=.88,df=56,Ss=8,Gw={foil:[[.0045,0],[.0045,.0035],[0,.0045],[-.0045,.0035],[-.0045,0],[-.0045,-.0035],[0,-.0045],[.0045,-.0035]],epee:[[.0062,0],[.0048,.0042],[.0016,.0016],[-.0042,.0062],[-.0062,0],[-.0042,-.0062],[.0016,-.0016],[.0048,-.0042]],sabre:[[.0085,0],[.0075,.0016],[0,.0021],[-.0075,.0016],[-.0085,0],[-.0075,-.0016],[0,-.0021],[.0075,-.0016]]};function em(s){let t=[],e=[],n=[],i=Gw[s],r=[[rs+.001,s==="sabre"?.0028:.0032],[rs+.012,s==="sabre"?.0026:.0036],[rs+.016,s==="sabre"?.0016:.003],[rs+.018,1e-4]],o=df+r.length;for(let l=0;l<o;l++){let c,h,d=!1,f=0;if(l<df){let u=l/(df-1);c=u*rs,h=Kn(1,s==="sabre"?.32:.42,Math.pow(u,.75))}else{let u=r[l-df];c=u[0],f=u[1],d=!0}for(let u=0;u<Ss;u++){let m,_;if(d){let p=u/Ss*Math.PI*2;m=Math.cos(p)*f,_=Math.sin(p)*f}else m=i[u][0]*h,_=i[u][1]*h;t.push(c-0,m,_),e.push(c/rs,u/Ss)}}for(let l=0;l<o-1;l++)for(let c=0;c<Ss;c++){let h=l*Ss+c,d=l*Ss+(c+1)%Ss,f=(l+1)*Ss+c,u=(l+1)*Ss+(c+1)%Ss;n.push(h,f,d,d,f,u)}let a=new un;return a.setAttribute("position",new Te(t,3)),a.setAttribute("uv",new Te(e,2)),a.setIndex(n),a}function Mx(s,t){return s.morphAttributes.position=t.map(e=>e.attributes.position),s.morphTargetsRelative=!1,s.computeVertexNormals(),s}function Ww(s,t,e){let n=[];for(let r=0;r<22;r++){let o=r/21,a=.006+(s-.006)*Math.sin(o*Math.PI/2),l=t*Math.cos(o*Math.PI/2)*(1-e*o*o);n.push(new bt(a,l))}return n.push(new bt(s+.0025,-.001)),n.push(new bt(s+.001,-.004)),n}function nm(s,t,e){let n=new aa(Ww(s,t,e),64);return n.rotateZ(-Math.PI/2),n}function bx(s){let t=new Xi,e=new ne(Mx(em("foil"),[em("epee"),em("sabre")]),s.blade);e.morphTargetInfluences=[0,0];let n=new ne(Mx(nm(.048,.03,.1),[nm(.068,.052,.05),nm(.056,.028,.3)]),s.guard);n.morphTargetInfluences=[0,0],n.position.x=-.004;let i=new ne(new Nl(.044,48),s.pad);i.rotation.y=-Math.PI/2,i.position.x=-.006;let r=new no([new U(-.008,0,0),new U(-.08,.004,0),new U(-.17,-.002,0)]),o=new ne(new la(r,24,.0115,14,!1),s.grip);o.scale.z=.8;let a=new ne(new eo(.009,.012,.018,20).rotateZ(Math.PI/2),s.guard);a.position.x=-.012;let l=new ne(new aa([0,.009,.012,.013,.012,.007,0].map((d,f)=>new bt(d,-f*.007)),24).rotateZ(Math.PI/2),s.guard);l.position.x=-.172;let c=new no([new U(-.004,-.052,0),new U(-.06,-.078,0),new U(-.14,-.06,0),new U(-.18,-.02,0)]),h=new ne(new la(c,40,.0042,10,!1),s.guard);return h.scale.set(1,.001,1),h.visible=!1,t.add(e,n,i,o,a,l,h),t.userData={blade:e,bell:n,bow:h},t}function Tx(s,t){let e=Ms(1-Math.abs(t-1),0,1),n=Ms(t-1,0,1),{blade:i,bell:r,bow:o}=s.userData;i.morphTargetInfluences[0]=e,i.morphTargetInfluences[1]=n,r.morphTargetInfluences[0]=e,r.morphTargetInfluences[1]=n,o.visible=n>.01,o.scale.y=Math.max(.001,n)}function ba(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Il(i);return n&&(r.colorSpace=Zn),r.anisotropy=8,r}function Xw(){let s=ba(512,512,(t,e,n)=>{t.fillStyle="#2a2d31",t.fillRect(0,0,e,n);for(let i=0;i<n;i+=4)t.fillStyle=i%8?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.18)",t.fillRect(0,i,e,2);for(let i=0;i<e;i+=4)t.fillStyle=i%8?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.12)",t.fillRect(i,0,2,n);for(let i=0;i<2400;i++)t.fillStyle=`rgba(${Math.random()>.5?255:0},${Math.random()>.5?255:0},255,${Math.random()*.04})`,t.fillRect(Math.random()*e,Math.random()*n,2,1)});return s.wrapS=s.wrapT=vr,s.repeat.set(28,3.6),s}function wx(){return ba(256,256,(s,t,e)=>{s.fillStyle="#fff",s.fillRect(0,0,t,e),s.fillStyle="#000";let n=32;for(let i=0;i<e;i+=n)for(let r=0;r<t;r+=n)s.fillRect(r+6,i+6,n-12,n-12)},!1)}function im(){return ba(128,128,(s,t,e)=>{let n=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,t,e)})}function qw(s){let t=new sa;t.background=new Gt(197380);let e=new xi(1,1),n=(o,a,l,c,h)=>{let d=new ne(e,new $n({color:new Gt(c).multiplyScalar(h),side:Nn}));d.scale.set(o,a,1),d.position.set(...l),d.lookAt(0,0,0),t.add(d)};for(let o=-1;o<=1;o++)n(9,.3,[o*.2,6,o*1.6],16777215,3.2);n(.5,5,[6,1.2,1],16773599,2.2),n(.4,5,[-6,1,-1.5],14674431,1.8),n(5,2.2,[0,.8,6],16777215,.7),n(5,2.2,[0,.8,-6],12569046,.35),n(8,8,[0,-5,0],1382171,1);let i=new xa(s),r=i.fromScene(t,.02).texture;return i.dispose(),r}var Yw={uniforms:{tDiffuse:{value:null},uTime:{value:0},uAberr:{value:.5},uBlur:{value:0},uBlurC:{value:new bt(.5,.5)},uVig:{value:1},uFlash:{value:0},uLamp:{value:0},uLampCol:{value:new Gt(1557099)},uGrain:{value:.012},uDay:{value:0},uRes:{value:new bt(1,1)},uSlash:{value:0},uFP:{value:new bt(.5,.5)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime,uAberr,uBlur,uVig,uFlash,uLamp,uGrain,uDay,uSlash; uniform vec2 uBlurC,uRes,uFP; uniform vec3 uLampCol;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    vec3 samp(vec2 uv, vec2 d){
      float a=uAberr*0.0025;
      return vec3(texture2D(tDiffuse, uv + d*a).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d*a).b);
    }
    void main(){
      vec2 d = vUv-0.5; float r = length(d*vec2(uRes.x/uRes.y,1.0));
      vec2 dir = normalize(d+1e-5)*min(r,1.0);
      vec3 col = vec3(0.0);
      // Zoom-/Richtungsblur (Ausfall): 10 Taps zum Bildzentrum
      float bl = uBlur*0.045;
      for(int i=0;i<10;i++){ float t=float(i)/9.0; col += samp(vUv - (vUv-uBlurC)*bl*t, dir); }
      col/=10.0;
      // Melderlicht flutet die Szene
      float luma = dot(col, vec3(0.2126,0.7152,0.0722));
      col += uLampCol * uLamp * (0.10 + 0.55*(1.0-smoothstep(0.0,0.6,luma))) * (1.2 - r);
      col = mix(col, col*vec3(0.85,1.05,0.92), uLamp*0.35);
      // Blitz des Klingenkontakts
      vec2 fd=(vUv-uFP)*vec2(uRes.x/uRes.y,1.0); float fr=length(fd);
      col += vec3(1.0,0.97,0.92)*uFlash*(0.06 + 1.6*exp(-fr*fr*70.0) + 0.6*exp(-abs(fd.y)*90.0)*exp(-abs(fd.x)*2.5));
      // Schnittlinie (Seiten\xFCbergang)
      float sl = abs((vUv.x - 0.5) * 0.55 + (vUv.y - 0.5)) ; col += vec3(1.0)*uSlash*smoothstep(0.004,0.0,sl);
      // Vignette (tags weicher), Grain
      float v = 1.0-smoothstep(0.25, 1.15, r*uVig);
      col *= mix(0.35, 1.0, mix(v, 1.0, uDay*0.6));
      col += (h(vUv*uRes)-0.5)*uGrain*(1.0-uDay*0.5);
      gl_FragColor = vec4(col, 1.0);
    }`};function Ex(s,t={}){let e=!!t.mobile,n=new sf({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=e?1.5:1.6;n.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),n.toneMapping=oo,n.toneMappingExposure=1,n.outputColorSpace=Zn;let r=new sa,o=new Gt(460810),a=new Gt(15197663);r.background=o.clone(),r.fog=new Ml(460810,.085);let l=qw(n);r.environment=l;let c=new Dn(32,1,.01,80),h=new Xi;h.add(c),r.add(h);let d=()=>new ha({color:13817563,metalness:1,roughness:.2,anisotropy:.85,anisotropyRotation:0,clearcoat:.3,clearcoatRoughness:.15,flatShading:!0,envMapIntensity:1.35}),f=[{value:0},{value:0}],u=tt=>{let St=d();return St.onBeforeCompile=Nt=>{Nt.uniforms.uBend=f[tt],Nt.vertexShader=`uniform float uBend;
`+Nt.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
        { float bx = clamp(transformed.x / ${rs.toFixed(3)}, 0.0, 1.05); transformed.y -= uBend * bx * bx * ${rs.toFixed(3)}; }`)},St},m=new ha({color:12172997,metalness:1,roughness:.3,anisotropy:.5,side:Nn,envMapIntensity:1.2}),_=new vi({color:1775122,roughness:.62,metalness:0}),p=new vi({color:855311,roughness:.95,side:Nn}),g=bx({blade:u(0),guard:m,grip:_,pad:p}),y=bx({blade:u(1),guard:m.clone(),grip:_,pad:p});r.add(g,y);let w=new vi({map:Xw(),color:10133672,metalness:.75,roughness:.42,envMapIntensity:.7}),v=new ne(new xi(14,1.8),w);v.rotation.x=-Math.PI/2,v.position.y=.002,r.add(v);let b=new ne(new xi(80,80),new vi({color:723983,roughness:.78,metalness:.2,envMapIntensity:.4}));b.rotation.x=-Math.PI/2,r.add(b);let E=new $n({color:15921386,toneMapped:!1}),x=new $n({color:15017515,toneMapped:!1,transparent:!0,opacity:.5}),M=[],P=(tt,St,Nt,S,A)=>{let X=new ne(new xi(St,Nt),S);X.rotation.x=-Math.PI/2,X.position.set(tt,.004,0),X.userData.delay=A,r.add(X),M.push(X)};P(0,.05,1.8,E,0),P(2,.05,1.8,E,.15),P(-2,.05,1.8,E,.15),P(5,.05,1.8,E,.3),P(-5,.05,1.8,E,.3),P(6,2,1.8,x,.4),P(-6,2,1.8,x,.4),P(7,.05,1.8,E,.5),P(-7,.05,1.8,E,.5);let R=new ne(new xi(14,.02),E);R.rotation.x=-Math.PI/2,R.position.set(0,.004,.9);let N=R.clone();N.position.z=-.9,r.add(R,N);let F=new $n({color:new Gt(1,1,1).multiplyScalar(4),toneMapped:!0}),H=new an({transparent:!0,depthWrite:!1,blending:Zi,side:_s,uniforms:{uI:{value:.12},uCol:{value:new Gt(14673648)}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY=uv.y; vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",fragmentShader:"uniform float uI; uniform vec3 uCol; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f=pow(abs(dot(vN,vV)),1.6); gl_FragColor=vec4(uCol*uI*f*smoothstep(0.0,0.9,vY)*(0.3+0.7*vY),1.0); }"});for(let tt of[-3.2,0,3.2]){let St=new ne(new qi(2.2,.05,.12),F);St.position.set(tt,4.6,0),r.add(St);let Nt=new ne(new eo(.25,1.6,4.6,40,1,!0),H);Nt.position.set(tt,2.3,0),r.add(Nt)}let L=new Xi,B=new ne(new qi(.46,.16,.14),new vi({color:1579292,roughness:.5,metalness:.4})),V=new ne(new eo(.012,.012,.9,10),new vi({color:1710878,roughness:.6,metalness:.3}));V.position.y=-.5;let O=new $n({color:3804173,toneMapped:!1}),K=new $n({color:731930,toneMapped:!1}),q=new ne(new qi(.15,.09,.01),O);q.position.set(-.11,0,.072);let I=new ne(new qi(.15,.09,.01),K);I.position.set(.11,0,.072),L.add(B,V,q,I),L.position.set(0,.95,-1.7),r.add(L);let it=new kl(1557099,0,6,1.6);it.position.set(.1,1.2,-1.2),r.add(it);let wt=new zl(16777215,14,12,.6,.7,1.4);wt.position.set(.5,4.4,1.2),wt.target.position.set(0,1,0),r.add(wt,wt.target);let kt=new Hl(12374783,.8);kt.position.set(-3,2,-3),r.add(kt),r.add(new Vl(16777215,.08));let Z=e?380:700,ct=new Float32Array(Z*3),Tt=new Float32Array(Z);for(let tt=0;tt<Z;tt++)ct[tt*3]=(Math.random()-.5)*9,ct[tt*3+1]=Math.random()*4.2,ct[tt*3+2]=(Math.random()-.5)*3.2,Tt[tt]=Math.random();let Rt=new un;Rt.setAttribute("position",new wn(ct,3)),Rt.setAttribute("seed",new wn(Tt,1));let dt=new an({transparent:!0,depthWrite:!1,blending:Zi,uniforms:{uTime:{value:0},uPx:{value:n.getPixelRatio()},uI:{value:1},uMap:{value:im()}},vertexShader:"attribute float seed; uniform float uTime,uPx; varying float vA; void main(){ vec3 p=position; p.x+=sin(uTime*0.13+seed*40.0)*0.25; p.y+=mod(uTime*0.03*(0.4+seed),4.2)-0.0; p.y=mod(p.y,4.2); p.z+=cos(uTime*0.11+seed*30.0)*0.2; vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=min((1.5+seed*2.5)*uPx*(3.0/-mv.z), 14.0*uPx); vA=(0.25+0.75*fract(seed*7.0))*smoothstep(0.6,1.8,-mv.z)*smoothstep(0.,.38,p.y)*(1.-smoothstep(3.82,4.2,p.y)); }",fragmentShader:"uniform sampler2D uMap; uniform float uI; varying float vA; void main(){ float a=texture2D(uMap,gl_PointCoord).a; gl_FragColor=vec4(vec3(1.0,0.97,0.92)*a*vA*0.22*uI,1.0); }"});r.add(new oa(Rt,dt));let Lt=220,Me=new Float32Array(Lt*3),It=new Float32Array(Lt*3),qt=new Float32Array(Lt);for(let tt=0;tt<Lt;tt++){let St=Math.random()*Math.PI*2,Nt=Math.acos(2*Math.random()-1),S=.4+Math.pow(Math.random(),2)*2.2;It[tt*3]=Math.sin(Nt)*Math.cos(St)*S,It[tt*3+1]=Math.abs(Math.cos(Nt))*S*.9+.2,It[tt*3+2]=Math.sin(Nt)*Math.sin(St)*S,qt[tt]=.35+Math.random()*.65}let Ut=new un;Ut.setAttribute("position",new wn(Me,3)),Ut.setAttribute("vel",new wn(It,3)),Ut.setAttribute("life",new wn(qt,1));let Vt=new an({transparent:!0,depthWrite:!1,blending:Zi,uniforms:{uT:{value:-1},uO:{value:new U},uPx:{value:n.getPixelRatio()},uMap:{value:im()}},vertexShader:`attribute vec3 vel; attribute float life; uniform float uT,uPx; uniform vec3 uO; varying float vA; void main(){
      float t=uT/life; vec3 p=uO+vel*uT*0.55+vec3(0.0,-1.6,0.0)*uT*uT*0.5;
      vA = (uT<0.0||t>1.0)?0.0:(1.0-t)*(1.0-t);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=(2.0+6.0*(1.0-t))*uPx*(1.0/-mv.z); }`,fragmentShader:"uniform sampler2D uMap; varying float vA; void main(){ float a=texture2D(uMap,gl_PointCoord).a; gl_FragColor=vec4(vec3(1.0,0.82,0.55)*a*vA*2.2,1.0); }"}),me=new oa(Ut,Vt);me.frustumCulled=!1,r.add(me);let de=new ra({map:im(),color:16774374,transparent:!0,opacity:0,blending:Zi,depthWrite:!1}),$=new El(de);$.scale.set(.5,.5,1),r.add($);let ee=wx();ee.wrapS=ee.wrapT=vr,ee.repeat.set(24,16);let Je=new vi({color:789518,metalness:.5,roughness:.5,transparent:!0,opacity:.22,depthWrite:!1,side:Nn,envMapIntensity:.6}),ve=new vi({color:14276303,roughness:.92,metalness:0,side:Nn});function te(tt,St,Nt){let S=[],A=[],X=[],k=new U;for(let mt=0;mt<=Nt;mt++)for(let At=0;At<=St;At++)tt(At/St,mt/Nt,k),S.push(k.x,k.y,k.z),A.push(At/St,1-mt/Nt);for(let mt=0;mt<Nt;mt++)for(let At=0;At<St;At++){let Mt=mt*(St+1)+At,Ct=Mt+1,Dt=Mt+St+1,$t=Dt+1;X.push(Mt,Dt,Ct,Ct,Dt,$t)}let W=new un;return W.setAttribute("position",new Te(S,3)),W.setAttribute("uv",new Te(A,2)),W.setIndex(X),W.computeVertexNormals(),W}let Ge=tt=>tt*tt*(3-2*tt),ze=tt=>.084+.012*Math.sin(Math.PI*tt)-.014*tt*tt,z=tt=>.075+.035*Math.sin(Math.PI*(.15+tt*.75)),pe=tt=>.13-tt*.25,he=1.62,Yt=(tt,St,Nt,S=0)=>{let A=(tt*2-1)*he,X=Math.pow(Math.abs(Math.cos(A)),.55);return Nt.set(Math.sin(A)*(ze(St)+S),pe(St),(z(St)+S)*X*Math.sign(Math.cos(A))+(Math.cos(A)<0,0)),Nt},_t=te((tt,St,Nt)=>Yt(tt,.02+St*.96,Nt),48,36),_e=te((tt,St,Nt)=>{let S=-he-tt*.55,A=.02+St*.96;Nt.set(Math.sin(S)*(ze(A)+.008),pe(A),Math.cos(S)*(z(A)*.55)-.004)},6,30),Ht=te((tt,St,Nt)=>{let S=he+tt*.55,A=.02+St*.96;Nt.set(Math.sin(S)*(ze(A)+.008),pe(A),Math.cos(S)*(z(A)*.55)-.004)},6,30),Xt=te((tt,St,Nt)=>{Yt(tt,.02,Nt,.006),Nt.y+=.012*(1-St)-.004,Nt.multiplyScalar(1-.08*(1-St)),Nt.y+=.004},48,3),C=te((tt,St,Nt)=>{Yt(tt,.98,Nt,.004+St*.004),Nt.y-=St*.008},48,2),T=te((tt,St,Nt)=>{let S=(tt*2-1)*(he+.25),A=ze(.98)+Ge(St)*.022,X=z(.98)+St*.028,k=Math.pow(Math.abs(Math.cos(S)),.7)*Math.sign(Math.cos(S));Nt.set(Math.sin(S)*A,pe(.98)-.004-St*.085,k*X)},48,10),G=Je.clone();G.transparent=!0,G.depthWrite=!1;let ot=wx();ot.wrapS=ot.wrapT=vr,ot.repeat.set(5.5,4.2),ot.anisotropy=8,G.alphaMap=ot,G.opacity=1,G.color.set(1118740),G.metalness=.6,G.roughness=.45;function rt(){let tt=new Xi,St=new ne(_t,G),Nt=new ne(_t,Je);Nt.scale.setScalar(.99),Nt.renderOrder=1,St.renderOrder=2;let S=new ne(_e,ve),A=new ne(Ht,ve),X=new ne(Xt,ve),k=new ne(C,ve),W=new ne(T,ve);return tt.add(Nt,St,S,A,X,k,W),tt}let ht=rt(),xt=rt();r.add(ht,xt);let Y=ba(64,256,(tt,St,Nt)=>{let S=tt.createLinearGradient(0,0,0,Nt);S.addColorStop(0,"#9fb3cc"),S.addColorStop(.7,"#41526a"),S.addColorStop(1,"#1b222c"),tt.fillStyle=S,tt.fillRect(0,0,St,Nt),tt.fillStyle="#07080a",tt.fillRect(St/2-2,0,4,Nt);for(let A=60;A<Nt;A+=64)tt.fillRect(0,A,St,4)}),Q=new $n({map:Y,color:new Gt(.32,.32,.34),fog:!0});for(let tt=-5;tt<=5;tt++){let St=new ne(new xi(1,3.6),Q);St.position.set(tt*2.3,2.9,-7.5),r.add(St);let Nt=St.clone();Nt.position.z=7.5,Nt.rotation.y=Math.PI,r.add(Nt)}let ut=new to(new qi(1,1,1),new vi({color:3752529,metalness:.43,roughness:.38}),132),D=new en,j=0;for(let tt=-5;tt<=5;tt++)for(let St of[-1,1])for(let[Nt,S,A,X,k]of[[-.524,2.9,.05,3.7,.22],[.524,2.9,.05,3.7,.22],[0,4.73,1.1,.07,.22],[0,1.04,1.19,.12,.43],[0,2.9,.038,3.6,.083],[0,2.9,1,.04,.09]])D.position.set(tt*2.3+Nt,S,St*(7.5-k*.45)),D.scale.set(A,X,k),D.updateMatrix(),ut.setMatrixAt(j++,D.matrix);r.add(ut);let J=ba(128,256,(tt,St,Nt)=>{tt.shadowColor="#fff4cd",tt.shadowBlur=12,tt.fillStyle="rgba(255,235,195,.57)";for(let S=0;S<2;S++)for(let A=0;A<4;A++)tt.fillRect(12+S*55,12+A*59,48,52)}),vt=new $n({map:J,transparent:!0,opacity:0,blending:Zi,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),at=new to(new xi(1.34,4.35),vt,11),pt=new en;pt.rotation.set(-Math.PI*.5,0,.26);for(let tt=0;tt<11;tt++)pt.position.set((tt-5)*2.3,.008,-4.29),pt.updateMatrix(),at.setMatrixAt(tt,pt.matrix);r.add(at);let lt=ba(128,256,(tt,St,Nt)=>{let S=tt.createLinearGradient(0,0,0,Nt);S.addColorStop(0,"rgba(255,241,207,.0)"),S.addColorStop(.19,"rgba(255,241,207,.51)"),S.addColorStop(.93,"rgba(255,245,224,.029)"),S.addColorStop(1,"rgba(255,240,217,.0)"),tt.fillStyle=S,tt.fillRect(0,0,St,Nt),tt.globalCompositeOperation="destination-in";let A=tt.createLinearGradient(0,0,St,0);for(let[X,k]of[[0,0],[.27,.77],[.53,1],[.78,.74],[1,0]])A.addColorStop(X,"rgba(255,255,255,"+k+")");tt.fillStyle=A,tt.fillRect(0,0,St,Nt)}),yt=new $n({map:lt,transparent:!0,side:Nn,opacity:0,depthWrite:!1,blending:Zi}),st=new to(new xi(1.86,6.48),yt,11),et=new en;et.rotation.set(-.84,.13,.06);for(let tt=0;tt<11;tt++)et.position.set((tt-5)*2.3+.32,2.38,-5.34),et.updateMatrix(),st.setMatrixAt(tt,et.matrix);r.add(st);let gt=new lf(n);gt.addPass(new cf(r,c));let nt=new Ma(new bt(512,512),.35,.6,.92);gt.addPass(nt);let Et=new Sa(Yw);gt.addPass(Et),gt.addPass(new hf);let ft={p:0,target:0,running:!1,weapon:0,weaponTarget:0,mx:0,my:0,w:1,h:1,mobile:e,lastK:null,vel:0,xr:!1,xrT:0},Kt=performance.now(),Ue=0,We={getDelta(){let tt=performance.now(),St=(tt-Kt)/1e3;return Kt=tt,Ue+=Math.min(St,.1),St},get elapsedTime(){return Ue}},Oe=new Ii,Ee=new Ii,ye=new U(1,0,0),ke=new U;function Ae(tt,St,Nt,S){tt.position.set(St[0],St[1],St[2]);let A=Hw(Nt);ke.set(A[0],A[1],A[2]),Oe.setFromUnitVectors(ye,ke),Ee.setFromAxisAngle(ye,S),tt.quaternion.copy(Oe).multiply(Ee)}let mn=new U,Un=new U,Xe=yx({renderer:n,maxDpr:Math.min(window.devicePixelRatio||1,i),minDpr:1,onLevel:(tt,St)=>{gt.setPixelRatio(St),gt.setSize(ft.w,ft.h),tt>=2&&nt.resolution.set(ft.w/3,ft.h/3)}});function He(){if(ft.xr)return;let tt=window.innerWidth,St=window.innerHeight;ft.w=tt,ft.h=St,ft.mobile=tt<760,n.setSize(tt,St,!1),gt.setSize(tt,St),nt.resolution.set(tt/2,St/2),Et.uniforms.uRes.value.set(tt,St),c.aspect=tt/St,c.updateProjectionMatrix()}function qe(){let tt=Math.min(We.getDelta(),.05),St=We.elapsedTime;if(ft.xr){ft.xrT+=tt;let Ie=16,Ft=ft.xrT%Ie/(Ie-2.5);ft.target=.29+Math.min(Ft,1)*(.79-.29),ft.xrT%Ie<tt*1.5&&(ft.p=.29)}let Nt=ft.p;ft.p+=(ft.target-ft.p)*(t.reduced?1:1-Math.pow(9e-4,tt)),ft.vel=Kn(ft.vel,Math.abs(ft.p-Nt)/Math.max(tt,.001),.2),ft.weapon+=(ft.weaponTarget-ft.weapon)*(1-Math.pow(.004,tt));let S=ft.p,A=Vw(S);ft.lastK=A,Ae(g,A.aPos,A.aDir,A.aRoll+Math.sin(St*.6)*.02),Ae(y,A.bPos,A.bDir,A.bRoll),g.position.y+=Math.sin(St*1.1)*.003,y.position.y+=Math.sin(St*1.3+1)*.003,ht.position.set(A.mA[0],A.mA[1],A.mA[2]),ht.rotation.set(0,A.mAy,0),xt.position.set(A.mB[0],A.mB[1],A.mB[2]),xt.rotation.set(0,A.mBy,0),ht.position.y+=Math.sin(St*1.1-.4)*.004,Tx(g,ft.weapon),Tx(y,S>.86?ft.weapon:0),f[0].value=.11*uf(S,Ni.touch+.004,.012),f[1].value=.035*uf(S,Ni.clash,.01);for(let Ie of M){let Ft=Ms((A.piste-Ie.userData.delay)/.5,0,1);Ie.scale.x=Ie.userData.delay===.4?Ft:1,Ie.scale.y=Ft,Ie.visible=Ft>.001}L.scale.y=Math.max(.001,Ms((A.piste-.3)/.6,0,1)),L.visible=A.piste>.31&&A.day<.5,R.scale.x=N.scale.x=Ms(A.piste*1.2,1e-4,1),w.opacity=1,g.updateMatrixWorld(),y.updateMatrixWorld(),mn.set(rs*.72,0,0).applyMatrix4(g.matrixWorld),Un.set(rs*.85,0,0).applyMatrix4(y.matrixWorld);let X=mn.clone().lerp(Un,.5),k=(S-Ni.clash)*26;Vt.uniforms.uT.value=k>0?k:-1,Vt.uniforms.uO.value.copy(X);let W=uf(S,Ni.clash,.003),mt=uf(S,Ni.touch,.0035);$.position.copy(X);{let Ie=X.clone().project(c);Et.uniforms.uFP.value.set((Ie.x+1)/2,(Ie.y+1)/2),Et.uniforms.uBlurC.value.set(.5,.5)}de.opacity=Math.min(.9,W*1.1),$.scale.setScalar(.03+W*.1);let At=Ms((S-Ni.touch)/.006,0,1)*(1-Ms((S-Ni.lampOff)/.02,0,1));K.color.setRGB(Kn(.04,.3,At),Kn(.17,3.2,At),Kn(.1,1,At)),it.intensity=At*4,r.background.copy(o).lerp(a,A.day),r.fog.color.copy(r.background),r.fog.density=Kn(.085,.05,A.day),b.material.color.setRGB(Kn(.044,.82,A.day),Kn(.047,.81,A.day),Kn(.058,.78,A.day)),H.uniforms.uI.value=.12*(1-A.day),Q.color.setRGB(Kn(.32,.9,A.day),Kn(.32,.9,A.day),Kn(.34,.9,A.day)),Q.opacity=1;let Mt=t.reduced?1:.965+.035*Math.cos(St*.32);Q.color.multiplyScalar(Mt),yt.opacity=(.062+.131*A.day)*Mt,st.position.x=.12+.26*A.day,dt.uniforms.uTime.value=t.reduced?0:St,dt.uniforms.uI.value=(1-A.day*.8)*Mt;let Ct=A.day*A.day*(3-2*A.day);if(at.position.x=-.96+Ct*1.65,at.position.z=.86*Ct,vt.opacity=.055+.32*Ct,wt.intensity=Kn(14,10,A.day),ft.xr){n.toneMappingExposure=A.expo,n.render(r,c);return}let Dt=ft.mobile,$t=Dt?A.mz*(A.seg===5?1.25:1.097):A.seg===5?1.166:1.045;ke.set(A.cam[0]-A.tgt[0],A.cam[1]-A.tgt[1],A.cam[2]-A.tgt[2]).multiplyScalar($t),c.position.set(A.tgt[0]+ke.x,A.tgt[1]+ke.y,A.tgt[2]+ke.z),!Dt&&!t.reduced&&(c.position.x+=ft.mx*.05,c.position.y+=ft.my*.03);let oe=t.reduced?0:W*.0014+mt*.0011;c.position.x+=Math.sin(St*37)*oe,c.position.y+=Math.cos(St*25)*oe*.58,c.lookAt(A.tgt[0],A.tgt[1],A.tgt[2]),c.fov=A.fov*(Dt&&A.seg!==5?1.08:1);let Bt=ft.w,ie=ft.h,nn=Dt?0:A.ox,De=Dt?A.moy:A.oy;c.setViewOffset(Bt,ie,nn*Bt,De*ie,Bt,ie),c.updateProjectionMatrix();let Pe=Ms(ft.vel*1.8,0,1.2);Et.uniforms.uTime.value=St,Et.uniforms.uAberr.value=t.reduced?0:A.aberr*.25+W*.44+mt*.17,Et.uniforms.uBlur.value=(A.blur*.6+Pe*(.3+A.blur))*(t.reduced?0:1),Et.uniforms.uVig.value=A.vig,Et.uniforms.uFlash.value=t.reduced?0:W*.046+mt*.017,Et.uniforms.uLamp.value=At*.061,Et.uniforms.uDay.value=A.day,nt.strength=A.bloom*.54+(t.reduced?0:W*.073)+At*.026,n.toneMappingExposure=A.expo*Kn(1,1.06,A.day),gt.render(tt),Xe.frame(performance.now()),t.onFrame&&t.onFrame(ft,A,{lamp:At,flashC:W,flashT:mt})}function On(){ft.running&&(qe(),requestAnimationFrame(On))}function Ts(){ft.running||ft.xr||(ft.running=!0,We.getDelta(),requestAnimationFrame(On))}function cn(){ft.running=!1}async function Ye(){try{return!!(navigator.xr&&window.isSecureContext&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}}async function ui(){if(ft.xr)return;let tt=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});n.xr.enabled=!0,n.xr.setReferenceSpaceType("local-floor"),await n.xr.setSession(tt),ft.xr=!0,ft.xrT=0,ft.p=ft.target=.29,c.clearViewOffset(),h.position.set(.45,0,1.75);let St=ft.running;return ft.running=!1,tt.addEventListener("select",()=>{ft.xrT=0,ft.p=.29}),tt.addEventListener("end",()=>{n.setAnimationLoop(null),n.xr.enabled=!1,ft.xr=!1,h.position.set(0,0,0),He(),t.onXREnd&&t.onXREnd(),St&&Ts()}),n.setAnimationLoop(qe),tt}return He(),window.addEventListener("resize",He),window.addEventListener("pointermove",tt=>{ft.mx=(tt.clientX/window.innerWidth-.5)*2,ft.my=-(tt.clientY/window.innerHeight-.5)*2},{passive:!0}),v0(r),n.compile(r,c),qe(),{state:ft,start:Ts,stop:cn,resize:He,renderOnce:qe,setProgress(tt,St){ft.target=Ms(tt,0,1),St&&(ft.p=ft.target)},setWeapon(tt){ft.weaponTarget=tt},xrSupported:Ye,enterXR:ui,bladeScreen(){let tt=new U(-.1,0,0).applyMatrix4(g.matrixWorld).project(c),St=new U(rs,0,0).applyMatrix4(g.matrixWorld).project(c);return{x1:(tt.x+1)/2,y1:(1-tt.y)/2,x2:(St.x+1)/2,y2:(1-St.y)/2}}}}function Ax(s,t,{onChange:e}={}){let n=s.querySelector(".ss-canvas"),i;try{i=n.getContext("webgl",{antialias:!1,premultipliedAlpha:!1})}catch{i=null}if(!i)return null;let r="attribute vec2 p; varying vec2 v; void main(){ v=p*0.5+0.5; gl_Position=vec4(p,0.,1.); }",o=`precision mediump float; varying vec2 v; uniform sampler2D a,b; uniform float t,dir,ar,iar; uniform vec2 m;
    vec2 cover(vec2 uv,float ir){ vec2 s=ar>ir?vec2(1.,ir/ar):vec2(ar/ir,1.); return (uv-.5)*s+.5; }
    float D(vec2 p){ return (p.x-.5)*0.42+(p.y-.5); }
    void main(){
      vec2 uv=v; uv.y=1.-uv.y;
      float e=t*t*(3.-2.*t);
      vec2 n=normalize(vec2(0.42,1.0));
      vec2 o1=n*e*0.75, o2=-n*e*0.75; o1.x+=e*0.12*dir; o2.x-=e*0.12*dir;
      vec2 p1=uv-o1, p2=uv-o2;
      float in1=step(0.,D(p1)), in2=step(D(p2),0.);
      vec2 par=m*0.01;
      vec3 A1=texture2D(a,cover(p1,iar)+par).rgb, A2=texture2D(a,cover(p2,iar)+par).rgb;
      vec2 ub=(cover(uv,iar)-.5)*(1.14-0.14*e)+.5+par*1.4;
      vec3 B=texture2D(b,ub).rgb*(0.45+0.55*e);
      vec3 col=B;
      if(t>0.0){ if(in1>0.5) col=A1; else if(in2>0.5) col=A2; } else col=A1;
      float ed=min(abs(D(p1)),abs(D(p2)));
      col+=vec3(1.,.97,.92)*exp(-ed*320.)*(1.-e)*step(0.0001,t)*1.6;
      float vg=smoothstep(1.2,.3,length(uv-.5)); col*=mix(.8,1.,vg);
      gl_FragColor=vec4(col,1.);
    }`,a=(B,V)=>{let O=i.createShader(B);return i.shaderSource(O,V),i.compileShader(O),O},l=i.createProgram();if(i.attachShader(l,a(i.VERTEX_SHADER,r)),i.attachShader(l,a(i.FRAGMENT_SHADER,o)),i.linkProgram(l),!i.getProgramParameter(l,i.LINK_STATUS))return null;i.useProgram(l);let c=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,c),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW);let h=i.getAttribLocation(l,"p");i.enableVertexAttribArray(h),i.vertexAttribPointer(h,2,i.FLOAT,!1,0,0);let d=B=>i.getUniformLocation(l,B),f=d("t"),u=d("dir"),m=d("ar"),_=d("iar"),p=d("m");i.uniform1i(d("a"),0),i.uniform1i(d("b"),1);let g=[],y=[],w=0,v=0,b=0,E=0,x=null,M=1,P=0,R=0,N=!1;t.forEach((B,V)=>{let O=new Image;y[V]=O,O.onload=()=>{let K=i.createTexture();i.bindTexture(i.TEXTURE_2D,K);try{i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,O)}catch{return}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),g[V]=K,w++,w===t.length&&(N=!0,s.classList.add("gl"),F(),H())},O.src=B});function F(){let B=s.getBoundingClientRect(),V=Math.min(devicePixelRatio||1,2);n.width=Math.round(B.width*V),n.height=Math.round(B.height*V),i.viewport(0,0,n.width,n.height),H()}function H(){if(!N)return;i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,g[v]),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,g[b]),i.uniform1f(f,E),i.uniform1f(u,M),i.uniform1f(m,n.width/Math.max(1,n.height));let B=y[v];i.uniform1f(_,B.naturalWidth/B.naturalHeight),i.uniform2f(p,P,R),i.drawArrays(i.TRIANGLE_STRIP,0,4)}function L(B,V){if(B=(B+t.length)%t.length,B===v&&!x)return;if(M=B>v?1:-1,b=B,e&&e(B),x&&cancelAnimationFrame(x),V){x=null,v=b,E=0,H();return}let O=performance.now(),K=1100,q=I=>{E=Math.min(1,(I-O)/K),E=1-Math.pow(1-E,3),H(),E<1?x=requestAnimationFrame(q):(v=b,E=0,x=null,H())};x=requestAnimationFrame(q)}return window.addEventListener("resize",F),s.addEventListener("pointermove",B=>{let V=s.getBoundingClientRect();P=(B.clientX-V.left)/V.width-.5,R=(B.clientY-V.top)/V.height-.5,x||H()}),{go:L,get index(){return x?b:v}}}var bs=(()=>{let s=null,t=!1,e=null;function n(){try{s=new(window.AudioContext||window.webkitAudioContext)}catch{return!1}let r=s.createOscillator(),o=s.createGain(),a=s.createBiquadFilter();return r.type="sawtooth",r.frequency.value=50,a.type="lowpass",a.frequency.value=160,o.gain.value=0,r.connect(a).connect(o).connect(s.destination),r.start(),e=o,!0}let i=r=>{let o=Math.floor(s.sampleRate*r),a=s.createBuffer(1,o,s.sampleRate),l=a.getChannelData(0);for(let h=0;h<o;h++)l[h]=Math.random()*2-1;let c=s.createBufferSource();return c.buffer=a,c};return{get on(){return t},toggle(){return!s&&!n()?!1:(t=!t,t&&s.resume(),e.gain.setTargetAtTime(t?.012:0,s.currentTime,.3),t)},clash(){if(!t)return;let r=s.currentTime;[[2310,.09],[3170,.06],[4620,.04],[5890,.025],[7410,.015]].forEach(([c,h])=>{let d=s.createOscillator(),f=s.createGain();d.frequency.value=c*(.98+Math.random()*.04),f.gain.setValueAtTime(h,r),f.gain.exponentialRampToValueAtTime(1e-4,r+1.4),d.connect(f).connect(s.destination),d.start(r),d.stop(r+1.5)});let o=i(.08),a=s.createBiquadFilter(),l=s.createGain();a.type="highpass",a.frequency.value=3e3,l.gain.setValueAtTime(.12,r),l.gain.exponentialRampToValueAtTime(.001,r+.08),o.connect(a).connect(l).connect(s.destination),o.start(r)},whoosh(){if(!t)return;let r=s.currentTime,o=i(.5),a=s.createBiquadFilter(),l=s.createGain();a.type="bandpass",a.Q.value=2,a.frequency.setValueAtTime(400,r),a.frequency.exponentialRampToValueAtTime(2600,r+.35),l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.08,r+.12),l.gain.exponentialRampToValueAtTime(.001,r+.45),o.connect(a).connect(l).connect(s.destination),o.start(r)},buzz(){if(!t)return;let r=s.currentTime,o=s.createOscillator(),a=s.createGain();o.type="square",o.frequency.value=880,a.gain.setValueAtTime(.035,r),a.gain.setValueAtTime(.035,r+.5),a.gain.linearRampToValueAtTime(0,r+.55),o.connect(a).connect(s.destination),o.start(r),o.stop(r+.6)}}})();var Zw=()=>document.documentElement.classList.contains("reduced");function Rx(s){let t=document.getElementById("transition");if(!t||Zw()){location.href=s;return}let e=t.querySelector(".tr-a"),n=t.querySelector(".tr-b"),i=t.querySelector(".tr-line");t.style.pointerEvents="all",Fe.timeline({onComplete:()=>{location.href=s}}).fromTo(e,{clipPath:"polygon(0 0,100% 0,100% 0%,0 0%)"},{clipPath:"polygon(0 0,100% 0,100% 38%,0 62%)",duration:.6,ease:"expo.inOut"}).fromTo(n,{clipPath:"polygon(0 100%,100% 100%,100% 100%,0 100%)"},{clipPath:"polygon(0 62%,100% 38%,100% 100%,0 100%)",duration:.6,ease:"expo.inOut"},"<").fromTo(i,{scaleX:0,opacity:1},{scaleX:1,duration:.35,ease:"expo.out"},"-=0.15"),setTimeout(()=>{location.href=s},1600)}function Cx(){document.querySelectorAll("a.page-link, a[data-page]").forEach(s=>s.addEventListener("click",t=>{t.metaKey||t.ctrlKey||t.shiftKey||t.button!==0||(t.preventDefault(),Rx(s.getAttribute("href")))})),window.addEventListener("pageshow",s=>{if(s.persisted){let t=document.getElementById("transition");t&&(t.style.pointerEvents="none",t.querySelectorAll("div").forEach(e=>e.removeAttribute("style")))}})}var $w=(s,t=0,e=1)=>Math.min(e,Math.max(t,s));function Px(s,t={}){if(!s)return null;let e=Object.assign({mode:s.dataset.ffMode||"iris",reduced:!1,curtainMinW:640,curtainMaxH:.85,fitPad:0},t),n=s.querySelector("[data-ff-fit]"),i=[],r=[],o=-1,a=!1,l=0,c=document.createElement("div");c.className="ff-sentinel",c.setAttribute("aria-hidden","true"),s.parentNode.insertBefore(c,s),s.classList.add("ff","ff--js");function h(){if(!n)return;let m=n.firstElementChild||n;n.style.fontSize="100px";let _=n.clientWidth-e.fitPad,p=m.getBoundingClientRect().width||1,g=parseFloat(n.dataset.ffFit)||1;n.style.fontSize=Math.max(32,Math.floor(100*_*g/p*100)/100)+"px"}function d(){h();let m=e.mode;m==="curtain"&&(s.classList.remove("ff--curtain"),innerWidth>=e.curtainMinW&&s.offsetHeight<innerHeight*e.curtainMaxH?s.classList.add("ff--curtain"):m="iris"),s.dataset.ffActive=m,f(!0)}function f(m){l=0;let _=innerHeight,p=c.getBoundingClientRect().top,g=Math.max(1,Math.min(s.offsetHeight,_)*.92),y=e.reduced?1:$w((_-p)/g);!m&&Math.abs(y-o)<.001||(o=y,s.style.setProperty("--ff-p",o.toFixed(4)),s.classList.toggle("is-near",o>0),o>.55&&!a&&(a=!0,s.classList.add("is-in"),r.forEach(w=>w())),i.forEach(w=>w(o)))}let u=()=>{l||(l=requestAnimationFrame(()=>f(!1)))};return addEventListener("scroll",u,{passive:!0}),addEventListener("resize",()=>requestAnimationFrame(d)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(d),d(),{el:s,get progress(){return o},refit:d,onProgress(m){return i.push(m),m(Math.max(0,o)),this},onEnter(m){return a?m():r.push(m),this}}}function Ix(s,t={}){let e=Object.assign({maxSlope:.55,gap:.09,slide:.05,dur:1500,reduced:!1,onHit:null,button:null,host:s},t),n=s.firstElementChild;if(!n)return null;let i=n.textContent;n.classList.add("bs"),n.textContent="";let r=v=>{let b=document.createElement("span");return b.className=v,b.textContent=i,b},o=r("bs__base"),a=r("bs__half bs__a"),l=r("bs__half bs__b"),c="http://www.w3.org/2000/svg",h=document.createElementNS(c,"svg");h.setAttribute("class","bs__line"),h.setAttribute("preserveAspectRatio","none"),h.setAttribute("viewBox","0 0 100 100");let d=document.createElementNS(c,"line");d.setAttribute("vector-effect","non-scaling-stroke"),d.setAttribute("pathLength","100"),h.appendChild(d),n.append(o,a,l,h),s.style.touchAction="pan-y";let f=0,u=!1;function m(v,b,E,x){let M=n.getBoundingClientRect(),P=M.width,R=M.height,N=(x-b)/(E-v||.001);N=Math.max(-e.maxSlope,Math.min(e.maxSlope,N));let F=b-N*v,H=F+N*P/2,L=R*.25,B=R*.75;H<L&&(F+=L-H),H>B&&(F-=H-B);let V=F/R*100,O=(F+N*P)/R*100;a.style.clipPath=`polygon(-5% -20%,105% -20%,105% ${O+N*5}%,-5% ${V-N*5}%)`,l.style.clipPath=`polygon(-5% ${V-N*5}%,105% ${O+N*5}%,105% 120%,-5% 120%)`,d.setAttribute("x1",0),d.setAttribute("y1",V),d.setAttribute("x2",100),d.setAttribute("y2",O);let K=Math.hypot(1,N),q=1/K,I=N/K,it=-I,wt=q,kt=e.slide*P,Z=e.gap*R;if(n.classList.add("is-cut"),f++,e.onHit&&e.onHit(f),h.animate([{opacity:0,strokeDashoffset:100},{opacity:1,strokeDashoffset:0,offset:.18},{opacity:0,strokeDashoffset:0}],{duration:e.reduced?500:700,easing:"ease-out"}),e.reduced){setTimeout(()=>n.classList.remove("is-cut"),500);return}let ct="cubic-bezier(.2,.75,.15,1)",Tt=[{transform:"translate(0,0) rotate(0)"},{transform:`translate(${q*kt-it*Z}px,${I*kt-wt*Z}px) rotate(${-N*2}deg)`,offset:.32},{transform:`translate(${q*kt*.5-it*Z*.6}px,${I*kt*.5-wt*Z*.6}px) rotate(${-N}deg)`,offset:.62},{transform:"translate(0,0) rotate(0)"}],Rt=Tt.map(Lt=>({...Lt,transform:Lt.transform.replace(/translate\(([-\d.e]+)px,([-\d.e]+)px\) rotate\(([-\d.e]+)deg\)/,(Me,It,qt,Ut)=>`translate(${-It}px,${-qt}px) rotate(${-Ut}deg)`)}));a.getAnimations().forEach(Lt=>Lt.cancel()),l.getAnimations().forEach(Lt=>Lt.cancel()),a.animate(Tt,{duration:e.dur,easing:ct});let dt=l.animate(Rt,{duration:e.dur,easing:ct});dt.onfinish=()=>n.classList.remove("is-cut")}function _(v,b){let E=n.getBoundingClientRect(),x=v??E.width/2,M=b??E.height*(.4+Math.random()*.2),P=(Math.random()-.5)*.5;m(x-50,M-P*50,x+50,M+P*50)}let p=null,g=null,y=v=>{let b=n.getBoundingClientRect();return[v.clientX-b.left,v.clientY-b.top]};e.host.addEventListener("pointerdown",v=>{p=y(v),g=p}),e.host.addEventListener("pointermove",v=>{p&&(g=y(v))},{passive:!0});let w=v=>{if(!p)return;let b=v.type==="pointercancel"?g:y(v),E=b[0]-p[0],x=b[1]-p[1];if(Math.hypot(E,x)>28&&Math.abs(E)>Math.abs(x)*.6)m(p[0],p[1],b[0],b[1]);else if(v.type!=="pointercancel"&&v.target.closest&&!v.target.closest("a,button")){let M=n.getBoundingClientRect();b[1]>-40&&b[1]<M.height+40&&_(b[0],Math.max(0,Math.min(M.height,b[1])))}p=null};return e.host.addEventListener("pointerup",w),e.host.addEventListener("pointercancel",w),e.button&&e.button.addEventListener("click",()=>_()),{slash:m,randomSlash:_,get hits(){return f}}}function Lx(s,t=document){t.querySelectorAll(s).forEach(e=>{if(e.querySelector(".ba__arr"))return;let n=!1;e.querySelectorAll('span[aria-hidden="true"]').forEach(r=>{let o=r.textContent.trim();(o==="\u2192"||o==="\u2193")&&(n=o==="\u2193",r.remove())});let i=document.createElement("span");i.className="ba__arr",i.setAttribute("aria-hidden","true"),e.classList.add("ba"),(n||e.dataset.ba==="down")&&e.classList.add("ba--down"),e.appendChild(i)})}function Dx(s,t={}){if(!s)return;let e=Object.assign({on:"Bewegung reduzieren",off:"Bewegung wieder einschalten",sys:"Bewegung reduziert (Systemeinstellung)",className:"mt"},t),n=matchMedia("(prefers-reduced-motion: reduce)").matches,i=/[?&]motion=reduced/.test(location.search),r=document.createElement("button");return r.type="button",r.className=e.className,r.setAttribute("aria-pressed",String(n||i)),r.innerHTML='<span class="mt__dot" aria-hidden="true"></span><span></span>',r.lastChild.textContent=n?e.sys:i?e.off:e.on,n&&(r.disabled=!0),r.addEventListener("click",()=>{let o=new URL(location.href);i?o.searchParams.delete("motion"):o.searchParams.set("motion","reduced"),location.href=o.toString()}),s.appendChild(r),r}Fe.registerPlugin(Qt);var Wt=(s,t=document)=>t.querySelector(s),xe=(s,t=document)=>[...t.querySelectorAll(s)],Ar=document.documentElement;Ar.classList.add("js");var Rn=Ar.classList.contains("reduced"),Hx=Ar.classList.contains("no-webgl"),Jw=matchMedia("(hover:none),(pointer:coarse)").matches,Ui=(s,t,e)=>Math.min(e,Math.max(t,s)),sm=Wt("#preloader"),Kw=Wt(".pre-blade-fill"),Qw=Wt(".pre-glint"),jw=Wt(".pre-num"),Nx={v:0};function _f(s){Fe.to(Nx,{v:s,duration:Rn?.01:.6,ease:"power2.out",overwrite:!0,onUpdate(){let t=Nx.v;Kw.style.width=t+"%",Qw.style.left=t+"%",jw.textContent=String(Math.round(t)).padStart(2,"0")}})}_f(12);var An=null;Rn||(An=new g0({lerp:.09,wheelMultiplier:.9,smoothWheel:!0}),window.__cfDrive=An,An.on("scroll",Qt.update),Fe.ticker.add(s=>An.raf(s*1e3)),Fe.ticker.lagSmoothing(0),An.stop());function lm(s){An?An.scrollTo(s,{duration:1.6,easing:t=>1-Math.pow(1-t,4)}):window.scrollTo({top:s,behavior:Rn?"auto":"smooth"})}function tE(s,t=0){let e=s.getBoundingClientRect().top+window.scrollY+t;lm(e)}var Si=Wt(".stage"),rm=Wt("#stage-canvas"),cm=xe(".panel",Si),Fx=Wt(".hud"),o2=Wt(".hs-l"),Ux=Wt(".hs-r"),eE=Wt(".hud-clock"),om=Wt(".hud-ch"),nE=xe(".hud-ticks i"),iE=Wt(".hud .hl-g"),a2=Wt(".hud .hl-r"),Ox=Wt(".scrim"),sE=Wt(".scroll-hint"),Er=Wt(".hero-logo"),uo=Wt(".hl-line line"),rE=[0,.15,.3,.45,.58,.73,.8,.89],oE=["Salut","Salut","En garde","Ausfall","Parade","Riposte","Maske","Waffe"],pf=[[-1,-1,.04,.085],[.09,.12,.2,.235],[.25,.28,.36,.39],[.41,.43,.5,.53],[.555,.575,.64,.665],[.7,.725,.765,.78],[.79,.805,.845,.86],[.89,.915,2,2]],Fi=null,dm=0,mf={clash:!1,touch:!1,lunge:!1};function hm(s,t){return s<t[0]||s>t[3]?0:s<t[1]?(s-t[0])/(t[1]-t[0]):s<=t[2]?1:1-(s-t[2])/(t[3]-t[2])}function aE(){let s=Si.getBoundingClientRect();return Ui(-s.top/(s.height-window.innerHeight),0,1)}var lE=xe(".stage-fallback img",Si),cE=[[-.2,-.1,.048,.095],[.096,.125,.203,.231],[.251,.286,.349,.388],[.407,.439,.493,.528],[.541,.57,.642,.667],[.682,.712,.762,.791],[.795,.813,.844,.863]];function hE(s){let t=0;cE.forEach((n,i)=>{let r=lE[i],o=hm(s,n),a=o*o*(3-2*o);if(a===0){r.hidden||(r.hidden=!0);return}let l=Ui((s-n[1])/(n[2]-n[1]),0,1);r.hidden=!1,r.style.opacity=a.toFixed(4),r.parentElement.style.setProperty("--arc",(100*(i%2?1-l:l)).toFixed(2)+"%"),t=Math.max(a,t)});let e=Ui((s-.687)/.043,0,1)*(1-Ui((s-.759)/.036,0,1));Si.style.setProperty("--light",e.toFixed(3)),Si.style.setProperty("--frame",t.toFixed(3)),Si.style.setProperty("--opening",(1-Ui((s-.033)/.055,0,1)).toFixed(3)),Si.style.setProperty("--peek",(Ui((s-.795)/.019,0,1)*(1-Ui((s-.844)/.018,0,1))).toFixed(3))}function Bx(s){if(dm=s,Hx||Rn||Ar.classList.contains("no-webgl"))return;hE(s),cm.forEach((c,h)=>{let d=h===0?s<.04?1:hm(s,pf[0]):hm(s,pf[h]);if(c.style.opacity=d,c.classList.toggle("vis",d>.01),h>0){let f=(1-d)*26*(s>(pf[h][1]+pf[h][2])/2?-1:1);c.style.translate=`0 ${f}px`}});let t=0,e=0;cm.forEach((c,h)=>{if(h===0||h===7)return;let d=parseFloat(c.style.opacity)||0;c.classList.contains("side-l")&&(t=Math.max(t,d)),c.classList.contains("side-r")&&(e=Math.max(e,d))}),Ox.style.setProperty("--sl",(t*.62).toFixed(3)),Ox.style.setProperty("--sr",(e*.62).toFixed(3));let n=0;rE.forEach((c,h)=>{s>=c-.02&&(n=h)});let i=Math.max(0,Math.round(180-Math.min(Ni.touch,s)*180*.94));eE.textContent=Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),om.dataset.stage!==String(n)&&(om.dataset.stage=String(n),om.innerHTML=`<b>${String(n).padStart(2,"0")}</b>/07 \xB7 ${oE[n]}`,nE.forEach((c,h)=>c.classList.toggle("on",h<=n)));let r=s>=Ni.touch,o=r?"15":"14";Ux.textContent!==o&&(Ux.textContent=o),iE.classList.toggle("on",r&&s<Ni.lampOff+.03),Fx.classList.toggle("dayhud",s>.86),Fx.style.opacity=s>.885&&innerWidth<760||s<.06?0:1,sE.style.opacity=s<.02?1:0;let a={clash:s>Ni.clash,touch:s>Ni.touch,lunge:s>.4};a.lunge&&!mf.lunge&&bs.whoosh(),a.clash&&!mf.clash&&bs.clash(),a.touch&&!mf.touch&&(bs.clash(),setTimeout(()=>bs.buzz(),90)),mf=a;let l=Ui(s/.06,0,1);Er.style.setProperty("--gx",(2+l*34).toFixed(1)+"px"),Er.style.setProperty("--gy",(1+l*16).toFixed(1)+"px")}function uE(){if(!Fi||dm>.1)return;let s=Fi.bladeScreen(),t=Er.getBoundingClientRect(),e=innerWidth,n=innerHeight,i=s.x1*e,r=s.y1*n,o=s.x2*e,l=(s.y2*n-r)/(o-i||.001),c=w=>r+l*(w-i),h=(c(t.left)-t.top)/t.height,d=(c(t.right)-t.top)/t.height,f=Ui((h+d)/2,.35,.65),u=Ui(h-d,.15,.7);h=f+u/2,d=f-u/2,Er.style.setProperty("--cy1",(h*100).toFixed(2)+"%"),Er.style.setProperty("--cy2",(d*100).toFixed(2)+"%");let m=uo.ownerSVGElement,_=m.getBoundingClientRect(),p=t.top+h*t.height-_.top,g=t.top+d*t.height-_.top;uo.setAttribute("x1",-40),uo.setAttribute("y1",p+(p-g)*40/t.width),uo.setAttribute("x2",_.width+40),uo.setAttribute("y2",g-(p-g)*40/t.width);let y=Math.hypot(_.width+80,g-p);uo.style.setProperty("--len",y.toFixed(0))}function fE(){if(Hx||Rn){zx();return}try{Fi=Ex(rm,{mobile:innerWidth<760,reduced:Rn})}catch{console.info("WebGL nicht verf\xFCgbar, Standbilder aktiv."),Ar.classList.add("no-webgl"),zx();return}let s=()=>{let e=aE();Fi.setProgress(e),Bx(e)};Qt.create({trigger:Si,start:"top top",end:"bottom bottom",onUpdate:s,onRefresh:s}),new IntersectionObserver(e=>e.forEach(n=>{n.isIntersecting&&!document.hidden?(Fi.start(),rm.style.opacity=1):(Fi.stop(),rm.style.opacity=0)}),{rootMargin:"0px"}).observe(Si),document.addEventListener("visibilitychange",()=>{document.hidden?Fi.stop():Si.getBoundingClientRect().bottom>0&&Fi.start()}),Fe.ticker.add(uE),dE(),window.__riposte={jump:e=>{Fi.setProgress(e,!0),Bx(e)}},s()}function dE(){let s=xe(".xr-btn");Fi.xrSupported().then(t=>{t&&(Ar.classList.add("has-xr"),s.forEach(e=>{e.hidden=!1,e.addEventListener("click",async()=>{e.disabled=!0;try{await Fi.enterXR()}catch(n){console.info("VR-Sitzung nicht gestartet:",n&&n.message)}e.disabled=!1})}))})}function zx(){let s=xe(".stage-fallback img");s.forEach(n=>{n.hidden=!1,n.style.opacity=""});let t=n=>s.forEach(i=>i.classList.toggle("on",+i.dataset.ch===n));t(0);let e=new IntersectionObserver(n=>n.forEach(i=>{i.isIntersecting&&t(+i.target.dataset.ch)}),{rootMargin:"-45% 0px -45% 0px"});cm.forEach(n=>e.observe(n))}var pE=["Sto\xDFwaffe \xB7 unter 500 g \xB7 110 cm \xB7 Trefferfl\xE4che Rumpf","Sto\xDFwaffe \xB7 unter 770 g \xB7 110 cm \xB7 ganzer K\xF6rper","Hieb und Sto\xDF \xB7 unter 500 g \xB7 105 cm \xB7 alles \xFCber der Taille"];xe(".wpick button").forEach(s=>s.addEventListener("click",()=>{let t=+s.dataset.w;xe(".wpick button").forEach(e=>e.setAttribute("aria-checked",String(e===s))),Wt(".wspec").textContent=pE[t],Fi&&Fi.setWeapon(t),bs.clash()}));var gf=Wt("#nav"),Qs=Wt(".burger"),hc=Wt("#menu");function pm(s){Qs.setAttribute("aria-expanded",String(s)),Qs.setAttribute("aria-label",s?"Men\xFC schlie\xDFen":"Men\xFC \xF6ffnen"),s?(hc.hidden=!1,requestAnimationFrame(()=>hc.classList.add("open")),An&&An.stop(),document.body.style.overflow="hidden"):(hc.classList.remove("open"),setTimeout(()=>{hc.classList.contains("open")||(hc.hidden=!0)},700),An&&An.start(),document.body.style.overflow=""),gf.classList.toggle("menu-open",s)}Qs.addEventListener("click",()=>pm(Qs.getAttribute("aria-expanded")!=="true"));document.addEventListener("keydown",s=>{s.key==="Escape"&&Qs.getAttribute("aria-expanded")==="true"&&(pm(!1),Qs.focus())});xe('a[href^="#"]').forEach(s=>s.addEventListener("click",t=>{let e=s.getAttribute("href");if(e.length<2&&e!=="#")return;if(t.preventDefault(),Qs.getAttribute("aria-expanded")==="true"&&pm(!1),s.dataset.scroll){let i=Si.offsetHeight-innerHeight;lm(Si.offsetTop+i*parseFloat(s.dataset.scroll));return}let n=e==="#top"||e==="#"?null:Wt(e);if(!n){lm(0);return}tE(n,e==="#termin"?-40:0),e==="#termin"&&setTimeout(()=>{let i=Wt(".opt");i&&i.focus({preventScroll:!0})},1500)}));var am=0;function Vx(){let s=window.scrollY,t=40,e=!1;xe(".light").forEach(i=>{let r=i.getBoundingClientRect();r.top<=t&&r.bottom>t&&(e=!0)}),!e&&Si.getBoundingClientRect().bottom>t&&dm>.86&&(e=!0),gf.classList.toggle("on-light",e&&Qs.getAttribute("aria-expanded")!=="true");let n=s>Si.offsetHeight;gf.classList.toggle("hide",n&&s>am+2&&Qs.getAttribute("aria-expanded")!=="true"),(s<am-2||!n)&&gf.classList.remove("hide"),am=s,xe(".nav-links a").forEach(i=>{let r=Wt(i.getAttribute("href"));if(!r)return;let o=r.getBoundingClientRect();i.classList.toggle("act",o.top<innerHeight*.4&&o.bottom>innerHeight*.4)})}window.addEventListener("scroll",Vx,{passive:!0});xe(".snd").forEach(s=>s.addEventListener("click",()=>{let t=bs.toggle();xe(".snd").forEach(e=>{e.setAttribute("aria-pressed",String(t)),e.querySelector(".snd-l").textContent=t?"Ton an":"Ton aus",e.setAttribute("aria-label",t?"Hallenton ausschalten":"Hallenton einschalten")})}));function mE(s){let t=e=>{[...e.childNodes].forEach(n=>{if(n.nodeType===3){let i=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(r=>{if(!r)return;if(/^\s+$/.test(r)){i.appendChild(document.createTextNode(" "));return}let o=document.createElement("span");o.className="w";let a=document.createElement("span");a.className="wi",a.textContent=r,o.appendChild(a),i.appendChild(o)}),n.replaceWith(i)}else n.nodeType===1&&t(n)})};t(s)}function gE(){if(xe(".split").forEach(e=>{e.getAttribute("aria-label")||e.setAttribute("aria-label",e.textContent.replace(/\s+/g," ").trim()),mE(e),xe(".w",e).forEach(n=>n.setAttribute("aria-hidden","true")),!Rn&&Fe.fromTo(xe(".wi",e),{yPercent:105,y:0,rotate:0,skewX:0,skewY:6},{yPercent:0,rotate:0,skewX:0,skewY:0,duration:1.1,ease:"expo.out",stagger:.035,scrollTrigger:{trigger:e,start:"top 86%"}})}),Rn)return;xe(".reveal-cut").forEach(e=>{e.classList.add("pre"),Fe.fromTo(e,{clipPath:"polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)"},{clipPath:"polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)",duration:1.5,ease:"expo.inOut",scrollTrigger:{trigger:e,start:"top 80%"},onStart:()=>e.classList.remove("pre")})}),xe("[data-parallax] img").forEach(e=>Fe.fromTo(e,{yPercent:-10},{yPercent:4,ease:"none",scrollTrigger:{trigger:e.parentElement,start:"top bottom",end:"bottom top",scrub:!0}})),xe("[data-count]").forEach(e=>{let n=+e.dataset.count,i=n>1e3?1850:0,r={v:i};e.textContent=i,Qt.create({trigger:e,start:"top 90%",once:!0,onEnter:()=>Fe.to(r,{v:n,duration:1.8,ease:"expo.out",onUpdate:()=>{e.textContent=Math.round(r.v)}})})}),Fe.utils.toArray(".stat, .slot, .voice, .fee, .person, .timeline li, .acc details").forEach(e=>Fe.from(e,{y:40,opacity:0,duration:1,ease:"expo.out",scrollTrigger:{trigger:e,start:"top 92%"}}));let s=Wt(".signature");Qt.create({trigger:s,start:"top 85%",once:!0,onEnter:()=>s.classList.add("drawn")});let t=Wt(".timeline");Qt.create({trigger:t,start:"top 70%",end:"bottom 60%",scrub:!0,onUpdate:e=>t.style.setProperty("--tp",e.progress.toFixed(3))}),Qt.create({trigger:".foot",start:"top 70%",onEnter:()=>{xe(".foot-lamps .hl").forEach((e,n)=>setTimeout(()=>e.classList.add("on"),200+n*350)),bs.buzz()}})}if(An){let s=()=>innerWidth<760?112:118,t=s();An.on("scroll",e=>{let n=s()+Ui(Math.abs(e.velocity)*.25,0,7);t+=(n-t)*.25,Er.style.setProperty("--wd",t.toFixed(1))}),Fe.ticker.add(()=>{Math.abs(t-s())>.05&&(t+=(s()-t)*.06,Er.style.setProperty("--wd",t.toFixed(1)))})}function _E(){let s=Wt(".groups-track"),t=Wt(".groups-progress i"),e=Fe.matchMedia();e.add("(min-width: 761px) and (min-height: 561px) and (prefers-reduced-motion: no-preference)",()=>{let n=()=>Math.max(0,s.scrollWidth-innerWidth),i=Fe.to(s,{x:()=>-n(),ease:"none",scrollTrigger:{trigger:".groups-pin",start:"top top",end:()=>"+="+n(),pin:!0,scrub:.6,invalidateOnRefresh:!0,onUpdate:r=>{t.style.transform=`scaleX(${r.progress})`;let o=Ui(r.getVelocity()/300,-6,6);Fe.to(".gcard",{skewX:-o*.6,duration:.4,overwrite:!0})}}});return()=>i.kill()}),e.add("(max-width: 760px), (max-height: 560px)",()=>{let n=()=>{let i=s.scrollWidth-s.clientWidth;t.style.transform=`scaleX(${i>0?s.scrollLeft/i:0})`};return s.addEventListener("scroll",n,{passive:!0}),n(),()=>s.removeEventListener("scroll",n)})}var xE=[{name:"Florett",lead:"Die Schule der Pr\xE4zision. Hier fangen fast alle Kinder an.",art:"Sto\xDFwaffe",gew:"unter 500 g",len:"110 cm",vor:"ja",ziel:"Rumpf mit Elektroweste",ab:"7 Jahren",zones:["z-torso","z-bib"],alt:"Zwei Florettfechterinnen in Silberwesten stehen sich in En-garde-Stellung gegen\xFCber",img:"florett"},{name:"Degen",lead:"Geduld, Timing, Taktik. Beliebt bei allen, die sp\xE4t anfangen.",art:"Sto\xDFwaffe",gew:"unter 770 g",len:"110 cm",vor:"nein, Doppeltreffer z\xE4hlen",ziel:"der ganze K\xF6rper",ab:"10 Jahren",zones:["z-head","z-bib","z-torso","z-arm","z-leg"],alt:"Zwei Degenfechter, einer trifft im Ausfall, rote Lampe leuchtet",img:"degen"},{name:"S\xE4bel",lead:"Der schnellste Sport mit Klinge. Gefechte dauern Sekunden.",art:"Hieb und Sto\xDF",gew:"unter 500 g",len:"105 cm",vor:"ja",ziel:"alles \xFCber der Taille, auch Maske und Arme",ab:"9 Jahren",zones:["z-head","z-bib","z-torso","z-arm"],alt:"Zwei S\xE4belfechter in silbernen Jacken greifen gleichzeitig an",img:"saebel"}];function vE(){let s=xe(".wx-tabs [role=tab]"),t=Wt(".wx-info"),e=Wt(".target"),n=Wt(".ss-count b"),i=Wt(".ss-fallback"),r=null,o=f=>{let u=xE[f];s.forEach((_,p)=>{_.setAttribute("aria-selected",String(p===f)),_.tabIndex=p===f?0:-1}),t.setAttribute("aria-labelledby",s[f].id);let m=Wt(".wx-name",t);Fe.fromTo([m,Wt(".wx-lead",t)],{opacity:0,x:20},{opacity:1,x:0,duration:Rn?0:.7,ease:"expo.out",stagger:.05}),m.textContent=u.name,Wt(".wx-lead",t).textContent=u.lead,["art","gew","len","vor","ziel","ab"].forEach(_=>{Wt(`[data-f="${_}"]`,t).textContent=u[_]}),xe(".z",e).forEach(_=>_.classList.toggle("on",u.zones.some(p=>_.classList.contains(p)))),e.classList.toggle("sabre",f===2),n.textContent=String(f+1).padStart(2,"0"),i.alt=u.alt,r||(i.src=`assets/img/${u.img}.webp`)},a=window.RIPOSTE_SLIDES||[];a.length===3&&(r=Ax(Wt("[data-slider]"),a,{onChange:f=>{o(f),bs.whoosh()}}));let l=f=>{r?r.go(f,Rn):o(f)};s.forEach((f,u)=>{f.addEventListener("click",()=>l(u)),f.addEventListener("keydown",m=>{if(m.key==="ArrowRight"||m.key==="ArrowLeft"){let _=(u+(m.key==="ArrowRight"?1:2))%3;l(_),s[_].focus()}})});let c=Wt("[data-slider]"),h=null,d=()=>{h=null};c.addEventListener("pointerdown",f=>{if(!f.isPrimary||f.button!==0)return d();h={id:f.pointerId,x:f.clientX,y:f.clientY},c.setPointerCapture(f.pointerId)});for(let f of["pointercancel","lostpointercapture"])c.addEventListener(f,d);window.addEventListener("blur",d),c.addEventListener("pointerup",f=>{if(!h||h.id!==f.pointerId)return;let u=f.clientX-h.x,m=f.clientY-h.y;if(d(),Math.abs(u)<=Math.max(36,1.3*Math.abs(m)))return;let _=s.findIndex(p=>p.getAttribute("aria-selected")==="true");l((_+(u<0?1:s.length-1))%s.length)}),o(0)}xe(".chip").forEach(s=>s.addEventListener("click",()=>{xe(".chip").forEach(e=>{e.classList.toggle("on",e===s),e.setAttribute("aria-pressed",String(e===s))});let t=s.dataset.f;xe(".slot").forEach(e=>e.classList.toggle("off",t!=="all"&&!e.dataset.t.split(" ").includes(t)))}));function yE(){let s=new IntersectionObserver(t=>t.forEach(e=>{e.isIntersecting&&(e.target.classList.add("seen"),s.unobserve(e.target))}),{threshold:.55});xe(".person").forEach(t=>s.observe(t))}function SE(){if(Jw||Rn)return;let s=Wt(".cursor"),t=Wt(".cursor-blade"),e=innerWidth/2,n=innerHeight/2,i=e,r=n,o=0,a=0,l=e,c=n;window.addEventListener("pointermove",h=>{e=h.clientX,n=h.clientY,s.classList.add("on")},{passive:!0}),document.addEventListener("pointerleave",()=>s.classList.remove("on")),Fe.ticker.add(()=>{i+=(e-i)*.35,r+=(n-r)*.35;let h=i-l,d=r-c,f=Math.hypot(h,d);l=i,c=r,f>.4&&(o=Math.atan2(d,h)),a+=(Math.min(90,14+f*3)-a)*.2,s.style.transform=`translate3d(${i}px,${r}px,0)`,t.style.width=a.toFixed(1)+"px",t.style.transform=`translateX(-100%) rotate(${o}rad)`,t.style.transformOrigin="100% 50%",t.style.opacity=Ui(f/6,.15,1)}),xe("a, button, summary, input, [data-slider]").forEach(h=>{h.addEventListener("pointerenter",()=>s.classList.add("hover")),h.addEventListener("pointerleave",()=>s.classList.remove("hover"))}),xe("[data-magnet]").forEach(h=>{h.addEventListener("pointermove",d=>{let f=h.getBoundingClientRect();Fe.to(h,{x:(d.clientX-f.left-f.width/2)*.25,y:(d.clientY-f.top-f.height/2)*.35,duration:.5,ease:"power3.out"})}),h.addEventListener("pointerleave",()=>Fe.to(h,{x:0,y:0,duration:.9,ease:"elastic.out(1, 0.4)"}))}),xe(".tilt").forEach(h=>{h.addEventListener("pointermove",d=>{let f=h.getBoundingClientRect(),u=(d.clientX-f.left)/f.width-.5,m=(d.clientY-f.top)/f.height-.5;Fe.to(h,{rotateY:u*8,rotateX:-m*8,transformPerspective:900,duration:.6,ease:"power3.out"})}),h.addEventListener("pointerleave",()=>Fe.to(h,{rotateY:0,rotateX:0,duration:1,ease:"expo.out"}))})}var vf={kinder:{name:"Kinder 7\u201310 (Bambini)",days:{1:["16:30"],3:["16:30"]}},jugend:{name:"Jugend 11\u201317",days:{1:["18:00"],4:["17:00"]}},erw:{name:"Erwachsene Einsteiger (Degen)",days:{1:["19:30"]}},vet:{name:"Veteranen 40+ (Degen)",days:{3:["20:00"]}},roll:{name:"Rollstuhlfechten",days:{2:["17:00"]}}},xf=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],mm=["So","Mo","Di","Mi","Do","Fr","Sa"],ME=["2026-12-24","2026-12-25","2026-12-26","2026-12-31","2027-01-01"],fe={g:null,d:null,t:null,view:null},ln=Wt("#book-form");function bE(s){return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}function TE(){let s=new Date;return s.setHours(0,0,0,0),s}function uc(){let s=Wt(".cal-grid",ln),t=TE();fe.view||(fe.view=new Date(t.getFullYear(),t.getMonth(),1));let e=fe.view;Wt(".cal-month",ln).textContent=`${xf[e.getMonth()]} ${e.getFullYear()}`,Wt('.cal-nav[data-d="-1"]',ln).disabled=e<=new Date(t.getFullYear(),t.getMonth(),1),Wt('.cal-nav[data-d="1"]',ln).disabled=e>=new Date(t.getFullYear(),t.getMonth()+2,1);let n=["Mo","Di","Mi","Do","Fr","Sa","So"].map(o=>`<span class="dow" aria-hidden="true">${o}</span>`).join(""),i=(e.getDay()+6)%7,r=new Date(e.getFullYear(),e.getMonth()+1,0).getDate();for(let o=0;o<i;o++)n+="<span></span>";for(let o=1;o<=r;o++){let a=new Date(e.getFullYear(),e.getMonth(),o),l=bE(a),c=fe.g&&vf[fe.g].days[a.getDay()]&&a>t&&!ME.includes(l);n+=c?`<button type="button" data-k="${l}" aria-pressed="${fe.d===l}" aria-label="${mm[a.getDay()]}, ${o}. ${xf[a.getMonth()]}">${o}</button>`:`<span class="d">${o}</span>`}s.innerHTML=n,xe("button",s).forEach(o=>o.addEventListener("click",()=>{fe.d=o.dataset.k,fe.t=null,uc(),fc(),yf()})),Wt(".hint",ln).style.display=fe.g?"none":""}function fc(){let s=Wt(".slots",ln);if(!fe.d){s.innerHTML='<span class="empty">Erst einen Tag w\xE4hlen.</span>';return}let t=new Date(fe.d+"T12:00"),e=vf[fe.g].days[t.getDay()]||[];s.innerHTML=e.map(n=>`<button type="button" class="slot-btn" aria-pressed="${fe.t===n}" data-t="${n}">${n} Uhr</button>`).join(""),xe(".slot-btn",s).forEach(n=>n.addEventListener("click",()=>{fe.t=n.dataset.t,fc(),yf()}))}function yf(){let s=Wt(".summary",ln);if(!fe.g){s.textContent="Noch nichts gew\xE4hlt.";return}let t=vf[fe.g].name;if(fe.d){let e=new Date(fe.d+"T12:00");t+=` \xB7 ${mm[e.getDay()]}, ${e.getDate()}. ${xf[e.getMonth()]}`}fe.t&&(t+=` \xB7 ${fe.t} Uhr`),s.textContent=t}xe(".opt",ln).forEach(s=>s.addEventListener("click",()=>{fe.g=s.dataset.g,fe.d=null,fe.t=null,xe(".opt",ln).forEach(t=>t.setAttribute("aria-checked",String(t===s))),uc(),fc(),yf()}));xe(".cal-nav",ln).forEach(s=>s.addEventListener("click",()=>{let t=fe.view;fe.view=new Date(t.getFullYear(),t.getMonth()+ +s.dataset.d,1),uc()}));ln.addEventListener("submit",s=>{s.preventDefault();let t=ln.elements.name,e=ln.elements.email,n=ln.elements.alter,i=!0;if([t,e,n].forEach(f=>f.classList.remove("err")),t.value.trim()||(t.classList.add("err"),i=!1),/^\S+@\S+\.\S+$/.test(e.value)||(e.classList.add("err"),i=!1),/^\d{1,2}$/.test(n.value)||(n.classList.add("err"),i=!1),(!fe.g||!fe.d||!fe.t)&&(Wt(".summary",ln).textContent="Bitte Gruppe, Tag und Uhrzeit w\xE4hlen.",Fe.fromTo(".summary",{x:-6},{x:0,duration:.5,ease:"elastic.out(1,0.3)"}),i=!1),!i){let f=ln.querySelector(".err");f&&f.focus();return}let r=new Date(fe.d+"T12:00"),o=Wt(".book-done",ln);Wt(".done-text",o).textContent=`${t.value.trim().split(" ")[0]}, wir sehen uns am ${mm[r.getDay()]}, ${r.getDate()}. ${xf[r.getMonth()]} um ${fe.t} Uhr: ${vf[fe.g].name}, Fechthalle am Kupferhammer.${ln.elements.links.checked?" Wir legen eine Linksh\xE4nder-Waffe bereit.":""}`;let[a,l]=fe.t.split(":"),c=fe.d.replace(/-/g,"")+"T"+a+l+"00",h=String(+a+1).padStart(2,"0")+String(+l+30).padStart(2,"0").replace("60","30"),d=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//RIPOSTE Kassel//Probetraining//DE","BEGIN:VEVENT","UID:"+Date.now()+"@riposte-kassel.de","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z","DTSTART;TZID=Europe/Berlin:"+c,"DTEND;TZID=Europe/Berlin:"+fe.d.replace(/-/g,"")+"T"+String(+a+1).padStart(2,"0")+l+"00","SUMMARY:Probetraining Fechten \u2013 RIPOSTE Kassel","LOCATION:Fechthalle am Kupferhammer\\, Am Kupferhammer 9\\, 34127 Kassel","DESCRIPTION:Mitbringen: Hallenschuhe\\, lange Sporthose\\, T-Shirt\\, Wasser.","END:VEVENT","END:VCALENDAR"].join(`\r
`);Wt(".ics",o).href=URL.createObjectURL(new Blob([d],{type:"text/calendar"})),o.hidden=!1,Rn||Fe.fromTo(o,{clipPath:"polygon(0 0,0 0,-30% 100%,-30% 100%)"},{clipPath:"polygon(0 0,130% 0,100% 100%,-30% 100%)",duration:.9,ease:"expo.inOut"}),bs.buzz(),Wt("h3",o).setAttribute("tabindex","-1"),setTimeout(()=>Wt("h3",o).focus({preventScroll:!0}),300)});Wt(".again",ln).addEventListener("click",()=>{Wt(".book-done",ln).hidden=!0,ln.reset(),fe.g=fe.d=fe.t=null,xe(".opt",ln).forEach(s=>s.setAttribute("aria-checked","false")),uc(),fc(),yf()});uc();fc();Cx({lenis:An});_E();vE();SE();yE();var um=!1;function Gx(){if(um)return;um=!0,_f(100);let s=Fe.timeline({delay:Rn?0:.1,onComplete:()=>{sm.remove(),An&&An.start(),Ar.classList.remove("is-loading"),Qt.refresh()}});if(Rn){s.to(sm,{opacity:0,duration:.3});return}s.to(".pre-inner",{opacity:0,duration:.25}).set(".pre-cut",{opacity:1}).to(".pre-cut",{scaleX:1,duration:.3,ease:"expo.inOut"}).to(".pre-a",{yPercent:-100,xPercent:-6,duration:.8,ease:"expo.inOut"},"+=0.04").to(".pre-b",{yPercent:100,xPercent:6,duration:.8,ease:"expo.inOut"},"<").to(".pre-cut",{opacity:0,duration:.4},"<").add(()=>{sm.remove(),An&&An.start(),Ar.classList.remove("is-loading")},"-=0.05").fromTo(".hero-logo .hl-line line",{strokeDashoffset:()=>+getComputedStyle(uo).getPropertyValue("--len")||2e3},{strokeDashoffset:0,duration:.8,ease:"expo.out"},"-=0.6").fromTo(Er,{"--gx":"14px","--gy":"7px"},{"--gx":"2px","--gy":"1px",duration:1.2,ease:"expo.out"},"<").to(".hero-logo .hl-line line",{opacity:0,duration:.8},"-=0.3").from([".tagline",".hero-claim",".hero-lead",".hero-ctas",".hero-note",".nav"],{opacity:0,y:18,duration:1,ease:"expo.out",stagger:.06},"-=1.2")}function wE(){_f(55),gE(),fE(),_f(85),Vx(),Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(s=>setTimeout(s,1e3))]).then(()=>{Qt.refresh(),setTimeout(Gx,Rn?0:60)})}var l2=performance.now();setTimeout(()=>{um||(fm(),Gx())},1800);var kx=!1;function fm(){kx||(kx=!0,wE())}document.readyState!=="loading"?fm():document.addEventListener("DOMContentLoaded",fm);window.addEventListener("load",()=>Qt.refresh());function EE(){let s=document.getElementById("footer");if(!s)return;Lx(".btn-cta"),Dx(document.getElementById("motionHost"));let t=Px(s,{mode:"slash",reduced:Rn}),e=[...s.querySelectorAll(".foot-lamps .hl")],n=document.getElementById("toucheN"),i=document.getElementById("toucheT"),r=s.querySelector(".foot-logo"),o=Ix(r,{reduced:Rn,host:r,button:document.getElementById("bladeBtn"),onHit:a=>{n.textContent=a,i.textContent="Treffer",a===15&&(i.textContent="Treffer. Gefecht gewonnen!");let l=e[a%2];l&&(l.classList.remove("on"),l.offsetWidth,l.classList.add("on","flash"),setTimeout(()=>l.classList.remove("flash"),600))}});!Rn&&o&&t.onEnter(()=>setTimeout(()=>o.randomSlash(),650)),addEventListener("resize",()=>setTimeout(()=>t.refit(),150)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>t.refit())}EE();})();
